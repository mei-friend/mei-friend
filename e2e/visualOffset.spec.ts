import { test, expect, Page } from '@playwright/test';
import { forceSelectOption, setupPage } from './setup';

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

// A selected slur or tie (also phrase, lv, hairpin, octave, extended trill) shows three handles
// (a slur or phrase a fourth, round one for its height, see the test of @bulge) (squares): start, middle, end. The filled one is
// what Alt and the arrow keys move: the middle through @ho/@vo, the ends through
// @startho/@startvo and @endho/@endvo. Left/right arrow keys or a click select another handle.
test.describe('Handles on a selected slur or tie', () => {
  // the handles in the order they are drawn in, the selected one marked with *
  // (without the round handle for the height of a slur, unless asked for: see the test of @bulge)
  const handles = (page: Page, withBulge = false) =>
    page.evaluate(
      (withBulge) =>
        [...document.querySelectorAll('#curve-handle-overlay rect')]
          .map((r) => (r as HTMLElement).dataset.handle + (r.classList.contains('selected') ? '*' : ''))
          .filter((name) => withBulge || !name.startsWith('bulge'))
          .join(' '),
      withBulge
    );

  // clicks on the curve itself (its bounding box is mostly empty)
  async function selectCurve(page: Page, selector: string) {
    const g = page.locator(selector).first();
    const id = (await g.getAttribute('id')) || 'sl'; // (a further part of a split element has no id)
    await g.scrollIntoViewIfNeeded();
    const point = await g
      .locator('path, polyline')
      .first()
      .evaluate((path: SVGGeometryElement) => {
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
      await expect.poll(() => encoded(page, id)).toContain('startho="-0.5"');
      // Verovio does not draw @startvo, @endvo and @ho on a tie: they are not written
      if (name === 'tie') expect(await encoded(page, id)).not.toContain('startvo');
      else expect(await encoded(page, id)).toContain('startvo="0.5"');
      expect(await encoded(page, id)).not.toMatch(/ [hv]o=/);
      // the handle is still selected after the notation is drawn anew
      await expect.poll(() => handles(page)).toBe('start* middle end');

      // the end handle
      // (a slur has its height handle on the way; a further step at the end stays there)
      for (let i = 0; i < 3; i++) await page.keyboard.press('ArrowRight');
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
      await page.keyboard.press('Alt+ArrowLeft');
      if (name === 'tie') {
        // the menu items for @ho are greyed out, the key did nothing
        expect(await activeItems(page)).toEqual(['increaseVerticalOffset', 'decreaseVerticalOffset']);
        expect(await encoded(page, id)).not.toMatch(/ ho=/);
      } else await expect.poll(() => encoded(page, id)).toContain(' ho="-0.5"');
    });
  }

  test('hairpin: handles at both ends, and no @ho, which Verovio does not draw there', async ({ page }) => {
    // the first page of the demo encoding has no hairpin: one is put into its first measure
    await page.evaluate(() => {
      const cm = (document.querySelector('.CodeMirror') as any).CodeMirror;
      const hairpin = '<hairpin xml:id="hpTest" staff="1" form="cres" tstamp="1" tstamp2="0m+3"/>\n';
      cm.setValue((cm.getValue() as string).replace('</measure>', hairpin + '</measure>'));
    });
    await expect(page.locator('#verovio-panel g.hairpin#hpTest')).toBeVisible();
    const id = await selectCurve(page, '#verovio-panel g.hairpin#hpTest');
    expect(await handles(page)).toBe('start middle* end');
    await page.keyboard.press('Alt+ArrowLeft');
    expect(await activeItems(page)).toEqual(['increaseVerticalOffset', 'decreaseVerticalOffset']);
    await page.keyboard.press('Escape'); // closes the menu
    await page.locator('#curve-handle-overlay rect[data-handle="end"]').click();
    expect(await handles(page)).toBe('start middle end*');
    await page.keyboard.press('Alt+ArrowUp');
    await page.keyboard.press('Alt+ArrowRight');
    await expect.poll(() => encoded(page, id)).toContain('endvo="0.5"');
    expect(await encoded(page, id)).toContain('endho="0.5"');
    expect(await encoded(page, id)).not.toMatch(/ ho=/);
    await expect.poll(() => handles(page)).toBe('start middle end*');
  });

  test('a handle dragged with the mouse shows a ghost, the offset is written at the release', async ({ page }) => {
    const id = await selectCurve(page, '#verovio-panel g.slur');
    const ghost = page.locator('#curve-handle-ghost');
    // presses the mouse button on a handle and moves it, without releasing
    const drag = async (which: string, dx: number, dy: number) => {
      const box = (await page.locator(`#curve-handle-overlay rect[data-handle="${which}"]`).boundingBox())!;
      const x = box.x + box.width / 2;
      const y = box.y + box.height / 2;
      await page.mouse.move(x, y);
      await page.mouse.down();
      await page.mouse.move(x + dx / 2, y + dy / 2);
      await page.mouse.move(x + dx, y + dy);
    };

    // the end handle, to the right and upwards: nothing is written before the release
    await drag('end', 25, -30);
    expect(await handles(page)).toBe('start middle end*');
    await expect(ghost).toHaveCount(1);
    expect(await encoded(page, id)).not.toMatch(/end[hv]o=/);
    await page.mouse.up();
    // in steps of half a unit, as the keys; the ghost is gone with the new notation
    await expect.poll(() => encoded(page, id)).toMatch(/endho="\d+(\.5)?"/);
    expect(await encoded(page, id)).toMatch(/endvo="\d+(\.5)?"/);
    await expect(ghost).toHaveCount(0);
    await expect(page.locator('#' + id)).toHaveClass(/highlighted/);
    await expect.poll(() => handles(page)).toBe('start middle end*');

    // Esc gives the drag up
    const before = await encoded(page, id);
    await drag('middle', -20, 15);
    await expect(ghost).toHaveCount(1);
    await page.keyboard.press('Escape');
    await expect(ghost).toHaveCount(0);
    await page.mouse.up();
    expect(await encoded(page, id)).toBe(before);

    // a tie cannot go sideways as a whole (Verovio draws no @ho there): no ghost, nothing written
    const tieId = await selectCurve(page, '#verovio-panel g.tie');
    await drag('middle', 30, 0);
    await expect(ghost).toHaveCount(0);
    await page.mouse.up();
    expect(await encoded(page, tieId)).not.toMatch(/ ho=/);
  });

  test('Alt and arrow keys move a ghost, the offset is written when Alt is released', async ({ page }) => {
    const id = await selectCurve(page, '#verovio-panel g.slur');
    const ghost = page.locator('#curve-handle-ghost');

    // several steps while Alt is held: one change of the encoding at the end
    await page.keyboard.down('Alt');
    for (const key of ['ArrowUp', 'ArrowUp', 'ArrowUp', 'ArrowRight']) await page.keyboard.press(key);
    await expect(ghost).toHaveCount(1);
    expect(await encoded(page, id)).not.toMatch(/ [hv]o=/);
    await page.keyboard.up('Alt');
    await expect.poll(() => encoded(page, id)).toContain(' vo="1.5"');
    expect(await encoded(page, id)).toContain(' ho="0.5"');
    await expect(ghost).toHaveCount(0);

    // steps that follow each other faster than the notation is drawn add up
    await page.keyboard.press('Alt+ArrowUp');
    await page.keyboard.press('Alt+ArrowUp');
    await expect.poll(() => encoded(page, id)).toContain(' vo="2.5"');
    await expect(ghost).toHaveCount(0);
    await expect.poll(() => handles(page)).toBe('start middle* end');

    // Esc drops the steps not yet written
    await page.keyboard.down('Alt');
    await page.keyboard.press('ArrowDown');
    await expect(ghost).toHaveCount(1);
    await page.keyboard.press('Escape');
    await expect(ghost).toHaveCount(0);
    await page.keyboard.up('Alt');
    expect(await encoded(page, id)).toContain(' vo="2.5"');

    // another handle: what was moved so far is written for the one selected before
    await page.keyboard.down('Alt');
    await page.keyboard.press('ArrowDown');
    await page.keyboard.up('Alt');
    await page.keyboard.press('ArrowRight');
    await expect.poll(() => encoded(page, id)).toContain(' vo="2"');
    expect(await encoded(page, id)).not.toContain('endvo');
  });

  test('a slanted hairpin has its squares on its ends', async ({ page }) => {
    await page.evaluate(() => {
      const cm = (document.querySelector('.CodeMirror') as any).CodeMirror;
      const hairpin = '<hairpin xml:id="hpTest" staff="1" form="cres" tstamp="1" tstamp2="0m+3" endvo="6"/>\n';
      cm.setValue((cm.getValue() as string).replace('</measure>', hairpin + '</measure>'));
    });
    await expect(page.locator('#verovio-panel g.hairpin#hpTest')).toBeVisible();
    await selectCurve(page, '#verovio-panel g.hairpin#hpTest');
    // distance in px of each end square's centre from the end of the hairpin's lines
    const off = await page.evaluate(() => {
      const line = document.querySelector('#hpTest polyline') as SVGPolylineElement;
      const points = [...line.points].map((point) => point.matrixTransform(line.getScreenCTM()!));
      const xs = points.map((point) => point.x);
      const endAt = (x: number) => {
        const ys = points.filter((point) => Math.abs(point.x - x) < 0.5).map((point) => point.y);
        return { x, y: ys.reduce((sum, y) => sum + y, 0) / ys.length };
      };
      const ends = { start: endAt(Math.min(...xs)), end: endAt(Math.max(...xs)) };
      return (['start', 'end'] as const).map((which) => {
        const box = document
          .querySelector(`#curve-handle-overlay rect[data-handle="${which}"]`)!
          .getBoundingClientRect();
        return Math.hypot((box.left + box.right) / 2 - ends[which].x, (box.top + box.bottom) / 2 - ends[which].y);
      });
    });
    expect(Math.max(...off)).toBeLessThan(2);
  });

  test('a slur over a system break: both parts can be selected, each true end has its square', async ({ page }) => {
    const note = (id: string, pname: string) => `<note xml:id="${id}" dur="4" pname="${pname}" oct="4"/>`;
    const measure = (n: number, ids: string[], more = '') =>
      `<measure n="${n}"><staff n="1"><layer n="1">${ids.map((id) => note(id, 'a')).join('')}</layer></staff>${more}</measure>`;
    const mei = `<?xml version="1.0" encoding="UTF-8"?>
<mei xmlns="http://www.music-encoding.org/ns/mei" meiversion="5.1"><meiHead><fileDesc><titleStmt><title>t</title></titleStmt><pubStmt/></fileDesc></meiHead><music><body><mdiv><score>
<scoreDef><staffGrp><staffDef n="1" lines="5" clef.shape="G" clef.line="2" meter.count="4" meter.unit="4"/></staffGrp></scoreDef>
<section>
${measure(1, ['n1', 'n2', 'n3', 'n4'], '\n<slur xml:id="sl" startid="#n2" endid="#n7"/>\n')}
<sb/>
${measure(2, ['n5', 'n6', 'n7', 'n8'])}
</section></score></mdiv></body></music></mei>`;
    await forceSelectOption(page, '#breaksSelect', 'encoded'); // for the <sb> to be followed
    await page.evaluate((mei) => (document.querySelector('.CodeMirror') as any).CodeMirror.setValue(mei), mei);
    // the second part has the id as a class only
    const second = page.locator('#verovio-panel g.slur.spanning.id-sl');
    await expect(second).toBeVisible();
    await selectCurve(page, '#verovio-panel g.slur.spanning.id-sl');
    await expect(second).toHaveClass(/highlighted/);
    // a middle square on each part, none at the break
    expect(await handles(page)).toBe('start middle* middle* end');

    // the end, on the second part: the ghost shows both parts, as Verovio moves the ends at the break too
    await page.locator('#curve-handle-overlay rect[data-handle="end"]').click();
    expect(await handles(page)).toBe('start middle middle end*');
    await page.keyboard.down('Alt');
    await page.keyboard.press('ArrowUp');
    await page.keyboard.press('ArrowUp');
    await expect(page.locator('#curve-handle-ghost > g')).toHaveCount(2);
    await page.keyboard.up('Alt');
    await expect.poll(() => encoded(page, 'sl')).toContain('endvo="1"');
    await expect(page.locator('#curve-handle-ghost')).toHaveCount(0);
    await expect.poll(() => handles(page)).toBe('start middle middle end*');
    await expect(second).toHaveClass(/highlighted/);
  });

  test('the round handle of a slur sets its height through @bulge', async ({ page }) => {
    const id = await selectCurve(page, '#verovio-panel g.slur');
    expect(await handles(page, true)).toBe('start middle* bulge end');
    await page.keyboard.press('ArrowRight');
    expect(await handles(page, true)).toBe('start middle bulge* end');

    // higher: the first value starts from the height as drawn, the place is the middle
    // (with a percent sign, or the encoding is not valid)
    await page.keyboard.down('Alt');
    await page.keyboard.press('ArrowUp');
    await page.keyboard.press('ArrowUp');
    await expect(page.locator('#curve-handle-ghost')).toHaveCount(1);
    expect(await encoded(page, id)).not.toContain('bulge');
    await page.keyboard.up('Alt');
    await expect.poll(() => encoded(page, id)).toMatch(/bulge="\d+(\.5)? 50%"/);
    const height = parseFloat((await encoded(page, id)).match(/bulge="([\d.]+) /)![1]);
    expect(height).toBeGreaterThanOrEqual(1.5);
    await expect(page.locator('#curve-handle-ghost')).toHaveCount(0);
    await expect.poll(() => handles(page, true)).toBe('start middle bulge* end');

    // to the left: the place of the height along the curve, by 5 percent; lower again
    await page.keyboard.press('Alt+ArrowLeft');
    await expect.poll(() => encoded(page, id)).toContain(`bulge="${height} 45%"`);
    await page.keyboard.press('Alt+ArrowDown');
    await expect.poll(() => encoded(page, id)).toContain(`bulge="${height - 0.5} 45%"`);
    // no offset was written by any of this
    expect(await encoded(page, id)).not.toMatch(/[hv]o=/);

    // a tie has none: Verovio draws @bulge on slurs and phrases only
    await selectCurve(page, '#verovio-panel g.tie');
    expect(await handles(page, true)).toBe('start middle* end');
  });

  test('an S-shaped slur across staves has no handle for its height', async ({ page }) => {
    const staff = (n: number, ids: string[], oct: number) =>
      `<staff n="${n}"><layer n="1">${ids.map((id) => `<note xml:id="${id}" dur="4" pname="c" oct="${oct}"/>`).join('')}</layer></staff>`;
    const mei = `<?xml version="1.0" encoding="UTF-8"?>
<mei xmlns="http://www.music-encoding.org/ns/mei" meiversion="5.1"><meiHead><fileDesc><titleStmt><title>t</title></titleStmt><pubStmt/></fileDesc></meiHead><music><body><mdiv><score>
<scoreDef><staffGrp symbol="brace">
<staffDef n="1" lines="5" clef.shape="G" clef.line="2" meter.count="4" meter.unit="4"/>
<staffDef n="2" lines="5" clef.shape="F" clef.line="4" meter.count="4" meter.unit="4"/>
</staffGrp></scoreDef>
<section><measure n="1">
${staff(1, ['a1', 'a2', 'a3', 'a4'], 5)}
${staff(2, ['b1', 'b2', 'b3', 'b4'], 3)}
<slur xml:id="sl" startid="#a1" endid="#b4" curvedir="mixed"/>
</measure></section></score></mdiv></body></music></mei>`;
    await page.evaluate((mei) => (document.querySelector('.CodeMirror') as any).CodeMirror.setValue(mei), mei);
    await expect(page.locator('#verovio-panel g.slur#sl')).toBeVisible();
    await selectCurve(page, '#verovio-panel g.slur#sl');
    // with @bulge Verovio would draw it one-sided: only the three squares
    expect(await handles(page, true)).toBe('start middle* end');
    // one-sided, it has the round handle
    await page.evaluate(() => {
      const cm = (document.querySelector('.CodeMirror') as any).CodeMirror;
      cm.setValue((cm.getValue() as string).replace('curvedir="mixed"', 'curvedir="above"'));
    });
    await expect(page.locator('#curve-handle-overlay')).toHaveCount(0); // (the new encoding has no selection)
    await selectCurve(page, '#verovio-panel g.slur#sl');
    expect(await handles(page, true)).toBe('start middle* bulge end');
  });

  test('no handles on other elements, where the arrow keys navigate', async ({ page }) => {
    await selectCurve(page, '#verovio-panel g.slur');
    await expect(page.locator('#curve-handle-overlay rect')).toHaveCount(4); // with the one for the height
    const note = page.locator('#verovio-panel g.note').first();
    const noteId = (await note.getAttribute('id'))!;
    await note.locator('g.notehead use').first().click();
    await expect(page.locator('#curve-handle-overlay')).toHaveCount(0);
    await page.keyboard.press('ArrowRight');
    await expect(page.locator('#' + noteId)).not.toHaveClass(/highlighted/);
  });
});
