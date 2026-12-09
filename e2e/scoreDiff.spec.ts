import { test, expect, Page } from '@playwright/test';
import { setupPage } from './setup';

/**
 * Score diff (score-diff.js): the encoding that shows two versions in one notation.
 * The module is tested by itself, with the versions given to it directly: the compare
 * view, which switches it on in the application, needs an encoding opened from GitHub.
 */

const layer = (id: string, notes: string) => `<layer xml:id="${id}" n="1">${notes}</layer>`;
const note = (id: string, pname: string, dur = '4', more = '') =>
  `<note xml:id="${id}" pname="${pname}" oct="4" dur="${dur}"${more}/>`;
const measure = (id: string, content: string, controls = '') =>
  `<measure xml:id="${id}" n="${id.substring(1)}"><staff xml:id="${id}s1" n="1">${layer(id + 'l1', content)}</staff>${controls}</measure>`;
const mei = (measures: string) =>
  `<mei xmlns="http://www.music-encoding.org/ns/mei"><music><body><mdiv><score><scoreDef meter.count="4" meter.unit="4">` +
  `<staffGrp><staffDef n="1" lines="5" clef.shape="G" clef.line="2"/></staffGrp></scoreDef><section>${measures}</section></score></mdiv></body></music></mei>`;
const four = (id: string, pnames: string) =>
  pnames
    .split('')
    .map((pname, i) => note(id + 'n' + i, pname))
    .join('');

/**
 * @returns what the score diff makes of two versions: its numbers, the xml:ids it
 * shows as added and deleted, and what is asked of its encoding
 */
async function diff(page: Page, oldMei: string, newMei: string, selectors: Record<string, string> = {}) {
  return page.evaluate(
    async ([oldMei, newMei, selectors]) => {
      const url = (document.querySelector('script[src*="lib/main.js"]') as HTMLScriptElement).src;
      const scoreDiff = await import(url.replace('main.js', 'score-diff.js'));
      const doc = new DOMParser().parseFromString(newMei as string, 'text/xml');
      const oldDoc = new DOMParser().parseFromString(oldMei as string, 'text/xml');
      const result = scoreDiff.buildScoreDiff({ doc: oldDoc }, doc);
      const merged = new DOMParser().parseFromString(result.mei, 'text/xml');
      const found: Record<string, number> = {};
      Object.entries(selectors as Record<string, string>).forEach(([name, selector]) => {
        found[name] = merged.querySelectorAll(selector).length;
      });
      return {
        stats: result.stats,
        added: Array.from(result.added).sort(),
        deleted: Array.from(result.deleted).sort(),
        wellFormed: !merged.querySelector('parsererror'),
        found,
      };
    },
    [oldMei, newMei, selectors] as const
  );
}

test.describe('1 Score diff shows two versions of an encoding in one', () => {
  test.beforeEach(async ({ page }) => {
    await setupPage(page);
  });

  test('1.1 Identical versions stay as they are', async ({ page }) => {
    const version = mei(measure('m1', four('m1', 'cdef')));
    const result = await diff(page, version, version, { ghosts: 'layer[type~="mfdiff-ghost"]' });
    expect(result.stats.changedMeasures).toBe(0);
    expect(result.added).toEqual([]);
    expect(result.deleted).toEqual([]);
    expect(result.found.ghosts).toBe(0);
  });

  test('1.2 A changed note is added, and the old one is kept in a ghost layer', async ({ page }) => {
    const result = await diff(
      page,
      mei(measure('m1', four('m1', 'cdef')) + measure('m2', four('m2', 'gagf'))),
      mei(measure('m1', four('m1', 'cdef')) + measure('m2', four('m2', 'gbgf'))),
      {
        ghosts: 'layer[type~="mfdiff-ghost"]',
        ghostNotes: 'layer[type~="mfdiff-ghost"] note',
        ghostSpaces: 'layer[type~="mfdiff-ghost"] space',
        stems: 'measure[*|id="m2"] note[stem\\.dir]',
        measures: 'measure',
      }
    );
    expect(result.wellFormed).toBe(true);
    expect(result.stats.changedMeasures).toBe(1);
    expect(result.stats.pairedMeasures).toBe(0);
    expect(result.added).toEqual(['m2n1']);
    expect(result.deleted).toEqual(['mfdiff-m2n1']);
    expect(result.found.ghosts).toBe(1);
    expect(result.found.ghostNotes).toBe(1);
    expect(result.found.ghostSpaces).toBe(3); // for the notes that have not changed
    expect(result.found.stems).toBe(2); // the old note and the new one
    expect(result.found.measures).toBe(2);
  });

  test('1.3 Added and deleted control elements are shown without a ghost layer', async ({ page }) => {
    const slur = '<slur xml:id="s1" startid="#m1n0" endid="#m1n3"/>';
    const dynam = '<dynam xml:id="d1" staff="1" tstamp="1">p</dynam>';
    const result = await diff(
      page,
      mei(measure('m1', four('m1', 'cdef'), slur)),
      mei(measure('m1', four('m1', 'cdef'), dynam)),
      { ghosts: 'layer[type~="mfdiff-ghost"]', oldSlur: 'slur[startid="#m1n0"][endid="#m1n3"]' }
    );
    expect(result.added).toEqual(['d1']);
    expect(result.deleted).toEqual(['mfdiff-s1']);
    expect(result.found.ghosts).toBe(0);
    expect(result.found.oldSlur).toBe(1); // at the notes of the new version, which are the same
  });

  test('1.4 A measure with substantial changes is shown twice, with open ties', async ({ page }) => {
    // all four notes of the second measure have changed; fewer would go into a ghost layer
    const tie = '<tie xml:id="t1" startid="#m1n3" endid="#m2n0"/>';
    const result = await diff(
      page,
      mei(measure('m1', four('m1', 'cdeg'), tie) + measure('m2', four('m2', 'gagf'))),
      mei(measure('m1', four('m1', 'cdeg'), tie) + measure('m2', four('m2', 'fcde'))),
      {
        measures: 'measure',
        oldMeasure: 'measure[type~="mfdiff-del"]',
        newMeasure: 'measure[type~="mfdiff-add"]',
        ghosts: 'layer[type~="mfdiff-ghost"]',
        tieIntoOld: 'tie[startid="#m1n3"][endid="#mfdiff-m2n0"]',
        openTieIntoNew: 'measure[*|id="m2"] > tie[tstamp="0"][endid="#m2n0"]',
      }
    );
    expect(result.stats.pairedMeasures).toBe(1);
    expect(result.found.measures).toBe(3);
    expect(result.found.oldMeasure).toBe(1);
    expect(result.found.newMeasure).toBe(1);
    expect(result.found.ghosts).toBe(0);
    expect(result.found.tieIntoOld).toBe(1);
    expect(result.found.openTieIntoNew).toBe(1);
    expect(result.deleted).toEqual(['mfdiff-m2n0', 'mfdiff-m2n1', 'mfdiff-m2n2', 'mfdiff-m2n3']);
  });

  test('1.5 Measures of one version only are shown once', async ({ page }) => {
    const result = await diff(
      page,
      mei(measure('m1', four('m1', 'cdef')) + measure('m2', four('m2', 'gagf'))),
      mei(measure('m1', four('m1', 'cdef')) + measure('m3', four('m3', 'edcd'))),
      { order: 'measure[*|id="m1"] + measure[*|id="mfdiff-m2"] + measure[*|id="m3"]' }
    );
    expect(result.stats.deletedMeasures).toBe(1);
    expect(result.stats.addedMeasures).toBe(1);
    expect(result.found.order).toBe(1);
  });
});
