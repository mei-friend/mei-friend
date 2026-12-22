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

    // the dynam of the demo encoding may carry an offset already
    const ho = parseFloat((await encoded(page, dynamId)).match(/ ho="([^"]*)"/)?.[1] || '0');
    await page.locator('#increaseVerticalOffset').click();
    await expect.poll(() => encoded(page, dynamId)).toContain('vo="0.5"');
    await openMenu(page);
    await page.locator('#decreaseHorizontalOffset').click();
    await expect.poll(() => encoded(page, dynamId)).toContain(`ho="${ho - 0.5}"`);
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

// A selected slur or tie shows three handles (squares): start, middle, end. The filled one is
// what Alt and the arrow keys move: the middle through @ho/@vo, the ends through
// @startho/@startvo and @endho/@endvo. Left/right arrow keys or a click select another handle.
test.describe('Handles on a selected slur or tie', () => {
  // the handles in the order they are drawn in, the selected one marked with *
  const handles = (page: Page) =>
    page.evaluate(() =>
      [...document.querySelectorAll('#curve-handle-overlay rect')]
        .map((r) => (r as HTMLElement).dataset.handle + (r.classList.contains('selected') ? '*' : ''))
        .join(' ')
    );

  // clicks on the curve itself (its bounding box is mostly empty)
  async function selectCurve(page: Page, selector: string) {
    const g = page.locator(selector).first();
    const id = (await g.getAttribute('id'))!;
    await g.scrollIntoViewIfNeeded();
    const point = await g
      .locator('path')
      .first()
      .evaluate((path: SVGPathElement) => {
        const q = path.getPointAtLength(path.getTotalLength() / 4).matrixTransform(path.getScreenCTM()!);
        return { x: q.x, y: q.y };
      });
    await page.mouse.click(point.x, point.y);
    await expect(page.locator('#' + id)).toHaveClass(/highlighted/);
    return id;
  }

  for (const name of ['slur', 'tie']) {
    test(`${name}: arrow keys select a handle, Alt and arrow keys move it`, async ({ page }) => {
      const id = await selectCurve(page, '#verovio-panel g.' + name);
      expect(await handles(page)).toBe('start middle* end');

      // the start handle; a further step to the left stays there
      await page.keyboard.press('ArrowLeft');
      await page.keyboard.press('ArrowLeft');
      expect(await handles(page)).toBe('start* middle end');
      await expect(page.locator('#' + id)).toHaveClass(/highlighted/); // no note navigation
      await page.keyboard.press('Alt+ArrowUp');
      await page.keyboard.press('Alt+ArrowLeft');
      await expect.poll(() => encoded(page, id)).toContain('startvo="0.5"');
      expect(await encoded(page, id)).toContain('startho="-0.5"');
      expect(await encoded(page, id)).not.toMatch(/ [hv]o=/);
      // the handle is still selected after the notation is drawn anew
      await expect.poll(() => handles(page)).toBe('start* middle end');

      // the end handle
      await page.keyboard.press('ArrowRight');
      await page.keyboard.press('ArrowRight');
      expect(await handles(page)).toBe('start middle end*');
      await page.keyboard.press('Alt+ArrowRight');
      await expect.poll(() => encoded(page, id)).toContain('endho="0.5"');
      await expect.poll(() => handles(page)).toBe('start middle end*');

      // a click on the middle handle: @vo as before
      await page.locator('#curve-handle-overlay rect[data-handle="middle"]').click();
      expect(await handles(page)).toBe('start middle* end');
      await page.keyboard.press('Alt+ArrowDown');
      await expect.poll(() => encoded(page, id)).toContain(' vo="-0.5"');
      expect(await encoded(page, id)).not.toContain('endvo');
    });
  }

  test('no handles on other elements, where the arrow keys navigate', async ({ page }) => {
    await selectCurve(page, '#verovio-panel g.slur');
    await expect(page.locator('#curve-handle-overlay rect')).toHaveCount(3);
    const note = page.locator('#verovio-panel g.note').first();
    const noteId = (await note.getAttribute('id'))!;
    await note.locator('g.notehead use').first().click();
    await expect(page.locator('#curve-handle-overlay')).toHaveCount(0);
    await page.keyboard.press('ArrowRight');
    await expect(page.locator('#' + noteId)).not.toHaveClass(/highlighted/);
  });
});
