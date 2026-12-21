/**
 * Lyrics core: reads and writes the syllables (verse/syl) of notes and chords.
 * It has no user interface; lyrics entry in the notation builds on it.
 *
 * Model
 * - A host is a note outside a chord, or a chord; the verse sits on the host.
 * - A lyric line is the sequence of hosts of one staff and layer (by their @n)
 *   within an mdiv, in document order, for one verse number.
 * - A syllable has a text and a connector to what follows: 'none' (the word
 *   ends), 'hyphen' (the word continues) or 'extender' (a melisma line).
 *
 * Encoding
 * - Written: hyphen as syl@wordpos="i|m" with @con="d", the end of a hyphenated
 *   word as @wordpos="t", a single word without @wordpos, an extender as @con="u".
 * - Read tolerantly: @wordpos="i|m" is a hyphen (that is what Verovio draws);
 *   @con="d" counts as a hyphen only where @wordpos is missing.
 * - A melisma has no length: Verovio ends hyphen and extender at the next
 *   syllable of the verse, so the notes in between simply stay without one.
 * - Nothing is rewritten unless text or connector of a syllable change, so that
 *   moving through existing lyrics never alters an encoding.
 *
 * Push and pull (shiftSyllables())
 * - A push moves the syllable of a host, and the unbroken run of syllables after
 *   it, one note on; the first note without a syllable takes the last of them.
 *   A pull moves the syllable and its run one note back, into a note without a
 *   syllable directly before it. A host without a syllable has nothing to move.
 * - A rest ends a phrase: no syllable is moved across one, nor off the line.
 * - Whatever a host carries in the verse is moved as it is (the verse element,
 *   or a syl inside the host, or its @syl), so that markup, elisions and
 *   xml:ids survive, and other verses of the host stay where they are.
 * - The order of the syllables stays, and with it @wordpos. An extender that a
 *   move leaves directly before a syllable is dropped; none is ever added.
 * - Several steps are that many pushes or pulls, one after the other, as one
 *   edit; shiftPath() tells beforehand where each would lead.
 *
 * Not editable here (reported with a reason, to be edited in the encoding):
 * syllables with markup inside (rend, editorial elements) and verses with
 * several syllables (elisions).
 */

import * as dutils from './dom-utils.js';
import * as utils from './utils.js';
import { addApplicationInfo, replaceInEditor, withSingleUndoStep } from './editor.js';
import { handleEditorChanges } from './main.js';

// ############################################################################
// # Hosts and lyric lines                                                    #
// ############################################################################

function directChildren(element, name) {
  return Array.from(element.children).filter((child) => child.localName === name);
} // directChildren()

// a note outside a chord, or a chord, whatever it carries
function isStructuralHost(element) {
  return (
    element.localName === 'chord' || (element.localName === 'note' && !element.parentElement?.closest('chord'))
  );
} // isStructuralHost()

/**
 * Returns the host (note or chord) that the element with the given xml:id is,
 * or is inside of: the id may be that of a note, a note in a chord, a chord,
 * or a verse or syl.
 * @param {Document} xmlDoc
 * @param {string} id
 * @returns {Element|null}
 */
export function findHost(xmlDoc, id) {
  if (!id) return null;
  const element = xmlDoc.querySelector('[*|id="' + id + '"]');
  if (!element) return null;
  return element.closest('chord') || element.closest('note') || null;
} // findHost()

function isGrace(host) {
  return host.hasAttribute('grace') || !!host.closest('graceGrp');
} // isGrace()

// xml:ids of all notes that a tie element ends on
function tieEndIds(xmlDoc) {
  const ids = new Set();
  xmlDoc.querySelectorAll('tie[endid]').forEach((tie) => ids.add(utils.rmHash(tie.getAttribute('endid'))));
  return ids;
} // tieEndIds()

// whether the host continues a tie (a chord: all of its notes do)
function isTiedTo(host, tieEnds) {
  const tied = (el) => /[mt]/.test(el.getAttribute('tie') || '') || tieEnds.has(el.getAttribute('xml:id'));
  if (tied(host)) return true;
  if (host.localName !== 'chord') return false;
  const notes = Array.from(host.querySelectorAll('note'));
  return notes.length > 0 && notes.every(tied);
} // isTiedTo()

function isRest(element) {
  return ['rest', 'mRest', 'multiRest'].includes(element.localName);
} // isRest()

// the notes, chords and rests of a layer
function lineItemsOf(layer) {
  return Array.from(layer.querySelectorAll('note, chord, rest, mRest, multiRest')).filter(
    (element) => isRest(element) || isStructuralHost(element)
  );
} // lineItemsOf()

// the next/previous layer with the same staff and layer number, within the mdiv
function adjacentLayer(layer, dir) {
  const staffN = layer.closest('staff')?.getAttribute('n') ?? null;
  const layerN = layer.getAttribute('n');
  const root = layer.closest('mdiv') || layer.ownerDocument.documentElement;
  const walker = layer.ownerDocument.createTreeWalker(root, NodeFilter.SHOW_ELEMENT, {
    acceptNode: (el) =>
      el.localName === 'layer' &&
      el.getAttribute('n') === layerN &&
      (el.closest('staff')?.getAttribute('n') ?? null) === staffN
        ? NodeFilter.FILTER_ACCEPT
        : NodeFilter.FILTER_SKIP,
  });
  walker.currentNode = layer;
  return dir === 'backwards' ? walker.previousNode() : walker.nextNode();
} // adjacentLayer()

// all notes, chords and rests of the lyric line after (or before) the host, nearest first
function* lineItems(host, dir = 'forwards') {
  let layer = host.closest('layer');
  if (!layer) return;
  const step = dir === 'backwards' ? -1 : 1;
  let items = lineItemsOf(layer);
  let i = items.indexOf(host);
  while (true) {
    i += step;
    if (i < 0 || i >= items.length) {
      layer = adjacentLayer(layer, dir);
      if (!layer) return;
      items = lineItemsOf(layer);
      i = dir === 'backwards' ? items.length : -1;
      continue;
    }
    yield items[i];
  }
} // lineItems()

// all notes and chords of the lyric line after (or before) the host, nearest first
function* structuralHosts(host, dir = 'forwards') {
  for (const item of lineItems(host, dir)) if (!isRest(item)) yield item;
} // structuralHosts()

/**
 * Returns the next (or previous) host of the lyric line that takes a syllable:
 * grace notes are passed over, as are notes that continue a tie (unless
 * options.skipTied is false). A host that already carries a syllable in the
 * verse is never passed over, so that existing lyrics stay reachable.
 * @param {Element} host
 * @param {string} dir 'forwards' | 'backwards'
 * @param {Object} options
 * @param {string} options.verse verse number (default '1')
 * @param {boolean} options.skipTied (default true)
 * @returns {Element|null} null at the end of the line
 */
export function nextHost(host, dir = 'forwards', options = {}) {
  const verse = options.verse ?? '1';
  const skipTied = options.skipTied ?? true;
  const tieEnds = skipTied ? tieEndIds(host.ownerDocument) : null;
  for (const candidate of structuralHosts(host, dir)) {
    if (readSyllable(candidate, verse).exists) return candidate;
    if (isGrace(candidate)) continue;
    if (skipTied && isTiedTo(candidate, tieEnds)) continue;
    return candidate;
  }
  return null;
} // nextHost()

// ############################################################################
// # Reading                                                                  #
// ############################################################################

function normalizeText(text) {
  // non-breaking spaces are not whitespace here, they belong to a syllable
  return (text || '').replace(/[ \t\n\r]+/g, ' ').replace(/^ | $/g, '');
} // normalizeText()

function connectorOf(syl) {
  const wordpos = syl.getAttribute('wordpos');
  const con = syl.getAttribute('con');
  if (wordpos === 'i' || wordpos === 'm') return 'hyphen';
  if (!wordpos && con === 'd') return 'hyphen';
  if (con === 'u') return 'extender';
  return 'none';
} // connectorOf()

function findVerse(host, n) {
  return directChildren(host, 'verse').find((verse) => (verse.getAttribute('n') || '1') === n) || null;
} // findVerse()

/**
 * Returns the verse numbers present on the host, in ascending order.
 * @param {Element} host
 * @returns {string[]}
 */
export function verseNumbers(host) {
  const numbers = directChildren(host, 'verse').map((verse) => verse.getAttribute('n') || '1');
  if (numbers.length === 0 && (directChildren(host, 'syl').length > 0 || host.hasAttribute('syl'))) {
    numbers.push('1');
  }
  return Array.from(new Set(numbers)).sort((a, b) => Number(a) - Number(b));
} // verseNumbers()

/**
 * Reads the syllable that a host carries in a verse.
 * @param {Element} host note or chord
 * @param {string} n verse number (default '1'); a verse without @n counts as 1,
 * as do a syl directly inside the host and the host's @syl attribute
 * @returns {{host: Element, verse: Element|null, syl: Element|null,
 * fromAttribute: boolean, exists: boolean, text: string, connector: string,
 * editable: boolean, reason: string}} connector is 'none' | 'hyphen' |
 * 'extender'; where editable is false, reason says why: 'markup' | 'severalSyllables'
 */
export function readSyllable(host, n = '1') {
  n = String(n);
  const result = {
    host: host,
    verse: findVerse(host, n),
    syl: null,
    fromAttribute: false,
    exists: false,
    text: '',
    connector: 'none',
    editable: true,
    reason: '',
  };
  let syls = [];
  if (result.verse) {
    syls = Array.from(result.verse.querySelectorAll('syl'));
  } else if (n === '1') {
    syls = directChildren(host, 'syl');
    if (syls.length === 0 && host.hasAttribute('syl')) {
      result.fromAttribute = true;
      result.exists = true;
      result.text = normalizeText(host.getAttribute('syl'));
      return result;
    }
  }
  if (syls.length === 0) return result;

  result.exists = true;
  result.syl = syls[syls.length - 1]; // the last one connects to the next host
  result.connector = connectorOf(result.syl);
  result.text = syls.map((syl) => normalizeText(syl.textContent)).join(' ');
  if (syls.length > 1) {
    result.editable = false;
    result.reason = 'severalSyllables';
  } else if (result.syl.children.length > 0 || (result.verse && result.syl.parentElement !== result.verse)) {
    result.editable = false;
    result.reason = 'markup';
  }
  return result;
} // readSyllable()

// the nearest syllable of the verse before (or after) the host, null if there is none
function adjacentSyllable(host, n, dir) {
  for (const candidate of structuralHosts(host, dir)) {
    const syllable = readSyllable(candidate, n);
    if (syllable.exists) return syllable;
  }
  return null;
} // adjacentSyllable()

// ############################################################################
// # Plain-text lyrics                                                        #
// ############################################################################

/**
 * Parses plain-text lyrics into tokens, one per host: syllables
 * ({text, connector}) and skipped hosts ({skip: true}).
 *
 *   Ky-ri-e__ e--le-i-son
 *
 * - Whitespace separates words; a hyphen separates the syllables of a word.
 * - An underscore after a syllable gives it an extender.
 * - Hyphens and underscores count: the first is the connector, every further
 *   one a host without a syllable, a skipped note within a word (glo--ri-a) or
 *   a held note at its end (e__). Whitespace among them does not matter:
 *   'glo - - ri-a' is 'glo--ri-a'. A run of both is a hyphen where it has one.
 * - Hyphens and underscores that follow no syllable (at the start, or after an
 *   asterisk) are each a host without a syllable.
 * - An asterisk is a host without a syllable that leaves the syllable before it
 *   as it is.
 * - Braces hold a syllable that cannot be written as plain text (one with
 *   markup, an elision of several syl elements, an empty syl), as
 *   lyricsToText() writes it: '{glo ria}', with hyphens or underscores after
 *   the closing brace for its connector. The token is marked as protected.
 * - A backslash takes the next character literally: '\-', '\_', '\*', '\{',
 *   '\ ', '\\'. Non-breaking spaces stay inside a syllable.
 * @param {string} text
 * @param {Object} options
 * @param {boolean} options.positions give each token the index in the text at
 * which it begins, as `at`, and the index after its last character, as `to`: a
 * syllable reaches to the end of the hyphen or underscore that is its connector
 * (default false)
 * @returns {Array<{text: string, connector: string, protected?: boolean}|{skip: boolean}>}
 */
export function parseLyricsText(text, options = {}) {
  const tokens = [];
  const add = (token, at, to) => {
    if (options.positions) {
      token.at = at;
      token.to = to;
    }
    tokens.push(token);
  };
  const isSpace = (c) => c === ' ' || c === '\t' || c === '\n' || c === '\r';
  const isConnector = (c) => c === '-' || c === '_';
  // the index of the brace that closes the one at `from`, or -1
  const closingBrace = (from) => {
    for (let k = from + 1; k < text.length; k++) {
      if (text[k] === '\\') k++;
      else if (text[k] === '}') return k;
    }
    return -1;
  };
  let buffer = '';
  let bufferAt = 0; // where the syllable in the buffer begins
  const flush = (connector, to) => {
    if (buffer) add({ text: buffer, connector: connector }, bufferAt, to);
    buffer = '';
  };
  let i = 0;
  while (i < text.length) {
    const c = text[i];
    if (c === '\\' && i + 1 < text.length) {
      if (!buffer) bufferAt = i;
      buffer += text[i + 1];
      i += 2;
    } else if (isSpace(c)) {
      flush('none', i);
      i++;
    } else if (c === '*') {
      flush('none', i);
      add({ skip: true }, i, i + 1);
      i++;
    } else if (c === '{' && !buffer && closingBrace(i) > 0) {
      const close = closingBrace(i);
      const token = { text: text.slice(i + 1, close).replace(/\\(.)/gs, '$1'), connector: 'none', protected: true };
      add(token, i, close + 1);
      i = close + 1;
    } else if (isConnector(c)) {
      // a run of hyphens and underscores, whitespace among them included
      flush('none', i);
      const run = []; // where each of its characters is
      let j = i;
      while (j < text.length && (isConnector(text[j]) || isSpace(text[j]))) {
        if (isConnector(text[j])) run.push(j);
        j++;
      }
      const last = tokens[tokens.length - 1];
      let first = 0; // the first character that stands for a host
      if (last && !last.skip) {
        last.connector = run.some((k) => text[k] === '-') ? 'hyphen' : 'extender';
        if (options.positions) last.to = run[0] + 1;
        first = 1;
      }
      for (let k = first; k < run.length; k++) add({ skip: true }, run[k], run[k] + 1);
      i = j;
    } else {
      if (!buffer) bufferAt = i;
      buffer += c;
      i++;
    }
  }
  flush('none', text.length);
  return tokens;
} // parseLyricsText()

// ############################################################################
// # Writing                                                                  #
// ############################################################################

// @wordpos of a syllable, given its connector and whether a hyphen leads to it
function wordposFor(connector, hyphenBefore) {
  if (connector === 'hyphen') return hyphenBefore ? 'm' : 'i';
  return hyphenBefore ? 't' : null;
} // wordposFor()

function setOrRemoveAttribute(element, name, value) {
  if (value === null) element.removeAttribute(name);
  else element.setAttribute(name, value);
} // setOrRemoveAttribute()

function writeConnector(syl, connector, hyphenBefore) {
  setOrRemoveAttribute(syl, 'wordpos', wordposFor(connector, hyphenBefore));
  if (connector === 'hyphen') {
    syl.setAttribute('con', 'd');
  } else if (connector === 'extender') {
    syl.setAttribute('con', 'u');
  } else if (['d', 'u'].includes(syl.getAttribute('con'))) {
    syl.removeAttribute('con'); // other values (space, tilde, ...) are left alone
  }
} // writeConnector()

// a new element with an xml:id: the one given, or a new one
function createElement(v, name, id = '') {
  const element = v.xmlDoc.createElementNS(dutils.meiNameSpace, name);
  element.setAttributeNS(dutils.xmlNameSpace, 'xml:id', id || utils.generateXmlId(name, v.xmlIdStyle));
  return element;
} // createElement()

// inserts a new verse among the verses of the host, in the order of @n
function insertVerse(host, verse) {
  const verses = directChildren(host, 'verse');
  const n = Number(verse.getAttribute('n') || '1');
  const following = verses.find((other) => Number(other.getAttribute('n') || '1') > n);
  if (following) host.insertBefore(verse, following);
  else if (verses.length > 0) host.insertBefore(verse, verses[verses.length - 1].nextSibling);
  else host.appendChild(verse);
} // insertVerse()

// the innermost of the given elements that can be found in the editor by its xml:id
function addressable(...elements) {
  return elements.find((element) => element && element.getAttribute('xml:id'));
} // addressable()

// corrects @wordpos of the following syllable, after the hyphen leading to it changed
function adjustFollowingSyllable(cm, host, n, hyphenBefore, searchFrom) {
  const next = adjacentSyllable(host, n, 'forwards');
  if (!next || !next.syl || !next.editable) return;
  const wordpos = wordposFor(next.connector, hyphenBefore);
  if (wordpos === next.syl.getAttribute('wordpos')) return;
  setOrRemoveAttribute(next.syl, 'wordpos', wordpos);
  replaceInEditor(cm, addressable(next.syl, next.verse, next.host), false, [], false, searchFrom);
} // adjustFollowingSyllable()

/**
 * Sets, changes or (with an empty text) removes the syllable of a host, in
 * xmlDoc and editor; to be called within runEdit().
 * @returns {{ok: boolean, changed: boolean, reason: string, start: Object|null}}
 * reason, if not ok: 'noId' | 'markup' | 'severalSyllables' | 'notInEditor';
 * start is the editor position of the change. ids may give the xml:ids for a
 * verse and a syl that are created ({verse, syl}).
 */
function applySyllable(v, cm, host, n, text, connector, searchFrom = null, ids = {}) {
  const result = { ok: false, changed: false, reason: '', start: null };
  if (!host.getAttribute('xml:id')) {
    result.reason = 'noId';
    return result;
  }
  const current = readSyllable(host, n);
  if (!current.editable) {
    result.reason = current.reason;
    return result;
  }
  text = normalizeText(text);
  if (!['hyphen', 'extender'].includes(connector)) connector = 'none';
  result.ok = true;
  if (!text && !current.exists) return result;
  if (text && current.exists && current.text === text && current.connector === connector) return result;

  const previous = adjacentSyllable(host, n, 'backwards');
  const hyphenBefore = previous ? previous.connector === 'hyphen' : false;
  // the hyphen that led to the following syllable so far, and from now on
  const oldHyphenAfter = current.exists ? current.connector === 'hyphen' : hyphenBefore;
  let newHyphenAfter;
  let target; // the element to be replaced in the editor

  if (!text) {
    // remove the syllable, and with it a verse that held nothing else
    if (current.fromAttribute) host.removeAttribute('syl');
    else if (current.verse && current.verse.children.length <= 1) current.verse.remove();
    else current.syl.remove();
    target = host;
    newHyphenAfter = hyphenBefore;
  } else {
    let syl = current.syl;
    if (syl) {
      target = addressable(syl, current.verse, host);
    } else {
      // no syllable yet, or one in @syl that becomes an element
      syl = createElement(v, 'syl', ids.syl);
      let verse = current.verse; // may exist without a syllable
      if (!verse) {
        verse = createElement(v, 'verse', ids.verse);
        verse.setAttribute('n', n);
        insertVerse(host, verse);
      }
      verse.appendChild(syl);
      if (current.fromAttribute) host.removeAttribute('syl');
      target = host;
    }
    syl.textContent = text;
    writeConnector(syl, connector, hyphenBefore);
    newHyphenAfter = connector === 'hyphen';
  }

  const range = replaceInEditor(cm, target, false, [], false, searchFrom);
  if (!range.start || range.start === -1) {
    v.xmlDocOutdated = true; // xmlDoc has run ahead of the editor
    result.ok = false;
    result.reason = 'notInEditor';
    return result;
  }
  result.changed = true;
  result.start = range.start;
  if (oldHyphenAfter !== newHyphenAfter) adjustFollowingSyllable(cm, host, n, newHyphenAfter, range.start);
  return result;
} // applySyllable()

// runs editFn as one mei-friend edit: one undo step, one notation update
function runEdit(v, cm, editFn) {
  return withSingleUndoStep(cm, () => {
    v.loadXml(cm.getValue());
    v.allowCursorActivity = false;
    cm.blockChanges = true;
    let result;
    try {
      // As one operation of the editor, so that its changes are one entry of the undo history,
      // however many they are: the history keeps 200 entries, and an edit of more (a whole verse)
      // would lose its first changes there, and could not be undone completely.
      cm.operation(() => {
        result = editFn();
        if (result.changed) addApplicationInfo(v, cm);
      });
    } finally {
      cm.blockChanges = false;
      v.allowCursorActivity = true;
    }
    if (result.changed) handleEditorChanges();
    return result;
  });
} // runEdit()

/**
 * Sets the syllable of a note or chord in a verse, creating verse and syl
 * where needed, in one undo step. An empty text removes the syllable. Nothing
 * is written if text and connector are what the encoding has already.
 * @param {Viewer} v
 * @param {CodeMirror} cm
 * @param {string} hostId xml:id of the note or chord (or of anything inside it)
 * @param {string} n verse number
 * @param {string} text
 * @param {string} connector 'none' | 'hyphen' | 'extender'
 * @param {Object} ids the xml:ids for a verse and a syl that are created
 * ({verse, syl}); by default new ones
 * @returns {{ok: boolean, changed: boolean, reason: string}} reason, if not ok:
 * 'noHost' | 'noId' | 'markup' | 'severalSyllables' | 'notInEditor'
 */
export function setSyllable(v, cm, hostId, n = '1', text = '', connector = 'none', ids = {}) {
  return runEdit(v, cm, () => {
    const host = findHost(v.xmlDoc, hostId);
    if (!host) return { ok: false, changed: false, reason: 'noHost' };
    const { ok, changed, reason } = applySyllable(v, cm, host, String(n), text, connector, null, ids);
    return { ok, changed, reason };
  });
} // setSyllable()

/**
 * A syllable written while it is still being typed
 * --------------------------------------------------
 * showSyllable() writes a syllable to xmlDoc and editor as setSyllable() would,
 * for the encoding to show what is typed, and holds everything else back: no
 * undo step is left, nothing is stored, validated or rendered. Each call first
 * takes back what the call before has written, so that the encoding is always
 * the one from before the first call with this one syllable set. In the end,
 * hideSyllable() takes it back for good, and the caller writes what is to stay
 * with setSyllable() (passing the same ids, so that elements keep them).
 *
 * @param {Viewer} v
 * @param {CodeMirror} cm
 * @returns {Object} what the calls below share: the undo history as it is now
 */
export function beginShownSyllable(v, cm) {
  v.loadXml(cm.getValue());
  return { history: cm.getHistory(), undo: cm.historySize().undo, restore: null, start: null };
} // beginShownSyllable()

// runs fn as an edit of the editor that the app does not react to
function unnoticed(v, cm, fn) {
  v.allowCursorActivity = false;
  cm.blockChanges = true;
  try {
    cm.operation(fn);
  } finally {
    cm.blockChanges = false;
    v.allowCursorActivity = true;
  }
} // unnoticed()

/**
 * Takes back what showSyllable() has written: editor, undo history and xmlDoc
 * are as they were at beginShownSyllable().
 * @param {Viewer} v
 * @param {CodeMirror} cm
 * @param {Object} shown as returned by beginShownSyllable()
 */
export function hideSyllable(v, cm, shown) {
  if (!shown.restore) return;
  unnoticed(v, cm, () => {
    for (let i = 0; i < 50 && cm.historySize().undo > shown.undo; i++) cm.undo();
    cm.setHistory(shown.history); // and nothing to redo that was not there before
  });
  shown.restore();
  shown.restore = null;
} // hideSyllable()

/**
 * Writes a syllable for the time being; see beginShownSyllable().
 * @param {Viewer} v
 * @param {CodeMirror} cm
 * @param {Object} shown as returned by beginShownSyllable()
 * @param {string} hostId
 * @param {string} n verse number
 * @param {string} text
 * @param {string} connector 'none' | 'hyphen' | 'extender'
 * @param {Object} ids as for setSyllable()
 * @returns {{ok: boolean, changed: boolean, reason: string}} as setSyllable()
 */
export function showSyllable(v, cm, shown, hostId, n = '1', text = '', connector = 'none', ids = {}) {
  hideSyllable(v, cm, shown);
  const host = findHost(v.xmlDoc, hostId);
  if (!host) return { ok: false, changed: false, reason: 'noHost' };
  // what the edit may touch: the host, and @wordpos of the syllable after it
  const before = host.cloneNode(true);
  const next = adjacentSyllable(host, String(n), 'forwards')?.syl;
  const wordpos = next ? next.getAttribute('wordpos') : null;
  let result;
  unnoticed(v, cm, () => (result = applySyllable(v, cm, host, String(n), text, connector, shown.start, ids)));
  if (result.start) shown.start = result.start;
  shown.restore = () => {
    if (host.ownerDocument !== v.xmlDoc || !host.isConnected) {
      v.xmlDocOutdated = true; // the encoding has been read anew meanwhile, with the syllable in it
      return;
    }
    host.replaceWith(before);
    if (next) setOrRemoveAttribute(next, 'wordpos', wordpos);
    v.xmlDocOutdated = false; // the editor is back where xmlDoc is
  };
  return { ok: result.ok, changed: result.changed, reason: result.reason };
} // showSyllable()

/**
 * Removes the syllable of a note or chord in a verse, in one undo step.
 * @param {Viewer} v
 * @param {CodeMirror} cm
 * @param {string} hostId
 * @param {string} n verse number
 * @returns {{ok: boolean, changed: boolean, reason: string}} see setSyllable()
 */
export function removeSyllable(v, cm, hostId, n = '1') {
  return setSyllable(v, cm, hostId, n, '');
} // removeSyllable()

/**
 * Spreads tokens (see parseLyricsText()) over the lyric line, starting at a
 * host, in one undo step. It stops at the end of the line, or at a host whose
 * syllable cannot be edited here.
 * @param {Viewer} v
 * @param {CodeMirror} cm
 * @param {string} hostId xml:id of the host that takes the first token
 * @param {string} n verse number
 * @param {Array} tokens
 * @param {Object} options
 * @param {boolean} options.skipTied pass over notes that continue a tie (default true)
 * @param {boolean} options.clearSkipped remove the syllables of skipped hosts
 * instead of leaving them as they are (default false)
 * @returns {{ok: boolean, changed: boolean, reason: string, applied: number,
 * lastHostId: string, nextHostId: string}} applied counts the tokens used up;
 * reason, if not ok: as for setSyllable(), or 'endOfLine'; lastHostId is the
 * host of the last token applied, nextHostId the one that would take the next
 */
export function setSyllables(v, cm, hostId, n = '1', tokens = [], options = {}) {
  n = String(n);
  const skipTied = options.skipTied ?? true;
  return runEdit(v, cm, () => {
    const result = { ok: true, changed: false, reason: '', applied: 0, lastHostId: '', nextHostId: '' };
    let host = findHost(v.xmlDoc, hostId);
    if (!host) return { ...result, ok: false, reason: 'noHost' };
    let searchFrom = null;
    for (const token of tokens) {
      if (!host) {
        result.ok = false;
        result.reason = 'endOfLine';
        break;
      }
      if (!token.skip || options.clearSkipped) {
        const applied = applySyllable(v, cm, host, n, token.skip ? '' : token.text, token.connector, searchFrom);
        if (!applied.ok) {
          result.ok = false;
          result.reason = applied.reason;
          break;
        }
        result.changed = result.changed || applied.changed;
        if (applied.start) searchFrom = applied.start;
      }
      result.applied++;
      result.lastHostId = host.getAttribute('xml:id') || '';
      host = nextHost(host, 'forwards', { verse: n, skipTied: skipTied });
    }
    result.nextHostId = host?.getAttribute('xml:id') || '';
    return result;
  });
} // setSyllables()

// ############################################################################
// # A lyric line as text                                                     #
// ############################################################################

/**
 * The lyrics of a line, read out as plain text and written back from it
 * ----------------------------------------------------------------------
 * lyricsToText() writes the lyrics of a stretch of a lyric line in the syntax of
 * parseLyricsText(); planLyrics() tells what writing a text to the line would
 * do, and applyLyrics() does it. All three see the line as the same slots (the
 * hosts that take a syllable, see lyricSlots()), so that a text that was read
 * out and is written back unchanged finds every syllable on its own host, and
 * nothing is written.
 *
 * - A text stands for the stretch of the line that begins at the start host.
 *   Within it, the text is all there is: a host that the text leaves without a
 *   syllable ('*', '_') loses the one it has.
 * - Without an end host, the stretch is as long as the text, and nothing after
 *   its last token is touched. With one, the stretch ends there: hosts that the
 *   text does not reach lose their syllable, too. So they do with
 *   options.clearRest, where the stretch runs to the end of the line.
 * - Syllables that find no host are left over (surplus); none is written past
 *   the end of the stretch or of the line.
 * - With one syllable per slur (options.perSlur), a host that a slur reaches takes
 *   no syllable. Where the encoding has one there all the same, it is read out, so
 *   that the text shows all there is; written back, the text is laid under the
 *   notes one syllable per slur, and the host under the slur loses its syllable.
 *   Such an encoding is therefore not what its own text asks for, until the text
 *   is applied or the option switched off.
 * - A syllable that cannot be written as plain text (markup, an elision, an
 *   empty syl) is read out in braces, and stays as it is on its host: a text
 *   that would change, move or remove it is not applied at all.
 */

const connectorCharacter = { none: '', hyphen: '-', extender: '_' };

// whether a syllable has to stay as it is, because plain text cannot say what it holds
function isProtected(syllable) {
  return syllable.exists && (!syllable.editable || syllable.text === '');
} // isProtected()

/**
 * Whether two hosts are on the same lyric line.
 * @param {Element} a
 * @param {Element} b
 * @returns {boolean}
 */
export function onSameLine(a, b) {
  const layerA = a.closest('layer');
  const layerB = b.closest('layer');
  if (!layerA || !layerB) return false;
  return (
    (a.closest('mdiv') || null) === (b.closest('mdiv') || null) &&
    layerA.getAttribute('n') === layerB.getAttribute('n') &&
    (layerA.closest('staff')?.getAttribute('n') ?? null) === (layerB.closest('staff')?.getAttribute('n') ?? null)
  );
} // onSameLine()

/**
 * The hosts of a lyric line that a slur reaches without beginning there: with
 * one syllable per slur, they take none. A slur is a slur element with @startid
 * and @endid, or @slur on notes and chords; both of its ends have to be on the
 * line. A slur that begins on a grace note belongs to the first note after it.
 * @param {Element[]} items the notes, chords and rests of the whole line
 * @param {Element} root the mdiv of the line
 * @param {string|null} staffN
 * @returns {{covered: Set<Element>, notRead: number}} notRead counts the slur
 * elements of the staff that have no @startid or @endid
 */
function hostsUnderSlurs(items, root, staffN) {
  const hosts = items.filter((item) => !isRest(item));
  const elementsOf = (host) => [host, ...host.querySelectorAll('note')];
  const index = new Map(); // xml:id of a host, or of a note in a chord, to its place in hosts
  hosts.forEach((host, i) => {
    for (const element of elementsOf(host)) {
      const id = element.getAttribute('xml:id');
      if (id) index.set(id, i);
    }
  });
  const result = { covered: new Set(), notRead: 0 };
  const cover = (from, to) => {
    while (from < to && isGrace(hosts[from])) from++;
    for (let i = from + 1; i <= to; i++) result.covered.add(hosts[i]);
  };
  root.querySelectorAll('slur').forEach((slur) => {
    if (!slur.hasAttribute('startid') || !slur.hasAttribute('endid')) {
      const staves = (slur.getAttribute('staff') || '').split(/\s+/).filter(Boolean);
      if (staves.length === 0 || staves.includes(staffN)) result.notRead++;
      return;
    }
    const from = index.get(utils.rmHash(slur.getAttribute('startid')));
    const to = index.get(utils.rmHash(slur.getAttribute('endid')));
    if (from !== undefined && to !== undefined) cover(from, to);
  });
  // @slur: 'i1' begins a slur, 't1' ends it; several are separated by spaces
  const begun = new Map();
  hosts.forEach((host, i) => {
    for (const element of elementsOf(host)) {
      for (const value of (element.getAttribute('slur') || '').split(/\s+/).filter(Boolean)) {
        const number = value.slice(1);
        if (value[0] === 'i') {
          begun.set(number, i);
        } else if (value[0] === 't' && begun.has(number)) {
          cover(begun.get(number), i);
          begun.delete(number);
        }
      }
    }
  });
  return result;
} // hostsUnderSlurs()

/**
 * The slots of a lyric line from a host on: the hosts that take a syllable, in
 * order. The start host is one, and so is every host that carries a syllable
 * in the verse; of the others, grace notes are passed over, as are notes that
 * continue a tie and, with options.perSlur, notes that a slur reaches. A host
 * that a slur reaches and that is only there for the syllable it carries is
 * marked `under`: it is read out, but takes no syllable of a text (planLyrics()).
 * Each slot lists as `members` the hosts that are passed over and sound its
 * syllable: grace notes before it, and after it the notes that continue a tie
 * or that a slur reaches, up to the next slot or rest.
 * @param {Document} xmlDoc
 * @param {string} hostId xml:id of the start host (or of anything inside it)
 * @param {string} n verse number
 * @param {Object} options
 * @param {boolean} options.skipTied pass over notes that continue a tie (default true)
 * @param {boolean} options.perSlur one syllable per slur (default false)
 * @param {string} options.endId xml:id of the host the stretch ends with; by
 * default it runs to the end of the line
 * @returns {{slots: Array<{host: Element, afterRest: boolean, under: boolean, members: Array<Element>}>,
 * reason: string, endFound: boolean, slursNotRead: number}} afterRest: a rest
 * lies between the slot and the one before; reason: 'noHost' if there is no
 * start host
 */
export function lyricSlots(xmlDoc, hostId, n = '1', options = {}) {
  n = String(n);
  const result = { slots: [], reason: '', endFound: false, slursNotRead: 0 };
  const start = findHost(xmlDoc, hostId);
  if (!start || !start.closest('layer')) return { ...result, reason: 'noHost' };
  const end = options.endId ? findHost(xmlDoc, options.endId) : null;
  const skipTied = options.skipTied ?? true;
  const tieEnds = skipTied ? tieEndIds(xmlDoc) : null;
  // a slur may reach the stretch from before its start host
  const before = options.perSlur ? Array.from(lineItems(start, 'backwards')).reverse() : [];
  const items = before.concat([start], Array.from(lineItems(start, 'forwards')));
  let covered = new Set();
  if (options.perSlur) {
    const staffN = start.closest('staff')?.getAttribute('n') ?? null;
    const slurs = hostsUnderSlurs(items, start.closest('mdiv') || xmlDoc.documentElement, staffN);
    covered = slurs.covered;
    result.slursNotRead = slurs.notRead;
  }
  let afterRest = false;
  let graces = []; // grace notes that wait for their main note
  let slot = null; // the slot that passed-over notes belong to; none after a rest
  for (let i = before.length; i < items.length; i++) {
    const item = items[i];
    if (isRest(item)) {
      afterRest = true;
      slot = null;
      continue;
    }
    const passedOver = isGrace(item) || (skipTied && isTiedTo(item, tieEnds)) || covered.has(item);
    if (item === start || !passedOver || readSyllable(item, n).exists) {
      slot = { host: item, afterRest: afterRest, under: item !== start && covered.has(item), members: graces };
      graces = [];
      result.slots.push(slot);
      afterRest = false;
    } else if (isGrace(item)) {
      graces.push(item);
    } else if (slot) {
      slot.members.push(item);
    }
    if (item === end) {
      result.endFound = true;
      break;
    }
  }
  return result;
} // lyricSlots()

/**
 * Reads the lyrics of a stretch of a lyric line out as plain text, in the
 * syntax of parseLyricsText(), with a new line of text after every rest.
 * A host without a syllable is written as a further '-' or '_' of the syllable
 * whose hyphen or extender leads to it (glo--ri-a, e__), and as '*'
 * elsewhere: an underscore would give a syllable without connector an
 * extender when the text is written back. Hosts without a syllable at the end
 * of the stretch are left out.
 * @param {Document} xmlDoc
 * @param {string} hostId xml:id of the start host
 * @param {string} n verse number
 * @param {Object} options as for lyricSlots()
 * @returns {{text: string, reason: string, slots: number, syllables: number,
 * protected: number, startId: string, endId: string, slursNotRead: number}}
 * slots counts the hosts of the stretch that take a syllable, protected the
 * syllables written in braces; endId is the last host of the stretch
 */
export function lyricsToText(xmlDoc, hostId, n = '1', options = {}) {
  n = String(n);
  const line = lyricSlots(xmlDoc, hostId, n, options);
  const result = {
    text: '',
    reason: line.reason,
    slots: line.slots.length,
    syllables: 0,
    protected: 0,
    startId: '',
    endId: '',
    slursNotRead: line.slursNotRead,
  };
  if (line.reason) return result;
  const parts = [];
  let leading = null; // the connector that leads to the host, null where there is none to keep
  for (const slot of line.slots) {
    if (slot.afterRest) leading = null;
    const syllable = readSyllable(slot.host, n);
    let part;
    let joined = false; // a further hyphen or underscore of the syllable before
    if (!syllable.exists) {
      joined = leading === 'hyphen' || leading === 'extender';
      part = joined ? connectorCharacter[leading] : '*';
      if (!joined) leading = null;
    } else {
      if (isProtected(syllable)) {
        part = '{' + syllable.text.replace(/[\\}]/g, '\\$&') + '}';
        result.protected++;
      } else {
        part = syllable.text.replace(/[\\\-_*{ \t\n\r]/g, '\\$&');
      }
      part += connectorCharacter[syllable.connector];
      leading = syllable.connector;
      result.syllables++;
    }
    parts.push({
      part: part,
      blank: !syllable.exists,
      joined: joined,
      newLine: slot.afterRest,
      hyphen: leading === 'hyphen',
    });
  }
  while (parts.length > 0 && parts[parts.length - 1].blank) parts.pop();
  // the syllables of a word are written together, as in 'Ky-ri-e' or 'glo--ri-a', and a syllable
  // with the hyphens or underscores that hold it, as in 'e__'
  const separator = (p, i) => {
    if (i === 0) return '';
    if (p.newLine) return '\n';
    if (p.joined) return '';
    return parts[i - 1].hyphen && !p.blank ? '' : ' ';
  };
  result.text = parts.map((p, i) => separator(p, i) + p.part).join('');
  result.startId = line.slots[0].host.getAttribute('xml:id') || '';
  result.endId = line.slots[line.slots.length - 1].host.getAttribute('xml:id') || '';
  return result;
} // lyricsToText()

/**
 * Tells which note each token of a text belongs to: one entry per host of the
 * stretch that takes a token, in the order of the tokens, as planLyrics() lays
 * them (the token at index i of parseLyricsText() goes to entry i). Used to
 * show the syllable of a text in the notation and in the encoding, and the
 * syllable of a selected note in the text.
 * @param {Document} xmlDoc
 * @param {string} hostId xml:id of the start host
 * @param {string} n verse number
 * @param {Object} options as for lyricSlots()
 * @returns {Array<{hostId: string, sylId: string, ids: Array<string>}>} hostId:
 * the host; sylId: the syl element it carries in the verse ('' if it has none,
 * or one without xml:id); ids: the xml:ids of the host and of the hosts that
 * sound its syllable without taking one (see lyricSlots(), and hosts under a
 * slur that carry a syllable which one syllable per slur passes over), and of
 * all that is inside them (the notes of a chord, verses, syllables, accidentals).
 * Empty without a start host
 */
export function lyricsLinks(xmlDoc, hostId, n = '1', options = {}) {
  n = String(n);
  const line = lyricSlots(xmlDoc, hostId, n, options);
  const links = [];
  if (line.reason) return links;
  const idOf = (element) => element?.getAttribute('xml:id') || '';
  const idsIn = (element) => [element, ...element.querySelectorAll('*')].map(idOf).filter(Boolean);
  for (const slot of line.slots) {
    const ids = [slot.host, ...slot.members].flatMap(idsIn);
    if (slot.under && links.length > 0) {
      links[links.length - 1].ids.push(...ids); // it takes no token: it goes with the one before
      continue;
    }
    links.push({ hostId: idOf(slot.host), sylId: idOf(readSyllable(slot.host, n).syl), ids: ids });
  }
  return links;
} // lyricsLinks()

// what applying tokens to a stretch of a lyric line would do; see planLyrics(),
// which returns the same without the host elements
function planLyricsOnLine(xmlDoc, hostId, n, tokens, options) {
  const line = lyricSlots(xmlDoc, hostId, n, options);
  const result = {
    ok: true,
    reason: line.reason,
    entries: [],
    counts: {
      unchanged: 0,
      added: 0,
      changed: 0,
      removed: 0,
      kept: 0,
      extendersAdded: 0,
      extendersDropped: 0,
      underSlur: 0,
    },
    problems: 0,
    surplus: [],
    following: 0,
    syllables: tokens.filter((token) => !token.skip).length,
    slots: line.slots.length,
    lastHostId: '',
    endHostId: '',
    slursNotRead: line.slursNotRead,
  };
  if (!result.reason && options.endId && !line.endFound) result.reason = 'noEnd';
  if (result.reason) return { ...result, ok: false };

  const fixedEnd = !!options.endId || !!options.clearRest;
  const stateOf = (syllable) => (syllable.exists ? { text: syllable.text, connector: syllable.connector } : null);
  const idOf = (host) => host.getAttribute('xml:id') || '';
  let next = 0; // the token that the next slot takes
  let reached = 0; // the slots that the text reaches
  for (const slot of line.slots) {
    const pastText = next >= tokens.length;
    if (pastText && !fixedEnd) break;
    reached++;
    // a host under a slur takes no syllable, and neither does one past the end of the text
    const token = slot.under || pastText ? { skip: true } : tokens[next++];
    const current = readSyllable(slot.host, n);
    const fixed = isProtected(current);
    const entry = {
      host: slot.host,
      hostId: idOf(slot.host),
      element: slot.host.localName,
      measure: slot.host.closest('measure')?.getAttribute('n') || '',
      action: 'empty',
      from: stateOf(current),
      to: null,
    };
    if (slot.under) {
      entry.under = true;
      result.counts.underSlur++;
    }
    if (token.skip) {
      if (current.exists) entry.action = fixed ? 'protected' : 'remove';
    } else {
      entry.to = { text: normalizeText(token.text), connector: token.connector };
      const same = current.exists && current.text === entry.to.text && current.connector === entry.to.connector;
      if (token.protected) entry.action = fixed && same ? 'keep' : 'misplaced';
      else if (fixed) entry.action = 'protected';
      else if (same) entry.action = 'unchanged';
      else entry.action = current.exists ? 'change' : 'add';
    }
    if (['add', 'change', 'remove'].includes(entry.action) && !entry.hostId) entry.action = 'noId';
    if (!slot.under && !pastText) result.lastHostId = entry.hostId;

    const wasExtender = entry.from?.connector === 'extender';
    const isExtender = entry.to?.connector === 'extender';
    switch (entry.action) {
      case 'add':
        result.counts.added++;
        break;
      case 'change':
        result.counts.changed++;
        break;
      case 'remove':
        result.counts.removed++;
        break;
      case 'unchanged':
        result.counts.unchanged++;
        break;
      case 'keep':
        result.counts.kept++;
        break;
      case 'protected':
      case 'misplaced':
      case 'noId':
        result.problems++;
        break;
    }
    if (['add', 'change', 'remove'].includes(entry.action)) {
      if (isExtender && !wasExtender) result.counts.extendersAdded++;
      if (wasExtender && !isExtender) result.counts.extendersDropped++;
    }
    result.entries.push(entry);
  }
  result.used = next;
  // the syllables of the text that found no host
  for (const token of tokens.slice(next)) {
    if (!token.skip) result.surplus.push({ text: token.text, connector: token.connector });
  }
  // the syllables that follow a text without an end host, and stay
  if (!fixedEnd) {
    for (let i = reached; i < line.slots.length; i++) {
      if (readSyllable(line.slots[i].host, n).exists) result.following++;
    }
  }
  result.endHostId = idOf(line.slots[line.slots.length - 1].host);
  result.ok = result.problems === 0;
  return result;
} // planLyricsOnLine()

/**
 * Tells what applyLyrics() would do, without writing anything.
 * @param {Document} xmlDoc
 * @param {string} hostId xml:id of the start host
 * @param {string} n verse number
 * @param {Array} tokens see parseLyricsText()
 * @param {Object} options as for lyricSlots(); with options.endId, or with
 * options.clearRest (the stretch then runs to the end of the line), the hosts of
 * the stretch that the text does not reach lose their syllable
 * @returns {{ok: boolean, reason: string, entries: Array, counts: Object,
 * problems: number, surplus: Array, following: number, syllables: number,
 * slots: number, lastHostId: string, endHostId: string, slursNotRead: number}}
 * - entries: one per host that the text reaches, {hostId, element, measure,
 *   action, from, to}; from and to are {text, connector} or null. action is
 *   'add' | 'change' | 'remove' | 'unchanged' | 'empty' (no syllable before or
 *   after) | 'keep' (a protected syllable where it is), or a problem:
 *   'protected' (the text would change or remove a protected syllable) |
 *   'misplaced' (a token in braces that is not what the host carries) | 'noId'.
 *   An entry with `under: true` is a host under a slur that carries a syllable,
 *   which one syllable per slur takes away; counts.underSlur counts them
 * - ok is false if there are problems, or a reason: 'noHost' | 'noEnd'
 * - surplus: the syllables that find no host; used: the number of tokens
 *   that find one (the tokens from there on are left over); following: the
 *   syllables of the line after the last token of a text without an end host
 * - lastHostId: the host of the last token; endHostId: the last host of the line
 *   or stretch
 */
export function planLyrics(xmlDoc, hostId, n = '1', tokens = [], options = {}) {
  const planned = planLyricsOnLine(xmlDoc, hostId, String(n), tokens, options);
  return { ...planned, entries: planned.entries.map(({ host, ...entry }) => entry) };
} // planLyrics()

/**
 * Writes plain-text lyrics (as tokens) to a stretch of a lyric line, in one
 * undo step. Nothing is written if the plan has problems; syllables that are
 * what the text says already are not touched; surplus syllables are dropped.
 * @param {Viewer} v
 * @param {CodeMirror} cm
 * @param {string} hostId xml:id of the start host
 * @param {string} n verse number
 * @param {Array} tokens see parseLyricsText()
 * @param {Object} options as for planLyrics()
 * @returns {{ok: boolean, changed: boolean, reason: string, written: number,
 * plan: Object}} plan as planLyrics() returns it, made before writing; reason,
 * if not ok: that of the plan, 'problems', or as for setSyllable()
 */
export function applyLyrics(v, cm, hostId, n = '1', tokens = [], options = {}) {
  n = String(n);
  return runEdit(v, cm, () => {
    const planned = planLyricsOnLine(v.xmlDoc, hostId, n, tokens, options);
    const result = {
      ok: planned.ok,
      changed: false,
      reason: planned.reason,
      written: 0,
      plan: { ...planned, entries: planned.entries.map(({ host, ...entry }) => entry) },
    };
    if (!planned.ok) {
      result.reason = planned.reason || 'problems';
      return result;
    }
    let searchFrom = null;
    for (const entry of planned.entries) {
      if (!['add', 'change', 'remove'].includes(entry.action)) continue;
      const text = entry.to ? entry.to.text : '';
      const connector = entry.to ? entry.to.connector : 'none';
      const applied = applySyllable(v, cm, entry.host, n, text, connector, searchFrom);
      if (!applied.ok) {
        result.ok = false;
        result.reason = applied.reason;
        break;
      }
      result.changed = result.changed || applied.changed;
      if (applied.changed) result.written++;
      if (applied.start) searchFrom = applied.start;
    }
    return result;
  });
} // applyLyrics()

// ############################################################################
// # Push and pull                                                            #
// ############################################################################

// what a host carries in a verse, to be moved as it is: the verse element, syl
// elements directly inside the host, or its @syl; null if it carries nothing
function carried(host, n) {
  const verse = findVerse(host, n);
  if (verse) return verse.children.length > 0 ? { verse: verse } : null;
  if (n !== '1') return null;
  const syls = directChildren(host, 'syl');
  if (syls.length > 0) return { syls: syls };
  if (host.hasAttribute('syl')) return { attribute: host.getAttribute('syl') };
  return null;
} // carried()

// moves what a host carries in a verse to a host that carries nothing in it
function moveCarried(from, to, n) {
  const what = carried(from, n);
  findVerse(to, n)?.remove(); // a verse without content gives way
  if (what.verse) {
    insertVerse(to, what.verse);
  } else if (what.syls) {
    what.syls.forEach((syl) => to.appendChild(syl));
  } else {
    to.setAttribute('syl', what.attribute);
    from.removeAttribute('syl');
  }
} // moveCarried()

// the next (or previous) host that takes a syllable, as nextHost() finds it,
// or the reason why there is none: 'rest' | 'endOfLine'
function nextSlot(host, n, dir, tieEnds) {
  for (const item of lineItems(host, dir)) {
    if (isRest(item)) return { host: null, reason: 'rest' };
    if (carried(item, n) || !(isGrace(item) || isTiedTo(item, tieEnds))) return { host: item, reason: '' };
  }
  return { host: null, reason: 'endOfLine' };
} // nextSlot()

// the nearest note or chord before (or after) the host, grace notes and rests aside
function neighbour(host, dir) {
  for (const candidate of structuralHosts(host, dir)) if (!isGrace(candidate)) return candidate;
  return null;
} // neighbour()

/**
 * Works out a push or pull (see shiftSyllables()), changing nothing.
 * @returns {{ok: boolean, reason: string, moves: Array<{from: Element, to: Element}>,
 * extender: Element|null}} moves are in the order in which each finds its
 * target without a syllable; extender is a syl whose extender is to be dropped.
 * With assumeSyllable, the host counts as carrying a syllable; such a plan
 * tells what will be possible, and is not to be carried out.
 */
function planShift(host, n, dir, assumeSyllable = false) {
  const plan = { ok: false, reason: '', moves: [], extender: null };
  const refuse = (reason) => ({ ...plan, moves: [], reason: reason });
  const tieEnds = tieEndIds(host.ownerDocument);
  const taken = (candidate) => (assumeSyllable && candidate === host) || !!carried(candidate, n);
  if (!taken(host)) return refuse('noSyllable');

  if (dir === 'backwards') {
    const before = nextSlot(host, n, 'backwards', tieEnds);
    if (!before.host) return refuse(before.reason);
    if (taken(before.host)) return refuse('occupied');
    let from = host; // the host whose syllable moves
    let to = before.host; // the note without a syllable that takes it
    // each syllable of the run moves to the note that the one before it has left
    while (true) {
      plan.moves.push({ from: from, to: to });
      const next = nextSlot(from, n, 'forwards', tieEnds);
      if (!next.host || !taken(next.host)) break;
      to = from;
      from = next.host;
    }
    const neighbourBefore = neighbour(before.host, 'backwards');
    const syllable = neighbourBefore ? readSyllable(neighbourBefore, n) : null;
    if (syllable?.syl && syllable.connector === 'extender') plan.extender = syllable.syl;
  } else {
    const run = [host];
    let free;
    while (true) {
      const next = nextSlot(run[run.length - 1], n, 'forwards', tieEnds);
      if (!next.host) return refuse(next.reason);
      free = next.host;
      if (!taken(free)) break;
      run.push(free);
    }
    // from the far end, so that each syllable moves to a note already left
    for (let i = run.length - 1; i >= 0; i--) {
      plan.moves.push({ from: run[i], to: i === run.length - 1 ? free : run[i + 1] });
    }
    const last = readSyllable(run[run.length - 1], n);
    const after = neighbour(free, 'forwards');
    if (last.syl && last.connector === 'extender' && after && taken(after)) plan.extender = last.syl;
  }
  if (plan.moves.some((move) => !move.from.getAttribute('xml:id') || !move.to.getAttribute('xml:id'))) {
    return refuse('noId');
  }
  plan.ok = true;
  return plan;
} // planShift()

/**
 * Tells whether the syllable of a host can be pushed or pulled; see shiftSyllables().
 * @param {Element} host
 * @param {string} n verse number
 * @param {string} dir 'forwards' (push) | 'backwards' (pull)
 * @param {Object} options
 * @param {boolean} options.assumeSyllable take the host to carry a syllable,
 * as it will once a text typed for it is written (default false)
 * @returns {{ok: boolean, reason: string}} reason, if not ok: as for shiftSyllables()
 */
export function canShiftSyllables(host, n = '1', dir = 'forwards', options = {}) {
  const { ok, reason } = planShift(host, String(n), dir, !!options.assumeSyllable);
  return { ok, reason };
} // canShiftSyllables()

/**
 * Follows the syllable of a host through one push (or pull) after the other,
 * as far as they are possible, changing nothing; see shiftSyllables().
 * @param {Document} xmlDoc
 * @param {string} hostId xml:id of the note or chord (or of anything inside it)
 * @param {string} n verse number
 * @param {string} dir 'forwards' (push) | 'backwards' (pull)
 * @param {Object} options
 * @param {boolean} options.assumeSyllable take the host to carry a syllable,
 * as it will once a text typed for it is written (default false)
 * @returns {Array<{hostId: string, moved: Object<string, {to: string, verseId: string}>}>}
 * one entry per step, the first for one step: the host that carries the
 * syllable then, and for every host that has given its syllable away by then
 * (by its xml:id as it is now) the host that has it, with the xml:id of the
 * verse element that moved (empty where it has none)
 */
export function shiftPath(xmlDoc, hostId, n = '1', dir = 'forwards', options = {}) {
  n = String(n);
  const path = [];
  const doc = xmlDoc.cloneNode(true); // the pushes are carried out on a copy
  let host = findHost(doc, hostId);
  if (!host) return path;
  if (options.assumeSyllable && !carried(host, n)) {
    findVerse(host, n)?.remove();
    const verse = doc.createElementNS(dutils.meiNameSpace, 'verse');
    verse.setAttribute('n', n);
    verse.appendChild(doc.createElementNS(dutils.meiNameSpace, 'syl')).textContent = '?';
    insertVerse(host, verse);
  }
  const moved = new Map(); // by the host a syllable is on now: where it is on the copy
  while (true) {
    const plan = planShift(host, n, dir);
    if (!plan.ok) break;
    const steps = plan.moves.map((move) => {
      const from = move.from.getAttribute('xml:id');
      const origin = Array.from(moved.keys()).find((id) => moved.get(id).to === from) || from;
      const verseId = carried(move.from, n).verse?.getAttribute('xml:id') || '';
      return { origin: origin, to: move.to.getAttribute('xml:id'), verseId: verseId };
    });
    plan.moves.forEach((move) => moveCarried(move.from, move.to, n));
    steps.forEach((step) => moved.set(step.origin, { to: step.to, verseId: step.verseId }));
    host = plan.moves.find((move) => move.from === host).to;
    path.push({ hostId: host.getAttribute('xml:id'), moved: Object.fromEntries(moved) });
  }
  return path;
} // shiftPath()

/**
 * Pushes or pulls the syllables of a verse by one note, or by several, in one
 * undo step.
 *
 * Forwards (push): the syllable of the host moves to the next note of the
 * lyric line, and so does every syllable of the unbroken run after it; the
 * first note without a syllable takes the last one, and what follows that note
 * stays. Refused if a rest or the end of the line comes before such a note.
 *
 * Backwards (pull): the syllable of the host and the run after it move one
 * note back. Refused unless the note before the host is without a syllable and
 * no rest lies between.
 *
 * A host without a syllable has nothing to move, in either direction.
 * The next note is the one nextHost() finds: grace notes and notes that
 * continue a tie are passed over, unless they carry a syllable of the verse.
 * Only this verse moves; nothing is changed where a move is refused.
 * @param {Viewer} v
 * @param {CodeMirror} cm
 * @param {string} hostId xml:id of the note or chord (or of anything inside it)
 * @param {string} n verse number
 * @param {string} dir 'forwards' (push) | 'backwards' (pull)
 * @param {number} steps how many notes to push or pull by (default 1); where
 * fewer are possible, those are done
 * @returns {{ok: boolean, changed: boolean, reason: string, hostId: string,
 * moved: number}} hostId is the host that now carries the syllable the given
 * host carried (the given host itself where nothing moved); moved counts the
 * syllables moved; reason, if not ok: 'noHost' |
 * 'noId' | 'noSyllable' (nothing to move) | 'occupied' (pull: the note before
 * has a syllable) | 'rest' | 'endOfLine' | 'notInEditor'
 */
export function shiftSyllables(v, cm, hostId, n = '1', dir = 'forwards', steps = 1) {
  n = String(n);
  return runEdit(v, cm, () => {
    const result = { ok: false, changed: false, reason: '', hostId: '', moved: 0 };
    let host = findHost(v.xmlDoc, hostId);
    if (!host) return { ...result, reason: 'noHost' };
    result.hostId = host.getAttribute('xml:id') || '';
    const touched = new Set(); // the hosts that gave or took a syllable
    const shortened = []; // the syllables that lost their extender
    for (let step = 0; step < Math.max(steps, 1); step++) {
      const plan = planShift(host, n, dir);
      if (!plan.ok) {
        if (step === 0) return { ...result, reason: plan.reason };
        break;
      }
      plan.moves.forEach((move) => moveCarried(move.from, move.to, n));
      plan.moves.forEach((move) => touched.add(move.from).add(move.to));
      if (plan.extender) {
        const extenderHost = plan.extender.closest('chord') || plan.extender.closest('note');
        if (addressable(plan.extender, plan.extender.closest('verse'), extenderHost)) {
          plan.extender.removeAttribute('con');
          shortened.push(plan.extender);
        }
      }
      host = plan.moves.find((move) => move.from === host).to;
      result.moved = Math.max(result.moved, plan.moves.length);
    }
    // a syllable that lost its extender on a host that neither gave nor took one is written by itself
    shortened.forEach((syl) => {
      const extenderHost = syl.closest('chord') || syl.closest('note');
      if (!touched.has(extenderHost)) touched.add(addressable(syl, syl.closest('verse'), extenderHost));
    });
    // the editor follows, host by host in the order of the encoding
    const inOrder = Array.from(touched).sort((a, b) =>
      a.compareDocumentPosition(b) & Node.DOCUMENT_POSITION_FOLLOWING ? -1 : 1
    );
    let searchFrom = null;
    for (const element of inOrder) {
      const range = replaceInEditor(cm, element, false, [], false, searchFrom);
      if (!range.start || range.start === -1) {
        v.xmlDocOutdated = true; // xmlDoc has run ahead of the editor
        return { ...result, moved: 0, changed: !!searchFrom, reason: 'notInEditor' };
      }
      searchFrom = range.start;
    }
    return { ...result, ok: true, changed: true, hostId: host.getAttribute('xml:id') };
  });
} // shiftSyllables()
