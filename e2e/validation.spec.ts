import { test, expect, Page } from '@playwright/test';
import { readFileSync } from 'fs';
import { join } from 'path';
import { setupPage, openLocalMei, defaultUrl } from './setup';

// Schema validation runs with one of two libraries, chosen by the 'Schema validator'
// setting of the editor (validatorEngine): libxml2 (validator-worker.js) or salve
// (salve-worker.js). Both report into the validation status icon and the validation
// report. The fixture has exactly one schema error, @key.sig on a scoreDef in MEI 5,
// which both libraries report on the same line, each in its own words.

const name = 'checker-keysig.mei';
const fixture = readFileSync(join(__dirname, 'fixtures', name), 'utf-8');
const wording = {
  libxml2: 'Invalid attribute key.sig for element scoreDef',
  salve: 'attribute not allowed here: key.sig (in <scoreDef>)',
};
const items = (page: Page) => page.locator('#validation-report .validation-item');

/** Opens the app with automatic validation and the fixture loaded. */
async function loadFixture(page: Page) {
  await setupPage(page, defaultUrl + '?autoValidate=true');
  await openLocalMei(page, name, fixture);
  await expect(page.locator('#statusBar')).toContainText(name, { timeout: 60000 });
}

/** The message expected in the report: the app adds to the header on loading, so the
 * line is the one the editor shows the offending attribute on. */
async function message(page: Page, engine: keyof typeof wording) {
  const line = await page.evaluate(() => {
    const cm = (document.querySelector('.CodeMirror') as any).CodeMirror;
    return (
      cm
        .getValue()
        .split('\n')
        .findIndex((l: string) => l.includes('key.sig="2f"')) + 1
    );
  });
  return 'Line ' + line + ': ' + wording[engine];
}

/** Chooses the library as the select in the settings panel does. */
async function selectEngine(page: Page, engine: string) {
  await page.locator('#validatorEngine').evaluate((el: HTMLSelectElement, value: string) => {
    el.value = value;
    el.dispatchEvent(new Event('input', { bubbles: true }));
  }, engine);
}

for (const engine of ['libxml2', 'salve'] as const) {
  test(`${engine} reports the schema error of the fixture`, async ({ page }) => {
    await page.addInitScript((e) => window.localStorage.setItem('cm-validatorEngine', e), engine);
    await loadFixture(page);
    await expect(page.locator('#validatorEngine')).toHaveValue(engine);
    await expect(items(page)).toHaveCount(1, { timeout: 60000 });
    await expect(items(page)).toHaveText(await message(page, engine));
    await expect(page.locator('#validation-status')).toHaveClass(/error/);
  });
}

test('changing the schema validator setting validates anew with the other library', async ({ page }) => {
  await loadFixture(page);
  await expect(page.locator('#validatorEngine')).toHaveValue('salve'); // the default
  await expect(items(page)).toHaveCount(1, { timeout: 60000 }); // the fixture is in the editor
  await expect(items(page)).toHaveText(await message(page, 'salve'));
  await selectEngine(page, 'libxml2');
  await expect(items(page)).toHaveText(await message(page, 'libxml2'), { timeout: 60000 });
  expect(await page.evaluate(() => window.localStorage.getItem('cm-validatorEngine'))).toBe('libxml2');
  await selectEngine(page, 'salve');
  await expect(items(page)).toHaveText(await message(page, 'salve'), { timeout: 60000 });
});

// Schematron validation (schematron-worker.js) is a step of its own after schema
// validation, switched on by the 'Schematron validation' setting. Its messages join
// those of schema validation in the report. The fixture is valid against the RelaxNG
// schema and breaks two of the Schematron rules embedded in it.
test.describe('Schematron validation', () => {
  const schName = 'schematron-errors.mei';
  const schFixture = readFileSync(join(__dirname, 'fixtures', schName), 'utf-8');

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

  /** The lines of the report that state the result of each validation. */
  const sections = (page: Page) => page.locator('#validation-report .validation-section');
  const time = '\\(\\d{1,2}[:.]\\d{2}[:.]\\d{2}.*\\)$'; // of a validation, as the report states it

  test('is not run when the setting is switched off, which the report states', async ({ page }) => {
    await page.addInitScript(() => window.localStorage.setItem('cm-schematronValidate', 'false'));
    await setupPage(page, defaultUrl + '?autoValidate=true');
    await openLocalMei(page, schName, schFixture);
    await expect(page.locator('#statusBar')).toContainText(schName, { timeout: 60000 });
    await expect(page.locator('#validation-status')).toHaveClass(/ok/, { timeout: 60000 });
    await page.waitForTimeout(4000); // longer than Schematron validation waits to start
    await expect(page.locator('#validation-status')).not.toHaveClass(/schematronRunning/);
    await expect(items(page)).toHaveCount(0);
    // the report is there although the encoding is valid, and opens with the status icon
    await expect(sections(page)).toHaveCount(2);
    await expect(sections(page).nth(0)).toHaveText(new RegExp('^Schema validation: no errors ' + time));
    await expect(sections(page).nth(1)).toHaveText('Schematron validation: switched off (see editor settings)');
    await expect(page.locator('#validation-report')).toBeHidden();
    await page.locator('#validation-status').click();
    await expect(page.locator('#validation-report')).toBeVisible();
    await expect(page.locator('#validation-report .validation-title')).toContainText('5.1/mei-CMN.rng');
    expect(await page.locator('#validation-status').getAttribute('title')).toContain('Schema validation: no errors');
  });

  test('is on by default for a schema whose rules come compiled, and off for others', async ({ page }) => {
    test.setTimeout(180000);
    await setupPage(page, defaultUrl + '?autoValidate=true');
    await openLocalMei(page, schName, schFixture);
    await expect(page.locator('#statusBar')).toContainText(schName, { timeout: 60000 });
    await expect(page.locator('#schematronValidate')).toBeChecked();
    await expect(items(page)).toHaveCount(2, { timeout: 120000 });
    await openLocalMei(page, 'mei50.mei', schFixture.replaceAll('5.1', '5.0'));
    await expect(page.locator('#statusBar')).toContainText('mei50.mei', { timeout: 60000 });
    await expect(page.locator('#schematronValidate')).not.toBeChecked({ timeout: 60000 });
    await expect(sections(page).nth(1)).toHaveText('Schematron validation: switched off (see editor settings)');
    await expect(items(page)).toHaveCount(0);
  });

  // the rules of MEI 5.1 come compiled (schematron/compiled/); those of MEI 5.0 are read
  // from the schema and compiled in the worker, as for any other schema
  for (const [version, how] of [
    ['5.1', 'compiled beforehand'],
    ['5.0', 'compiled in the worker'],
  ]) {
    test(`adds its messages to the validation report (MEI ${version}, rules ${how})`, async ({ page }) => {
      test.setTimeout(180000);
      const logs: string[] = [];
      page.on('console', (m) => m.text().startsWith('Schematron: ') && logs.push(m.text()));
      await page.addInitScript(() => window.localStorage.setItem('cm-schematronValidate', 'true'));
      await setupPage(page, defaultUrl + '?autoValidate=true');
      await openLocalMei(page, schName, schFixture.replaceAll('5.1', version));
      await expect(page.locator('#statusBar')).toContainText(schName, { timeout: 60000 });
      await expect(page.locator('#schematronValidate')).toBeChecked();
      await expect(items(page)).toHaveCount(2, { timeout: 120000 });
      await expect(page.locator('#validation-status')).toHaveClass(/error/);
      await expect(page.locator('#validation-status')).not.toHaveClass(/schematronRunning/);
      const texts = await items(page).allTextContents();
      expect(texts[0]).toMatch(new RegExp('^Line ' + (await lineOf(page, 'xml:id="s1"')) + ': '));
      expect(texts[1]).toMatch(new RegExp('^Line ' + (await lineOf(page, 'xml:id="t1"')) + ': '));
      await expect(items(page).first()).toHaveClass(/schematron/);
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
});

test('the report states a schema error beside a successful Schematron validation', async ({ page }) => {
  test.setTimeout(180000);
  const sections = page.locator('#validation-report .validation-section');
  await page.addInitScript(() => window.localStorage.setItem('cm-schematronValidate', 'true'));
  await setupPage(page, defaultUrl + '?autoValidate=true');
  await openLocalMei(page, name, fixture);
  await expect(page.locator('#statusBar')).toContainText(name, { timeout: 60000 });
  await expect(sections.nth(1)).toHaveText(/^Schematron validation: no errors \(/, { timeout: 120000 });
  await expect(sections.nth(1)).toHaveClass(/ok/);
  await expect(sections.nth(0)).toHaveText(/^Schema validation: 1 validation messages \(/);
  await expect(sections.nth(0)).toHaveClass(/error/);
  await expect(items(page)).toHaveText(await message(page, 'salve'));
  await expect(page.locator('#validation-status')).toHaveClass(/error/);
});

test('Schematron validation starts anew when the encoding changes while it runs', async ({ page }) => {
  test.setTimeout(180000);
  const schName = 'schematron-errors.mei';
  const schFixture = readFileSync(join(__dirname, 'fixtures', schName), 'utf-8');
  await page.addInitScript(() => window.localStorage.setItem('cm-schematronValidate', 'true'));
  await setupPage(page, defaultUrl + '?autoValidate=true');
  await openLocalMei(page, schName, schFixture);
  await expect(page.locator('#statusBar')).toContainText(schName, { timeout: 60000 });
  // while the first run is under way, give the slur its end: one message less
  await expect(page.locator('#validation-status')).toHaveClass(/schematronRunning/, { timeout: 60000 });
  await expect(page.locator('#validation-status .schematronBusy')).toBeVisible();
  await expect(page.locator('#validation-report .validation-section.running')).toHaveText(
    'Schematron validation: running…'
  );
  await page.evaluate(() => {
    const cm = (document.querySelector('.CodeMirror') as any).CodeMirror;
    cm.setValue(
      cm.getValue().replace('<slur xml:id="s1" startid="#n1"/>', '<slur xml:id="s1" startid="#n1" endid="#n2"/>')
    );
  });
  await expect(items(page)).toHaveCount(1, { timeout: 120000 });
  await expect(items(page)).toHaveClass(/schematron/);
  await expect(page.locator('#validation-status')).not.toHaveClass(/schematronRunning/);
});
