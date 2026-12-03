import { test, expect, Page } from '@playwright/test';
import { readFileSync } from 'fs';
import { join } from 'path';
import { setupPage, openLocalMei, defaultUrl } from './setup';

// Validation has two steps, each with its setting: schema validation, with one of two
// libraries (validatorEngine: salve in salve-worker.js or libxml2 in
// validator-worker.js), and Schematron validation against the rules embedded in the
// schema (schematron-worker.js). The settings are mirrored in the Validate tab of the
// MEI toolbox, which also holds the validation report: one line per step stating its
// result and time, each followed by its messages. The validation status icon shows the
// overall result and opens that tab.

// one schema error (MEI 5.0, no Schematron messages): @key.sig on a scoreDef, reported by each library in its words
const name = 'checker-keysig.mei';
const fixture = readFileSync(join(__dirname, 'fixtures', name), 'utf-8');
const wording = {
  libxml2: 'Invalid attribute key.sig for element scoreDef',
  salve: 'attribute not allowed here: key.sig (in <scoreDef>)',
};
// valid against the schema (MEI 5.1 CMN), but breaks two of its Schematron rules
const schName = 'schematron-errors.mei';
const schFixture = readFileSync(join(__dirname, 'fixtures', schName), 'utf-8');

const pane = (page: Page) => page.locator('.mtPane[data-tab="validate"]');
/** The messages of the report. */
const items = (page: Page) => pane(page).locator('.mtList .mtEntry');
/** The lines of the report that state the result of each validation. */
const sections = (page: Page) => pane(page).locator('.mtList .validation-section');
const status = (page: Page) => page.locator('#validation-status');
// when a validation came to its result and how long it took, as the report states it
const time = '\\d{1,2}[:.]\\d{2}[:.]\\d{2}.* · [\\d.,]+ (ms|s)$';
const switchedOff = 'Schematron validation: switched off';

/** Stores settings of the editor before the app starts. */
const store = (page: Page, settings: Record<string, string>) =>
  page.addInitScript((s) => {
    for (const [key, value] of Object.entries(s)) window.localStorage.setItem('cm-' + key, value);
  }, settings);

/** Opens the app, loads an encoding and shows the Validate tab of the MEI toolbox. */
async function load(page: Page, file = name, text = fixture, url = '?autoValidate=true') {
  await setupPage(page, defaultUrl + url);
  await openLocalMei(page, file, text);
  await expect(page.locator('#statusBar')).toContainText(file, { timeout: 60000 });
  await showValidateTab(page);
}

/** Shows the Validate tab of the MEI toolbox, which holds the report. */
async function showValidateTab(page: Page) {
  await page.evaluate(async () => (await import('/static/lib/mei-toolbox.js' as any)).openToolbox('validate'));
  await expect(pane(page)).toBeVisible();
  // a report that came before folds the options away, to make room in a narrow panel
  await pane(page)
    .locator('.mtOptions')
    .evaluate((options) => options.classList.remove('collapsed'));
}

/** The line of the editor that contains the given text (starting at 1). */
const lineOf = (page: Page, text: string) =>
  page.evaluate((t) => {
    const cm = (document.querySelector('.CodeMirror') as any).CodeMirror;
    return (
      cm
        .getValue()
        .split('\n')
        .findIndex((l: string) => l.includes(t)) + 1
    );
  }, text);

/** The message expected for the schema error: the app adds to the header on loading,
 * so the line is the one the editor shows the offending attribute on. */
const message = async (page: Page, engine: keyof typeof wording) =>
  'Line ' + (await lineOf(page, 'key.sig="2f"')) + ': ' + wording[engine];

/** Changes a setting in the settings panel, as its control does. */
async function setSetting(page: Page, id: string, value: string | boolean) {
  await page.locator('#' + id).evaluate((el: HTMLInputElement, value: string | boolean) => {
    if (typeof value === 'boolean') el.checked = value;
    else el.value = value;
    el.dispatchEvent(new Event('input', { bubbles: true }));
  }, value);
}

test.describe('Schema validation', () => {
  for (const engine of ['libxml2', 'salve'] as const) {
    test(`${engine} reports the schema error of the fixture`, async ({ page }) => {
      await store(page, { validatorEngine: engine });
      await load(page);
      await expect(page.locator('#validatorEngine')).toHaveValue(engine);
      await expect(items(page)).toHaveCount(1, { timeout: 60000 });
      await expect(items(page)).toHaveText(await message(page, engine));
      await expect(status(page)).toHaveClass(/error/);
      await expect(sections(page).nth(0)).toHaveText(new RegExp('^Schema validation: 1 validation messages ' + time));
    });
  }

  test('changing the schema validator validates anew with the other library', async ({ page }) => {
    await load(page);
    await expect(page.locator('#validatorEngine')).toHaveValue('salve'); // the default
    await expect(items(page)).toHaveCount(1, { timeout: 60000 });
    await expect(items(page)).toHaveText(await message(page, 'salve'));
    await setSetting(page, 'validatorEngine', 'libxml2');
    await expect(items(page)).toHaveText(await message(page, 'libxml2'), { timeout: 60000 });
    expect(await page.evaluate(() => window.localStorage.getItem('cm-validatorEngine'))).toBe('libxml2');
    await expect(page.locator('#mtValidatorEngine')).toHaveValue('libxml2'); // mirrored in the toolbox
    // and back, from the toolbox
    await page.locator('#mtValidatorEngine').selectOption('salve');
    await expect(items(page)).toHaveText(await message(page, 'salve'), { timeout: 60000 });
    await expect(page.locator('#validatorEngine')).toHaveValue('salve');
  });

  test('a click on a message moves the cursor to its line', async ({ page }) => {
    await load(page);
    await expect(items(page)).toHaveCount(1, { timeout: 60000 });
    await items(page).locator('.codeCheckerMessage').click();
    const line = await page.evaluate(
      () => (document.querySelector('.CodeMirror') as any).CodeMirror.getCursor().line + 1
    );
    expect(line).toBe(await lineOf(page, 'key.sig="2f"'));
  });
});

test.describe('Validation status icon and report', () => {
  test('the report is there for a valid encoding, and the status icon opens it', async ({ page }) => {
    await store(page, { schematronValidate: 'false' });
    await setupPage(page, defaultUrl + '?autoValidate=true');
    await openLocalMei(page, schName, schFixture);
    await expect(page.locator('#statusBar')).toContainText(schName, { timeout: 60000 });
    await expect(status(page)).toHaveClass(/ok/, { timeout: 60000 });
    await expect(page.locator('#meiToolbox')).toBeHidden();
    await status(page).click();
    await expect(pane(page)).toBeVisible();
    await expect(items(page)).toHaveCount(0);
    await expect(sections(page)).toHaveCount(2);
    await expect(sections(page).nth(0)).toHaveText(new RegExp('^Schema validation: no errors ' + time));
    await expect(sections(page).nth(1)).toHaveText(switchedOff);
    await expect(pane(page).locator('.mtRunTitle')).toContainText('5.1/mei-CMN.rng');
    expect(await status(page).getAttribute('title')).toContain('Schema validation: no errors');
    // a second click hides the toolbox again
    await status(page).click();
    await expect(page.locator('#meiToolbox')).toBeHidden();
  });

  test('the report follows a change of language', async ({ page }) => {
    await store(page, { schematronValidate: 'false' });
    await load(page, schName, schFixture);
    await expect(sections(page).nth(0)).toHaveText(new RegExp('^Schema validation: no errors ' + time));
    const title = await pane(page).locator('.mtRunTitle').textContent();
    await page.locator('#showLanguageSelectionButton').click();
    await page.locator('#row_de').click();
    await expect(sections(page).nth(0)).toHaveText(new RegExp('^Schema-Validierung: keine Fehler ' + time));
    await expect(sections(page).nth(1)).toHaveText(/^Schematron-Validierung: /);
    await expect(pane(page).locator('.mtRunTitle')).not.toHaveText(title!);
    await expect(pane(page).locator('.mtRunTitle')).toContainText('5.1/mei-CMN.rng');
    expect(await status(page).getAttribute('title')).toContain('Schema-Validierung: keine Fehler');
  });

  test('the options are mirrored between settings panel and toolbox', async ({ page }) => {
    test.setTimeout(180000);
    await load(page, schName, schFixture);
    await expect(items(page)).toHaveCount(2, { timeout: 120000 }); // Schematron, on by default here
    for (const id of ['AutoValidate', 'SchemaValidate', 'SchematronValidate']) {
      await expect(page.locator('#mt' + id)).toBeChecked();
    }
    // schema validation off, in the toolbox: the validator cannot be chosen any more,
    // and the report says so, while Schematron validation goes on
    await page.locator('#mtSchemaValidate').uncheck();
    await expect(page.locator('#schemaValidate')).not.toBeChecked();
    await expect(page.locator('#validatorEngine')).toBeDisabled();
    await expect(page.locator('#mtValidatorEngine')).toBeDisabled();
    await expect(sections(page).nth(0)).toHaveText('Schema validation: switched off', { timeout: 60000 });
    await expect(sections(page).nth(1)).toHaveText(
      new RegExp('^Schematron validation: 2 validation messages ' + time),
      { timeout: 120000 }
    );
    await expect(status(page)).toHaveClass(/error/);
    // and on again, in the settings panel
    await setSetting(page, 'schemaValidate', true);
    await expect(page.locator('#mtSchemaValidate')).toBeChecked();
    await expect(page.locator('#mtValidatorEngine')).toBeEnabled();
    await expect(sections(page).nth(0)).toHaveText(new RegExp('^Schema validation: no errors ' + time), {
      timeout: 60000,
    });
    // with both switched off, nothing is validated
    await page.locator('#mtSchemaValidate').uncheck();
    await page.locator('#mtSchematronValidate').uncheck();
    await expect(sections(page).nth(0)).toHaveText('Schema validation: switched off', { timeout: 60000 });
    await expect(sections(page).nth(1)).toHaveText(switchedOff);
    await expect(status(page)).toHaveClass(/manual/);
  });

  test('without auto validation, the Validate button of the toolbox validates', async ({ page }) => {
    test.setTimeout(180000);
    await store(page, { schematronValidate: 'false' });
    await load(page, schName, schFixture, '?autoValidate=false');
    await expect(status(page)).toHaveClass(/manual/, { timeout: 60000 });
    await expect(page.locator('#mtAutoValidate')).not.toBeChecked();
    // loading adds the application statement to the encoding, which leaves it not
    // validated like any other change: wait until that is through
    await expect.poll(() => lineOf(page, '<application '), { timeout: 60000 }).toBeGreaterThan(0);
    await page.waitForTimeout(1000);
    const button = pane(page).locator('.mtActions button');
    await expect(button).toHaveText('Validate');
    await expect(button).toBeEnabled();
    await button.click();
    await expect(sections(page).nth(0)).toHaveText(new RegExp('^Schema validation: no errors ' + time), {
      timeout: 60000,
    });
    await expect(sections(page).nth(1)).toHaveText(switchedOff);
    await expect(status(page)).toHaveClass(/ok/);
    // with Schematron validation switched on, the button validates against its rules too
    await page.locator('#mtSchematronValidate').check();
    await expect(status(page)).toHaveClass(/manual/);
    await button.click();
    await expect(items(page)).toHaveCount(2, { timeout: 120000 });
    await expect(sections(page).nth(1)).toHaveText(new RegExp('^Schematron validation: 2 validation messages ' + time));
    // a change of the encoding leaves it not validated, the report marked as outdated
    await page.evaluate(() => {
      const cm = (document.querySelector('.CodeMirror') as any).CodeMirror;
      cm.replaceRange(' ', { line: cm.lineCount() - 1, ch: 0 });
    });
    await expect(status(page)).toHaveClass(/manual/, { timeout: 60000 });
    await expect(pane(page)).toHaveClass(/stale/);
    // the status icon validates as well
    await status(page).click();
    await expect(items(page)).toHaveCount(2, { timeout: 120000 });
    await expect(status(page)).toHaveClass(/error/);
    // with auto validation switched on, the Validate button is not needed
    await page.locator('#mtAutoValidate').check();
    await expect(page.locator('#autoValidate')).toBeChecked();
    await expect(button).toBeDisabled();
    // what an option does is said by its title
    await expect(pane(page).locator('.mtOption', { hasText: 'Schematron validation' })).toHaveAttribute(
      'title',
      /Schematron rules embedded in the schema/
    );
  });
});

test.describe('Schematron validation', () => {
  test('is on by default for a schema whose rules come compiled, and off for others', async ({ page }) => {
    test.setTimeout(180000);
    await load(page, schName, schFixture);
    await expect(page.locator('#schematronValidate')).toBeChecked();
    await expect(items(page)).toHaveCount(2, { timeout: 120000 });
    await openLocalMei(page, 'mei400.mei', schFixture.replaceAll('5.1', '4.0.0'));
    await expect(page.locator('#statusBar')).toContainText('mei400.mei', { timeout: 60000 });
    await expect(page.locator('#schematronValidate')).not.toBeChecked({ timeout: 60000 });
    await expect(page.locator('#mtSchematronValidate')).not.toBeChecked();
    await expect(sections(page).nth(1)).toHaveText(switchedOff, { timeout: 60000 });
    await expect(items(page)).toHaveCount(0);
  });

  // the rules of MEI 5.1 come compiled (schematron/compiled/); those of MEI 4.0.0 are read
  // from the schema and compiled in the worker, as for any other schema
  for (const [version, how] of [
    ['5.1', 'compiled beforehand'],
    ['4.0.0', 'compiled in the worker'],
  ]) {
    test(`adds its messages to the report (MEI ${version}, rules ${how})`, async ({ page }) => {
      test.setTimeout(180000);
      const logs: string[] = [];
      page.on('console', (m) => m.text().startsWith('Schematron: ') && logs.push(m.text()));
      await store(page, { schematronValidate: 'true' });
      await load(page, schName, schFixture.replaceAll('5.1', version));
      await expect(page.locator('#schematronValidate')).toBeChecked();
      await expect(items(page)).toHaveCount(2, { timeout: 120000 });
      await expect(status(page)).toHaveClass(/error/);
      await expect(status(page)).not.toHaveClass(/schematronRunning/);
      const texts = await items(page).allTextContents();
      expect(texts[0]).toMatch(new RegExp('^Line ' + (await lineOf(page, 'xml:id="s1"')) + ': '));
      expect(texts[1]).toMatch(new RegExp('^Line ' + (await lineOf(page, 'xml:id="t1"')) + ': '));
      await expect(items(page).first()).toHaveClass(/schematron/);
      // below the bright heading, the first message is on the darker stripe
      await expect(items(page).nth(0)).toHaveClass(/odd/);
      await expect(items(page).nth(1)).not.toHaveClass(/odd/);
      await expect(sections(page).nth(1).locator('.validation-meta')).toHaveText(new RegExp('^' + time));
      // each validation states its own result: the schema is fine, the rules are not
      await expect(sections(page).nth(0)).toHaveText(new RegExp('^Schema validation: no errors ' + time));
      await expect(sections(page).nth(0)).toHaveClass(/ok/);
      await expect(sections(page).nth(1)).toHaveText(
        new RegExp('^Schematron validation: 2 validation messages ' + time)
      );
      await expect(sections(page).nth(1)).toHaveClass(/error/);
      expect(logs.join('\n')).toContain(version === '5.1' ? 'compiled rules' : 'assertions and reports');
    });
  }

  test('the report states a schema error beside a successful Schematron validation', async ({ page }) => {
    test.setTimeout(180000);
    await store(page, { schematronValidate: 'true' });
    await load(page);
    await expect(sections(page).nth(1)).toHaveText(/^Schematron validation: no errors \d/, { timeout: 120000 });
    await expect(sections(page).nth(1)).toHaveClass(/ok/);
    await expect(sections(page).nth(0)).toHaveText(/^Schema validation: 1 validation messages \d/);
    await expect(sections(page).nth(0)).toHaveClass(/error/);
    await expect(items(page)).toHaveText(await message(page, 'salve'));
    await expect(status(page)).toHaveClass(/error/);
  });

  test('starts anew when the encoding changes while it runs', async ({ page }) => {
    test.setTimeout(180000);
    await store(page, { schematronValidate: 'true' });
    await load(page, schName, schFixture);
    // while the first run is under way, give the slur its end: one message less
    await expect(status(page)).toHaveClass(/schematronRunning/, { timeout: 60000 });
    await expect(status(page).locator('.schematronBusy')).toBeVisible();
    await expect(pane(page).locator('.validation-section.running')).toHaveText(/^Schematron validation: running…/);
    await page.evaluate(() => {
      const cm = (document.querySelector('.CodeMirror') as any).CodeMirror;
      cm.setValue(
        cm.getValue().replace('<slur xml:id="s1" startid="#n1"/>', '<slur xml:id="s1" startid="#n1" endid="#n2"/>')
      );
    });
    await expect(items(page)).toHaveCount(1, { timeout: 120000 });
    await expect(items(page)).toHaveClass(/schematron/);
    await expect(status(page)).not.toHaveClass(/schematronRunning/);
  });
});
