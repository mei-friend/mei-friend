import { test, expect, Page } from '@playwright/test';
import { setupPage } from './setup';

// Visual offset (@ho, @vo) through the MANIPULATE menu. The four menu items
// are greyed out unless one of the selected elements takes the attribute:
// a dynam takes both, a note @ho only.

const items = [
  'increaseHorizontalOffset',
  'decreaseHorizontalOffset',
  'increaseVerticalOffset',
  'decreaseVerticalOffset',
];

async function openMenu(page: Page) {
  if (!(await page.locator('#increaseHorizontalOffset').isVisible()))
    await page.locator('#manipulateMenuTitle').click();
  await expect(page.locator('#increaseHorizontalOffset')).toBeVisible();
}

// opens the MANIPULATE menu and returns which of the four items are active
async function activeItems(page: Page) {
  await openMenu(page);
  await expect(page.locator('#increaseHorizontalOffset')).toBeVisible();
  const active: string[] = [];
  for (const id of items) {
    const disabled = await page.locator('#' + id).evaluate((el) => el.classList.contains('disabled'));
    if (!disabled) active.push(id);
  }
  return active;
}

// the element with that id as it stands in the encoding
async function encoded(page: Page, id: string) {
  return page.evaluate((id) => {
    const text = (document.querySelector('.CodeMirror') as any).CodeMirror.getValue() as string;
    return text.split('\n').find((line) => line.includes('xml:id="' + id + '"')) || '';
  }, id);
}

test.beforeEach(async ({ page }) => {
  await setupPage(page);
});

test.describe('Visual offset in the MANIPULATE menu', () => {
  test('menu items show the shortcuts and follow the selection', async ({ page }) => {
    // Alt and the arrow keys
    await expect(page.locator('#increaseHorizontalOffset .keyShortCut')).toContainText('→');
    await expect(page.locator('#decreaseHorizontalOffset .keyShortCut')).toContainText('←');
    await expect(page.locator('#increaseVerticalOffset .keyShortCut')).toContainText('↑');
    await expect(page.locator('#decreaseVerticalOffset .keyShortCut')).toContainText('↓');
    for (const id of items) await expect(page.locator(`#${id} .keyShortCut .keyIcon`)).toHaveCount(2);

    // a dynam takes both attributes
    const dynam = page.locator('#verovio-panel g.dynam').first();
    const dynamId = (await dynam.getAttribute('id'))!;
    await dynam.locator('text, use').first().click();
    await expect(page.locator('#' + dynamId)).toHaveClass(/highlighted/);
    expect(await activeItems(page)).toEqual(items);

    await page.locator('#increaseVerticalOffset').click();
    await expect.poll(() => encoded(page, dynamId)).toContain('vo="0.5"');
    await openMenu(page);
    await page.locator('#decreaseHorizontalOffset').click();
    await expect.poll(() => encoded(page, dynamId)).toContain('ho="-0.5"');
    // back to zero removes the attribute
    await openMenu(page);
    await page.locator('#decreaseVerticalOffset').click();
    await expect.poll(() => encoded(page, dynamId)).not.toContain('vo=');

    // a note takes @ho only
    const note = page.locator('#verovio-panel g.note').first();
    const noteId = (await note.getAttribute('id'))!;
    await note.locator('g.notehead use').first().click();
    await expect(page.locator('#' + noteId)).toHaveClass(/highlighted/);
    expect(await activeItems(page)).toEqual(['increaseHorizontalOffset', 'decreaseHorizontalOffset']);
    // a greyed item does nothing
    await page.locator('#increaseVerticalOffset').dispatchEvent('click');
    await openMenu(page);
    await page.locator('#increaseHorizontalOffset').click();
    await expect.poll(() => encoded(page, noteId)).toContain('ho="0.5"');
    expect(await encoded(page, noteId)).not.toContain('vo=');
  });
});
