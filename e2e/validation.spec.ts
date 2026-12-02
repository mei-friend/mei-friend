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
    return cm.getValue().split('\n').findIndex((l: string) => l.includes('key.sig="2f"')) + 1;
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
