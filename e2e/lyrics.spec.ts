import { test, expect, Page } from '@playwright/test';
import { readFileSync } from 'fs';
import { join } from 'path';
import { setupPage, openLocalMei } from './setup';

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

test.beforeEach(async ({ page }) => {
  await setupPage(page);
  await provideModules(page);
});

test.describe('1 Reading lyrics', () => {
  test('1.1 Plain-text lyrics are parsed into one token per note', async ({ page }) => {
    const s = (text: string, connector = 'none') => ({ text, connector });
    const skip = { skip: true };
    expect(await parse(page, 'Ky-ri-e_ _ lei-son')).toEqual([
      s('Ky', 'hyphen'),
      s('ri', 'hyphen'),
      s('e', 'extender'),
      skip,
      s('lei', 'hyphen'),
      s('son'),
    ]);
    // an underscore on its own gives the syllable before it its extender
    expect(await parse(page, 'a _ _ b')).toEqual([s('a', 'extender'), skip, skip, s('b')]);
    expect(await parse(page, 'a__ b')).toEqual([s('a', 'extender'), skip, s('b')]);
    // a word that continues across a note without a syllable keeps its hyphen
    expect(await parse(page, 'glo- _ ri-a')).toEqual([s('glo', 'hyphen'), skip, s('ri', 'hyphen'), s('a')]);
    expect(await parse(page, 'glo - ri-a')).toEqual([s('glo', 'hyphen'), skip, s('ri', 'hyphen'), s('a')]);
    // LilyPond's connectors stand for no note
    expect(await parse(page, 'Ky -- ri -- e __ _ _')).toEqual([
      s('Ky', 'hyphen'),
      s('ri', 'hyphen'),
      s('e', 'extender'),
      skip,
      skip,
    ]);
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
    const tokens = await parse(page, 'glo- _ ri-a');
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
});

// ############################################################################
// Lyrics entry in the notation
// ############################################################################

const box = (page: Page) => page.locator('#lyricsEntry');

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
    const event = new ClipboardEvent('paste', { clipboardData, bubbles: true, cancelable: true });
    return !document.getElementById('lyricsEntry')!.dispatchEvent(event);
  }, text);
}

test.describe('3 Entering lyrics in the notation', () => {
  test.beforeEach(async ({ page }) => {
    await openLocalMei(page, 'lyrics.mei', lyricsMei);
    await expect(page.locator('g#sy1')).toBeVisible();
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
    // with the cursor inside the text, the arrow keys move it there first
    for (const key of ['End', 'ArrowLeft', 'ArrowRight']) await page.keyboard.press(key);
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
    expect(await paste(page, 'glo- _ ri-a')).toBe(true);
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
});
