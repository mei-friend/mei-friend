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
 *   Ky-ri-e_ _ lei-son
 *
 * - Whitespace separates words; a hyphen separates the syllables of a word.
 * - An underscore after a syllable gives it an extender; every further
 *   underscore, attached or on its own, is a host without a syllable.
 * - A hyphen on its own continues the word across a host without a syllable.
 * - LilyPond's ' -- ' (hyphen) and ' __ ' (extender) are accepted; they stand
 *   for the connector alone and not for a host.
 * - A backslash takes the next character literally: '\-', '\_', '\ ', '\\'.
 *   Non-breaking spaces stay inside a syllable.
 * @param {string} text
 * @returns {Array<{text: string, connector: string}|{skip: boolean}>}
 */
export function parseLyricsText(text) {
  const tokens = [];
  const isSpace = (c) => c === ' ' || c === '\t' || c === '\n' || c === '\r';
  const lastSyllable = () => {
    for (let k = tokens.length - 1; k >= 0; k--) if (!tokens[k].skip) return tokens[k];
    return null;
  };
  let buffer = '';
  const flush = (connector) => {
    if (buffer) tokens.push({ text: buffer, connector: connector });
    buffer = '';
  };
  let i = 0;
  while (i < text.length) {
    const c = text[i];
    if (c === '\\' && i + 1 < text.length) {
      buffer += text[i + 1];
      i += 2;
    } else if (isSpace(c)) {
      flush('none');
      i++;
    } else if ((c === '-' || c === '_') && buffer) {
      flush(c === '-' ? 'hyphen' : 'extender');
      i++;
    } else if (c === '-' || c === '_') {
      // a run of connector characters that does not follow syllable text directly
      let j = i;
      while (j < text.length && text[j] === c) j++;
      const standalone = (i === 0 || isSpace(text[i - 1])) && (j === text.length || isSpace(text[j]));
      const lilyPond = standalone && j - i === 2;
      const last = lastSyllable();
      if (c === '-') {
        if (last) last.connector = 'hyphen';
        if (standalone && !lilyPond) tokens.push({ skip: true });
      } else {
        if (last && last.connector === 'none') last.connector = 'extender';
        if (!lilyPond) for (let k = i; k < j; k++) tokens.push({ skip: true });
      }
      i = j;
    } else {
      buffer += c;
      i++;
    }
  }
  flush('none');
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
      result = editFn();
      if (result.changed) addApplicationInfo(v, cm);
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
