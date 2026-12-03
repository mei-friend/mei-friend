import { test, expect, Page } from '@playwright/test';
import { readFileSync } from 'fs';
import { join } from 'path';
import { setupPage, openLocalMei } from './setup';

// Search panel of the editor (search-panel.js): search field with the options match
// case, whole word and regular expression, the number of results (x of y) with
// buttons to go through them, and a replace row unfolded by the arrow at its left.

// three mdivs with 2, 2 and 1 measures: five <measure, ten times 'measure' with the end tags
const name = 'multi-mdiv-speed.mei';
const mei = readFileSync(join(__dirname, 'fixtures', name), 'utf-8');
const count = (re: RegExp) => (mei.match(re) || []).length;

const panel = (page: Page) => page.locator('#searchPanel');
const find = (page: Page) => page.locator('#searchPanelFind');
const replace = (page: Page) => page.locator('#searchPanelReplace');
const counter = (page: Page) => page.locator('#searchPanelCount');
const text = (page: Page): Promise<string> =>
  page.evaluate(() => (document.querySelector('.CodeMirror') as any).CodeMirror.getValue());
const selection = (page: Page): Promise<string> =>
  page.evaluate(() => (document.querySelector('.CodeMirror') as any).CodeMirror.getSelection());
const mod = process.platform === 'darwin' ? 'Meta' : 'Control';

/** Puts the cursor at the beginning: the search goes on from the cursor, so the first result is the first of all. */
const toStart = (page: Page) =>
  page.evaluate(() => (document.querySelector('.CodeMirror') as any).CodeMirror.setCursor(0, 0));

/** Opens the search panel through the Code menu. */
async function openSearch(page: Page, item = '#startSearch') {
  await page.locator('#editMenuTitle').click();
  await page.locator(item).click();
  await expect(panel(page)).toBeVisible();
}

test.describe('Search panel', () => {
  test.beforeEach(async ({ page }) => {
    await setupPage(page);
    await openLocalMei(page, name, mei);
    await expect(page.locator('#statusBar')).toContainText(name, { timeout: 60000 });
    await expect(page.locator('#m1a')).toBeVisible({ timeout: 30000 });
  });

  test('counts the results and goes through them', async ({ page }) => {
    await openSearch(page);
    await expect(find(page)).toBeFocused();
    await expect(page.locator('.searchPanelReplaceRow')).toBeHidden();
    const total = count(/<measure/g);
    await toStart(page);
    await find(page).fill('<measure');
    await expect(counter(page)).toHaveText('1 of ' + total);
    expect(await selection(page)).toBe('<measure');
    await page.keyboard.press('Enter');
    await expect(counter(page)).toHaveText('2 of ' + total);
    await page.locator('.searchPanelNext').click();
    await expect(counter(page)).toHaveText('3 of ' + total);
    await page.locator('.searchPanelPrevious').click();
    await expect(counter(page)).toHaveText('2 of ' + total);
    await find(page).press('Shift+Enter');
    await find(page).press('Shift+Enter');
    await expect(counter(page)).toHaveText(total + ' of ' + total); // around the beginning
    // the current result is marked (in as many pieces as it has syntax tokens)
    await expect(page.locator('.CodeMirror .searchCurrent').first()).toBeVisible();
    await find(page).fill('nothingLikeThis');
    await expect(counter(page)).toHaveText('No results');
    await expect(page.locator('.searchPanelNext')).toBeDisabled();
  });

  test('the options match case, whole word and regular expression', async ({ page }) => {
    await openSearch(page);
    // the search goes on from the cursor, so only the totals are known here
    await find(page).fill('MEASURE');
    await expect(counter(page)).toHaveText(new RegExp(' of ' + count(/measure/gi) + '$'));
    await page.locator('.searchPanelMatchCase').click();
    await expect(counter(page)).toHaveText('No results');
    await page.locator('.searchPanelMatchCase').click();

    await find(page).fill('mdi');
    await expect(counter(page)).toHaveText(new RegExp(' of ' + count(/mdi/gi) + '$'));
    await page.locator('.searchPanelWholeWord').click();
    await expect(counter(page)).toHaveText('No results');
    await find(page).fill('mdiv');
    await expect(counter(page)).toHaveText(new RegExp(' of ' + count(/\bmdiv\b/gi) + '$'));
    await page.locator('.searchPanelWholeWord').click();

    await find(page).fill('<measure[^>]*n="\\d+"');
    await expect(counter(page)).toHaveText('No results');
    await page.locator('.searchPanelRegex').click();
    await expect(counter(page)).toHaveText(new RegExp(' of ' + count(/<measure[^>]*n="\d+"/gi) + '$'));
    await find(page).fill('<measure(');
    await expect(counter(page)).toHaveText('Invalid expression');
  });

  test('the arrow unfolds the replace row; replace one and all', async ({ page }) => {
    await openSearch(page);
    await page.locator('.searchPanelToggle').click();
    await expect(page.locator('.searchPanelReplaceRow')).toBeVisible();
    await expect(panel(page)).toHaveClass(/withReplace/);
    const total = count(/<measure xml/g);
    await replace(page).fill('<measure type="x" xml');
    await toStart(page);
    await find(page).fill('<measure xml');
    await expect(counter(page)).toHaveText('1 of ' + total);
    await page.locator('.searchPanelReplaceOne').click();
    await expect(counter(page)).toHaveText('1 of ' + (total - 1));
    expect(((await text(page)).match(/<measure type="x" xml/g) || []).length).toBe(1);
    await page.locator('.searchPanelReplaceAll').click();
    await expect(counter(page)).toHaveText('No results');
    expect(((await text(page)).match(/<measure type="x" xml/g) || []).length).toBe(total);
    // all of them are undone in one step, also with the focus still in the panel
    // (where undo would otherwise take back what was typed into the field)
    await page.keyboard.press(mod + '+z');
    await expect.poll(async () => ((await text(page)).match(/<measure type="x" xml/g) || []).length).toBe(1);
    await expect(replace(page)).toHaveValue('<measure type="x" xml');
    await page.keyboard.press(mod + '+Shift+z');
    await expect.poll(async () => ((await text(page)).match(/<measure type="x" xml/g) || []).length).toBe(total);
    await page.keyboard.press(mod + '+z');
    await expect.poll(async () => ((await text(page)).match(/<measure type="x" xml/g) || []).length).toBe(1);
    // folding the row away again
    await page.locator('.searchPanelToggle').click();
    await expect(page.locator('.searchPanelReplaceRow')).toBeHidden();
  });

  test('a regular expression replaces with its groups', async ({ page }) => {
    await openSearch(page, '#replaceMenu');
    await expect(page.locator('.searchPanelReplaceRow')).toBeVisible();
    await page.locator('.searchPanelRegex').click();
    await find(page).fill('<measure xml:id="(\\w+)"');
    await replace(page).fill('<measure label="$1" xml:id="$1"');
    await page.locator('.searchPanelReplaceAll').click();
    const result = await text(page);
    expect(result).toContain('<measure label="m1a" xml:id="m1a"');
    expect((result.match(/<measure label="/g) || []).length).toBe(count(/<measure xml:id="\w+"/g));
  });

  test('opens with the keyboard on the selected text and closes with Escape or its button', async ({ page }) => {
    await page.evaluate(() => {
      const cm = (document.querySelector('.CodeMirror') as any).CodeMirror;
      const line = cm
        .getValue()
        .split('\n')
        .findIndex((l: string) => l.includes('<measure'));
      const ch = cm.getLine(line).indexOf('measure');
      cm.setSelection({ line, ch }, { line, ch: ch + 7 });
      cm.focus();
    });
    await page.keyboard.press(mod + '+f');
    await expect(panel(page)).toBeVisible();
    await expect(find(page)).toHaveValue('measure');
    await expect(counter(page)).toHaveText('1 of ' + count(/measure/g));
    await expect(page.locator('.CodeMirror .cm-searching').first()).toBeVisible();
    await page.keyboard.press('Escape');
    await expect(panel(page)).toBeHidden();
    await expect(page.locator('.CodeMirror .cm-searching')).toHaveCount(0);
    // the editor has the focus again
    expect(await page.evaluate(() => (document.querySelector('.CodeMirror') as any).CodeMirror.hasFocus())).toBe(true);
    await page.keyboard.press(mod + '+f');
    await expect(panel(page)).toBeVisible();
    await page.locator('.searchPanelClose').click();
    await expect(panel(page)).toBeHidden();
  });
});
