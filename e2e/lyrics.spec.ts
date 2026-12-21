import { test, expect, Page } from '@playwright/test';
import { readFileSync } from 'fs';
import { join } from 'path';
import { setupPage, openLocalMei, waitForNotation } from './setup';

/**
 * Tests for the lyrics core (app/static/lib/lyrics.js) and for lyrics entry in
 * the notation (app/static/lib/lyrics-entry.js). The core has no user interface
 * of its own: the module served by the app is called in the browser, on a
 * parsed fixture where nothing is written (1), and on the encoding loaded in
 * the app where it is (2). Lyrics entry is driven by keyboard and mouse (3).
 * Fixture: lyrics.mei, see its annot for what the lyric line holds.
 */

const lyricsMei = readFileSync(join(__dirname, 'fixtures', 'lyrics.mei'), 'utf-8');

type Token = { text?: string; connector?: string; skip?: boolean };
type SylState = { n: string; text: string; wordpos: string | null; con: string | null };
type EditResult = { ok: boolean; changed: boolean; reason: string; [key: string]: unknown };

// makes the lyrics module served by the app, and the app's main module with its
// viewer and editor, available to the calls below; their URLs follow that of main.js
async function provideModules(page: Page) {
  await page.evaluate(() => {
    (window as any).lyricsModules = async () => {
      const main = document.querySelector('script[type="module"][src*="lib/main.js"]') as HTMLScriptElement;
      return { main: await import(main.src), lyrics: await import(main.src.replace(/main\.js.*$/, 'lyrics.js')) };
    };
  });
}

async function parse(page: Page, text: string): Promise<Token[]> {
  return page.evaluate(
    async (text) => (await (window as any).lyricsModules()).lyrics.parseLyricsText(text),
    text
  );
}

// the ids of the hosts that follow (or precede) a host of the fixture, up to the end of the line
async function walk(page: Page, fromId: string, dir: string, options: Record<string, unknown> = {}) {
  return page.evaluate(
    async ({ xml, fromId, dir, options }) => {
      const { lyrics } = await (window as any).lyricsModules();
      const doc = new DOMParser().parseFromString(xml, 'application/xml');
      const ids: string[] = [];
      let host = lyrics.findHost(doc, fromId);
      while ((host = lyrics.nextHost(host, dir, options))) ids.push(host.getAttribute('xml:id'));
      return ids;
    },
    { xml: lyricsMei, fromId, dir, options }
  );
}

async function read(page: Page, hostId: string, n = '1') {
  return page.evaluate(
    async ({ xml, hostId, n }) => {
      const { lyrics } = await (window as any).lyricsModules();
      const doc = new DOMParser().parseFromString(xml, 'application/xml');
      const host = lyrics.findHost(doc, hostId);
      const r = lyrics.readSyllable(host, n);
      return {
        host: host.getAttribute('xml:id'),
        exists: r.exists,
        text: r.text,
        connector: r.connector,
        editable: r.editable,
        reason: r.reason,
        fromAttribute: r.fromAttribute,
        verses: lyrics.verseNumbers(host),
      };
    },
    { xml: lyricsMei, hostId, n }
  );
}

// whether the syllable of a host of the fixture can be pushed ('forwards') or pulled ('backwards')
async function canShift(page: Page, hostId: string, dir: string, n = '1'): Promise<{ ok: boolean; reason: string }> {
  return page.evaluate(
    async ({ xml, hostId, dir, n }) => {
      const { lyrics } = await (window as any).lyricsModules();
      const doc = new DOMParser().parseFromString(xml, 'application/xml');
      return lyrics.canShiftSyllables(lyrics.findHost(doc, hostId), n, dir);
    },
    { xml: lyricsMei, hostId, dir, n }
  );
}

// where one push (or pull) after the other takes the syllable of a host of the fixture, and what has moved by the
// last of them; the fixture itself must come out as it went in
async function shiftPath(page: Page, hostId: string, dir: string, options: Record<string, unknown> = {}) {
  return page.evaluate(
    async ({ xml, hostId, dir, options }) => {
      const { lyrics } = await (window as any).lyricsModules();
      const doc = new DOMParser().parseFromString(xml, 'application/xml');
      const before = new XMLSerializer().serializeToString(doc);
      const path = lyrics.shiftPath(doc, hostId, '1', dir, options);
      return {
        hosts: path.map((step: any) => step.hostId),
        moved: path.length > 0 ? path[path.length - 1].moved : {},
        untouched: new XMLSerializer().serializeToString(doc) === before,
      };
    },
    { xml: lyricsMei, hostId, dir, options }
  );
}

// calls an editing function of the module with the app's viewer and editor
async function edit(page: Page, fn: string, ...args: unknown[]): Promise<EditResult> {
  return page.evaluate(
    async ({ fn, args }) => {
      const { main, lyrics } = await (window as any).lyricsModules();
      return lyrics[fn](main.v, main.cm, ...args);
    },
    { fn, args }
  );
}

const editorValue = (page: Page): Promise<string> =>
  page.evaluate(() => (document.querySelector('.CodeMirror') as any).CodeMirror.getValue());
const undoSteps = (page: Page): Promise<number> =>
  page.evaluate(() => (document.querySelector('.CodeMirror') as any).CodeMirror.historySize().undo);
const undo = (page: Page) => page.evaluate(() => (document.querySelector('.CodeMirror') as any).CodeMirror.undo());

// the verses of an element in the editor, each with the syllables it holds; null if the element is gone
async function versesOf(page: Page, id: string): Promise<SylState[] | null> {
  return page.evaluate((id) => {
    const xml = (document.querySelector('.CodeMirror') as any).CodeMirror.getValue();
    const doc = new DOMParser().parseFromString(xml, 'application/xml');
    if (doc.querySelector('parsererror')) throw new Error('The encoding is not well-formed.');
    const element = doc.querySelector('[*|id="' + id + '"]');
    if (!element) return null;
    return Array.from(element.querySelectorAll('syl')).map((syl) => ({
      n: syl.closest('verse')?.getAttribute('n') ?? '',
      text: (syl.textContent || '').trim(),
      wordpos: syl.getAttribute('wordpos'),
      con: syl.getAttribute('con'),
    }));
  }, id);
}

// what an editing function returns
const written = { ok: true, changed: true, reason: '' };
const unchanged = { ok: true, changed: false, reason: '' };
const refused = (reason: string) => ({ ok: false, changed: false, reason });

const syl = (text: string, wordpos: string | null = null, con: string | null = null, n = '1'): SylState => ({
  n,
  text,
  wordpos,
  con,
});

// what a push or pull returns: the host that the syllable is on now, and how many syllables moved
const shifted = (hostId: string, moved: number) => ({ ok: true, changed: true, reason: '', hostId, moved });
const notShifted = (reason: string, hostId: string) => ({ ok: false, changed: false, reason, hostId, moved: 0 });
// the music of an encoding: without the header, which the first edit adds the application to,
// and without indentation, which the editor sets anew on every element it replaces
const music = (encoding: string) => encoding.slice(encoding.indexOf('<music>')).replace(/^[ \t]+/gm, '');

test.beforeEach(async ({ page }) => {
  await setupPage(page);
  await provideModules(page);
});

test.describe('1 Reading lyrics', () => {
  test('1.1 Plain-text lyrics are parsed into one token per note', async ({ page }) => {
    const s = (text: string, connector = 'none') => ({ text, connector });
    const skip = { skip: true };
    expect(await parse(page, 'Ky-ri-e__ e--le-i-son')).toEqual([
      s('Ky', 'hyphen'),
      s('ri', 'hyphen'),
      s('e', 'extender'),
      skip,
      s('e', 'hyphen'),
      skip,
      s('le', 'hyphen'),
      s('i', 'hyphen'),
      s('son'),
    ]);
    // one hyphen or underscore is the connector alone, every further one a note without a syllable
    expect(await parse(page, 'a_ b')).toEqual([s('a', 'extender'), s('b')]);
    expect(await parse(page, 'a___ b')).toEqual([s('a', 'extender'), skip, skip, s('b')]);
    expect(await parse(page, 'glo-ri-a')).toEqual([s('glo', 'hyphen'), s('ri', 'hyphen'), s('a')]);
    expect(await parse(page, 'glo---ri-a')).toEqual([s('glo', 'hyphen'), skip, skip, s('ri', 'hyphen'), s('a')]);
    // whitespace among them does not matter
    for (const text of ['glo--ri-a', 'glo- -ri-a', 'glo - - ri-a', 'glo -- ri-a', 'glo-\n-ri-a']) {
      expect(await parse(page, text), text).toEqual([s('glo', 'hyphen'), skip, s('ri', 'hyphen'), s('a')]);
    }
    for (const text of ['a__ b', 'a _ _ b', 'a_ _b', 'a\n__b']) {
      expect(await parse(page, text), text).toEqual([s('a', 'extender'), skip, s('b')]);
    }
    for (const text of ['a-b', 'a - b', 'a -b']) {
      expect(await parse(page, text), text).toEqual([s('a', 'hyphen'), s('b')]);
    }
    // a run of both is a hyphen
    expect(await parse(page, 'glo- _ ri-a')).toEqual([s('glo', 'hyphen'), skip, s('ri', 'hyphen'), s('a')]);
    expect(await parse(page, 'a_- b')).toEqual([s('a', 'hyphen'), skip, s('b')]);
    // with no syllable before them, each is a note without a syllable
    expect(await parse(page, '_ - a * _')).toEqual([skip, skip, s('a'), skip, skip]);
    // literal characters, and whitespace of any kind between words
    expect(await parse(page, 'Jean\\-Paul  a\\_b\n c\\ d  e')).toEqual([
      s('Jean-Paul'),
      s('a_b'),
      s('c d'),
      s(' e'),
    ]);
    expect(await parse(page, '  ')).toEqual([]);
  });

  test('1.2 The lyric line follows one staff and layer, passing over grace and tied notes', async ({ page }) => {
    // n6 and n9 continue a tie, g1 is a grace note, r1 a rest; x1 and p1-p4 are other lines
    expect(await walk(page, 'n1', 'forwards')).toEqual('n2 n3 n4 n5 c1 n7 n8 n10 n11 n12 n13 n14'.split(' '));
    expect(await walk(page, 'n8', 'backwards')).toEqual(['n7', 'c1', 'n5', 'n4', 'n3', 'n2', 'n1']);
    expect(await walk(page, 'n4', 'forwards', { skipTied: false })).toEqual(
      'n5 n6 c1 n7 n8 n9 n10 n11 n12 n13 n14'.split(' ')
    );
    // a note of a chord stands for its chord
    expect(await walk(page, 'c1b', 'forwards')).toEqual(['n7', 'n8', 'n10', 'n11', 'n12', 'n13', 'n14']);
    expect(await walk(page, 'x1', 'forwards')).toEqual([]);
    expect(await walk(page, 'p1', 'forwards')).toEqual(['p2', 'p3', 'p4']);
  });

  test('1.3 Syllables are read with their connector, and with what keeps them from being edited', async ({ page }) => {
    expect(await read(page, 'n1')).toMatchObject({ text: 'Ky', connector: 'hyphen', editable: true, verses: ['1'] });
    expect(await read(page, 'sy3')).toMatchObject({ host: 'n3', text: 'e', connector: 'none', editable: true });
    expect(await read(page, 'n4')).toMatchObject({ exists: false, text: '', editable: true, verses: [] });
    expect(await read(page, 'n1', '2')).toMatchObject({ exists: false, text: '' });
    expect(await read(page, 'n10')).toMatchObject({ text: 'Ah', editable: false, reason: 'markup' });
    expect(await read(page, 'n11')).toMatchObject({ text: 'la', fromAttribute: true, editable: true, verses: ['1'] });
    expect(await read(page, 'n12')).toMatchObject({ text: 'glo ria', editable: false, reason: 'severalSyllables' });
  });
});

test.describe('2 Writing lyrics', () => {
  test.beforeEach(async ({ page }) => {
    await openLocalMei(page, 'lyrics.mei', lyricsMei);
    await expect(page.locator('g#sy1')).toBeVisible();
  });

  test('2.1 New syllables are encoded, drawn, and undone one at a time', async ({ page }) => {
    expect(await edit(page, 'setSyllable', 'n4', '1', 'lei', 'hyphen')).toEqual(written);
    const afterFirst = await editorValue(page);
    expect(await edit(page, 'setSyllable', 'n5', '1', ' son ', 'none')).toMatchObject({ ok: true, changed: true });
    expect(await versesOf(page, 'n4')).toEqual([syl('lei', 'i', 'd')]);
    expect(await versesOf(page, 'n5')).toEqual([syl('son', 't')]);
    // both are drawn below their notes
    await expect(page.locator('g#n4 g.syl')).toHaveText('lei');
    await expect(page.locator('g#n5 g.syl')).toHaveText('son');
    // the new elements carry xml:ids, like everything mei-friend inserts
    const withIds = /<note xml:id="n5"[^>]*>\s*<verse xml:id="[^"]+" n="1">\s*<syl xml:id="[^"]+"/;
    expect(await editorValue(page)).toMatch(withIds);
    await undo(page);
    expect(await editorValue(page)).toBe(afterFirst);
  });

  test('2.2 Nothing is written when text and connector stay as they are', async ({ page }) => {
    const before = await editorValue(page);
    const steps = await undoSteps(page);
    expect(await edit(page, 'setSyllable', 'n1', '1', 'Ky', 'hyphen')).toEqual(unchanged);
    expect(await edit(page, 'setSyllable', 'n4', '1', '', 'none')).toEqual(unchanged);
    expect(await editorValue(page)).toBe(before);
    expect(await undoSteps(page)).toBe(steps);
  });

  test('2.3 A changed hyphen corrects the word position of the syllable after it', async ({ page }) => {
    // Ky-ri-e becomes Ky-ri e
    expect(await edit(page, 'setSyllable', 'n2', '1', 'ri', 'none')).toMatchObject({ ok: true, changed: true });
    expect(await versesOf(page, 'n1')).toEqual([syl('Ky', 'i', 'd')]);
    expect(await versesOf(page, 'n2')).toEqual([syl('ri', 't')]);
    expect(await versesOf(page, 'n3')).toEqual([syl('e')]);
    // ... and ri e, once Ky is removed with its verse
    expect(await edit(page, 'removeSyllable', 'n1', '1')).toMatchObject({ ok: true, changed: true });
    expect(await versesOf(page, 'n1')).toEqual([]);
    expect(await editorValue(page)).not.toContain('xml:id="v1"');
    expect(await versesOf(page, 'n2')).toEqual([syl('ri')]);
    // an extender leaves the word position alone
    expect(await edit(page, 'setSyllable', 'n3', '1', 'e', 'extender')).toMatchObject({ ok: true, changed: true });
    expect(await versesOf(page, 'n3')).toEqual([syl('e', null, 'u')]);
    await expect(page.locator('g#n2 g.syl')).toHaveText('ri');
  });

  test('2.4 Syllables with markup and elisions are refused, a syllable attribute becomes an element', async ({
    page,
  }) => {
    const before = await editorValue(page);
    expect(await edit(page, 'setSyllable', 'n10', '1', 'Oh', 'none')).toEqual(refused('markup'));
    expect(await edit(page, 'setSyllable', 'n12', '1', 'Oh', 'none')).toEqual(refused('severalSyllables'));
    expect(await edit(page, 'setSyllable', 'nowhere', '1', 'Oh', 'none')).toEqual(refused('noHost'));
    expect(await editorValue(page)).toBe(before);

    expect(await edit(page, 'setSyllable', 'n11', '1', 'la', 'hyphen')).toMatchObject({ ok: true, changed: true });
    expect(await versesOf(page, 'n11')).toEqual([syl('la', 'i', 'd')]);
    expect(await editorValue(page)).not.toContain('syl="la"');
  });

  test('2.5 A second verse goes below the first, and is its own line', async ({ page }) => {
    expect(await edit(page, 'setSyllable', 'n2', '2', 'ste', 'none')).toMatchObject({ ok: true, changed: true });
    expect(await edit(page, 'setSyllable', 'n1', '2', 'Chri', 'hyphen')).toMatchObject({ ok: true, changed: true });
    expect(await versesOf(page, 'n1')).toEqual([syl('Ky', 'i', 'd'), syl('Chri', 'i', 'd', '2')]);
    // ste was a word of its own until Chri- led to it
    expect(await versesOf(page, 'n2')).toEqual([syl('ri', 'm', 'd'), syl('ste', 't', null, '2')]);
    await expect(page.locator('g#n1 g.syl')).toHaveText(['Ky', 'Chri']);
  });

  test('2.6 Pasted lyrics are spread over the line in one undo step', async ({ page }) => {
    const before = await editorValue(page);
    const steps = await undoSteps(page);
    // n5 keeps no syllable, n6 continues its tie, the chord takes the verse itself, g1 is a grace note
    const tokens = await parse(page, 'glo--ri-a');
    expect(await edit(page, 'setSyllables', 'n4', '1', tokens)).toEqual({
      ok: true,
      changed: true,
      reason: '',
      applied: 4,
      lastHostId: 'n7',
      nextHostId: 'n8',
    });
    expect(await versesOf(page, 'n4')).toEqual([syl('glo', 'i', 'd')]);
    expect(await versesOf(page, 'n5')).toEqual([]);
    expect(await versesOf(page, 'c1')).toEqual([syl('ri', 'm', 'd')]);
    expect(await versesOf(page, 'c1a')).toEqual([]);
    expect(await versesOf(page, 'n7')).toEqual([syl('a', 't')]);
    await expect(page.locator('g#n7 g.syl')).toHaveText('a');
    expect(await undoSteps(page)).toBe(steps + 1);
    await undo(page);
    expect(await editorValue(page)).toBe(before);

    // more syllables than notes: what fits is written, the rest reported
    const tooMany = await parse(page, 'a-men a-men');
    expect(await edit(page, 'setSyllables', 'n13', '1', tooMany)).toMatchObject({
      ok: false,
      changed: true,
      reason: 'endOfLine',
      applied: 2,
      lastHostId: 'n14',
      nextHostId: '',
    });
    expect(await versesOf(page, 'n14')).toEqual([syl('men', 't')]);
    // a syllable that cannot be edited stops the spreading before it
    expect(await edit(page, 'setSyllables', 'n8', '1', await parse(page, 'x y z'))).toMatchObject({
      ok: false,
      reason: 'markup',
      applied: 1,
      lastHostId: 'n8',
      nextHostId: 'n10',
    });
  });

  test('2.7 A push moves a syllable and those after it one note on, into the next free note', async ({ page }) => {
    const before = await editorValue(page);
    const steps = await undoSteps(page);
    // Ky-ri-e moves from n1-n3 to n2-n4; n4 was free and takes the last syllable
    expect(await edit(page, 'shiftSyllables', 'n1', '1', 'forwards')).toEqual(shifted('n2', 3));
    expect(await versesOf(page, 'n1')).toEqual([]);
    expect(await versesOf(page, 'n2')).toEqual([syl('Ky', 'i', 'd')]);
    expect(await versesOf(page, 'n3')).toEqual([syl('ri', 'm', 'd')]);
    expect(await versesOf(page, 'n4')).toEqual([syl('e', 't')]);
    // the verses moved as they were, with their xml:ids, and n1 is left without content
    const encoding = await editorValue(page);
    const withIds = /<note xml:id="n2"[^>]*>\s*<verse xml:id="v1" n="1">\s*<syl xml:id="sy1" con="d" wordpos="i">Ky</;
    expect(encoding).toMatch(withIds);
    expect(encoding).toMatch(/<note xml:id="n1"[^>]*\/>/);
    await expect(page.locator('g#n2 g.syl')).toHaveText('Ky');
    await expect(page.locator('g#n4 g.syl')).toHaveText('e');
    await expect(page.locator('g#n1 g.syl')).toHaveCount(0);
    expect(await undoSteps(page)).toBe(steps + 1);
    await undo(page);
    expect(await editorValue(page)).toBe(before);

    // from the middle of a word: what is before the syllable stays, and keeps its hyphen
    expect(await edit(page, 'shiftSyllables', 'sy2', '1', 'forwards')).toEqual(shifted('n3', 2));
    expect(await versesOf(page, 'n1')).toEqual([syl('Ky', 'i', 'd')]);
    expect(await versesOf(page, 'n2')).toEqual([]);
    expect(await versesOf(page, 'n3')).toEqual([syl('ri', 'm', 'd')]);
    // a note that continues a tie is passed over: e goes from n4 to n5, lei from n5 to the chord, not to n6
    expect(await edit(page, 'setSyllable', 'n5', '1', 'lei', 'none')).toMatchObject({ ok: true });
    expect(await edit(page, 'shiftSyllables', 'n4', '1', 'forwards')).toEqual(shifted('n5', 2));
    expect(await versesOf(page, 'n5')).toEqual([syl('e', 't')]);
    expect(await versesOf(page, 'n6')).toEqual([]);
    expect(await versesOf(page, 'c1')).toEqual([syl('lei')]);
  });

  test('2.8 A push is refused before a rest and at the end of the line, a pull where no free note is before', async ({
    page,
  }) => {
    // on the encoding as it is: nothing to move on n4, the rest r1 before n10, Ky on the first note, ri after Ky
    expect(await canShift(page, 'n4', 'forwards')).toEqual({ ok: false, reason: 'noSyllable' });
    expect(await canShift(page, 'n10', 'backwards')).toEqual({ ok: false, reason: 'rest' });
    expect(await canShift(page, 'n1', 'backwards')).toEqual({ ok: false, reason: 'endOfLine' });
    expect(await canShift(page, 'n2', 'backwards')).toEqual({ ok: false, reason: 'occupied' });
    expect(await canShift(page, 'n11', 'backwards')).toEqual({ ok: false, reason: 'occupied' });
    expect(await canShift(page, 'n1', 'forwards')).toEqual({ ok: true, reason: '' });
    expect(await canShift(page, 'n1', 'forwards', '2')).toEqual({ ok: false, reason: 'noSyllable' });

    // n8 is the last note before the rest (n9 continues its tie); n13 and n14 are the last of the line
    expect(await edit(page, 'setSyllable', 'n8', '1', 'x', 'none')).toMatchObject({ ok: true });
    expect(await edit(page, 'setSyllables', 'n13', '1', await parse(page, 'a-men'))).toMatchObject({ ok: true });
    const before = await editorValue(page);
    const steps = await undoSteps(page);
    expect(await edit(page, 'shiftSyllables', 'n8', '1', 'forwards')).toEqual(notShifted('rest', 'n8'));
    expect(await edit(page, 'shiftSyllables', 'n13', '1', 'forwards')).toEqual(notShifted('endOfLine', 'n13'));
    expect(await edit(page, 'shiftSyllables', 'n14', '1', 'forwards')).toEqual(notShifted('endOfLine', 'n14'));
    // Ah to men is one run up to the last note: it has nowhere to go either
    expect(await edit(page, 'shiftSyllables', 'n10', '1', 'forwards')).toEqual(notShifted('endOfLine', 'n10'));
    expect(await edit(page, 'shiftSyllables', 'n10', '1', 'backwards')).toEqual(notShifted('rest', 'n10'));
    expect(await edit(page, 'shiftSyllables', 'n3', '1', 'backwards')).toEqual(notShifted('occupied', 'n3'));
    expect(await edit(page, 'shiftSyllables', 'n4', '1', 'forwards')).toEqual(notShifted('noSyllable', 'n4'));
    expect(await edit(page, 'shiftSyllables', 'n4', '1', 'backwards')).toEqual(notShifted('noSyllable', 'n4'));
    expect(await edit(page, 'shiftSyllables', 'nowhere', '1', 'forwards')).toEqual(notShifted('noHost', ''));
    expect(await editorValue(page)).toBe(before);
    expect(await undoSteps(page)).toBe(steps);
  });

  test('2.9 A pull moves a syllable and its run one note back, and drops an extender it runs into', async ({
    page,
  }) => {
    // e_ on n3, n4 free, lei-son on n5 and the chord, x on n7
    expect(await edit(page, 'setSyllable', 'n3', '1', 'e', 'extender')).toMatchObject({ ok: true });
    expect(await edit(page, 'setSyllables', 'n5', '1', await parse(page, 'lei-son x'))).toMatchObject({ ok: true });
    const before = await editorValue(page);
    const steps = await undoSteps(page);
    // the run lei-son x moves to n4, n5 and the chord; n7 is left free
    expect(await edit(page, 'shiftSyllables', 'n5', '1', 'backwards')).toEqual(shifted('n4', 3));
    expect(await versesOf(page, 'n4')).toEqual([syl('lei', 'i', 'd')]);
    expect(await versesOf(page, 'n5')).toEqual([syl('son', 't')]);
    expect(await versesOf(page, 'c1')).toEqual([syl('x')]);
    expect(await versesOf(page, 'n7')).toEqual([]);
    // lei now follows e directly, which has no note left to extend over
    expect(await versesOf(page, 'n3')).toEqual([syl('e', 't')]);
    await expect(page.locator('g#n4 g.syl')).toHaveText('lei');
    await expect(page.locator('g#n7 g.syl')).toHaveCount(0);
    expect(await undoSteps(page)).toBe(steps + 1);
    await undo(page);
    expect(await editorValue(page)).toBe(before);

    // a note without a syllable is a boundary: nothing is pulled into it from there, nor pushed
    expect(await edit(page, 'shiftSyllables', 'n4', '1', 'backwards')).toEqual(notShifted('noSyllable', 'n4'));
    expect(await edit(page, 'shiftSyllables', 'n4', '1', 'forwards')).toEqual(notShifted('noSyllable', 'n4'));
    expect(await editorValue(page)).toBe(before);

    // a push does the same at its far end: e_ arrives on n4, directly before lei
    expect(await edit(page, 'shiftSyllables', 'n3', '1', 'forwards')).toEqual(shifted('n4', 1));
    expect(await versesOf(page, 'n4')).toEqual([syl('e', 't')]);
    await undo(page);
    expect(await editorValue(page)).toBe(before);

    // an extender with a note left to extend over stays: x moves from n7 to the chord, n4 and n5 are free
    const clear = await parse(page, '_ _');
    expect(await edit(page, 'setSyllables', 'n5', '1', clear, { clearSkipped: true })).toMatchObject({ ok: true });
    expect(await edit(page, 'shiftSyllables', 'n7', '1', 'backwards')).toEqual(shifted('c1', 1));
    expect(await versesOf(page, 'c1')).toEqual([syl('x')]);
    expect(await versesOf(page, 'n3')).toEqual([syl('e', 't', 'u')]);
  });

  test('2.10 Markup, elisions and syllable attributes move as they are, and back again', async ({ page }) => {
    // an edit that changes nothing in the music, so that the application is in the header
    expect(await edit(page, 'setSyllable', 'n4', '1', 'x', 'none')).toMatchObject({ ok: true });
    expect(await edit(page, 'removeSyllable', 'n4', '1')).toMatchObject({ ok: true });
    const before = await editorValue(page);
    // Ah (markup), la (an attribute) and glo ria (an elision) move from n10-n12 to n11-n13
    expect(await edit(page, 'shiftSyllables', 'n10', '1', 'forwards')).toEqual(shifted('n11', 3));
    const encoding = await editorValue(page);
    const markup = /<verse xml:id="v10" n="1">\s*<syl xml:id="sy10">\s*<rend xml:id="rd10" fontstyle="italic">Ah</;
    expect(encoding).toMatch(new RegExp('<note xml:id="n11"[^>]*>\\s*' + markup.source));
    expect(encoding).toMatch(/<note xml:id="n12"[^>]* syl="la"[^>]*\/>/);
    expect(encoding).toMatch(/<note xml:id="n10"[^>]*\/>/);
    expect(await versesOf(page, 'n13')).toEqual([syl('glo', null, 'b'), syl('ria')]);
    expect(encoding).toContain('<verse xml:id="v12" n="1">');
    await expect(page.locator('g#n11 g.syl')).toHaveText('Ah');
    await expect(page.locator('g#n13 g.verse')).toContainText('ria');
    // the pull is its mirror: the music is as it was, character for character
    expect(await edit(page, 'shiftSyllables', 'n11', '1', 'backwards')).toEqual(shifted('n10', 3));
    expect(music(await editorValue(page))).toBe(music(before));
  });

  test('2.11 Only the verse that is pushed or pulled moves; the other verses of a note stay', async ({ page }) => {
    expect(await edit(page, 'setSyllable', 'n2', '2', 'ste', 'none')).toMatchObject({ ok: true });
    expect(await edit(page, 'setSyllable', 'n4', '2', 'x', 'none')).toMatchObject({ ok: true });
    // n4 has a syllable in the second verse, and is free in the first
    expect(await edit(page, 'shiftSyllables', 'n1', '1', 'forwards')).toEqual(shifted('n2', 3));
    expect(await versesOf(page, 'n2')).toEqual([syl('Ky', 'i', 'd'), syl('ste', null, null, '2')]);
    expect(await versesOf(page, 'n3')).toEqual([syl('ri', 'm', 'd')]);
    expect(await versesOf(page, 'n4')).toEqual([syl('e', 't'), syl('x', null, null, '2')]);
    await expect(page.locator('g#n4 g.syl')).toHaveText(['e', 'x']);
    // the second verse is a line of its own: ste moves to n3, which is free there
    expect(await edit(page, 'shiftSyllables', 'n2', '2', 'forwards')).toEqual(shifted('n3', 1));
    expect(await versesOf(page, 'n2')).toEqual([syl('Ky', 'i', 'd')]);
    expect(await versesOf(page, 'n3')).toEqual([syl('ri', 'm', 'd'), syl('ste', null, null, '2')]);
    // ... and back, below the first verse of n2; x on n4 follows it, as the run of the second verse
    expect(await edit(page, 'shiftSyllables', 'n3', '2', 'backwards')).toEqual(shifted('n2', 2));
    expect(await versesOf(page, 'n2')).toEqual([syl('Ky', 'i', 'd'), syl('ste', null, null, '2')]);
    expect(await versesOf(page, 'n3')).toEqual([syl('ri', 'm', 'd'), syl('x', null, null, '2')]);
    expect(await versesOf(page, 'n4')).toEqual([syl('e', 't')]);
  });

  test('2.12 Several steps are as many pushes or pulls in one undo step, and their path is known before', async ({
    page,
  }) => {
    // Ky can be pushed five times, taking ri and e along: past the tied n6 and the grace note, up to the rest
    const forwards = await shiftPath(page, 'n1', 'forwards');
    expect(forwards.hosts).toEqual(['n2', 'n3', 'n4', 'n5', 'c1']);
    expect(forwards.moved).toEqual({
      n1: { to: 'c1', verseId: 'v1' },
      n2: { to: 'n7', verseId: 'v2' },
      n3: { to: 'n8', verseId: 'v3' },
    });
    expect(forwards.untouched).toBe(true);
    // nowhere to go: the first note, a rest before, a syllable before, no syllable at all
    for (const id of ['n1', 'n10', 'n12', 'n4']) expect((await shiftPath(page, id, 'backwards')).hosts).toEqual([]);
    expect((await shiftPath(page, 'n4', 'forwards')).hosts).toEqual([]);
    // a text typed for n4 and not written yet takes the same way as a syllable would
    const typed = await shiftPath(page, 'n4', 'forwards', { assumeSyllable: true });
    expect(typed.hosts).toEqual(['n5', 'c1', 'n7', 'n8']);
    expect(typed.moved).toEqual({ n4: { to: 'n8', verseId: '' } });
    expect(typed.untouched).toBe(true);

    const before = await editorValue(page);
    const steps = await undoSteps(page);
    expect(await edit(page, 'shiftSyllables', 'n1', '1', 'forwards', 3)).toEqual(shifted('n4', 3));
    for (const id of ['n1', 'n2', 'n3']) expect(await versesOf(page, id)).toEqual([]);
    expect(await versesOf(page, 'n4')).toEqual([syl('Ky', 'i', 'd')]);
    expect(await versesOf(page, 'n5')).toEqual([syl('ri', 'm', 'd')]);
    expect(await versesOf(page, 'c1')).toEqual([syl('e', 't')]);
    expect(await undoSteps(page)).toBe(steps + 1);
    await expect(page.locator('g#c1 g.syl')).toHaveText('e');
    // more steps than there is room for go as far as there is
    expect(await edit(page, 'shiftSyllables', 'n4', '1', 'forwards', 9)).toEqual(shifted('c1', 3));
    expect(await versesOf(page, 'n8')).toEqual([syl('e', 't')]);
    expect(await edit(page, 'shiftSyllables', 'c1', '1', 'backwards', 2)).toEqual(shifted('n4', 3));
    expect(await versesOf(page, 'c1')).toEqual([syl('e', 't')]);
    expect(await undoSteps(page)).toBe(steps + 3);
    for (let i = 0; i < 3; i++) await undo(page);
    expect(music(await editorValue(page))).toBe(music(before));
  });
});

// ############################################################################
// Lyrics entry in the notation
// ############################################################################

const box = (page: Page) => page.locator('#lyricsEntry');
const pullTab = (page: Page) => page.locator('#lyricsEntryPullTab');
const pushTab = (page: Page) => page.locator('#lyricsEntryPushTab');

// The modifier of the app's shortcuts and the one that types a connector
// character itself. Both follow the browser's user agent (Windows, for
// Playwright's Desktop Chrome), not the host, as defaults.js derives it.
async function modifiers(page: Page): Promise<{ shortcut: string; literal: string }> {
  return page.evaluate(() => {
    const platform = ((navigator as any).userAgentData?.platform || navigator.platform || '').toLowerCase();
    const isMac = platform.startsWith('mac');
    return { shortcut: isMac ? 'Meta' : 'Control', literal: isMac ? 'Alt' : 'Control' };
  });
}

// selects a note or chord and starts lyrics entry there with the keyboard shortcut
async function enterLyricsAt(page: Page, id: string) {
  await page.locator('g#' + id + ' .notehead').first().click();
  await page.keyboard.press((await modifiers(page)).shortcut + '+l');
  await expect(box(page)).toBeFocused();
}

// starts lyrics entry on a syllable by double-clicking its text
async function enterLyricsOn(page: Page, sylId: string, text: string) {
  await page.locator('g#' + sylId + ' text').dblclick();
  await expect(box(page)).toBeFocused();
  await expect(box(page)).toHaveValue(text);
}

async function centre(page: Page, selector: string) {
  const rect = (await page.locator(selector).boundingBox())!;
  return { x: rect.x + rect.width / 2, y: rect.y + rect.height / 2 };
}

// pastes text into the box; returns whether the box took the paste for itself
async function paste(page: Page, text: string): Promise<boolean> {
  return page.evaluate((text) => {
    const clipboardData = new DataTransfer();
    clipboardData.setData('text/plain', text);
    // Firefox gives a made-up paste a clipboard of its own, empty unless the text is handed over as data
    const init: any = { clipboardData, dataType: 'text/plain', data: text, bubbles: true, cancelable: true };
    const event = new ClipboardEvent('paste', init);
    return !document.getElementById('lyricsEntry')!.dispatchEvent(event);
  }, text);
}

// Opening a file renders the notation three times within a few ms of each other, and each rendering selects
// the first note anew. This waits until Verovio is idle and the notation has stayed the same for some frames.
async function notationSettled(page: Page) {
  await waitForNotation(page);
  await page.evaluate(
    () =>
      new Promise<void>((resolve) => {
        let rendered = document.querySelector('#verovio-panel svg');
        let frames = 0;
        const look = () => {
          const now = document.querySelector('#verovio-panel svg');
          frames = now === rendered ? frames + 1 : 0;
          rendered = now;
          if (frames >= 6) resolve();
          else requestAnimationFrame(look);
        };
        requestAnimationFrame(look);
      })
  );
}

test.describe('3 Entering lyrics in the notation', () => {
  test.beforeEach(async ({ page }) => {
    await openLocalMei(page, 'lyrics.mei', lyricsMei);
    await expect(page.locator('g#sy1')).toBeVisible();
    await notationSettled(page);
  });

  test('3.1 Typed syllables are written note by note, and no key acts on the notation', async ({ page }) => {
    const steps = await undoSteps(page);
    await enterLyricsAt(page, 'n4');
    await expect(box(page)).toHaveValue('');
    await page.keyboard.type('lei-');
    await expect(box(page)).toHaveValue(''); // on the next note
    expect(await versesOf(page, 'n4')).toEqual([syl('lei', 'i', 'd')]);
    await page.keyboard.type('son ');
    expect(await versesOf(page, 'n5')).toEqual([syl('son', 't')]);
    // n6 continues the tie, so the box is on the chord
    await page.keyboard.type('x');
    await page.keyboard.press('Escape');
    await expect(box(page)).toBeHidden();
    expect(await versesOf(page, 'c1')).toEqual([syl('x')]);
    await expect(page.locator('g#n4 g.syl')).toHaveText('lei');
    await expect(page.locator('g#n5 g.syl')).toHaveText('son');
    // the keyboard is back with the notation
    expect(await page.evaluate(() => document.getElementById('notation')!.contains(document.activeElement))).toBe(true);
    expect(await undoSteps(page)).toBe(steps + 3);
    // l, e, i, s, o, n and x are all shortcuts of the notation
    const encoding = await editorValue(page);
    for (const name of ['trill', 'slur', 'dir', 'octave', 'supplied']) expect(encoding).not.toContain('<' + name + ' ');
    expect((encoding.match(/<note /g) || []).length).toBe((lyricsMei.match(/<note /g) || []).length);
  });

  test('3.2 The box stands on its syllable, and moving through lyrics writes nothing', async ({ page }) => {
    const before = await editorValue(page);
    const steps = await undoSteps(page);
    await enterLyricsOn(page, 'sy1', 'Ky');
    const rendered = await centre(page, 'g#sy1 text');
    const placed = await centre(page, '#lyricsEntry');
    expect(Math.abs(placed.x - rendered.x)).toBeLessThan(2);
    expect(Math.abs(placed.y - rendered.y)).toBeLessThan(2);
    await expect(page.locator('g#sy1 text')).toBeHidden(); // the box stands in for it

    for (const [key, text] of [
      ['ArrowRight', 'ri'],
      ['ArrowRight', 'e'],
      ['ArrowLeft', 'ri'],
      ['Shift+Space', 'Ky'],
      ['Tab', 'ri'],
      ['Shift+Tab', 'Ky'],
      ['ArrowLeft', 'Ky'], // the first note of the line
    ]) {
      await page.keyboard.press(key);
      await expect(box(page), 'after ' + key).toHaveValue(text);
    }
    // with the cursor inside the text, the arrow keys move it there first (it is put at the end
    // by hand: on macOS the End key does not move it in every browser)
    await box(page).evaluate((input: HTMLInputElement) => input.setSelectionRange(input.value.length, input.value.length));
    for (const key of ['ArrowLeft', 'ArrowRight']) await page.keyboard.press(key);
    await expect(box(page)).toHaveValue('Ky');
    await page.keyboard.press('ArrowRight');
    await expect(box(page)).toHaveValue('ri');
    await page.keyboard.press('Escape');
    await expect(page.locator('g#sy1 text')).toBeVisible();
    expect(await editorValue(page)).toBe(before);
    expect(await undoSteps(page)).toBe(steps);
  });

  test('3.3 Space ends a word, an underscore draws an extender, an empty box moves on', async ({ page }) => {
    await enterLyricsOn(page, 'sy2', 'ri');
    await page.keyboard.press('Space');
    await expect(box(page)).toHaveValue('e');
    expect(await versesOf(page, 'n2')).toEqual([syl('ri', 't')]);
    expect(await versesOf(page, 'n3')).toEqual([syl('e')]);
    await page.keyboard.type('_');
    await expect(box(page)).toHaveValue('');
    expect(await versesOf(page, 'n3')).toEqual([syl('e', null, 'u')]);
    // n4 stays without a syllable, below the extender
    await page.keyboard.type('_');
    expect(await versesOf(page, 'n4')).toEqual([]);
    await page.keyboard.type('a');
    await page.keyboard.press('Backspace'); // empties the box
    await page.keyboard.press('Backspace'); // leaves it
    await page.keyboard.press('Backspace');
    await expect(box(page)).toHaveValue('e');
    expect(await versesOf(page, 'n5')).toEqual([]);
    // Space keeps the extender, which ends a word as well
    await page.keyboard.press('Space');
    expect(await versesOf(page, 'n3')).toEqual([syl('e', null, 'u')]);
  });

  test('3.4 Return adds a verse, the arrow keys move between the verses of a note', async ({ page }) => {
    await enterLyricsOn(page, 'sy1', 'Ky');
    await page.keyboard.press('Enter');
    await expect(box(page)).toHaveValue('');
    await page.keyboard.type('Chri-ste');
    await page.keyboard.press('ArrowUp');
    await expect(box(page)).toHaveValue('ri');
    expect(await versesOf(page, 'n1')).toEqual([syl('Ky', 'i', 'd'), syl('Chri', 'i', 'd', '2')]);
    expect(await versesOf(page, 'n2')).toEqual([syl('ri', 'm', 'd'), syl('ste', 't', null, '2')]);
    await page.keyboard.press('ArrowUp'); // there is no verse above the first
    await expect(box(page)).toHaveValue('ri');
    await page.keyboard.press('ArrowDown');
    await expect(box(page)).toHaveValue('ste');
    await page.keyboard.press('ArrowDown'); // nor one below the last
    await expect(box(page)).toHaveValue('ste');
    await page.keyboard.press('Escape');
    await expect(page.locator('g#n1 g.syl')).toHaveText(['Ky', 'Chri']);
  });

  test('3.5 With its modifier, a hyphen, an underscore or a space is typed as itself', async ({ page }) => {
    const { literal } = await modifiers(page);
    await enterLyricsAt(page, 'n4');
    await page.keyboard.type('a');
    await page.keyboard.press(literal + '+Minus');
    await page.keyboard.press(literal + '+Space');
    await page.keyboard.type('b');
    await page.keyboard.press(literal + '+Shift+Minus');
    await expect(box(page)).toHaveValue('a- b_');
    await page.keyboard.press('Escape');
    expect(await versesOf(page, 'n4')).toEqual([syl('a- b_')]);
  });

  test('3.6 Pasted lyrics are spread over the notes, a pasted word goes into the box', async ({ page }) => {
    const steps = await undoSteps(page);
    await enterLyricsAt(page, 'n4');
    expect(await paste(page, 'word')).toBe(false);
    expect(await paste(page, 'glo--ri-a')).toBe(true);
    expect(await versesOf(page, 'n4')).toEqual([syl('glo', 'i', 'd')]);
    expect(await versesOf(page, 'n5')).toEqual([]);
    expect(await versesOf(page, 'c1')).toEqual([syl('ri', 'm', 'd')]);
    expect(await versesOf(page, 'n7')).toEqual([syl('a', 't')]);
    expect(await undoSteps(page)).toBe(steps + 1);
    // the box waits on the note after the last syllable
    await expect(box(page)).toHaveValue('');
    await page.keyboard.type('z');
    await page.keyboard.press('Escape');
    expect(await versesOf(page, 'n8')).toEqual([syl('z')]);
    // more syllables than notes are reported
    await enterLyricsAt(page, 'n13');
    await paste(page, 'a-men a-men');
    await expect(page.locator('#alertMessage')).toContainText('2 pasted syllables');
    expect(await versesOf(page, 'n14')).toEqual([syl('men', 't')]);
  });

  test('3.7 A syllable with markup is shown but not changed; clicks move the box or end the entry', async ({
    page,
  }) => {
    const before = await editorValue(page);
    await enterLyricsOn(page, 'sy10', 'Ah');
    await expect(box(page)).toHaveAttribute('readonly', '');
    await page.keyboard.type('x');
    await expect(box(page)).toHaveValue('Ah');
    await expect(page.locator('#alertMessage')).toContainText('markup');
    await page.keyboard.type('-'); // moves on all the same
    await expect(box(page)).toHaveValue('la');
    expect(await editorValue(page)).toBe(before);

    // a click on a syllable or a note takes the box there, keeping what was typed
    await page.locator('g#sy3 text').click();
    await expect(box(page)).toHaveValue('e');
    await expect(box(page)).toBeFocused();
    await page.keyboard.type('o');
    await page.locator('g#n4 .notehead').click();
    await expect(box(page)).toHaveValue('');
    await expect(box(page)).toBeFocused();
    expect(await versesOf(page, 'n3')).toEqual([syl('o', 't')]);
    // a click anywhere else ends the entry
    await page.keyboard.type('u');
    await page.locator('.CodeMirror').click();
    await expect(box(page)).toBeHidden();
    expect(await versesOf(page, 'n4')).toEqual([syl('u')]);
  });

  test('3.8 Lyrics entry is in the Insert menu with its shortcut, and asks for a note', async ({ page }) => {
    await expect(page.locator('#addLyrics .keyShortCut')).toHaveText(/L$/);
    await expect(page.locator('#generateUrlMenu .keyShortCut')).toHaveCount(0);
    await page.locator('g#n4 .notehead').click();
    await page.locator('#insertMenuTitle').click();
    await page.locator('#addLyrics').click();
    await expect(box(page)).toBeFocused();
    await page.keyboard.press('Escape');
    // a rest takes no lyrics (its glyph leaves its middle empty, so the click is dispatched)
    await page.locator('g#r1').dispatchEvent('click');
    await page.keyboard.press((await modifiers(page)).shortcut + '+l');
    await expect(page.locator('#alertMessage')).toContainText('Select a note');
    await expect(box(page)).toBeHidden();
  });

  test('3.9 ALT with an arrow key, or a pull tab beside the box, pushes and pulls the lyrics', async ({ page }) => {
    const pull = pullTab(page);
    const push = pushTab(page);
    const steps = await undoSteps(page);
    await enterLyricsOn(page, 'sy1', 'Ky');
    // Ky is on the first note: it can be pushed, and there is no tab for what cannot be done
    await expect(push).toBeVisible();
    await expect(pull).toBeHidden();
    await expect(push).toHaveCSS('cursor', 'e-resize');
    // the tab sits at the side of the box
    const boxRect = (await box(page).boundingBox())!;
    const tabRect = (await push.locator('svg').boundingBox())!;
    expect(Math.abs(tabRect.x - (boxRect.x + boxRect.width))).toBeLessThan(3);
    expect(Math.abs(tabRect.y + tabRect.height / 2 - (boxRect.y + boxRect.height / 2))).toBeLessThan(2);

    // the box follows its syllable to the next note
    await page.keyboard.press('Alt+ArrowRight');
    await expect(box(page)).toHaveValue('Ky');
    await expect(box(page)).toBeFocused();
    expect(await versesOf(page, 'n1')).toEqual([]);
    expect(await versesOf(page, 'n2')).toEqual([syl('Ky', 'i', 'd')]);
    expect(await versesOf(page, 'n4')).toEqual([syl('e', 't')]);
    await expect(page.locator('g#n2 g.syl')).toHaveCount(1);
    expect(await undoSteps(page)).toBe(steps + 1);
    // n1 is free now, and so is n5 after the run: both tabs are there
    await expect(pull).toBeVisible();
    await expect(pull).toHaveCSS('cursor', 'w-resize');
    await expect(push).toBeVisible();

    // the tab pulls with the mouse, and the keyboard stays with the box
    await pull.click();
    await expect(box(page)).toHaveValue('Ky');
    await expect(box(page)).toBeFocused();
    expect(await versesOf(page, 'n1')).toEqual([syl('Ky', 'i', 'd')]);
    expect(await versesOf(page, 'n4')).toEqual([]);
    await expect(pull).toBeHidden();
    expect(await undoSteps(page)).toBe(steps + 2);

    // where nothing can move, the key is taken all the same (the browser would leave the page), and says why
    const before = await editorValue(page);
    const cancelled = () =>
      page.evaluate(() => {
        const key = new KeyboardEvent('keydown', { key: 'ArrowLeft', altKey: true, bubbles: true, cancelable: true });
        return !document.getElementById('lyricsEntry')!.dispatchEvent(key);
      });
    expect(await cancelled()).toBe(true);
    await expect(page.locator('#alertMessage')).toContainText('can only be pulled');
    await expect(box(page)).toHaveValue('Ky');

    // a note without a syllable has no tabs, until something is typed for it
    await page.locator('g#n4 .notehead').click();
    await expect(box(page)).toHaveValue('');
    await expect(push).toBeHidden();
    await expect(pull).toBeHidden();
    await page.keyboard.press('Alt+ArrowRight');
    await expect(page.locator('#alertMessage')).toContainText('no syllable here');
    expect(await editorValue(page)).toBe(before);
    await page.keyboard.type('x');
    await expect(push).toBeVisible(); // n5 is free
    await expect(pull).toBeHidden(); // n3 is not
    await page.keyboard.press('Alt+ArrowRight');
    await expect(box(page)).toHaveValue('x');
    expect(await versesOf(page, 'n4')).toEqual([]);
    expect(await versesOf(page, 'n5')).toEqual([syl('x')]);

    // the tabs leave with the box, and the notation has not been given a visual offset
    await page.keyboard.press('Escape');
    await expect(push).toBeHidden();
    expect(await editorValue(page)).not.toMatch(/ [hv]o="/);
  });

  test('3.10 A click on a syllable shows the box and leaves the keys to the notation, a double-click types', async ({
    page,
  }) => {
    const before = await editorValue(page);
    const steps = await undoSteps(page);
    const selected = () =>
      page.evaluate(async () => (await (window as any).lyricsModules()).main.v.selectedElements as string[]);
    const onNotation = () =>
      page.evaluate(() => document.getElementById('notation')!.contains(document.activeElement));

    await page.locator('g#sy3 text').click();
    await expect(box(page)).toBeVisible();
    await expect(box(page)).toHaveValue('e');
    await expect(box(page)).toHaveClass(/lyricsEntryShown/);
    await expect(box(page)).not.toBeFocused();
    expect(await onNotation()).toBe(true);
    expect(await selected()).toEqual(['sy3']);
    // e can go on to n4, and not back; the keys of the box are not offered while it is only shown
    await expect(pushTab(page)).toBeVisible();
    await expect(pullTab(page)).toBeHidden();
    await expect(pushTab(page)).toHaveAttribute('title', /^Push/);
    await expect(pushTab(page)).not.toHaveAttribute('title', /ALT/);
    // a change of language leaves the tab its drawing
    await page.evaluate(async () => (await (window as any).lyricsModules()).main.translator.translateGui());
    await expect(pushTab(page).locator('svg path')).toHaveCount(1);

    // ALT with an arrow key is the notation's: it shifts the syllable itself, and the box stays on it
    await page.keyboard.press('Alt+ArrowLeft');
    await expect.poll(() => editorValue(page)).toMatch(/<syl xml:id="sy3"[^>]* ho="-/);
    expect(await versesOf(page, 'n3')).toEqual([syl('e', 't')]);
    expect(await versesOf(page, 'n2')).toEqual([syl('ri', 'm', 'd')]);
    await expect(page.locator('g#sy3')).toBeAttached();
    await expect(box(page)).toBeVisible();
    await expect(box(page)).not.toBeFocused();
    await undo(page);
    await expect.poll(() => editorValue(page)).toBe(before);

    // a click on another syllable takes the box there; one with a modifier, or anywhere else, takes it away
    await page.locator('g#sy1 text').click();
    await expect(box(page)).toHaveValue('Ky');
    await expect(box(page)).not.toBeFocused();
    // (SHIFT, as CTRL with a click opens the context menu on macOS)
    await page.locator('g#sy2 text').click({ modifiers: ['Shift'] });
    await expect(box(page)).toBeHidden();
    expect(await selected()).toEqual(['sy2']);
    await page.locator('g#sy1 text').click();
    await expect(box(page)).toBeVisible();
    await page.locator('g#n4 .notehead').click();
    await expect(box(page)).toBeHidden();
    expect(await selected()).toEqual(['n4']);
    await page.locator('g#sy1 text').click();
    await expect(box(page)).toBeVisible();
    await page.keyboard.press('Escape');
    await expect(box(page)).toBeHidden();
    await expect(pushTab(page)).toBeHidden();
    await expect(page.locator('g#sy1 text')).toBeVisible();

    // a click into the box starts typing, and the tab names its key
    await page.locator('g#sy3 text').click();
    await box(page).click();
    await expect(box(page)).toBeFocused();
    await expect(box(page)).not.toHaveClass(/lyricsEntryShown/);
    await expect(pushTab(page)).toHaveAttribute('title', /ALT/);
    await page.keyboard.press('Escape');
    await expect(box(page)).toBeHidden();
    // so does the shortcut, with the text selected
    await page.locator('g#sy3 text').click();
    await page.keyboard.press((await modifiers(page)).shortcut + '+l');
    await expect(box(page)).toBeFocused();
    await page.keyboard.type('a');
    await expect(box(page)).toHaveValue('a');
    await page.keyboard.press('Escape');
    expect(await versesOf(page, 'n3')).toEqual([syl('a', 't')]);
    expect(await undoSteps(page)).toBe(steps + 1); // the a; the shift of the syllable was undone

    // a double-click types over the syllable
    await page.locator('g#sy2 text').dblclick();
    await expect(box(page)).toBeFocused();
    expect(await box(page).evaluate((el: HTMLInputElement) => [el.selectionStart, el.selectionEnd])).toEqual([0, 2]);
    await page.keyboard.type('ra');
    await page.keyboard.press('Escape');
    expect(await versesOf(page, 'n2')).toEqual([syl('ra', 'm', 'd')]);
  });

  test('3.11 A dragged tab shows where the lyrics would go, and writes them there when let go', async ({ page }) => {
    const before = await editorValue(page);
    const steps = await undoSteps(page);
    const head = (id: string) => centre(page, 'g#' + id + ' .notehead');
    const shiftedInPreview = (id: string) =>
      page.evaluate((id) => document.querySelector('#verovio-panel #' + id)!.hasAttribute('transform'), id);
    const near = (a: number, b: number) => expect(Math.abs(a - b)).toBeLessThan(12);
    await page.locator('g#sy1 text').click();
    await expect(pushTab(page)).toBeVisible();
    // two notes on, Ky goes from n1 to n3 while e goes from n3 to n5
    const [n1, n3, n5] = [await head('n1'), await head('n3'), await head('n5')];
    const ky = await centre(page, '#lyricsEntry');
    const e = await centre(page, 'g#sy3 text');
    const tab = await centre(page, '#lyricsEntryPushTab');
    const dragTo = async (x: number) => {
      await page.mouse.move(tab.x, tab.y);
      await page.mouse.down();
      await page.mouse.move(tab.x + x, tab.y + 3, { steps: 8 });
    };
    await dragTo(n3.x - n1.x);
    await expect(page.locator('body')).toHaveClass(/lyricsEntryPushing/);
    // nothing is written; the box and the syllables after it stand where they would
    expect(await editorValue(page)).toBe(before);
    for (const id of ['v1', 'v2', 'v3']) expect(await shiftedInPreview(id), id).toBe(true);
    near((await centre(page, '#lyricsEntry')).x, ky.x + n3.x - n1.x);
    near((await centre(page, 'g#sy3 text')).x, e.x + n5.x - n3.x);
    // back at the start, everything is as it was
    await page.mouse.move(tab.x, tab.y, { steps: 4 });
    for (const id of ['v1', 'v2', 'v3']) expect(await shiftedInPreview(id), id).toBe(false);
    near((await centre(page, '#lyricsEntry')).x, ky.x);
    await page.mouse.up();
    expect(await undoSteps(page)).toBe(steps);

    // Escape gives up a drag
    await dragTo(n3.x - n1.x);
    expect(await shiftedInPreview('v2')).toBe(true);
    await page.keyboard.press('Escape');
    expect(await shiftedInPreview('v2')).toBe(false);
    await expect(page.locator('body')).not.toHaveClass(/lyricsEntryPushing/);
    await page.mouse.up();
    expect(await editorValue(page)).toBe(before);
    await expect(box(page)).toBeVisible(); // only the drag was given up

    // let go two notes on: one edit, and the box, still without the keyboard, is on its syllable
    await dragTo(n3.x - n1.x);
    await page.mouse.up();
    expect(await versesOf(page, 'n1')).toEqual([]);
    expect(await versesOf(page, 'n2')).toEqual([]);
    expect(await versesOf(page, 'n3')).toEqual([syl('Ky', 'i', 'd')]);
    expect(await versesOf(page, 'n4')).toEqual([syl('ri', 'm', 'd')]);
    expect(await versesOf(page, 'n5')).toEqual([syl('e', 't')]);
    expect(await undoSteps(page)).toBe(steps + 1);
    await expect(page.locator('g#n5 g.syl')).toHaveText('e');
    await expect(box(page)).toHaveValue('Ky');
    await expect(box(page)).not.toBeFocused();
    const offNote = async () => Math.abs((await centre(page, '#lyricsEntry')).x - (await head('n3')).x);
    await expect.poll(offNote).toBeLessThan(25);
    expect(await shiftedInPreview('v2')).toBe(false); // the notation is drawn anew

    // while typing, a drag keeps the keyboard in the box; dragged far beyond, the lyrics go as far as they can
    await box(page).dblclick(); // the box stands on the syllable
    await expect(box(page)).toBeFocused();
    await expect(pullTab(page)).toBeVisible();
    const pull = await centre(page, '#lyricsEntryPullTab');
    await page.mouse.move(pull.x, pull.y);
    await page.mouse.down();
    // to the left edge of the window, well beyond the first note (a test's pointer does not leave the window in Firefox)
    await page.mouse.move(2, pull.y, { steps: 10 });
    await expect(page.locator('body')).toHaveClass(/lyricsEntryPulling/);
    await page.mouse.up();
    expect(await versesOf(page, 'n1')).toEqual([syl('Ky', 'i', 'd')]);
    expect(await versesOf(page, 'n3')).toEqual([syl('e', 't')]);
    expect(await versesOf(page, 'n5')).toEqual([]);
    await expect(box(page)).toBeFocused();
    await expect(box(page)).toHaveValue('Ky');
    expect(await undoSteps(page)).toBe(steps + 2);
    await page.keyboard.press('Escape');
    expect(music(await editorValue(page))).toBe(music(before));
  });

  test('3.12 A double-click below a note without a syllable starts lyrics entry there', async ({ page }) => {
    const before = await editorValue(page);
    const head = (id: string) => centre(page, 'g#' + id + ' .notehead');
    const line = (await centre(page, 'g#sy3 text')).y; // the line of the first verse
    // there, the pointer shows that something can be typed; not well before the first note, nor on a note
    const panel = page.locator('#verovio-panel');
    const start = await head('n1');
    await page.mouse.move((await head('n4')).x, line);
    await expect(panel).toHaveClass(/lyricsEntryZone/);
    await expect(panel).toHaveCSS('cursor', 'text');
    await page.mouse.move(start.x - 60, line);
    await expect(panel).not.toHaveClass(/lyricsEntryZone/);
    await page.mouse.move((await head('n4')).x, line + 3);
    await expect(panel).toHaveClass(/lyricsEntryZone/);
    await page.mouse.move(start.x, start.y);
    await expect(panel).not.toHaveClass(/lyricsEntryZone/);
    // nor well below the line of lyrics, where a double-click does nothing either
    await page.mouse.move((await head('n4')).x, line + 3);
    await expect(panel).toHaveClass(/lyricsEntryZone/);
    await page.mouse.move((await head('n4')).x, line + 45);
    await expect(panel).not.toHaveClass(/lyricsEntryZone/);
    await page.mouse.dblclick((await head('n4')).x, line + 45);
    await expect(box(page)).toBeHidden();
    // below n4, on the line: the box is under the note, as it is for the syllables beside it
    await page.mouse.dblclick((await head('n4')).x, line);
    await expect(box(page)).toBeFocused();
    await expect(box(page)).toHaveValue('');
    const placed = await centre(page, '#lyricsEntry');
    expect(Math.abs(placed.x - (await head('n4')).x)).toBeLessThan(3);
    expect(Math.abs(placed.y - line)).toBeLessThan(3);
    await page.keyboard.type('x');
    // somewhat beside the next note, and above the line: still that note; the x is written on the way
    await page.mouse.dblclick((await head('n7')).x + 9, line - 8);
    await expect(box(page)).toBeFocused();
    await expect(box(page)).toHaveValue('');
    expect(await versesOf(page, 'n4')).toEqual([syl('x')]);
    await page.keyboard.type('y');
    await page.keyboard.press('Escape');
    expect(await versesOf(page, 'n7')).toEqual([syl('y')]);
    await expect(page.locator('g#n7 g.syl')).toHaveText('y'); // drawn anew
    await notationSettled(page);

    // well before the first note there is no note to take the lyrics, and a note itself is not the space below it
    const [n1, n2, n3, n8] = [await head('n1'), await head('n2'), await head('n3'), await head('n8')];
    await page.mouse.dblclick(n1.x - 60, line);
    await expect(box(page)).toBeHidden();
    await page.mouse.dblclick(n8.x, n8.y);
    await expect(box(page)).toBeHidden();
    // the lower staff has its own space below, and no lyrics yet; nothing is written unless something is typed
    const written = await editorValue(page);
    const lowerStaff = (await page.locator('g#m1s2').boundingBox())!;
    await page.mouse.dblclick((await head('p1')).x, lowerStaff.y + lowerStaff.height + 12);
    await expect(box(page)).toBeFocused();
    const below = await centre(page, '#lyricsEntry');
    expect(Math.abs(below.x - (await head('p1')).x)).toBeLessThan(3);
    await page.keyboard.press('Escape');
    await expect(page.locator('g#p1')).toHaveClass(/highlighted/); // left selected, as after any entry
    expect(await editorValue(page)).toBe(written);

    // with a second verse on the staff, the line that is nearer decides
    await page.locator('g#sy2 text').dblclick();
    await page.keyboard.press('Enter');
    await page.keyboard.type('ste');
    await page.keyboard.press('Escape');
    await expect(page.locator('g#n2 g.syl')).toHaveText(['ri', 'ste']);
    await notationSettled(page);
    const secondText = (await page.locator('g#n2 g.verse').nth(1).locator('text').boundingBox())!;
    const second = secondText.y + secondText.height / 2;
    expect(second).toBeGreaterThan(line + 5);
    expect(below.y).toBeGreaterThan(second); // the space of the lower staff is further down
    await page.mouse.dblclick(n3.x, second + 2);
    await expect(box(page)).toHaveValue('');
    await page.keyboard.type('z');
    await page.keyboard.press('Escape');
    expect(await versesOf(page, 'n3')).toEqual([syl('e', 't'), syl('z', null, null, '2')]);
    await page.mouse.dblclick(n2.x + 40, line); // n3 again, on the first line: the syllable it has
    await expect(box(page)).toHaveValue('e');
    await page.keyboard.press('Escape');
    expect(music(await editorValue(page))).not.toBe(music(before));
  });

  test('3.13 On a staff with lyrics, one click on their line starts typing; a drag does not', async ({ page }) => {
    const before = await editorValue(page);
    const head = (id: string) => centre(page, 'g#' + id + ' .notehead');
    const panel = page.locator('#verovio-panel');
    const line = (await centre(page, 'g#sy3 text')).y;
    const [n4, n5, n7, p1] = [await head('n4'), await head('n5'), await head('n7'), await head('p1')];
    await page.mouse.click(n4.x, line);
    await expect(box(page)).toBeFocused();
    await expect(box(page)).toHaveValue('');
    expect(Math.abs((await centre(page, '#lyricsEntry')).x - n4.x)).toBeLessThan(3);
    await page.keyboard.type('x');
    // the next click takes the box on, writing the x
    await page.mouse.click(n7.x, line);
    await expect(box(page)).toBeFocused();
    await expect(box(page)).toHaveValue('');
    expect(await versesOf(page, 'n4')).toEqual([syl('x')]);
    await page.keyboard.press('Escape');
    await expect(box(page)).toBeHidden();
    await expect(page.locator('g#n4 g.syl')).toHaveText('x');
    await notationSettled(page);
    const written = await editorValue(page);

    // a press that moves is a drag, which selects, and opens nothing
    await page.mouse.move(n5.x, line);
    await page.mouse.down();
    await page.mouse.move(n5.x + 30, line + 4, { steps: 4 });
    await page.mouse.up();
    await expect(box(page)).toBeHidden();
    // nor does a click below the lower staff, which has no lyrics: there the pointer makes no offer either
    const lowerStaff = (await page.locator('g#m1s2').boundingBox())!;
    await page.mouse.move(p1.x, lowerStaff.y + lowerStaff.height + 12);
    await page.waitForTimeout(100);
    await expect(panel).not.toHaveClass(/lyricsEntryZone/);
    await page.mouse.click(p1.x, lowerStaff.y + lowerStaff.height + 12);
    await page.waitForTimeout(100);
    await expect(box(page)).toBeHidden();
    expect(await editorValue(page)).toBe(written);
    expect(written).not.toBe(before);
  });

  test('3.14 What is typed shows in the encoding at once, and is written when the box is left', async ({ page }) => {
    const before = await editorValue(page);
    const steps = await undoSteps(page);
    const idsIn = (id: string) =>
      page.evaluate((id) => {
        const xml = (document.querySelector('.CodeMirror') as any).CodeMirror.getValue();
        const host = new DOMParser().parseFromString(xml, 'application/xml').querySelector('[*|id="' + id + '"]')!;
        return Array.from(host.querySelectorAll('verse, syl'), (el) => el.getAttribute('xml:id'));
      }, id);

    // what the editor marks: the text of the syllable while the box is typed in, not its pair of tags
    const marked = () =>
      page.evaluate(() =>
        Array.from(document.querySelectorAll('.CodeMirror .CodeMirror-matchingtag'), (el) => el.textContent).join('')
      );

    // a syllable that is there: the encoding follows key by key, with no undo step and no new rendering
    await enterLyricsOn(page, 'sy3', 'e');
    await expect.poll(marked).toBe('e');
    await page.keyboard.type('x');
    expect(await editorValue(page)).toContain('<syl xml:id="sy3" wordpos="t">x</syl>');
    await page.keyboard.type('y');
    expect(await editorValue(page)).toContain('<syl xml:id="sy3" wordpos="t">xy</syl>');
    await expect.poll(marked).toBe('xy');
    // (for the time being the editor holds the one step that takes it back; the keys add no more)
    expect(await undoSteps(page)).toBe(steps + 1);
    await page.waitForTimeout(700); // longer than the editor waits before it has the notation rendered
    await expect(page.locator('g#sy3')).toHaveText('e');
    // an emptied box shows what leaving it would do; typed back, the encoding is what it was, to the letter
    await page.keyboard.press('Backspace');
    await page.keyboard.press('Backspace');
    expect(await versesOf(page, 'n3')).toEqual([]);
    await page.keyboard.type('e');
    expect(await editorValue(page)).toBe(before);
    expect(await undoSteps(page)).toBe(steps);
    await page.keyboard.press('Escape');
    expect(await editorValue(page)).toBe(before);
    expect(await undoSteps(page)).toBe(steps);
    await expect.poll(marked).toContain('<syl'); // the syllable is selected again, as an element
    const redoSteps = () =>
      page.evaluate(() => (document.querySelector('.CodeMirror') as any).CodeMirror.historySize().redo);
    expect(await redoSteps()).toBe(0);

    // a new syllable: its elements are there from the first letter, and keep their xml:ids when it is written
    await enterLyricsAt(page, 'n4');
    await page.keyboard.type('la');
    expect(await versesOf(page, 'n4')).toEqual([syl('la')]);
    const shown = await idsIn('n4');
    expect(shown).toHaveLength(2);
    await page.keyboard.type('-');
    expect(await versesOf(page, 'n4')).toEqual([syl('la', 'i', 'd')]);
    expect(await idsIn('n4')).toEqual(shown);
    expect(await undoSteps(page)).toBe(steps + 1);
    await expect(page.locator('g#n4 g.syl')).toHaveText('la');
    // typed and taken back again on the next note: no trace
    const written = await editorValue(page);
    await page.keyboard.type('zz');
    expect(await versesOf(page, 'n5')).toEqual([syl('zz', 't')]);
    await page.keyboard.press('Backspace');
    await page.keyboard.press('Backspace');
    expect(await editorValue(page)).toBe(written);
    await page.keyboard.press('Escape');
    expect(await editorValue(page)).toBe(written);
    expect(await undoSteps(page)).toBe(steps + 1);
    await undo(page);
    expect(music(await editorValue(page))).toBe(music(before));
  });

  test('3.15 The cursor of the encoding in a syllable shows its box, and what is typed there goes into it', async ({
    page,
  }) => {
    // puts the cursor of the editor, with the keyboard, behind the given text
    const cursorBehind = (text: string) =>
      page.evaluate((text) => {
        const editor = (document.querySelector('.CodeMirror') as any).CodeMirror;
        const found = editor.getSearchCursor(text);
        if (!found.findNext()) throw new Error(text + ' is not in the encoding.');
        editor.focus();
        editor.setCursor(found.to());
      }, text);
    const editorCursor = () =>
      page.evaluate(() => {
        const editor = (document.querySelector('.CodeMirror') as any).CodeMirror;
        const at = editor.getCursor();
        return { focused: editor.hasFocus(), behind: editor.getLine(at.line).slice(0, at.ch) };
      });

    await cursorBehind('wordpos="m">r');
    await expect(box(page)).toBeVisible();
    await expect(box(page)).toHaveValue('ri');
    await expect(box(page)).toHaveClass(/lyricsEntryShown/);
    await expect(pushTab(page)).toBeVisible(); // with its tabs: ri and e can move on to n4
    await expect(pullTab(page)).toBeHidden();
    expect((await editorCursor()).focused).toBe(true);
    // typed into the encoding, key by key into the box; the cursor of the editor stays where it types
    await page.keyboard.type('XY');
    await expect(box(page)).toHaveValue('rXYi');
    await expect(page.locator('g#sy2')).toHaveText('rXYi'); // rendered, as any edit of the encoding is
    await notationSettled(page);
    await expect(box(page)).toBeVisible();
    await expect(box(page)).toHaveValue('rXYi');
    const cursor = await editorCursor();
    expect(cursor.focused).toBe(true);
    expect(cursor.behind).toMatch(/>rXY$/);
    await page.keyboard.type('Z');
    await expect(box(page)).toHaveValue('rXYZi');

    // on to another syllable, and the box is there; on a note, it leaves
    await cursorBehind('wordpos="i">K');
    await expect(box(page)).toHaveValue('Ky');
    await cursorBehind('<note xml:id="n4"');
    await expect(box(page)).toBeHidden();
    // a click into the box takes the keyboard from the editor
    await cursorBehind('wordpos="t">e');
    await expect(box(page)).toHaveValue('e');
    await box(page).click();
    await expect(box(page)).toBeFocused();
    await page.keyboard.press('Escape');
    expect(await versesOf(page, 'n2')).toEqual([syl('rXYZi', 'm', 'd')]);
  });

  test('3.16 A character typed on a syllable that was clicked takes the place of its text', async ({ page }) => {
    const before = await editorValue(page);
    const steps = await undoSteps(page);
    // x is a shortcut of the notation, which would set the placement of the syllable: it is typed instead
    await page.locator('g#sy3 text').click();
    await expect(box(page)).not.toBeFocused();
    await page.keyboard.press('x');
    await expect(box(page)).toBeFocused();
    await expect(box(page)).toHaveValue('x');
    await expect(box(page)).not.toHaveClass(/lyricsEntryShown/);
    expect(await editorValue(page)).toContain('<syl xml:id="sy3" wordpos="t">x</syl>');
    expect(await editorValue(page)).not.toContain(' place=');
    // typing goes on behind it; a capital letter starts a text as well
    await page.keyboard.type('i');
    await expect(box(page)).toHaveValue('xi');
    await page.keyboard.press('Escape');
    expect(await versesOf(page, 'n3')).toEqual([syl('xi', 't')]);
    expect(await undoSteps(page)).toBe(steps + 1);
    await expect(page.locator('g#sy1')).toBeVisible();
    await notationSettled(page);
    await page.locator('g#sy1 text').click();
    await page.keyboard.press('Shift+S'); // the staccato of the notation
    await expect(box(page)).toHaveValue('S');
    await page.keyboard.press('Escape');
    expect(await versesOf(page, 'n1')).toEqual([syl('S', 'i', 'd')]);
    expect(await editorValue(page)).not.toContain('artic');
    await expect(page.locator('g#sy2')).toBeVisible();
    await notationSettled(page);

    // a hyphen begins no syllable and is the notation's, as is a key with a modifier; a syllable with markup
    // is not typed over
    const written = await editorValue(page);
    await page.locator('g#sy2 text').click();
    await expect(box(page)).toHaveValue('ri');
    await page.keyboard.press('Alt+ArrowLeft');
    await expect.poll(() => editorValue(page)).toMatch(/<syl xml:id="sy2"[^>]* ho="-/);
    await expect(box(page)).not.toBeFocused();
    await undo(page);
    await expect.poll(() => editorValue(page)).toBe(written);
    await notationSettled(page);
    await page.locator('g#sy10 text').click();
    await expect(box(page)).toHaveValue('Ah');
    await page.keyboard.press('q');
    await expect(box(page)).not.toBeFocused();
    await expect(box(page)).toHaveValue('Ah');
    await page.keyboard.press('Escape');
    expect(await editorValue(page)).toBe(written);
    expect(music(written)).not.toBe(music(before));
  });

  test('3.17 Return on a selected note that has lyrics starts typing over them', async ({ page }) => {
    const before = await editorValue(page);
    const selection = () => box(page).evaluate((el: HTMLInputElement) => [el.selectionStart, el.selectionEnd]);
    // a note with a syllable: the box takes the keyboard, with the text selected
    await page.locator('g#n1 .notehead').click();
    await page.keyboard.press('Enter');
    await expect(box(page)).toBeFocused();
    await expect(box(page)).toHaveValue('Ky');
    expect(await selection()).toEqual([0, 2]);
    await page.keyboard.press('Escape');
    await expect(box(page)).toBeHidden();
    // on to the next note with the arrow key of the notation, and again
    await page.locator('g#n1 .notehead').click();
    await page.keyboard.press('ArrowRight');
    await page.keyboard.press('Enter');
    await expect(box(page)).toBeFocused();
    await expect(box(page)).toHaveValue('ri');
    await page.keyboard.press('Escape');
    // a syllable given as an attribute of its note, and a box that is only shown
    await page.locator('g#n11 .notehead').click();
    await page.keyboard.press('Enter');
    await expect(box(page)).toHaveValue('la');
    await page.keyboard.press('Escape');
    await page.locator('g#sy3 text').click();
    await expect(box(page)).not.toBeFocused();
    await page.keyboard.press('Enter');
    await expect(box(page)).toBeFocused();
    await expect(box(page)).toHaveValue('e');
    expect(await selection()).toEqual([0, 1]);
    await page.keyboard.press('Escape');
    // a note without lyrics: nothing happens, and nothing has been written by all this
    await page.locator('g#n4 .notehead').click();
    await page.keyboard.press('Enter');
    await page.waitForTimeout(150);
    await expect(box(page)).toBeHidden();
    expect(await editorValue(page)).toBe(before);
  });

  test('3.18 The box is as wide as its text, whatever its letters, and stays on its syllable', async ({ page }) => {
    await enterLyricsOn(page, 'sy1', 'Ky');
    const rendered = await centre(page, 'g#sy1 text');
    // narrow letters, wide ones, and an empty box
    for (const word of ['i', 'fili', 'glimmer', 'Schwamm', 'mmmm', 'WAW', '']) {
      await box(page).fill(word);
      const measured = await box(page).evaluate((el: HTMLInputElement) => {
        const style = getComputedStyle(el);
        const ruler = document.createElement('canvas').getContext('2d')!;
        ruler.font = style.fontSize + ' ' + style.fontFamily;
        return {
          box: el.clientWidth,
          needed: el.scrollWidth,
          text: ruler.measureText(el.value).width,
          digit: ruler.measureText('0').width,
        };
      });
      const name = '"' + word + '"';
      expect(measured.needed, name + ' is not cut off').toBeLessThanOrEqual(measured.box);
      // the same air around every word: a narrow one does not cover its neighbours
      const air = measured.box - Math.max(measured.text, measured.digit);
      expect(air, name + ' has air').toBeGreaterThan(0.6 * measured.digit - 1.5);
      expect(air, name + ' has no more air than that').toBeLessThan(0.6 * measured.digit + 1.5);
      const placed = await centre(page, '#lyricsEntry');
      expect(Math.abs(placed.x - rendered.x), name + ' is centred').toBeLessThan(2);
    }
  });

  // A hand holds the button for some 100 ms; a test's click releases it within 1 or 2. Writing at the
  // press has the notation drawn anew before the release, and a browser sends no click then.
  test('3.19 While typing, a click on the lyric line that takes its time moves the box; a drag from there ends the entry', async ({
    page,
  }) => {
    const before = await editorValue(page);
    const head = (id: string) => centre(page, 'g#' + id + ' .notehead');
    const line = (await centre(page, 'g#sy3 text')).y;
    const [n4, n7] = [await head('n4'), await head('n7')];
    await page.mouse.click(n4.x, line, { delay: 100 });
    await expect(box(page)).toBeFocused();
    await expect(box(page)).toHaveValue('');
    // with nothing typed, the box goes on and nothing is written
    await page.mouse.click(n7.x, line, { delay: 100 });
    await expect(box(page)).toBeFocused();
    expect(Math.abs((await centre(page, '#lyricsEntry')).x - n7.x)).toBeLessThan(3);
    expect(await editorValue(page)).toBe(before);
    await page.mouse.click(n4.x, line, { delay: 100 });
    await expect(box(page)).toBeFocused();
    await page.keyboard.type('x');

    // with something typed: while the button is down the box stays, and nothing is drawn anew
    await page.mouse.move(n7.x, line);
    await page.evaluate(() => ((window as any).renderedAtPress = document.querySelector('#verovio-panel svg')));
    await page.mouse.down();
    await page.waitForTimeout(100);
    await expect(box(page)).toBeVisible();
    await expect(box(page)).toHaveValue('x');
    const sameRendering = () => (window as any).renderedAtPress === document.querySelector('#verovio-panel svg');
    expect(await page.evaluate(sameRendering)).toBe(true);
    // released, the x is written and the box is below the other note
    await page.mouse.up();
    await expect(box(page)).toBeFocused();
    await expect(box(page)).toHaveValue('');
    expect(await versesOf(page, 'n4')).toEqual([syl('x')]);
    await expect(page.locator('g#n4 g.syl')).toHaveText('x'); // drawn anew
    await notationSettled(page);
    await expect(box(page)).toBeFocused();
    expect(Math.abs((await centre(page, '#lyricsEntry')).x - (await head('n7')).x)).toBeLessThan(3);

    // a press there that moves is a drag: it writes what is typed and ends the entry, and opens nothing
    await page.keyboard.type('y');
    const n5 = await head('n5');
    await page.mouse.move(n5.x, line);
    await page.mouse.down();
    await page.waitForTimeout(100);
    await expect(box(page)).toBeVisible();
    await expect(box(page)).toHaveValue('y');
    await page.mouse.move(n5.x + 30, line + 4, { steps: 4 });
    await expect(box(page)).toBeHidden();
    await page.mouse.up();
    await expect(page.locator('g#n7 g.syl')).toHaveText('y');
    await expect(box(page)).toBeHidden();
    expect(await versesOf(page, 'n7')).toEqual([syl('y')]);
    expect(await versesOf(page, 'n5')).toEqual([]);
  });
});
