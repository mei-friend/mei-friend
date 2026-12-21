import { test, expect, Page } from '@playwright/test';
import { readFileSync } from 'fs';
import { join } from 'path';
import { setupPage, openLocalMei, waitForNotation, currentPage, pageCount } from './setup';

/**
 * Tests for lyrics as plain text: the part of the lyrics core that reads a
 * lyric line out as text and writes a text back to it (app/static/lib/lyrics.js),
 * called in the browser on parsed fixtures where nothing is written (1) and on
 * the encoding loaded in the app where it is (2), and the Lyrics tab of the MEI
 * toolbox, whose text field is compared with the encoding as either changes (3).
 * Fixtures: lyrics.mei and lyrics-slurs.mei, see their annot for what the lines hold.
 */

const lyricsMei = readFileSync(join(__dirname, 'fixtures', 'lyrics.mei'), 'utf-8');
const slursMei = readFileSync(join(__dirname, 'fixtures', 'lyrics-slurs.mei'), 'utf-8');
// the same with the slur of m3 drawn on by a note, so that it reaches a note that carries a syllable (c3)
const slursUnderMei = slursMei
  .replace('<note xml:id="c2" dur="4" oct="4" pname="a" slur="t1"/>', '<note xml:id="c2" dur="4" oct="4" pname="a" slur="m1"/>')
  .replace('<note xml:id="c3" dur="4" oct="4" pname="b">', '<note xml:id="c3" dur="4" oct="4" pname="b" slur="t1">');

// the lines of the fixtures as text
const lyricsText = 'Ky-ri-e * * * * *\n{Ah} la {glo ria}';
const slursTextPerSlur = 'A-men la * la__ Glo-ri-a Do *\nmi-ne';
const slursTextPerNote = 'A---men la * la__ Glo--ri-a Do *\nmi-ne';

type Options = { perSlur?: boolean; endId?: string; skipTied?: boolean; clearRest?: boolean };
type SylState = { n: string; text: string; wordpos: string | null; con: string | null };

// makes the lyrics module served by the app, and the app's main module with its
// viewer and editor, available to the calls below; their URLs follow that of main.js
async function provideModules(page: Page) {
  await page.evaluate(() => {
    (window as any).lyricsModules = async () => {
      const main = document.querySelector('script[type="module"][src*="lib/main.js"]') as HTMLScriptElement;
      return {
        main: await import(main.src),
        lyrics: await import(main.src.replace(/main\.js.*$/, 'lyrics.js')),
        hyphenation: await import(main.src.replace(/main\.js.*$/, 'hyphenation.js')),
      };
    };
  });
}

async function parse(page: Page, text: string, options: { positions?: boolean } = {}) {
  return page.evaluate(
    async ({ text, options }) => (await (window as any).lyricsModules()).lyrics.parseLyricsText(text, options),
    { text, options }
  );
}

// the ids of the hosts of a fixture that take a syllable, from a host on
async function slots(page: Page, xml: string, hostId: string, n = '1', options: Options = {}): Promise<string[]> {
  return page.evaluate(
    async ({ xml, hostId, n, options }) => {
      const { lyrics } = await (window as any).lyricsModules();
      const doc = new DOMParser().parseFromString(xml, 'application/xml');
      return lyrics.lyricSlots(doc, hostId, n, options).slots.map((slot: any) => slot.host.getAttribute('xml:id'));
    },
    { xml, hostId, n, options }
  );
}

// a line of a fixture read out as text
async function toText(page: Page, xml: string, hostId: string, n = '1', options: Options = {}) {
  return page.evaluate(
    async ({ xml, hostId, n, options }) => {
      const { lyrics } = await (window as any).lyricsModules();
      const doc = new DOMParser().parseFromString(xml, 'application/xml');
      return lyrics.lyricsToText(doc, hostId, n, options);
    },
    { xml, hostId, n, options }
  );
}

// what writing a text to a line of a fixture would do; the fixture itself must come out as it went in
async function plan(page: Page, xml: string, hostId: string, text: string, options: Options = {}, n = '1') {
  return page.evaluate(
    async ({ xml, hostId, n, text, options }) => {
      const { lyrics } = await (window as any).lyricsModules();
      const doc = new DOMParser().parseFromString(xml, 'application/xml');
      const before = new XMLSerializer().serializeToString(doc);
      const planned = lyrics.planLyrics(doc, hostId, n, lyrics.parseLyricsText(text), options);
      return { ...planned, untouched: new XMLSerializer().serializeToString(doc) === before };
    },
    { xml, hostId, n, text, options }
  );
}

// which note each token of a text belongs to, on a fixture
async function links(page: Page, xml: string, hostId: string, options: Options = {}, n = '1') {
  return page.evaluate(
    async ({ xml, hostId, n, options }) => {
      const { lyrics } = await (window as any).lyricsModules();
      const doc = new DOMParser().parseFromString(xml, 'application/xml');
      return lyrics.lyricsLinks(doc, hostId, n, options) as { hostId: string; sylId: string; ids: string[] }[];
    },
    { xml, hostId, n, options }
  );
}

// the line of the encoding in the editor, read out as text
async function readFromEditor(page: Page, hostId: string, options: Options = {}, n = '1') {
  return page.evaluate(
    async ({ hostId, n, options }) => {
      const { main, lyrics } = await (window as any).lyricsModules();
      const doc = new DOMParser().parseFromString(main.cm.getValue(), 'application/xml');
      return lyrics.lyricsToText(doc, hostId, n, options);
    },
    { hostId, n, options }
  );
}

// writes a text to the encoding in the editor
async function apply(page: Page, hostId: string, text: string, options: Options = {}, n = '1') {
  return page.evaluate(
    async ({ hostId, n, text, options }) => {
      const { main, lyrics } = await (window as any).lyricsModules();
      return lyrics.applyLyrics(main.v, main.cm, hostId, n, lyrics.parseLyricsText(text), options);
    },
    { hostId, n, text, options }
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

const syl = (text: string, wordpos: string | null = null, con: string | null = null, n = '1'): SylState => ({
  n,
  text,
  wordpos,
  con,
});

// the actions of a plan, host by host
const actions = (planned: { entries: { hostId: string; action: string }[] }) =>
  Object.fromEntries(planned.entries.map((entry) => [entry.hostId, entry.action]));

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

test.beforeEach(async ({ page }) => {
  await setupPage(page);
  await provideModules(page);
});

test.describe('1 A lyric line as text', () => {
  test('1.1 An asterisk is a note without a syllable, and braces hold a syllable that stays', async ({ page }) => {
    const s = (text: string, connector = 'none') => ({ text, connector });
    const kept = (text: string, connector = 'none') => ({ text, connector, protected: true });
    const skip = { skip: true };
    // unlike an underscore, an asterisk leaves the syllable before it as it is
    expect(await parse(page, 'a * b')).toEqual([s('a'), skip, s('b')]);
    expect(await parse(page, 'a _ b')).toEqual([s('a', 'extender'), s('b')]);
    expect(await parse(page, 'a__ b')).toEqual([s('a', 'extender'), skip, s('b')]);
    expect(await parse(page, 'a* *b glo- * ri-a')).toEqual([
      s('a'),
      skip,
      skip,
      s('b'),
      s('glo', 'hyphen'),
      skip,
      s('ri', 'hyphen'),
      s('a'),
    ]);
    // braces: spaces belong to the syllable, a connector follows the closing brace
    expect(await parse(page, '{glo ria} x {Al}-le {e}_ _ {}')).toEqual([
      kept('glo ria'),
      s('x'),
      kept('Al', 'hyphen'),
      s('le'),
      kept('e', 'extender'),
      skip,
      kept(''),
    ]);
    expect(await parse(page, '{a\\}b}')).toEqual([kept('a}b')]);
    // on request, every token says where in the text it begins and ends: a syllable with its connector
    expect(await parse(page, 'Ky-ri-e_ _\n\\-x {a b}- * --', { positions: true })).toEqual([
      { text: 'Ky', connector: 'hyphen', at: 0, to: 3 },
      { text: 'ri', connector: 'hyphen', at: 3, to: 6 },
      { text: 'e', connector: 'extender', at: 6, to: 8 },
      { skip: true, at: 9, to: 10 },
      { text: '-x', connector: 'none', at: 11, to: 14 },
      { text: 'a b', connector: 'hyphen', protected: true, at: 15, to: 21 },
      { skip: true, at: 22, to: 23 },
      { skip: true, at: 24, to: 25 },
      { skip: true, at: 25, to: 26 },
    ]);
    // literal characters; a brace that is not closed, or not at the start of a syllable, is text
    expect(await parse(page, 'a\\*b \\{c} x{y} {ab')).toEqual([s('a*b'), s('{c}'), s('x{y}'), s('{ab')]);
  });

  test('1.2 The notes that take a syllable: ties, grace notes, and one syllable per slur', async ({ page }) => {
    // every note, but for the grace note
    const perNote = ['a1', 'a2', 'a3', 'a4', 'b1', 'b2', 'b3', 'b4', 'c1', 'c2', 'c3', 'c4', 'd1', 'd2', 'd3', 'd4'];
    expect(await slots(page, slursMei, 'a1')).toEqual(perNote);
    // a slur takes one syllable, on its first note that is not a grace note; the slur without
    // start and end note is not read
    const perSlur = ['a1', 'a4', 'b1', 'b2', 'b3', 'b4', 'c1', 'c3', 'c4', 'd1', 'd2', 'd3', 'd4'];
    expect(await slots(page, slursMei, 'a1', '1', { perSlur: true })).toEqual(perSlur);
    expect(await slots(page, slursMei, 'a1', '2', { perSlur: true })).toEqual(perSlur);
    // a note that a slur reaches, but that carries a syllable, is there to be read out; in verse 2
    // it carries nothing
    expect(await slots(page, slursUnderMei, 'a1', '1', { perSlur: true })).toEqual(perSlur);
    expect(await slots(page, slursUnderMei, 'a1', '2', { perSlur: true })).toEqual(perSlur.filter((id) => id !== 'c3'));
    // the start note always takes a syllable, also under a slur; an end note ends the stretch
    expect(await slots(page, slursMei, 'a2', '1', { perSlur: true, endId: 'b2' })).toEqual(['a2', 'a4', 'b1', 'b2']);
    // the other fixture: notes that continue a tie and the grace note are passed over
    expect(await slots(page, lyricsMei, 'n1')).toEqual(
      ['n1', 'n2', 'n3', 'n4', 'n5', 'c1', 'n7', 'n8', 'n10', 'n11', 'n12', 'n13', 'n14']
    );
  });

  test('1.3 A line is read out as text, with a new line after a rest', async ({ page }) => {
    expect(await toText(page, slursMei, 'a1', '1', { perSlur: true })).toEqual({
      text: slursTextPerSlur,
      reason: '',
      slots: 13,
      syllables: 10,
      protected: 0,
      startId: 'a1',
      endId: 'd4',
      slursNotRead: 1,
    });
    expect(await toText(page, slursMei, 'a1')).toMatchObject({ text: slursTextPerNote, slots: 16, syllables: 10 });
    expect(await toText(page, slursMei, 'a1', '2', { perSlur: true })).toMatchObject({ text: 'O', syllables: 1 });
    // a stretch, and one that begins in the middle of a word
    expect(await toText(page, slursMei, 'b1', '1', { endId: 'b4' })).toMatchObject({ text: 'la * la_', endId: 'b4' });
    expect(await toText(page, slursMei, 'c3', '1', { perSlur: true })).toMatchObject({ text: 'ri-a Do *\nmi-ne' });
    // markup and an elision are written in braces; the syllable in @syl is plain text
    expect(await toText(page, lyricsMei, 'n1')).toMatchObject({
      text: lyricsText,
      slots: 13,
      syllables: 6,
      protected: 2,
      endId: 'n14',
    });
    expect(await toText(page, lyricsMei, 'nothing')).toMatchObject({ text: '', reason: 'noHost' });
  });

  test('1.4 A text that was read out finds every syllable where it is', async ({ page }) => {
    for (const [xml, text, options] of [
      [slursMei, slursTextPerSlur, { perSlur: true }],
      [slursMei, slursTextPerNote, {}],
      [slursMei, slursTextPerSlur, { perSlur: true, endId: 'd4' }],
      [lyricsMei, lyricsText, { endId: 'n14' }],
    ] as [string, string, Options][]) {
      const planned = await plan(page, xml, xml === slursMei ? 'a1' : 'n1', text, options);
      expect(planned).toMatchObject({ ok: true, problems: 0, surplus: [], untouched: true });
      expect(planned.counts).toMatchObject({ added: 0, changed: 0, removed: 0, extendersAdded: 0, extendersDropped: 0 });
      expect(planned.entries.map((entry) => entry.action).filter((a) => !['unchanged', 'keep', 'empty'].includes(a))).toEqual(
        []
      );
    }
    // an extender directly before the next syllable is one underscore, and holds no note
    const extended = slursMei.replace('<syl xml:id="sa4" wordpos="t">', '<syl xml:id="sa4" wordpos="t" con="u">');
    for (const [text, options] of [
      [slursTextPerSlur.replace('A-men', 'A-men_'), { perSlur: true }],
      [slursTextPerNote.replace('A---men', 'A---men_'), {}],
    ] as [string, Options][]) {
      expect((await toText(page, extended, 'a1', '1', options)).text).toBe(text);
      expect(await plan(page, extended, 'a1', text, options)).toMatchObject({ ok: true, problems: 0, untouched: true });
    }
    // the same text with two underscores for each note without a syllable would add extenders
    const planned = await plan(page, slursMei, 'a1', slursTextPerSlur.replace(/ \*/g, '__'), { perSlur: true });
    expect(planned.counts).toMatchObject({ changed: 2, extendersAdded: 2 });
    expect(actions(planned)).toMatchObject({ b1: 'change', d1: 'change', b3: 'unchanged' });
  });

  test('1.5 A plan tells what would be added, changed and removed', async ({ page }) => {
    // without an end, the text reaches as far as it is long; what follows it stays
    let planned = await plan(page, slursMei, 'a1', 'A-men lu-ja', { perSlur: true });
    expect(planned).toMatchObject({ ok: true, syllables: 4, following: 7, lastHostId: 'b2', endHostId: 'd4', untouched: true });
    expect(planned.entries).toEqual([
      { hostId: 'a1', element: 'note', measure: '1', action: 'unchanged', from: { text: 'A', connector: 'hyphen' }, to: { text: 'A', connector: 'hyphen' } },
      { hostId: 'a4', element: 'note', measure: '1', action: 'unchanged', from: { text: 'men', connector: 'none' }, to: { text: 'men', connector: 'none' } },
      { hostId: 'b1', element: 'note', measure: '2', action: 'change', from: { text: 'la', connector: 'none' }, to: { text: 'lu', connector: 'hyphen' } },
      { hostId: 'b2', element: 'note', measure: '2', action: 'add', from: null, to: { text: 'ja', connector: 'none' } },
    ]);
    expect(planned.counts).toMatchObject({ unchanged: 2, added: 1, changed: 1, removed: 0 });
    // a note that the text leaves without a syllable loses the one it has
    planned = await plan(page, slursMei, 'b1', 'la la * *');
    expect(actions(planned)).toEqual({ b1: 'unchanged', b2: 'add', b3: 'remove', b4: 'empty' });
    expect(planned.counts).toMatchObject({ added: 1, removed: 1, extendersDropped: 1 });
    // with an end, the notes that the text does not reach lose theirs as well
    planned = await plan(page, slursMei, 'c1', 'Glo', { perSlur: true, endId: 'c4' });
    expect(actions(planned)).toEqual({ c1: 'change', c3: 'remove', c4: 'remove' });
    expect(planned).toMatchObject({ ok: true, following: 0 });
    // so they do where the text is said to be all there is, to the end of the line
    planned = await plan(page, slursMei, 'c4', 'a', { perSlur: true, clearRest: true });
    expect(actions(planned)).toEqual({ c4: 'unchanged', d1: 'remove', d2: 'empty', d3: 'remove', d4: 'remove' });
    expect(planned).toMatchObject({ ok: true, following: 0 });
    // an end that is not on the line
    expect(await plan(page, slursMei, 'c1', 'Glo', { endId: 'a1' })).toMatchObject({ ok: false, reason: 'noEnd' });
  });

  test('1.8 With one syllable per slur, a note under a slur takes none, also where it has one', async ({ page }) => {
    // read out, the syllable under the slur is in the text, with the option and without it
    expect(await toText(page, slursUnderMei, 'a1', '1', { perSlur: true })).toMatchObject({ text: slursTextPerSlur, slots: 13 });
    expect(await toText(page, slursUnderMei, 'a1')).toMatchObject({ text: slursTextPerNote, slots: 16 });
    // note by note, the text that was read out is what the encoding has
    let planned = await plan(page, slursUnderMei, 'a1', slursTextPerNote, { endId: 'd4' });
    expect(planned.counts).toMatchObject({ added: 0, changed: 0, removed: 0, underSlur: 0 });
    // one syllable per slur: the note under the slur loses its syllable, and what follows moves on by a note
    planned = await plan(page, slursUnderMei, 'a1', slursTextPerSlur, { perSlur: true, endId: 'd4' });
    expect(planned).toMatchObject({ ok: true, untouched: true });
    expect(actions(planned)).toEqual({
      a1: 'unchanged',
      a4: 'unchanged',
      b1: 'unchanged',
      b2: 'empty',
      b3: 'unchanged',
      b4: 'empty',
      c1: 'unchanged',
      c3: 'remove',
      c4: 'change',
      d1: 'change',
      d2: 'add',
      d3: 'remove',
      d4: 'change',
    });
    expect(planned.entries.find((entry) => entry.hostId === 'c3')).toMatchObject({ under: true, to: null });
    expect(planned.entries.find((entry) => entry.hostId === 'c4')).toMatchObject({ to: { text: 'ri', connector: 'hyphen' } });
    expect(planned.counts).toMatchObject({ added: 1, changed: 3, removed: 2, underSlur: 1 });
    expect(planned.surplus).toEqual([{ text: 'ne', connector: 'none' }]);
    // without an end, nothing after the last syllable of the text is touched, under a slur or not
    planned = await plan(page, slursUnderMei, 'c1', 'Glo', { perSlur: true });
    expect(actions(planned)).toEqual({ c1: 'change' });
    expect(planned).toMatchObject({ following: 5, lastHostId: 'c1' });
  });

  test('1.9 Every token of a text has its note, and the notes that sound its syllable go with it', async ({ page }) => {
    // one syllable per slur: the tokens of 'A-men la * la__ Glo-ri-a Do * / mi-ne', one after the other
    const perSlur = await links(page, slursMei, 'a1', { perSlur: true });
    expect(perSlur.map((link) => link.hostId)).toEqual(
      ['a1', 'a4', 'b1', 'b2', 'b3', 'b4', 'c1', 'c3', 'c4', 'd1', 'd2', 'd3', 'd4'] // as slots() has them
    );
    expect(perSlur.map((link) => link.sylId)).toEqual(
      ['sa1', 'sa4', 'sb1', '', 'sb3', '', 'sc1', 'sc3', 'sc4', 'sd1', '', 'sd3', 'sd4'] // none: the note itself
    );
    // the notes under a slur go with the note the slur begins at, with all that is in them (the second verse, too)
    expect(perSlur[0].ids).toEqual(expect.arrayContaining(['a1', 'sa1', 'sa1b', 'a2', 'a3']));
    expect(perSlur[0].ids).not.toContain('a4');
    expect(perSlur[6].ids).toEqual(expect.arrayContaining(['c1', 'sc1', 'c2']));
    // a grace note goes with its main note
    expect(perSlur[9].ids).toEqual(expect.arrayContaining(['g1', 'd1', 'sd1']));
    // no note is listed twice, and rests not at all
    const all = perSlur.flatMap((link) => link.ids);
    expect(new Set(all).size).toBe(all.length);
    expect(all).not.toContain('r1');
    // every note its own syllable: each note stands for itself, the grace note still goes with its main note
    const perNote = await links(page, slursMei, 'a1');
    expect(perNote).toHaveLength(16);
    expect(perNote[0].ids).not.toContain('a2');
    expect(perNote[12].ids).toEqual(expect.arrayContaining(['g1', 'd1']));
    // a note under a slur that carries a syllable takes no token with one syllable per slur: it goes
    // with the note before it
    const under = await links(page, slursUnderMei, 'a1', { perSlur: true });
    expect(under.map((link) => link.hostId)).toEqual(['a1', 'a4', 'b1', 'b2', 'b3', 'b4', 'c1', 'c4', 'd1', 'd2', 'd3', 'd4']);
    expect(under[6].ids).toEqual(expect.arrayContaining(['c1', 'c2', 'c3', 'sc3']));
    // without a start note there is nothing
    expect(await links(page, slursMei, 'nothing')).toEqual([]);
  });

  test('1.6 Syllables without a note are left over, and none is planned past the end', async ({ page }) => {
    let planned = await plan(page, slursMei, 'd3', 'mi-ne-ra-lis__ est');
    expect(planned).toMatchObject({ ok: true, syllables: 5, slots: 2, used: 2 });
    expect(planned.surplus).toEqual([
      { text: 'ra', connector: 'hyphen' },
      { text: 'lis', connector: 'extender' },
      { text: 'est', connector: 'none' },
    ]);
    expect(actions(planned)).toEqual({ d3: 'unchanged', d4: 'change' });
    // nor past the end of a stretch
    planned = await plan(page, slursMei, 'a1', 'A-men a-men', { perSlur: true, endId: 'a4' });
    expect(planned.surplus).toEqual([
      { text: 'a', connector: 'hyphen' },
      { text: 'men', connector: 'none' },
    ]);
    expect(actions(planned)).toEqual({ a1: 'unchanged', a4: 'unchanged' });
  });

  test('1.7 A syllable in braces has to stay as it is, on its note', async ({ page }) => {
    // in place
    let planned = await plan(page, lyricsMei, 'n8', '*\n{Ah} li {glo ria} a');
    expect(planned).toMatchObject({ ok: true, problems: 0 });
    expect(actions(planned)).toEqual({ n8: 'empty', n10: 'keep', n11: 'change', n12: 'keep', n13: 'add' });
    // the text would put another syllable on its note, or none
    planned = await plan(page, lyricsMei, 'n8', 'a b');
    expect(planned).toMatchObject({ ok: false, problems: 1 });
    expect(actions(planned)).toEqual({ n8: 'add', n10: 'protected' });
    expect(actions(await plan(page, lyricsMei, 'n10', '*'))).toEqual({ n10: 'protected' });
    // moved to another note, or changed
    planned = await plan(page, lyricsMei, 'n8', '{Ah} *');
    expect(planned).toMatchObject({ ok: false, problems: 2 });
    expect(actions(planned)).toEqual({ n8: 'misplaced', n10: 'protected' });
    expect(actions(await plan(page, lyricsMei, 'n10', '{Oh}'))).toEqual({ n10: 'misplaced' });
    expect(actions(await plan(page, lyricsMei, 'n10', '{Ah}-'))).toEqual({ n10: 'misplaced' });
    // braces around a syllable that is plain text
    expect(actions(await plan(page, lyricsMei, 'n1', '{Ky}-'))).toEqual({ n1: 'misplaced' });
  });
});

test.describe('2 Writing a text to the encoding', () => {
  test('2.1 A text read out and written back unchanged leaves the encoding as it is', async ({ page }) => {
    for (const [name, xml, hostId, options] of [
      ['lyrics-slurs.mei', slursMei, 'a1', { perSlur: true }],
      ['lyrics-slurs.mei', slursMei, 'a1', { perSlur: false }],
      ['lyrics.mei', lyricsMei, 'n1', { perSlur: true }],
    ] as [string, string, string, Options][]) {
      await openLocalMei(page, name, xml);
      await expect(page.locator('g#' + hostId)).toBeVisible();
      await notationSettled(page);
      const before = await editorValue(page);
      const steps = await undoSteps(page);
      const read = await readFromEditor(page, hostId, options);
      expect(read.syllables).toBeGreaterThan(0);
      // as the Lyrics tab does: once to the end of the text, once for the whole stretch that was read
      for (const stretch of [options, { ...options, endId: read.endId }]) {
        expect(await apply(page, hostId, read.text, stretch)).toMatchObject({ ok: true, changed: false, written: 0 });
        expect(await editorValue(page)).toBe(before);
        expect(await undoSteps(page)).toBe(steps);
      }
    }
  });

  test('2.2 The same holds for the encoding that the app opens with', async ({ page }) => {
    await notationSettled(page);
    // the first note of the encoding that carries a syllable
    const hostId = await page.evaluate(() => {
      const xml = (document.querySelector('.CodeMirror') as any).CodeMirror.getValue();
      const doc = new DOMParser().parseFromString(xml, 'application/xml');
      return doc.querySelector('verse')?.closest('note, chord')?.getAttribute('xml:id') || '';
    });
    expect(hostId).not.toBe('');
    const before = await editorValue(page);
    const steps = await undoSteps(page);
    for (const perSlur of [true, false]) {
      const read = await readFromEditor(page, hostId, { perSlur });
      expect(read.syllables).toBeGreaterThan(50);
      const applied = await apply(page, hostId, read.text, { perSlur, endId: read.endId });
      expect(applied).toMatchObject({ ok: true, changed: false, written: 0 });
      expect(applied.plan.counts).toMatchObject({ added: 0, changed: 0, removed: 0, extendersAdded: 0 });
      expect(await editorValue(page)).toBe(before);
      expect(await undoSteps(page)).toBe(steps);
    }
  });

  test('2.6 A whole verse written anew is one step, too, and undone completely', async ({ page }) => {
    await notationSettled(page);
    const hostId = await page.evaluate(() => {
      const xml = (document.querySelector('.CodeMirror') as any).CodeMirror.getValue();
      const doc = new DOMParser().parseFromString(xml, 'application/xml');
      return doc.querySelector('verse')?.closest('note, chord')?.getAttribute('xml:id') || '';
    });
    const read = await readFromEditor(page, hostId, { perSlur: true });
    const before = await editorValue(page);
    const steps = await undoSteps(page);
    // one word more at the start moves every syllable on by a note: more changes than the undo history has entries
    const applied = await apply(page, hostId, 'Oh ' + read.text, { perSlur: true, endId: read.endId });
    expect(applied).toMatchObject({ ok: true, changed: true });
    expect(applied.written).toBeGreaterThan(100);
    expect(applied.plan.surplus.length).toBe(1);
    expect(await undoSteps(page)).toBe(steps + 1);
    expect((await readFromEditor(page, hostId, { perSlur: true })).text.startsWith('Oh ')).toBe(true);
    await undo(page);
    expect(await editorValue(page)).toBe(before);
    expect(await undoSteps(page)).toBe(steps);
  });

  test('2.3 Changes are written in one step, and only where the text differs', async ({ page }) => {
    await openLocalMei(page, 'lyrics-slurs.mei', slursMei);
    await expect(page.locator('g#a1')).toBeVisible();
    await notationSettled(page);
    const before = await editorValue(page);
    const steps = await undoSteps(page);
    // 'la *' becomes 'lu-ja', the extender of the second 'la' goes, 'Do' moves on by a note
    const text = 'A-men lu-ja la * Glo-ri-a * Do\nmi-ne';
    const applied = await apply(page, 'a1', text, { perSlur: true, endId: 'd4' });
    expect(applied).toMatchObject({ ok: true, changed: true, written: 5 });
    expect(applied.plan.counts).toMatchObject({ unchanged: 7, added: 2, changed: 2, removed: 1, extendersDropped: 1 });
    expect(await versesOf(page, 'b1')).toEqual([syl('lu', 'i', 'd')]);
    expect(await versesOf(page, 'b2')).toEqual([syl('ja', 't')]);
    expect(await versesOf(page, 'b3')).toEqual([syl('la')]);
    expect(await versesOf(page, 'd1')).toEqual([]);
    expect(await versesOf(page, 'd2')).toEqual([syl('Do')]);
    // the other verse of the first note, and the syllables that stayed, are as they were
    expect(await versesOf(page, 'a1')).toEqual([syl('A', 'i', 'd'), syl('O', null, null, '2')]);
    expect(await editorValue(page)).toContain('<syl xml:id="sa4" wordpos="t">men</syl>');
    await expect(page.locator('g#b2 g.syl')).toHaveText('ja');
    // read out again, the line is the text
    expect((await readFromEditor(page, 'a1', { perSlur: true })).text).toBe(text);
    expect(await undoSteps(page)).toBe(steps + 1);
    await undo(page);
    expect(await editorValue(page)).toBe(before);
  });

  test('2.4 Syllables without a note are dropped, the others are written', async ({ page }) => {
    await openLocalMei(page, 'lyrics-slurs.mei', slursMei);
    await expect(page.locator('g#a1')).toBeVisible();
    await notationSettled(page);
    const applied = await apply(page, 'd3', 'mi-ne-ra-lis');
    expect(applied).toMatchObject({ ok: true, changed: true, written: 1 });
    expect(applied.plan.surplus).toEqual([
      { text: 'ra', connector: 'hyphen' },
      { text: 'lis', connector: 'none' },
    ]);
    expect(await versesOf(page, 'd3')).toEqual([syl('mi', 'i', 'd')]);
    expect(await versesOf(page, 'd4')).toEqual([syl('ne', 'm', 'd')]);
  });

  test('2.5 Nothing is written while a syllable in braces is in the way', async ({ page }) => {
    await openLocalMei(page, 'lyrics.mei', lyricsMei);
    await expect(page.locator('g#sy1')).toBeVisible();
    await notationSettled(page);
    const before = await editorValue(page);
    const steps = await undoSteps(page);
    // one syllable more before the marked-up one would move everything after it
    const applied = await apply(page, 'n1', 'Ky-ri-e e * * * *\nlei {Ah} la {glo ria}', { endId: 'n14' });
    expect(applied).toMatchObject({ ok: false, changed: false, reason: 'problems', written: 0 });
    expect(applied.plan.problems).toBeGreaterThan(0);
    expect(await editorValue(page)).toBe(before);
    expect(await undoSteps(page)).toBe(steps);
    // around them, the text can change
    expect(await apply(page, 'n1', 'Ky-ri-e e-lei-son * *\n{Ah} li {glo ria} a', { endId: 'n14' })).toMatchObject({
      ok: true,
      written: 5,
    });
    expect(await versesOf(page, 'n10')).toEqual([syl('Ah')]);
    expect(await versesOf(page, 'n12')).toEqual([syl('glo', null, 'b'), syl('ria')]);
    expect(await versesOf(page, 'n11')).toEqual([syl('li')]);
    expect(await versesOf(page, 'n13')).toEqual([syl('a')]);
    expect(await editorValue(page)).toContain('<rend xml:id="rd10" fontstyle="italic">Ah</rend>');
  });
});

test.describe('3 The Lyrics tab of the MEI toolbox', () => {
  const pane = (page: Page) => page.locator('.mtPane[data-tab="lyrics"]');
  const textField = (page: Page) => page.locator('#mtLyricsText');
  const scope = (page: Page) => page.locator('#mtLyricsScope');
  const state = (page: Page) => page.locator('#mtLyricsState');
  const count = (page: Page) => page.locator('#mtLyricsCount');
  const tab = (page: Page) => page.locator('.mtTab[data-tab="lyrics"]');
  const applyButton = (page: Page) => page.locator('#mtLyricsApply');
  const reloadButton = (page: Page) => page.locator('#mtLyricsReload');
  const results = (page: Page) => pane(page).locator('.mtList');
  const summary = (page: Page) => pane(page).locator('.mtRunSummary');

  async function openTab(page: Page) {
    if (!(await page.locator('#meiToolbox').isVisible())) await page.locator('#showMeiToolboxButton').click();
    // the tab may be in the overflow menu of the tab row
    await page.evaluate(() => (document.querySelector('.mtTab[data-tab="lyrics"]') as HTMLElement).click());
    await expect(pane(page)).toBeVisible();
  }

  // selects a note in the notation and takes it as the start note
  async function startAt(page: Page, id: string) {
    await page.locator('g#' + id + ' .notehead').first().click();
    await page.locator('#mtLyricsSetStart').click();
  }

  // changes a syllable of the encoding as lyrics entry in the notation would
  async function setSyllable(page: Page, hostId: string, text: string, connector = 'none') {
    return page.evaluate(
      async ({ hostId, text, connector }) => {
        const { main, lyrics } = await (window as any).lyricsModules();
        return lyrics.setSyllable(main.v, main.cm, hostId, '1', text, connector);
      },
      { hostId, text, connector }
    );
  }

  test.beforeEach(async ({ page }) => {
    await page.evaluate(() => {
      window.localStorage.removeItem('mf-meiToolboxLyricsPerSlur');
      window.localStorage.removeItem('mf-meiToolboxLyricsPerSlurKept');
    });
    await openLocalMei(page, 'lyrics-slurs.mei', slursMei);
    await expect(page.locator('g#a1')).toBeVisible();
    await notationSettled(page);
  });

  test('3.1 The tab opens with the lyrics there are; another start note is taken from the selection', async ({ page }) => {
    await openTab(page);
    // the first note with a syllable, in the lowest verse
    await expect(scope(page)).toHaveText('Staff 1 (Canto) · layer 1 · verse 1 · from m. 1 #a1 · to the end of the staff');
    await expect(textField(page)).toHaveValue(slursTextPerSlur);
    await expect(state(page)).toContainText('in sync with the encoding');
    await expect(applyButton(page)).toBeDisabled();
    await startAt(page, 'b1');
    await expect(scope(page)).toHaveText('Staff 1 (Canto) · layer 1 · verse 1 · from m. 2 #b1 · to the end of the staff');
    await expect(textField(page)).toHaveValue('la * la__ Glo-ri-a Do *\nmi-ne');
    await expect(count(page)).toHaveText('Text: 8 syllables on 11 notes · encoding: 11 notes that can take a syllable');
    await expect(state(page)).toHaveText('in sync with the encoding');
    await expect(results(page)).toHaveText(/The lyrics above currently match those in the encoding/);
    await expect(applyButton(page)).toBeDisabled();
    await expect(reloadButton(page)).toBeHidden();
    // selecting something else does not move it
    await page.locator('g#c4 .notehead').first().click();
    await expect(scope(page)).toContainText('from m. 2 #b1');
    // a click on the scope line leads to the start note in the encoding
    await scope(page).click();
    const line = await page.evaluate(() => {
      const cm = (document.querySelector('.CodeMirror') as any).CodeMirror;
      return cm.getLine(cm.getCursor().line);
    });
    expect(line).toContain('xml:id="b1"');
  });

  test('3.2 A selected syllable says the verse, several notes a stretch', async ({ page }) => {
    await openTab(page);
    await page.locator('g#sa1b text').click();
    await page.locator('#mtLyricsSetStart').click();
    await expect(scope(page)).toContainText('verse 2 · from m. 1 #a1 · to the end of the staff');
    await expect(page.locator('#mtLyricsVerse')).toHaveValue('2');
    await expect(textField(page)).toHaveValue('O');
    // the verse can also be set by hand: a text that is in sync follows
    await page.locator('#mtLyricsVerse').fill('1');
    await page.locator('#mtLyricsVerse').dispatchEvent('change');
    await expect(textField(page)).toHaveValue(slursTextPerSlur);
    // several notes of the staff selected: from the first to the last of them
    await page.evaluate(async () => {
      const { main } = await (window as any).lyricsModules();
      main.v.selectedElements = ['b4', 'b1', 'b3'];
    });
    await page.locator('#mtLyricsSetStart').click();
    await expect(scope(page)).toContainText('from m. 2 #b1 · to m. 2 #b4');
    await expect(textField(page)).toHaveValue('la * la_');
    await expect(count(page)).toContainText('encoding: 4 notes that can take a syllable');
  });

  test('3.3 The list shows what Apply would write, and Apply writes it in one step', async ({ page }) => {
    await openTab(page);
    await startAt(page, 'a1');
    await expect(textField(page)).toHaveValue(slursTextPerSlur);
    await expect(summary(page)).toHaveText('10 syllables: 10 unchanged');
    const before = await editorValue(page);
    const steps = await undoSteps(page);

    // a change in the text is listed while it is typed; nothing is written
    await textField(page).fill('A-men lu-ja la__ Glo-ri-a Do *\nmi-ne');
    await expect(summary(page)).toHaveText('11 syllables: 9 unchanged, 1 new, 1 changed');
    await expect(results(page).locator('.mtEntry')).toHaveText([
      'm. 2 note #b1: “la” → “lu-”',
      'm. 2 note #b2: + “ja”',
      /^1 slurs have no start and end note/,
    ]);
    await expect(count(page)).toHaveText('Text: 11 syllables on 13 notes · encoding: 13 notes that can take a syllable');
    await expect(state(page)).toHaveText('2 changes not applied');
    await expect(reloadButton(page)).toBeVisible();
    // text that is not applied is marked on the field and on the tab
    await expect(pane(page)).toHaveClass(/mtLyricsDirty/);
    await expect(tab(page)).toHaveClass(/mtTabDirty/);
    expect(await editorValue(page)).toBe(before);
    // a click on an entry leads to its note in the encoding, and does not move the start note
    await results(page).locator('.mtEntry .codeCheckerMessage').nth(1).click();
    await expect(scope(page)).toContainText('from m. 1 #a1');
    await expect(results(page).locator('.mtEntry')).toHaveCount(3);

    // Apply writes the changes, in one step, and says what it wrote
    await applyButton(page).click();
    await expect(pane(page).locator('.mtRunTitle')).toHaveText('Lyrics: applied');
    await expect(summary(page)).toHaveText('11 syllables: 9 unchanged, 1 new, 1 changed');
    await expect(results(page).locator('.mtEntry')).toHaveCount(3);
    expect(await versesOf(page, 'b1')).toEqual([syl('lu', 'i', 'd')]);
    expect(await versesOf(page, 'b2')).toEqual([syl('ja', 't')]);
    await expect(page.locator('g#b2 g.syl')).toHaveText('ja');
    expect(await undoSteps(page)).toBe(steps + 1);
    await expect(state(page)).toContainText('in sync with the encoding');
    await expect(applyButton(page)).toBeDisabled();
    await expect(pane(page)).not.toHaveClass(/mtLyricsDirty/);
    await expect(tab(page)).not.toHaveClass(/mtTabDirty/);
    // the text is as it was typed, and stays in view
    await expect(textField(page)).toHaveValue('A-men lu-ja la__ Glo-ri-a Do *\nmi-ne');
    await expect(pane(page).locator('.mtOptions')).not.toHaveClass(/collapsed/);

    // undone in the editor, the text field follows the encoding back
    await undo(page);
    await expect(textField(page)).toHaveValue(slursTextPerSlur);
    await expect(state(page)).toContainText('in sync with the encoding');
    expect(await editorValue(page)).toBe(before);
  });

  test('3.4 In sync, the text field follows the encoding; edited, it keeps its text', async ({ page }) => {
    await openTab(page);
    await startAt(page, 'a1');
    await expect(textField(page)).toHaveValue(slursTextPerSlur);
    // a syllable entered elsewhere appears in the text
    expect(await setSyllable(page, 'b2', 'li')).toMatchObject({ ok: true, changed: true });
    await expect(textField(page)).toHaveValue('A-men la li la__ Glo-ri-a Do *\nmi-ne');
    await expect(state(page)).toContainText('in sync with the encoding');
    // an edited text stays when the encoding changes, and the list says what Apply would do to it
    await textField(page).fill('A-men la li la__ Glo-ri-a Deo *\nmi-ne');
    await expect(state(page)).toHaveText('1 change not applied');
    expect(await setSyllable(page, 'b2', 'lo')).toMatchObject({ ok: true, changed: true });
    await expect(results(page).locator('.mtWarning')).toHaveText(
      '⚠ The lyrics in the encoding have changed since the text field was edited; Apply would overwrite them as listed.'
    );
    await expect(textField(page)).toHaveValue('A-men la li la__ Glo-ri-a Deo *\nmi-ne');
    await expect(results(page).locator('.mtEntry')).toContainText(['m. 2 note #b2: “lo” → “li”', 'm. 4 note #d1: “Do” → “Deo”']);
    // Reload drops the edit
    await reloadButton(page).click();
    await expect(textField(page)).toHaveValue('A-men la lo la__ Glo-ri-a Do *\nmi-ne');
    await expect(state(page)).toContainText('in sync with the encoding');
    await expect(reloadButton(page)).toBeHidden();
  });

  test('3.5 With one syllable per slur switched off, every note counts', async ({ page }) => {
    await openTab(page);
    await startAt(page, 'a1');
    await expect(textField(page)).toHaveValue(slursTextPerSlur);
    await expect(applyButton(page)).toBeDisabled();
    // the text stays, and is laid under the notes anew: with every note counting, the same text
    // puts its syllables on other notes, so there is something to apply
    await page.locator('#mtLyricsPerSlur').setChecked(false);
    await expect(textField(page)).toHaveValue(slursTextPerSlur);
    await expect(count(page)).toHaveText('Text: 10 syllables on 13 notes · encoding: 16 notes that can take a syllable');
    await expect(state(page)).toHaveText('13 changes not applied');
    await expect(results(page).locator('.mtEntry').first()).toHaveText('m. 1 note #a2: + “men”');
    await expect(applyButton(page)).toBeEnabled();
    await expect(pane(page)).toHaveClass(/mtLyricsDirty/);
    // switched back, nothing is different any more
    await page.locator('#mtLyricsPerSlur').setChecked(true);
    await expect(state(page)).toHaveText('in sync with the encoding');
    await expect(applyButton(page)).toBeDisabled();
    // Reload shows the lyrics as the option reads them
    await page.locator('#mtLyricsPerSlur').setChecked(false);
    await reloadButton(page).click();
    await expect(textField(page)).toHaveValue(slursTextPerNote);
    await expect(count(page)).toHaveText('Text: 10 syllables on 16 notes · encoding: 16 notes that can take a syllable');
    await expect(state(page)).toHaveText('in sync with the encoding');
    // a text that was edited stays as well, and the list shows where its syllables would go now
    await textField(page).fill(slursTextPerNote.replace('Do', 'Deo'));
    await page.locator('#mtLyricsPerSlur').setChecked(true);
    await expect(textField(page)).toHaveValue(slursTextPerNote.replace('Do', 'Deo'));
    await expect(state(page)).toHaveClass(/mtLyricsOver/);
    await expect(state(page)).toContainText('2 syllables without a note');
  });

  test('3.6 Lyrics without a note are dropped with a warning', async ({ page }) => {
    await openTab(page);
    await startAt(page, 'd3');
    await expect(textField(page)).toHaveValue('mi-ne');
    await textField(page).fill('mi-ne-ra-lis');
    await expect(count(page)).toHaveText('Text: 4 syllables on 4 notes · encoding: 2 notes that can take a syllable');
    await expect(state(page)).toHaveText('1 change not applied · 2 syllables without a note');
    await expect(state(page)).toHaveClass(/mtLyricsOver/);
    await expect(results(page).locator('.mtWarning')).toHaveText('⚠ 2 syllables have no note and would be dropped: ra- lis');
    await applyButton(page).click();
    await expect(results(page).locator('.mtWarning')).toHaveText('⚠ 2 syllables dropped for lack of notes: ra- lis');
    await expect(summary(page)).toContainText('2 syllables dropped for lack of notes');
    await expect(page.locator('#alertOverlay')).toContainText('2 syllables dropped for lack of notes: ra- lis');
    expect(await versesOf(page, 'd4')).toEqual([syl('ne', 'm', 'd')]);
    // what found no note is taken out of the text, which says what the encoding has now
    await expect(textField(page)).toHaveValue('mi-ne-');
    await expect(state(page)).toHaveText('in sync with the encoding');
    await expect(applyButton(page)).toBeDisabled();
    await expect(reloadButton(page)).toBeHidden();
    await expect(pane(page)).not.toHaveClass(/mtLyricsDirty/);
    // the list still says what was dropped, also after the tab has had time to compare again
    await page.waitForTimeout(700);
    await expect(results(page).locator('.mtWarning')).toHaveText('⚠ 2 syllables dropped for lack of notes: ra- lis');
    // undo in the text field brings the dropped syllables back; they are still without a note
    // (the browser's own undo of the field, whose key differs between the systems the tests run on)
    await textField(page).focus();
    await page.evaluate(() => document.execCommand('undo'));
    await expect(textField(page)).toHaveValue('mi-ne-ra-lis');
    await expect(state(page)).toHaveText('2 syllables without a note');
    await expect(applyButton(page)).toBeDisabled();
  });

  test('3.7 Text that was typed stays when the start note is set; a shorter text clears the rest', async ({ page }) => {
    await openTab(page);
    await textField(page).fill('Al-le-lu-ja');
    await startAt(page, 'a1');
    await expect(textField(page)).toHaveValue('Al-le-lu-ja');
    // the text is all there is from the start note on
    await expect(summary(page)).toHaveText('4 syllables: 1 new, 3 changed, 7 removed · extenders: 0 added, 1 dropped');
    await expect(state(page)).toContainText('11 changes not applied');
    const before = await editorValue(page);
    await applyButton(page).click();
    expect((await readFromEditor(page, 'a1', { perSlur: true })).text).toBe('Al-le-lu-ja');
    expect(await versesOf(page, 'd4')).toEqual([]);
    // the other verse is not touched
    expect(await versesOf(page, 'a1')).toEqual([syl('Al', 'i', 'd'), syl('O', null, null, '2')]);
    await undo(page);
    expect(await editorValue(page)).toBe(before);
  });

  test('3.8 A syllable in braces that the text would move keeps Apply from writing', async ({ page }) => {
    await openTab(page);
    await expect(textField(page)).toHaveValue(slursTextPerSlur);
    // another encoding is opened: the tab shows the lyrics of that one
    await openLocalMei(page, 'lyrics.mei', lyricsMei);
    await expect(page.locator('g#sy1')).toBeVisible();
    await notationSettled(page);
    await expect(scope(page)).toContainText('verse 1 · from m. 1 #n1 · to the end of the staff');
    await expect(textField(page)).toHaveValue(lyricsText);
    await expect(results(page)).toContainText('2 syllables are written in braces');
    await textField(page).fill('Ky-ri-e e * * * *\nlei {Ah} la {glo ria}');
    await expect(results(page).locator('.mtWarning').first()).toContainText('m. 3 note #n10: carries {Ah}, which cannot be edited here');
    await expect(state(page)).toContainText('problems: Apply would write nothing');
    await expect(applyButton(page)).toBeDisabled();
  });

  test('3.10 A start note of the tab\'s own follows the lyrics; one that was set stays', async ({ page }) => {
    // the same encoding without the syllables of its first note: the lyrics begin at the fourth
    const later = slursMei.replace(/<verse xml:id="va1"[\s\S]*?<\/verse>\s*<verse xml:id="va1b"[\s\S]*?<\/verse>\s*/, '');
    await openLocalMei(page, 'later.mei', later);
    await expect(page.locator('g#a4 g.syl')).toBeVisible();
    await notationSettled(page);
    await openTab(page);
    await expect(scope(page)).toContainText('from m. 1 #a4 · to the end of the staff');
    await expect(textField(page)).toHaveValue('men la * la__ Glo-ri-a Do *\nmi-ne');
    // a syllable entered on an earlier note (or moved there) is not left out
    expect(await setSyllable(page, 'a1', 'A', 'hyphen')).toMatchObject({ ok: true, changed: true });
    await expect(scope(page)).toContainText('from m. 1 #a1 · to the end of the staff');
    await expect(textField(page)).toHaveValue(slursTextPerSlur);
    await expect(state(page)).toHaveText('in sync with the encoding');
    // the first syllable removed: the text begins at the next one
    expect(await setSyllable(page, 'a1', '')).toMatchObject({ ok: true, changed: true });
    await expect(scope(page)).toContainText('from m. 1 #a4');
    await expect(textField(page)).toHaveValue('men la * la__ Glo-ri-a Do *\nmi-ne');
    // a start note that was set by hand stays where it is
    await startAt(page, 'b1');
    await expect(textField(page)).toHaveValue('la * la__ Glo-ri-a Do *\nmi-ne');
    expect(await setSyllable(page, 'a1', 'A', 'hyphen')).toMatchObject({ ok: true, changed: true });
    await page.waitForTimeout(700); // longer than the tab waits before it compares
    await expect(scope(page)).toContainText('from m. 2 #b1');
    await expect(textField(page)).toHaveValue('la * la__ Glo-ri-a Do *\nmi-ne');
  });

  test('3.11 Syllables on notes under slurs: the option switches itself off, unless the user has switched it on', async ({ page }) => {
    const slurOption = page.locator('#mtLyricsPerSlur');
    const stored = (key: string) => page.evaluate((key) => window.localStorage.getItem(key), key);
    await openTab(page);
    await expect(slurOption).toBeChecked();
    // an encoding with a syllable under a slur: the tab shows the lyrics as they are, note by note
    await openLocalMei(page, 'under.mei', slursUnderMei);
    await expect(page.locator('g#c3 g.syl')).toBeVisible();
    await notationSettled(page);
    await expect(slurOption).not.toBeChecked();
    await expect(textField(page)).toHaveValue(slursTextPerNote);
    await expect(state(page)).toHaveText('in sync with the encoding');
    await expect(applyButton(page)).toBeDisabled();
    await expect(results(page)).toContainText('“One syllable per slur” is switched off for this encoding');
    // that is not the user's preference: it stays as it was, and holds for the next encoding
    expect(await stored('mf-meiToolboxLyricsPerSlur')).toBeNull();
    await openLocalMei(page, 'lyrics-slurs.mei', slursMei);
    await expect(textField(page)).toHaveValue(slursTextPerSlur);
    await expect(slurOption).toBeChecked();

    // a syllable entered on a note under a slur, while the tab is in sync: switched off again
    await page.evaluate(async () => {
      const { main, lyrics } = await (window as any).lyricsModules();
      return lyrics.setSyllable(main.v, main.cm, 'c2', '1', 'o', 'hyphen');
    });
    await expect(slurOption).not.toBeChecked();
    await expect(textField(page)).toHaveValue('A---men la * la__ Glo-o-ri-a Do *\nmi-ne');
    await expect(state(page)).toHaveText('in sync with the encoding');

    // switched on by the user: both notes of the slur have a syllable, so there is something to apply
    await slurOption.setChecked(true);
    await expect(applyButton(page)).toBeEnabled();
    await expect(pane(page)).toHaveClass(/mtLyricsDirty/);
    await expect(results(page).locator('.mtWarning').first()).toContainText('Notes under a slur that carry a syllable: 1.');
    await expect(results(page)).toContainText('m. 3 note #c2: − “o-” (under a slur)');
    expect(await stored('mf-meiToolboxLyricsPerSlurKept')).toContain('lyrics-slurs.mei');
    // and it stays on for this encoding, also when the encoding changes underneath
    await page.evaluate(async () => {
      const { main, lyrics } = await (window as any).lyricsModules();
      return lyrics.setSyllable(main.v, main.cm, 'c2', '1', 'u', 'hyphen');
    });
    await expect(results(page)).toContainText('m. 3 note #c2: − “u-” (under a slur)');
    await expect(slurOption).toBeChecked();
    // switched off by the user, that is forgotten again
    await slurOption.setChecked(false);
    expect(await stored('mf-meiToolboxLyricsPerSlurKept')).not.toContain('lyrics-slurs.mei');
    expect(await stored('mf-meiToolboxLyricsPerSlur')).toBe('false');
  });

  test('3.12 One syllable per slur, switched on by the user, is still on after the page is loaded anew', async ({ page }) => {
    const slurOption = page.locator('#mtLyricsPerSlur');
    await openLocalMei(page, 'under.mei', slursUnderMei);
    await expect(page.locator('g#c3 g.syl')).toBeVisible();
    await notationSettled(page);
    await openTab(page);
    await expect(slurOption).not.toBeChecked();
    await slurOption.setChecked(true);
    await expect(applyButton(page)).toBeEnabled();
    // the page is loaded anew; the app opens with the encoding it had (and without its splash screen)
    await page.reload();
    await expect(page.locator('g#c3 g.syl')).toBeVisible({ timeout: 45000 });
    await provideModules(page);
    await notationSettled(page);
    await openTab(page);
    await expect(slurOption).toBeChecked();
    await expect(textField(page)).toHaveValue(slursTextPerSlur);
    await expect(results(page).locator('.mtWarning').first()).toContainText('Notes under a slur that carry a syllable: 1.');
    await expect(applyButton(page)).toBeEnabled();
    // a text for one syllable per slur, applied: the note under the slur has none any more
    const text = 'A-men la * la__ Glo-ri-a Do\nmi-ne';
    await textField(page).fill(text);
    await expect(state(page)).toHaveText('4 changes not applied');
    await applyButton(page).click();
    await expect(state(page)).toHaveText('in sync with the encoding');
    expect(await versesOf(page, 'c3')).toEqual([]);
    expect(await versesOf(page, 'c4')).toEqual([syl('ri', 'm', 'd')]);
    expect(await versesOf(page, 'd1')).toEqual([syl('a', 't')]);
    expect(await versesOf(page, 'd2')).toEqual([syl('Do')]);
    expect((await readFromEditor(page, 'a1', { perSlur: true })).text).toBe(text);
    await expect(results(page).locator('.mtWarning')).toHaveCount(0);
  });

  test('3.9 Without lyrics in the encoding, the tab waits for a start note and says how to write', async ({ page }) => {
    await openLocalMei(page, 'no-lyrics.mei', slursMei.replace(/<verse[\s\S]*?<\/verse>\s*/g, ''));
    await expect(page.locator('g#a1')).toBeVisible();
    await notationSettled(page);
    await openTab(page);
    await expect(scope(page)).toContainText('No start note yet');
    await expect(results(page)).toContainText(
      'One syllable per note, such as: In ei-nem Bäch-lein hel-le, da schoss in fro--her__ Eil.'
    );
    // the text field shows four lines of the same song while it is empty
    await expect(textField(page)).toHaveAttribute('placeholder', /^In ei-nem Bäch-lein hel-le,\nda schoss in fro--her__ Eil\n/);
    await expect(applyButton(page)).toBeDisabled();
    // text may be typed first, and the start note set after
    await textField(page).fill('A-men');
    await expect(state(page)).toHaveText('not in the encoding yet: set a start note, then apply');
    await expect(tab(page)).toHaveClass(/mtTabDirty/);
    await startAt(page, 'a1');
    await expect(textField(page)).toHaveValue('A-men');
    await expect(summary(page)).toHaveText('2 syllables: 2 new');
    await applyButton(page).click();
    expect(await versesOf(page, 'a1')).toEqual([syl('A', 'i', 'd')]);
    expect(await versesOf(page, 'a4')).toEqual([syl('men', 't')]);
    await expect(state(page)).toContainText('in sync with the encoding');
  });

  const languageSelect = (page: Page) => page.locator('#mtLyricsLanguage');
  const hyphenateButton = (page: Page) => page.locator('#mtLyricsHyphenate');
  const storedLanguage = (page: Page) => page.evaluate(() => window.localStorage.getItem('mf-meiToolboxLyricsLanguage'));

  async function openWithoutLyrics(page: Page) {
    await openLocalMei(page, 'no-lyrics.mei', slursMei.replace(/<verse[\s\S]*?<\/verse>\s*/g, ''));
    await expect(page.locator('g#a1')).toBeVisible();
    await notationSettled(page);
    await openTab(page);
  }

  test('3.13 Hyphenate divides the words of the text in the chosen language, as one edit of the field', async ({ page }) => {
    await page.evaluate(() => window.localStorage.removeItem('mf-meiToolboxLyricsLanguage'));
    await openWithoutLyrics(page);
    const before = await editorValue(page);
    // without text, or without a language, there is nothing to do
    await expect(languageSelect(page)).toHaveValue('detect'); // nobody has chosen yet, see 3.16
    await expect(hyphenateButton(page)).toBeDisabled();
    await languageSelect(page).selectOption({ index: 0 }); // no language
    await expect(languageSelect(page)).toHaveValue('');
    const plain = 'Im wunderschönen Monat Mai,\nals alle Knos-pen sprangen';
    await textField(page).fill(plain);
    await expect(hyphenateButton(page)).toBeDisabled();
    await languageSelect(page).selectOption('de');
    expect(await storedLanguage(page)).toBe('de');
    // The patterns are no part of what the app loads: a language's file is fetched when it is
    // first used, and only that one.
    const patternFiles = () =>
      page.evaluate(() =>
        performance
          .getEntriesByType('resource')
          .map((entry) => entry.name)
          .filter((name) => name.includes('/deps/hyphenation/'))
          .map((name) => name.replace(/^.*\//, ''))
      );
    expect(await patternFiles()).toEqual([]);
    await hyphenateButton(page).click();
    const divided = 'Im wun-der-schö-nen Mo-nat Mai,\nals al-le Knos-pen spran-gen';
    await expect(textField(page)).toHaveValue(divided);
    expect(await patternFiles()).toEqual(['hyph-de-1996.tex']);
    // the counts follow, and say what was done
    await expect(count(page)).toHaveText('Text: 15 syllables on 15 notes · 4 words divided, already hyphenated: 1');
    // only the text has changed, and one undo in the field takes the hyphens out again
    expect(await editorValue(page)).toBe(before);
    await expect(textField(page)).toBeFocused();
    await page.evaluate(() => document.execCommand('undo'));
    await expect(textField(page)).toHaveValue(plain);
    // what Hyphenate said is gone once the text is another
    await expect(count(page)).toHaveText('Text: 9 syllables on 9 notes');
    // a second run finds nothing to do
    await hyphenateButton(page).click();
    await expect(textField(page)).toHaveValue(divided);
    await hyphenateButton(page).click();
    await expect(textField(page)).toHaveValue(divided);
    await expect(count(page)).toContainText('no word divided, already hyphenated: 5');
  });

  test('3.14 With a selection, Hyphenate divides only the words it touches', async ({ page }) => {
    await page.evaluate(() => window.localStorage.setItem('mf-meiToolboxLyricsLanguage', 'de'));
    await openWithoutLyrics(page);
    await expect(languageSelect(page)).toHaveValue('de'); // the language chosen last
    await textField(page).fill('Knospen sprangen wunderschönen');
    await textField(page).evaluate((field: HTMLTextAreaElement) => field.setSelectionRange(10, 12));
    await hyphenateButton(page).click(); // the click leaves the selection to the field
    await expect(textField(page)).toHaveValue('Knospen spran-gen wunderschönen');
    await expect(count(page)).toContainText('1 word divided');
  });

  test('3.15 The language follows xml:lang on the lyrics; without it, it is the one chosen last', async ({ page }) => {
    await page.evaluate(() => window.localStorage.setItem('mf-meiToolboxLyricsLanguage', 'de'));
    const withLanguage = (tag: string) => slursMei.replace('<mdiv', '<mdiv xml:lang="' + tag + '"');
    const open = async (name: string, mei: string) => {
      await openLocalMei(page, name, mei);
      await expect(page.locator('g#a1')).toBeVisible();
      await notationSettled(page);
      await openTab(page);
      await expect(textField(page)).toHaveValue(slursTextPerSlur);
    };
    // the fixture names no language
    await openTab(page);
    await expect(languageSelect(page)).toHaveValue('de');
    // Latin, said somewhere above the lyrics; a regional subtag does not matter
    await open('latin.mei', withLanguage('la-VA'));
    await expect(languageSelect(page)).toHaveValue('la');
    await hyphenateButton(page).click(); // the lyrics of the encoding are divided already
    await expect(textField(page)).toHaveValue(slursTextPerSlur);
    await expect(count(page)).toContainText('no word divided');
    // the nearest xml:lang decides: here, the one on the verse of the start note
    await open('verse.mei', withLanguage('la').replace('<verse', '<verse xml:lang="de"'));
    await expect(languageSelect(page)).toHaveValue('de');
    // a language that is not on offer leaves the choice to the user, rather than taking the wrong rules
    await open('spanish.mei', withLanguage('es'));
    await expect(languageSelect(page)).toHaveValue('');
    await expect(hyphenateButton(page)).toBeDisabled();
    // what the user chooses stays while the text belongs to the same place, and is remembered
    await languageSelect(page).selectOption('la');
    await textField(page).fill('Gloria');
    await expect(state(page)).toContainText('not applied');
    await expect(languageSelect(page)).toHaveValue('la');
    expect(await storedLanguage(page)).toBe('la');
    await hyphenateButton(page).click();
    await expect(textField(page)).toHaveValue('Glo-ri-a');
  });

  test('3.16 "Detect language" guesses the language of the text and says so; the encoding and the user overrule it', async ({
    page,
  }) => {
    await page.evaluate(() => window.localStorage.removeItem('mf-meiToolboxLyricsLanguage'));
    await openWithoutLyrics(page);
    const chosen = () => languageSelect(page).locator('option:checked');
    // nobody has chosen a language yet: it is guessed
    await expect(languageSelect(page)).toHaveValue('detect');
    await expect(chosen()).toHaveText('Detect language');
    // too little to go by: no language, and nothing to do
    await textField(page).fill('la la la');
    await expect(chosen()).toHaveText('Detect language');
    await expect(hyphenateButton(page)).toBeDisabled();
    await textField(page).fill('Je crois entendre encore, caché sous les palmiers, sa voix tendre et sonore');
    await expect(chosen()).toHaveText('Detected: French');
    await expect(hyphenateButton(page)).toBeEnabled();
    // Text read out of an encoding has its hyphens and underscores: they are looked through. The
    // guess is made from all of the text; a selection only says which words are divided.
    const german = 'In ei-nem Bäch-lein hel-le, da schoss in fro--her__ Eil die launische Forelle';
    await textField(page).fill(german);
    await expect(chosen()).toHaveText('Detected: German');
    await textField(page).evaluate((field: HTMLTextAreaElement) => {
      const from = field.value.indexOf('launische');
      field.setSelectionRange(from, from + 3);
    });
    await hyphenateButton(page).click();
    await expect(textField(page)).toHaveValue(german.replace('launische', 'lau-ni-sche'));
    expect(await storedLanguage(page)).toBe(null); // a guess is no choice
    // what the user chooses overrules the guess and is remembered; so is the wish to have it guessed
    await languageSelect(page).selectOption('it');
    await expect(chosen()).toHaveText('Italian');
    await expect(languageSelect(page).locator('option[value="detect"]')).toHaveText('Detect language');
    expect(await storedLanguage(page)).toBe('it');
    await languageSelect(page).selectOption('detect');
    await expect(chosen()).toHaveText('Detected: German');
    expect(await storedLanguage(page)).toBe('detect');
    // What the encoding says comes first, also where the text reads like another language; and a
    // language that is not on offer is not guessed away.
    const open = async (name: string, tag: string) => {
      await textField(page).fill(''); // typed text would be kept, and the lyrics of the encoding not shown
      await openLocalMei(page, name, slursMei.replace('<mdiv', '<mdiv xml:lang="' + tag + '"'));
      await expect(page.locator('g#a1')).toBeVisible();
      await notationSettled(page);
      await openTab(page);
      await expect(textField(page)).toHaveValue(slursTextPerSlur);
    };
    await open('german.mei', 'de');
    await expect(languageSelect(page)).toHaveValue('de');
    await open('spanish.mei', 'es');
    await expect(languageSelect(page)).toHaveValue('');
    await expect(hyphenateButton(page)).toBeDisabled();
  });

  // ---- the syllables of the text and their notes, shown in each other ----

  const layer = (page: Page) => page.locator('.mtLyricsBackdrop');
  const marked = (page: Page) => layer(page).locator('mark');
  const selected = (page: Page): Promise<string[]> =>
    page.evaluate(async () => (await (window as any).lyricsModules()).main.v.selectedElements);
  const editorLine = (page: Page): Promise<string> =>
    page.evaluate(() => {
      const cm = (document.querySelector('.CodeMirror') as any).CodeMirror;
      return cm.getLine(cm.getCursor().line);
    });
  // puts the caret, or a selection, into the text field
  async function caretAt(page: Page, from: number, to = from) {
    await textField(page).focus();
    await textField(page).evaluate((field, [from, to]) => (field as HTMLTextAreaElement).setSelectionRange(from, to), [
      from,
      to,
    ]);
  }
  // selects elements as a click with the modifier key on each of them would
  async function select(page: Page, ids: string[]) {
    await page.evaluate(async (ids) => {
      const { main } = await (window as any).lyricsModules();
      main.v.selectedElements = ids;
      main.v.updateHighlight(main.cm);
    }, ids);
  }
  // how the layer under the text field lies to the field: all 0 where it covers the text exactly
  const fit = (page: Page) =>
    page.evaluate(() => {
      const field = document.getElementById('mtLyricsText') as HTMLTextAreaElement;
      const under = document.querySelector('.mtLyricsBackdrop') as HTMLElement;
      const f = field.getBoundingClientRect();
      const u = under.getBoundingClientRect();
      return {
        left: Math.round(u.left - f.left - field.clientLeft),
        top: Math.round(u.top - f.top - field.clientTop),
        width: Math.round(u.width - field.clientWidth),
        height: Math.round(u.height - field.clientHeight),
        lines: Math.abs(under.scrollHeight - field.scrollHeight) > 1 ? under.scrollHeight - field.scrollHeight : 0,
        scrolled: under.scrollTop - field.scrollTop,
      };
    });
  const fits = { left: 0, top: 0, width: 0, height: 0, lines: 0, scrolled: 0 };

  test('3.17 A note selected in the notation or in the editor marks its syllable in the text', async ({ page }) => {
    await openTab(page);
    await expect(textField(page)).toHaveValue(slursTextPerSlur);
    // the layer under the field repeats its text, and lies where the text is
    // (a zero-width space ends it, which gives a line break at the end of the text its line)
    expect(await layer(page).evaluate((under) => under.textContent)).toBe(slursTextPerSlur + String.fromCharCode(0x200b));
    expect(await fit(page)).toEqual(fits);
    const caret = await textField(page).evaluate((field) => (field as HTMLTextAreaElement).selectionStart);

    await page.locator('g#a4 .notehead').first().click();
    await expect(marked(page)).toHaveText(['men']);
    // a note under the slur takes no syllable: it marks the one that is sung on it
    await page.locator('g#a2 .notehead').first().click();
    await expect(marked(page)).toHaveText(['A-']);
    // notes without a syllable: the asterisk, and the further underscore of 'la__'
    await page.locator('g#b2 .notehead').first().click();
    await expect(marked(page)).toHaveText(['*']);
    await page.locator('g#b4 .notehead').first().click();
    await expect(marked(page)).toHaveText(['_']);
    // the grace note before a note
    await select(page, ['g1']);
    await expect(marked(page)).toHaveText(['Do']);
    // several notes; a rest and a measure have no syllable
    await select(page, ['c4', 'c1', 'r1']);
    await expect(marked(page)).toHaveText(['Glo-', 'a']);
    await select(page, ['m2']);
    await expect(marked(page)).toHaveCount(0);
    // the cursor of the editor on a syllable
    await page.evaluate(() => {
      const cm = (document.querySelector('.CodeMirror') as any).CodeMirror;
      cm.focus();
      const found = cm.getSearchCursor('xml:id="sc3"');
      found.findNext();
      cm.setCursor(found.from());
    });
    await expect(marked(page)).toHaveText(['ri-']);
    // none of this has touched the field: it has no focus, and its caret is where it was
    await expect(textField(page)).not.toBeFocused();
    expect(await textField(page).evaluate((field) => (field as HTMLTextAreaElement).selectionStart)).toBe(caret);
    await expect(textField(page)).toHaveValue(slursTextPerSlur);

    // a long text breaks its lines in the layer as in the field, beside the scroll bar, and a mark
    // out of view is scrolled to in both
    const verse = 'In ei-nem Bäch-lein hel-le, da schoss in fro--her_ Eil die lau-ni-sche Fo-rel-le vor-ü-ber_ wie ein Pfeil. ';
    await textField(page).fill(verse.repeat(12) + '\n'.repeat(12) + 'A-men\n');
    await textField(page).blur();
    await select(page, ['b1']); // the third token
    await expect(marked(page)).toHaveText(['nem']);
    expect(await fit(page)).toEqual(fits);
    await textField(page).evaluate((field) => (field.scrollTop = field.scrollHeight));
    await select(page, ['a4']);
    await expect(marked(page)).toHaveText(['ei-']);
    expect(await textField(page).evaluate((field) => field.scrollTop)).toBe(0);
    expect(await fit(page)).toEqual(fits);
  });

  test('3.18 The caret in the text selects the note of its syllable, in the notation and in the editor', async ({ page }) => {
    await openTab(page);
    await expect(textField(page)).toHaveValue(slursTextPerSlur); // 'A-men la * la__ Glo-ri-a Do *\nmi-ne'
    await caretAt(page, 3); // in 'men'
    await expect.poll(() => selected(page)).toEqual(['sa4']);
    await expect(page.locator('g#sa4')).toHaveClass(/highlighted/);
    expect(await editorLine(page)).toContain('xml:id="sa4"');
    await expect(marked(page)).toHaveText(['men']);
    // the field keeps the keyboard, and no lyrics box opens in the notation
    await expect(textField(page)).toBeFocused();
    await expect(page.locator('#lyricsEntry')).toBeHidden();
    // the arrow keys move on: six to the right is the asterisk, a note without a syllable
    for (let i = 0; i < 6; i++) await page.keyboard.press('ArrowRight');
    await expect.poll(() => selected(page)).toEqual(['b2']);
    await expect(page.locator('g#b2')).toHaveClass(/highlighted/);
    expect(await editorLine(page)).toContain('xml:id="b2"');
    await expect(marked(page)).toHaveText(['*']);
    // 'la__': the first underscore is the syllable's extender, the second a note of its own
    await caretAt(page, 13);
    await expect.poll(() => selected(page)).toEqual(['sb3']);
    await expect(marked(page)).toHaveText(['la_']);
    await caretAt(page, 14);
    await expect.poll(() => selected(page)).toEqual(['b4']);
    await expect(marked(page)).toHaveText(['_']);
    // a selection takes all the notes it touches
    await caretAt(page, 17, 24); // 'lo-ri-a'
    await expect.poll(() => selected(page)).toEqual(['sc1', 'sc3', 'sc4']);
    await expect(marked(page)).toHaveText(['Glo-', 'ri-', 'a']);
    expect(await editorLine(page)).toContain('xml:id="sc1"');
    await expect(textField(page)).toBeFocused();
    expect(
      await textField(page).evaluate((field) => [
        (field as HTMLTextAreaElement).selectionStart,
        (field as HTMLTextAreaElement).selectionEnd,
      ])
    ).toEqual([17, 24]);
    await expect(state(page)).toContainText('in sync with the encoding');
  });

  test('3.19 Text that is not applied is shown on the notes it would be written to; a click on the notation stands', async ({
    page,
  }) => {
    await openTab(page);
    await expect(textField(page)).toHaveValue(slursTextPerSlur);
    // one syllable more before the first 'la': it would go to the note that carries 'la' now
    const text = 'A-men new la * la__ Glo-ri-a Do *\nmi-ne';
    await textField(page).fill(text);
    await expect(state(page)).toContainText('not applied');
    await caretAt(page, 8); // in 'new', before its last letter
    await expect.poll(() => selected(page)).toEqual(['sb1']);
    await expect(marked(page)).toHaveText(['new']);
    await expect(page.locator('g#sb1')).toHaveClass(/highlighted/);
    // typing goes on where the caret is, and the syllable keeps its note
    await page.keyboard.type('x');
    await expect(textField(page)).toHaveValue(text.replace('new', 'nexw'));
    await expect(marked(page)).toHaveText(['nexw']);
    await page.keyboard.press('Backspace');
    await expect(textField(page)).toHaveValue(text);
    await expect(marked(page)).toHaveText(['new']);
    await expect(textField(page)).toBeFocused();
    // the last syllable finds no note: the selection stays, and the mark with it, which says what
    // is selected in the notation
    await caretAt(page, text.length);
    await page.waitForTimeout(500);
    expect(await selected(page)).toEqual(['sb1']);
    await expect(marked(page)).toHaveText(['new']);
    // a note clicked in the notation marks the syllable that would go there, and the caret of the
    // field, which has not moved, does not take the selection back
    await page.locator('g#b2 .notehead').first().click();
    await expect(marked(page)).toHaveText(['la']);
    await page.waitForTimeout(500);
    await expect(marked(page)).toHaveText(['la']);
    expect(await selected(page)).toEqual(['b2']);
    await expect(textField(page)).toHaveValue(text);
    // lyrics entry in the notation opens as ever, and the text shows where it is
    await page.locator('g#sa4 text').dblclick();
    await expect(page.locator('#lyricsEntry')).toBeFocused();
    await expect(marked(page)).toHaveText(['men']);
    await page.keyboard.press('Escape');
    await expect(textField(page)).toHaveValue(text);
  });

  test('3.20 A syllable of another verse that is selected takes the tab to its verse', async ({ page }) => {
    const verse = page.locator('#mtLyricsVerse');
    const setVerse = async (n: string) => {
      await verse.fill(n);
      await verse.dispatchEvent('change');
    };
    await openTab(page);
    await expect(textField(page)).toHaveValue(slursTextPerSlur);
    await expect(verse).toHaveValue('1');
    // a click on the syllable of verse 2 in the notation
    await page.locator('g#sa1b text').click();
    await expect(verse).toHaveValue('2');
    await expect(scope(page)).toContainText('verse 2 · from m. 1 #a1');
    await expect(textField(page)).toHaveValue('O');
    await expect(marked(page)).toHaveText(['O']);
    await expect(state(page)).toContainText('in sync with the encoding');
    await expect(textField(page)).not.toBeFocused();
    // the verse can still be set by hand. Where it has no text, the selection has nowhere to go
    // along to: the syllable, selected as before, does not take the tab back to its verse
    await setVerse('3');
    await expect(textField(page)).toHaveValue('');
    await select(page, ['sa1b']); // the notation shown anew, with the same selection
    await page.waitForTimeout(500);
    await expect(verse).toHaveValue('3');
    expect(await selected(page)).toEqual(['sa1b']);
    await setVerse('1');
    await expect(textField(page)).toHaveValue(slursTextPerSlur);
    await expect(marked(page)).toHaveText(['A-']);
    // selected anew, it does; and a syllable of verse 1 leads back
    await page.locator('g#b1 .notehead').first().click();
    await expect(marked(page)).toHaveText(['la']);
    await page.locator('g#sa1b text').click();
    await expect(verse).toHaveValue('2');
    await page.locator('g#sa4 text').click();
    await expect(verse).toHaveValue('1');
    await expect(textField(page)).toHaveValue(slursTextPerSlur);
    await expect(marked(page)).toHaveText(['men']);
    // the cursor of the editor in a syllable of the other verse
    await page.evaluate(() => {
      const cm = (document.querySelector('.CodeMirror') as any).CodeMirror;
      cm.focus();
      const found = cm.getSearchCursor('xml:id="sa1b"');
      found.findNext();
      cm.setCursor(found.from());
    });
    await expect(verse).toHaveValue('2');
    await expect(marked(page)).toHaveText(['O']);
    // a note says no verse: the tab stays in the one it shows
    await page.locator('g#a1 .notehead').first().click();
    await expect(marked(page)).toHaveText(['O']);
    await expect(verse).toHaveValue('2');
    await setVerse('1');
    await expect(textField(page)).toHaveValue(slursTextPerSlur);

    // text that is not applied stays, with its verse
    const text = 'A-men new la';
    await textField(page).fill(text);
    await expect(state(page)).toContainText('not applied');
    await textField(page).blur();
    await page.locator('g#sa1b text').click();
    await expect(marked(page)).toHaveText(['A-']);
    await page.waitForTimeout(500);
    await expect(verse).toHaveValue('1');
    await expect(textField(page)).toHaveValue(text);
    await reloadButton(page).click();
    await expect(textField(page)).toHaveValue(slursTextPerSlur);

    // a stretch that the user has set: a syllable outside it does not change the verse
    await page.locator('g#b1 .notehead').first().click();
    await page.locator('#mtLyricsSetStart').click();
    await expect(scope(page)).toContainText('verse 1 · from m. 2 #b1');
    await page.locator('g#sa1b text').click();
    await page.waitForTimeout(500);
    expect(await selected(page)).toEqual(['sa1b']);
    await expect(verse).toHaveValue('1');
    await expect(scope(page)).toContainText('verse 1 · from m. 2 #b1');
    await expect(marked(page)).toHaveCount(0);
  });

  test('3.21 A change of verse by hand keeps the place: the syllable on the same note, or the nearest', async ({ page }) => {
    const verse = page.locator('#mtLyricsVerse');
    const setVerse = async (n: string) => {
      await verse.fill(n);
      await verse.dispatchEvent('change');
    };
    const caret = () => textField(page).evaluate((field) => (field as HTMLTextAreaElement).selectionStart);
    // verse 2 reaches the note b3, and has no syllable on the notes between
    await apply(page, 'a1', 'O * * * so', { perSlur: true }, '2');
    await openTab(page);
    await expect(textField(page)).toHaveValue(slursTextPerSlur); // 'A-men la * la__ Glo-ri-a Do *\nmi-ne'

    // the syllable of the other verse on the same note, in the notation, the editor and the text
    await caretAt(page, 12); // in 'la_', on b3
    await expect.poll(() => selected(page)).toEqual(['sb3']);
    await setVerse('2');
    await expect(textField(page)).toHaveValue('O * * * so');
    await expect(marked(page)).toHaveText(['so']);
    expect(await editorLine(page)).toContain('>so<');
    expect(await selected(page)).toHaveLength(1);
    expect(await caret()).toBe(8);
    // the field takes the focus again (by the keyboard, past the checkbox): caret and selection
    // are where they were, not at the end of the text
    await verse.focus();
    await page.keyboard.press('Tab');
    await page.keyboard.press('Tab');
    await expect(textField(page)).toBeFocused();
    await page.waitForTimeout(500);
    await expect(marked(page)).toHaveText(['so']);
    expect(await caret()).toBe(8);
    await setVerse('1');
    await expect(textField(page)).toHaveValue(slursTextPerSlur);
    await expect(marked(page)).toHaveText(['la_']);
    expect(await selected(page)).toEqual(['sb3']);
    expect(await caret()).toBe(11);

    // a note without a syllable in the other verse: the note itself, at its asterisk
    await caretAt(page, 7); // in 'la', on b1
    await expect.poll(() => selected(page)).toEqual(['sb1']);
    await setVerse('2');
    await expect(marked(page)).toHaveText(['*']);
    expect(await selected(page)).toEqual(['b1']);
    expect(await caret()).toBe(4);
    await setVerse('1');
    await expect(marked(page)).toHaveText(['la']);
    expect(await selected(page)).toEqual(['sb1']);

    // a note that the text of the other verse does not reach: its nearest syllable, the last
    await caretAt(page, 21); // in 'ri-', on c3
    await expect.poll(() => selected(page)).toEqual(['sc3']);
    await setVerse('2');
    await expect(marked(page)).toHaveText(['so']);
    expect(await caret()).toBe(8);
    await setVerse('1');
    await expect(marked(page)).toHaveText(['la_']);
    expect(await selected(page)).toEqual(['sb3']);
  });

  test('3.22 A button of the open toolbox leaves the notation as it is drawn; closing the toolbox draws it anew', async ({
    page,
  }) => {
    // Notation that is drawn anew while a mouse button is down on it loses that click: the
    // element that was pressed is gone. Each action of the toolbox once laid the panels out
    // again, which draws the notation anew, also where the toolbox was open already.
    const keep = () =>
      page.evaluate(() => ((document.querySelector('#verovio-panel svg') as any).kept = true));
    const kept = () => page.evaluate(() => (document.querySelector('#verovio-panel svg') as any).kept === true);
    await openTab(page);
    await notationSettled(page);
    await page.waitForTimeout(500); // the layout that opening the toolbox asks for
    await page.locator('g#b1 .notehead').first().click();
    await keep();
    await page.locator('#mtLyricsSetStart').click();
    await expect(scope(page)).toContainText('verse 1 · from m. 2 #b1');
    // a click on the notation right after the button is taken
    await page.locator('g#c1 .notehead').first().click();
    await expect(marked(page)).toHaveText(['Glo-']);
    expect(await selected(page)).toEqual(['c1']);
    await page.locator('#mtLyricsSetStart').click();
    await expect(scope(page)).toContainText('verse 1 · from m. 3 #c1');
    await page.waitForTimeout(500);
    expect(await kept()).toBe(true);
    // the toolbox closed and opened again: the panels change their size, the notation is drawn anew
    await page.locator('#showMeiToolboxButton').click();
    await expect(page.locator('#meiToolbox')).toBeHidden();
    await expect.poll(kept).toBe(false);
    await notationSettled(page);
    await keep();
    await page.locator('#showMeiToolboxButton').click();
    await expect(page.locator('#meiToolbox')).toBeVisible();
    await expect.poll(kept).toBe(false);
  });

  test('3.23 Ctrl+Enter in the text field is a click on Apply, and leaves focus and caret where they are', async ({
    page,
  }) => {
    const caret = () => textField(page).evaluate((field) => (field as HTMLTextAreaElement).selectionStart);
    await openTab(page);
    await startAt(page, 'a1');
    await expect(textField(page)).toHaveValue(slursTextPerSlur);
    // Cmd where the browser says it runs on a Mac, Ctrl elsewhere, as the app tells them apart
    const isMac = await page.evaluate(() =>
      ((navigator as any).userAgentData?.platform || navigator.platform || '').toLowerCase().startsWith('mac')
    );
    const modifier = isMac ? 'Meta' : 'Control';
    // the button names the key
    await expect(applyButton(page).locator('.keyShortCut')).toHaveText((isMac ? '\u2318' : 'Ctrl') + '\u21B5');
    const before = await editorValue(page);
    const steps = await undoSteps(page);

    // nothing to write: the key does nothing, and makes no line break either
    await caretAt(page, 5);
    await page.keyboard.press(modifier + '+Enter');
    await expect(textField(page)).toHaveValue(slursTextPerSlur);
    expect(await editorValue(page)).toBe(before);
    expect(await undoSteps(page)).toBe(steps);

    // a changed text is written, in one step; the field keeps the focus and the caret
    const text = 'A-men lu-ja la__ Glo-ri-a Do *\nmi-ne';
    await textField(page).fill(text);
    await expect(state(page)).toHaveText('2 changes not applied');
    await caretAt(page, 8);
    await page.keyboard.press(modifier + '+Enter');
    await expect(pane(page).locator('.mtRunTitle')).toHaveText('Lyrics: applied');
    expect(await versesOf(page, 'b1')).toEqual([syl('lu', 'i', 'd')]);
    expect(await versesOf(page, 'b2')).toEqual([syl('ja', 't')]);
    expect(await undoSteps(page)).toBe(steps + 1);
    await expect(state(page)).toContainText('in sync with the encoding');
    await expect(textField(page)).toHaveValue(text);
    await expect(textField(page)).toBeFocused();
    expect(await caret()).toBe(8);

    // typed and pressed at once, before the comparison has followed the typing: the text as it
    // is then is what is written
    const prevented = await textField(page).evaluate((field, [text, isMac]) => {
      const f = field as HTMLTextAreaElement;
      f.select();
      document.execCommand('insertText', false, text);
      const key = new KeyboardEvent('keydown', {
        key: 'Enter',
        ctrlKey: !isMac,
        metaKey: isMac,
        bubbles: true,
        cancelable: true,
      });
      return !f.dispatchEvent(key);
    }, [slursTextPerSlur, isMac] as [string, boolean]);
    expect(prevented).toBe(true);
    expect(await versesOf(page, 'b1')).toEqual([syl('la')]);
    await expect(page.locator('g#b2 g.syl')).toHaveCount(0);
    expect(await undoSteps(page)).toBe(steps + 2);
    await expect(state(page)).toContainText('in sync with the encoding');

    // Enter alone is a line break, and writes nothing
    await caretAt(page, 5);
    await page.keyboard.press('Enter');
    await expect(textField(page)).toHaveValue(slursTextPerSlur.slice(0, 5) + '\n' + slursTextPerSlur.slice(5));
    expect(await undoSteps(page)).toBe(steps + 2);
  });
});

test.describe('5 The text and its notes on a score of several pages', () => {
  test('5.1 A syllable on another page: the notation turns to it, and the caret stays in the text', async ({ page }) => {
    await notationSettled(page);
    expect(await pageCount(page)).toBeGreaterThan(1);
    expect(await currentPage(page)).toBe(1);
    await page.locator('#showMeiToolboxButton').click();
    await page.evaluate(() => (document.querySelector('.mtTab[data-tab="lyrics"]') as HTMLElement).click());
    const field = page.locator('#mtLyricsText');
    await expect(field).toHaveValue(/\S/);
    // the caret in the last syllable of the verse
    const end = (await field.inputValue()).trimEnd().length - 1;
    await field.focus();
    await field.evaluate((f, end) => (f as HTMLTextAreaElement).setSelectionRange(end, end), end);
    await expect.poll(() => currentPage(page)).toBeGreaterThan(1);
    await expect(page.locator('#verovio-panel g.highlighted').first()).toBeVisible();
    await expect(page.locator('.mtLyricsBackdrop mark')).toHaveCount(1);
    // the page was turned under the field: it still has the keyboard, and its caret
    await expect(field).toBeFocused();
    expect(await field.evaluate((f) => (f as HTMLTextAreaElement).selectionStart)).toBe(end);
  });
});

test.describe('4 Dividing words into syllables', () => {
  // hyphenates words, or a text, with the patterns of a TeX file given as text
  async function divide(page: Page, tex: string, words: string[], language = {}) {
    return page.evaluate(
      async ({ tex, words, language }) => {
        const { hyphenation } = await (window as any).lyricsModules();
        const patterns = hyphenation.parsePatterns(tex);
        return words.map((word) => hyphenation.hyphenateWord(word, patterns, language));
      },
      { tex, words, language }
    );
  }
  // the same with the patterns of a language that the app offers, as the app loads them
  async function divideText(page: Page, code: string, text: string, from = 0, to = 0) {
    return page.evaluate(
      async ({ code, text, from, to }) => {
        const { hyphenation } = await (window as any).lyricsModules();
        const patterns = await hyphenation.loadPatterns(code);
        return hyphenation.hyphenateLyricsText(text, patterns, hyphenation.languages[code], from, to);
      },
      { code, text, from, to }
    );
  }

  test('4.1 Patterns are read from a TeX file and applied by Liang\'s rule', async ({ page }) => {
    // a break before ba, na, ma and st; none after an a that begins a word and is followed by na
    const tex = '% a comment with 1xx in it\n\\patterns{ % and another\n1ba 1na 1ma 1st\n.a2na }\n\\hyphenation{ba-nana}';
    expect(await divide(page, tex, ['cabana', 'Cabana', 'anana', 'banana', 'Banana'])).toEqual([
      'ca-ba-na',
      'Ca-ba-na', // capitals stay
      'ana-na', // the higher number wins, and an even one forbids
      'ba-nana', // a word listed as an exception is divided as listed
      'Ba-nana',
    ]);
    // a single letter may be a syllable; letters without a vowel may not
    expect(await divide(page, tex, ['ama', 'bast', 'st'])).toEqual(['a-ma', 'bast', 'st']);
  });

  test('4.2 German and Latin as the app offers them', async ({ page }) => {
    const german = await divideText(page, 'de', 'Im wunderschönen Monat Mai, als alle Knospen sprangen, Abend, Ufer; »Glocke«');
    expect(german.text).toBe('Im wun-der-schö-nen Mo-nat Mai, als al-le Knos-pen spran-gen, A-bend, U-fer; »Glo-cke«');
    expect(german).toMatchObject({ divided: 8, kept: 0, whole: 3 });
    // an apostrophe for a vowel that was dropped divides, one before a last consonant does not
    expect((await divideText(page, 'de', 'heil\'ge Nacht, ich hab\'s geseh\'n, mächt’ger')).text).toBe(
      'heil\'-ge Nacht, ich hab\'s ge-seh\'n, mächt’-ger'
    );
    // English: the patterns alone would leave ever, over and away whole, and write Hal-lelu-jah; a
    // list of the words they get wrong is loaded with them
    expect(
      (await divideText(page, 'en', 'Amazing grace! How sweet the sound; Hallelujah, for ever and ever, over the river and away. Don\'t worry'))
        .text
    ).toBe('A-maz-ing grace! How sweet the sound; Hal-le-lu-jah, for ev-er and ev-er, o-ver the riv-er and a-way. Don\'t wor-ry');
    const fetched = await page.evaluate(() =>
      performance
        .getEntriesByType('resource')
        .map((entry) => entry.name.replace(/^.*\//, ''))
        .filter((name) => name.includes('en-us'))
        .sort()
    );
    expect(fetched).toEqual(['exceptions-en-us.tex', 'hyph-en-us.tex']);
    // Italian: its patterns know the apostrophe, which belongs to the syllable after it
    expect((await divideText(page, 'it', 'Che farò senza Euridice? Una furtiva lagrima; m\'amò, l’onore dell\'amore')).text).toBe(
      'Che fa-rò sen-za Eu-ri-di-ce? U-na fur-ti-va la-gri-ma; m\'a-mò, l’o-no-re del-l\'a-mo-re'
    );
    // Latin as it is sung: vowels that meet are two syllables, ae and oe one
    expect((await divideText(page, 'la', 'Kyrie eleison. Requiem aeternam dona eis, Domine: Amen. Poena caeli')).text).toBe(
      'Ky-ri-e e-le-i-son. Re-qui-em ae-ter-nam do-na e-is, Do-mi-ne: A-men. Poe-na cae-li'
    );
    // accents may be written as part of the letter or after it, as a combining mark
    const acute = String.fromCharCode(0x301);
    const diaeresis = String.fromCharCode(0x308);
    expect((await divideText(page, 'la', `Dómine, sæculórum; Do${acute}mine`)).text).toBe(`Dó-mi-ne, sæ-cu-ló-rum; Do${acute}-mi-ne`);
    expect((await divideText(page, 'de', `U${diaeresis}bermut, scho${diaeresis}nen`)).text).toBe(
      `U${diaeresis}ber-mut, scho${diaeresis}-nen` // not Ü-ber: the patterns do not split it off
    );
  });

  test('4.4 French as it is sung: the mute e, its elision, and vowels that are two syllables', async ({ page }) => {
    const french = (text: string) => divideText(page, 'fr', text).then((result) => result.text);
    // a last mute e is a syllable (the pattern file forbids that break, for printed text), also
    // after a vowel; so is a first vowel, also after an apostrophe
    expect(await french('Les donneurs de sérénades et les belles écouteuses échangent des propos fades')).toBe(
      'Les don-neurs de sé-ré-na-des et les bel-les é-cou-teu-ses é-chan-gent des pro-pos fa-des'
    );
    expect(await french('toute ma vie, l’amour, contre toi le sort conspire')).toBe(
      'tou-te ma vi-e, l’a-mour, con-tre toi le sort cons-pi-re'
    );
    // before a word that begins with a vowel the mute e is elided and gets no note of its own;
    // not across punctuation, a line break, an underscore or an asterisk, and not for es or ent
    expect(await french('Je crois entendre encore, caché sous les palmiers, sa voix tendre et sonore comme un chant')).toBe(
      'Je crois en-tendre en-co-re, ca-ché sous les pal-miers, sa voix tendre et so-no-re comme un chant'
    );
    expect(await french('une âme tendre\net fidèle, aimée et belle; tendre _ et, tendre * et')).toBe(
      'une â-me ten-dre\net fi-dè-le, ai-mée et bel-le; ten-dre _ et, ten-dre * et'
    );
    // an aspirated h is a consonant, a mute one is none
    expect(await french('une haine, une heure')).toBe('u-ne hai-ne, une heu-re');
    // two vowels that are two syllables by spelling and sound; and pairs that are one
    expect(await french('prier, oublier, la fille, le rayon joyeux, le pays, l’océan, le poète, Noël')).toBe(
      'pri-er, ou-bli-er, la fil-le, le ra-yon jo-yeux, le pa-ys, l’o-cé-an, le po-è-te, No-ël'
    );
    expect(await french('inespérée, brouillard, bruit, lumière, dieu, mieux, quelque, langue, étaient')).toBe(
      'i-nes-pé-ré-e, brouil-lard, bruit, lu-miè-re, dieu, mieux, quel-que, lan-gue, é-taient'
    );
    // accents written as combining marks
    const acute = String.fromCharCode(0x301);
    expect(await french(`e${acute}couter, re${acute}pe${acute}ter`)).toBe(`e${acute}-cou-ter, re${acute}-pe${acute}-ter`);
  });

  test('4.5 The language of a text is guessed from its small words, or not at all', async ({ page }) => {
    const guesses = await page.evaluate(async (texts) => {
      const { hyphenation } = await (window as any).lyricsModules();
      return texts.map((text) => hyphenation.detectLanguage(text));
    }, [
      'Amazing grace! How sweet the sound, that saved a wretch like me',
      'Les donneurs de sérénades et les belles écouteuses échangent des propos fades',
      'Im wun-der-schö-nen Mo-nat Mai, als al-le Knos-pen spran-gen',
      'Che farò senza Euridice? Dove andrò senza il mio ben?',
      'Gloria in excelsis Deo, et in terra pax hominibus bonae voluntatis',
      'L’amour est un oiseau rebelle', // an apostrophe leaves a small word, too
      '', // nothing
      'Hallelujah, hallelujah', // no small word
      'la la la', // a word that three languages share
    ]);
    expect(guesses).toEqual(['en', 'fr', 'de', 'it', 'la', 'fr', '', '', '']);
  });

  test('4.3 What is marked up already stays as it is, and only hyphens are added', async ({ page }) => {
    // a word with a hyphen, also where it goes on after an underscore; underscores, asterisks, braces, backslashes
    const marked = await divideText(page, 'de', 'Wun-derschönen Monat_ _ * {Mai en}- fro- _ her Knospen\n  Wasser\\-fall\tsprangen');
    expect(marked.text).toBe('Wun-derschönen Mo-nat_ _ * {Mai en}- fro- _ her Knos-pen\n  Wasser\\-fall\tspran-gen');
    expect(marked).toMatchObject({ divided: 3, kept: 1 }); // fro- goes on from the syllable in braces
    // a second run changes nothing, and counts what it left alone
    const again = await divideText(page, 'de', marked.text);
    expect(again.text).toBe(marked.text);
    expect(again).toMatchObject({ divided: 0, kept: 4 });
    // a word goes on after further hyphens, spaced or not, and after a run of both
    const spaced = await divideText(page, 'de', 'fro - - herlich, fro-_ herlich, fro_ - herlich, herlich_ _ Knospen');
    expect(spaced.text).toBe('fro - - herlich, fro-_ herlich, fro_ - herlich, her-lich_ _ Knos-pen');
    // only the words that the selection touches
    const text = 'Knospen sprangen wunderschönen';
    expect((await divideText(page, 'de', text, 10, 12)).text).toBe('Knospen spran-gen wunderschönen');
    expect((await divideText(page, 'de', text, 6, 9)).text).toBe('Knos-pen spran-gen wunderschönen');
  });
});
