/**
 * Lyrics entry in the notation: a text box below a note, moving from note to
 * note as syllables are typed. The keys follow MuseScore:
 *
 *   Space             end the word, go to the next note
 *   -                 hyphen to the next syllable, go to the next note
 *   _                 extender line, go to the next note
 *   Shift-Space, Left/Right at the edge of the text, Tab, Backspace in an
 *   empty box         go to the previous/next note, changing nothing
 *   Up, Down          the verse above/below on the same note
 *   Return            a new verse below on the same note
 *   Escape            keep what is typed and leave
 *   CTRL (ALT on macOS) with Space, - or _   the character itself
 *
 * Pasted text of more than one syllable is spread over the following notes.
 * Each syllable is written to the encoding when the box leaves it, as one undo
 * step; all reading and writing is done by lyrics.js.
 *
 * The box is a child of the document body, not of the notation: rendering
 * replaces the content of the notation panel, and the key bindings of the
 * notation must not see what is typed. It is placed again after every render.
 */

import * as lyrics from './lyrics.js';
import * as utils from './utils.js';
import { platform } from './defaults.js';
import { cm, translator, v } from './main.js';

let input = null; // the text box, created on first use
let observer = null; // watches the notation panel for renders
let active = null; // while lyrics are entered: the host, the verse, and what its syllable was
let pageTimer = null; // runs while waiting for the page with the host to be rendered

const pageTimeout = 8000; // ms

/**
 * Whether lyrics are being entered in the notation.
 * @returns {boolean}
 */
export function isLyricsEntryActive() {
  return !!active;
} // isLyricsEntryActive()

/**
 * Starts entering lyrics at a note, chord, or syllable.
 * @param {string} id xml:id of the element to start at; by default the first
 * selected element or, without a selection, the element at the encoding cursor
 * @param {string} verse verse number; by default that of the syllable started
 * at, or 1
 */
export function startLyricsEntry(id = '', verse = '') {
  if (active) {
    input.focus({ preventScroll: true });
    return;
  }
  if (!v.allowNotationInteraction) return; // such as in the print preview
  const target = resolve(id || v.selectedElements[0] || utils.getElementIdAtCursor(cm), verse);
  if (!target) return;
  createInput();
  const panel = document.getElementById('verovio-panel');
  observer = new MutationObserver(onRendered);
  observer.observe(panel, { childList: true });
  panel.addEventListener('scroll', place);
  window.addEventListener('resize', place);
  document.addEventListener('mousedown', onMouseDown, true);
  document.addEventListener('click', onClick, true);
  input.style.display = 'block';
  open(target.hostId, target.verse);
} // startLyricsEntry()

/**
 * Stops entering lyrics.
 * @param {boolean} keep write what the box holds to the encoding (default), or drop it
 * @param {boolean} focusNotation give the keyboard back to the notation (default)
 */
export function endLyricsEntry(keep = true, focusNotation = true) {
  if (!active) return;
  if (keep) commit('keep');
  const hostId = active.hostId;
  const verse = active.verse;
  active = null;
  clearTimeout(pageTimer);
  observer.disconnect();
  const panel = document.getElementById('verovio-panel');
  panel.removeEventListener('scroll', place);
  window.removeEventListener('resize', place);
  document.removeEventListener('mousedown', onMouseDown, true);
  document.removeEventListener('click', onClick, true);
  input.style.display = 'none';
  showRenderedSyllable();
  // leave the syllable (or its note) selected, as after any other edit
  v.loadXml(cm.getValue());
  const host = lyrics.findHost(v.xmlDoc, hostId);
  if (host) select(lyrics.readSyllable(host, verse).syl?.getAttribute('xml:id') || hostId, hostId);
  if (focusNotation) {
    v.setFocusToVerovioPane();
    // the panel takes the keyboard only while it has something to scroll; the notation around it always does
    const notation = document.getElementById('notation');
    if (!notation.contains(document.activeElement)) notation.focus();
  }
} // endLyricsEntry()

/**
 * Lets a double-click on a syllable in the notation start lyrics entry there.
 */
export function addLyricsEntryListeners() {
  document.getElementById('verovio-panel').addEventListener('dblclick', (ev) => {
    const syllable = ev.target.closest?.('g.syl, g.verse');
    if (syllable && !active) startLyricsEntry(syllable.id);
  });
} // addLyricsEntryListeners()

// ############################################################################
// # Where the box is                                                         #
// ############################################################################

// the host and verse that an element stands for; null (with an alert) if there is none
function resolve(id, verse = '') {
  v.loadXml(cm.getValue());
  const host = lyrics.findHost(v.xmlDoc, id);
  if (!host) {
    v.showAlert(translator.lang.lyricsEntryNoNote.text, 'info', 5000);
    return null;
  }
  const hostId = host.getAttribute('xml:id');
  if (!hostId) {
    v.showMissingIdsWarning(host.localName);
    return null;
  }
  if (!verse) verse = v.xmlDoc.querySelector('[*|id="' + id + '"]')?.closest('verse')?.getAttribute('n') || '1';
  return { hostId: hostId, verse: String(verse) };
} // resolve()

// puts the box on the syllable of a host, with its text selected
function open(hostId, verse) {
  v.loadXml(cm.getValue());
  const host = lyrics.findHost(v.xmlDoc, hostId);
  if (!host) {
    endLyricsEntry(false);
    return;
  }
  showRenderedSyllable();
  const syllable = lyrics.readSyllable(host, verse);
  active = {
    hostId: hostId,
    verse: verse,
    text: syllable.text,
    connector: syllable.connector,
    exists: syllable.exists,
    editable: syllable.editable,
    reason: syllable.reason,
    sylId: syllable.syl?.getAttribute('xml:id') || '',
    awaitsPage: false,
  };
  input.value = syllable.text;
  input.readOnly = !syllable.editable;
  input.title = syllable.editable ? '' : reasonText(syllable.reason);
  select(active.sylId || hostId, hostId);
  const hostInNotation = document.getElementById('verovio-panel').querySelector('#' + CSS.escape(hostId));
  hostInNotation?.scrollIntoView({ block: 'nearest', inline: 'nearest' });
  clearTimeout(pageTimer);
  show();
  input.focus({ preventScroll: true });
  input.select();
} // open()

// shows where the box is: in the encoding, and as the selected element
function select(id, hostId) {
  v.allowCursorActivity = false;
  utils.setCursorToId(cm, id);
  v.allowCursorActivity = true;
  v.selectedElements = [id];
  v.lastNoteId = hostId;
  v.updateHighlight(cm);
} // select()

// the rendered text of a syllable; null if it is not on the page
function renderedText(panel, sylId) {
  return sylId ? panel.querySelector('#' + CSS.escape(sylId) + ' text') : null;
} // renderedText()

function showRenderedSyllable() {
  document.querySelectorAll('#verovio-panel .lyricsEntryEdited').forEach((el) => {
    el.classList.remove('lyricsEntryEdited');
  });
} // showRenderedSyllable()

function middle(rect) {
  return { x: rect.left + rect.width / 2, y: rect.top + rect.height / 2 };
} // middle()

// size and family of the lyrics font, as the notation draws it on screen
function lyricsFont(panel, staff) {
  const font = { size: 0, family: 'Times, serif' };
  const sized = panel.querySelector('g.syl tspan[font-size]');
  if (sized) {
    const matrix = sized.getScreenCTM();
    font.size = parseFloat(sized.getAttribute('font-size')) * Math.hypot(matrix.a, matrix.b);
    font.family = getComputedStyle(sized).fontFamily || font.family;
  } else if (staff) {
    // no lyrics on the page: Verovio sets them at lyricSize, in half the distance of two staff lines
    const lines = Array.from(staff.querySelectorAll(':scope > path'), (line) => line.getBoundingClientRect().top);
    lines.sort((a, b) => a - b);
    if (lines.length > 1) font.size = ((v.vrvOptions?.lyricSize || 4.5) / 2) * (lines[1] - lines[0]);
  }
  if (!(font.size > 0)) font.size = 16;
  return font;
} // lyricsFont()

// the vertical middle of a verse line that has no syllable at this host yet
function verseMiddle(panel, hostInNotation, verse, fontSize) {
  const staff = hostInNotation.closest('g.staff');
  const system = hostInNotation.closest('g.system') || panel;
  const staves = staff ? system.querySelectorAll('g.staff[data-n="' + staff.getAttribute('data-n') + '"]') : [];
  const lineDistance = fontSize * 1.25; // of two verses, roughly as Verovio spaces them
  // a syllable of the same verse on this staff and system is on the same line
  let other = null; // the middle of another verse, to count from
  for (const s of staves) {
    for (const rendered of s.querySelectorAll('g.verse')) {
      const text = rendered.querySelector('text');
      const n = v.xmlDoc.querySelector('[*|id="' + rendered.id + '"]')?.getAttribute('n') || '1';
      if (!text) continue;
      if (n === verse) return middle(text.getBoundingClientRect()).y;
      if (!other && !isNaN(Number(n))) other = { n: Number(n), y: middle(text.getBoundingClientRect()).y };
    }
  }
  if (other && !isNaN(Number(verse))) return other.y + (Number(verse) - other.n) * lineDistance;
  // no lyrics on this staff and system: below the lowest thing the staff holds
  let bottom = hostInNotation.getBoundingClientRect().bottom;
  staves.forEach((s) => (bottom = Math.max(bottom, s.getBoundingClientRect().bottom)));
  return bottom + fontSize * 0.9 + (Math.max(Number(verse) || 1, 1) - 1) * lineDistance;
} // verseMiddle()

/**
 * Places the box on the syllable that is edited or, where there is none yet,
 * below its note on the line of the verse. The box is hidden while its note is
 * not on the rendered page, or scrolled out of the panel.
 * @returns {boolean} whether the note is on the page
 */
function place() {
  if (!active) return false;
  const panel = document.getElementById('verovio-panel');
  const hostInNotation = panel.querySelector('#' + CSS.escape(active.hostId));
  if (!hostInNotation) {
    input.style.visibility = 'hidden';
    return false;
  }
  const font = lyricsFont(panel, hostInNotation.closest('g.staff'));
  input.style.fontSize = font.size + 'px';
  input.style.fontFamily = font.family;
  input.style.width = Math.max(input.value.length, 1) + 0.6 + 'ch';

  let at;
  const text = renderedText(panel, active.sylId);
  if (text) {
    at = middle(text.getBoundingClientRect());
    text.closest('g.syl').classList.add('lyricsEntryEdited'); // the box stands in for it
  } else {
    const head = hostInNotation.querySelector('.notehead') || hostInNotation;
    at = { x: middle(head.getBoundingClientRect()).x, y: verseMiddle(panel, hostInNotation, active.verse, font.size) };
  }
  input.style.left = at.x - input.offsetWidth / 2 + 'px';
  input.style.top = at.y - input.offsetHeight / 2 + 'px';
  const frame = panel.getBoundingClientRect();
  const inside = at.x >= frame.left && at.x <= frame.right && at.y >= frame.top && at.y <= frame.bottom;
  input.style.visibility = inside ? 'visible' : 'hidden';
  return true;
} // place()

// places the box, asking for the page of its note to be rendered if that is another one
function show() {
  if (place()) {
    active.awaitsPage = false;
    clearTimeout(pageTimer);
  } else if (!active.awaitsPage) {
    // the note is on another page
    active.awaitsPage = true;
    v.updatePage(cm, '', active.hostId, false);
    pageTimer = setTimeout(() => {
      endLyricsEntry();
      v.showAlert(translator.lang.lyricsEntryNotShown.text, 'warning');
    }, pageTimeout);
  }
} // show()

// the notation has been rendered: the box is placed anew, and keeps the keyboard
function onRendered() {
  if (!active) return;
  show();
  if (document.activeElement !== input) input.focus({ preventScroll: true });
} // onRendered()

// ############################################################################
// # Writing and moving                                                       #
// ############################################################################

function reasonText(reason, count = 0) {
  const lang = translator.lang;
  switch (reason) {
    case 'markup':
      return lang.lyricsEntryMarkup.text;
    case 'severalSyllables':
      return lang.lyricsEntrySeveralSyllables.text;
    case 'endOfLine':
      return lang.lyricsEntryEndOfLine.text.replace('{n}', count);
    default:
      return lang.lyricsEntryNotWritten.text;
  }
} // reasonText()

// renders at once, where the notation follows the encoding at all
function render() {
  if (document.getElementById('liveUpdateCheckbox')?.checked) v.notationUpdated(cm, true);
} // render()

/**
 * Writes what the box holds to the encoding.
 * @param {string} how 'word' (the word ends here), 'hyphen', 'extender', or
 * 'keep' (the connector stays as it is)
 * @returns {boolean} false if it could not be written
 */
function commit(how) {
  if (!active.editable) return true;
  let connector = how;
  if (how === 'word') connector = active.connector === 'extender' ? 'extender' : 'none'; // both end a word
  if (how === 'keep') connector = active.exists ? active.connector : 'none';
  const result = lyrics.setSyllable(v, cm, active.hostId, active.verse, input.value, connector);
  if (!result.ok) {
    v.showAlert(reasonText(result.reason), 'warning');
    return false;
  }
  if (result.changed) render();
  return true;
} // commit()

// writes what the box holds and moves to the next or previous note of the line
function leaveTo(dir, how) {
  if (!commit(how)) return;
  v.loadXml(cm.getValue());
  const host = lyrics.findHost(v.xmlDoc, active.hostId);
  const next = host ? lyrics.nextHost(host, dir, { verse: active.verse }) : null;
  const nextId = next?.getAttribute('xml:id');
  if (next && !nextId) v.showMissingIdsWarning(next.localName);
  open(nextId || active.hostId, active.verse); // stays where it is at the end of the line
} // leaveTo()

// writes what the box holds and moves to another verse of the same note
function changeVerse(by, create = false) {
  if (!commit('keep')) return;
  v.loadXml(cm.getValue());
  const host = lyrics.findHost(v.xmlDoc, active.hostId);
  let verse = Number(active.verse) + by;
  const last = Math.max(0, ...lyrics.verseNumbers(host).map(Number).filter((n) => !isNaN(n)));
  if (isNaN(verse) || verse < 1 || (!create && verse > last)) verse = active.verse;
  open(active.hostId, String(verse));
} // changeVerse()

// writes what the box holds and moves it to the note or syllable clicked on
function jumpTo(id) {
  if (!commit('keep')) return;
  v.loadXml(cm.getValue());
  const inVerse = !!v.xmlDoc.querySelector('[*|id="' + id + '"]')?.closest('verse');
  const target = resolve(id, inVerse ? '' : active.verse) || active; // stays where it is, if there is no note
  open(target.hostId, target.verse);
} // jumpTo()

function insert(text) {
  input.setRangeText(text, input.selectionStart, input.selectionEnd, 'end');
  place();
} // insert()

// ############################################################################
// # The box and its events                                                   #
// ############################################################################

function createInput() {
  if (input) return;
  input = document.createElement('input');
  input.type = 'text';
  input.id = 'lyricsEntry';
  input.classList.add('preventKeyBindings');
  input.setAttribute('autocomplete', 'off');
  input.setAttribute('autocapitalize', 'off');
  input.setAttribute('spellcheck', 'false');
  input.style.display = 'none';
  input.addEventListener('keydown', onKeyDown);
  input.addEventListener('input', place);
  input.addEventListener('paste', onPaste);
  document.body.appendChild(input);
} // createInput()

function onKeyDown(ev) {
  if (ev.isComposing) return;
  const isMac = platform.startsWith('mac');
  const isSpace = ev.code === 'Space' || ev.key === ' ';
  const handled = () => ev.preventDefault();
  if (ev.metaKey || ev.ctrlKey || ev.altKey) {
    // CTRL (ALT on macOS) types the character itself; ALT turns the hyphen key into a dash on macOS
    const literal = isMac ? ev.altKey && !ev.metaKey && !ev.ctrlKey : ev.ctrlKey && !ev.metaKey && !ev.altKey;
    const character = isSpace ? ' ' : '-–'.includes(ev.key) ? '-' : '_—'.includes(ev.key) ? '_' : '';
    if (!literal || !character) return; // a shortcut of the app, or a character typed with AltGr
    handled();
    ev.stopPropagation();
    if (active.editable) insert(character);
    return;
  }
  // the key is typed into the box, or handled here: the key bindings of the app must not act on it
  ev.stopPropagation();
  // with its whole text selected, as on arrival, the box is left by either arrow key
  const whole = input.value.length > 0 && input.selectionStart === 0 && input.selectionEnd === input.value.length;
  const atStart = whole || (input.selectionStart === 0 && input.selectionEnd === 0);
  const atEnd = whole || (input.selectionStart === input.value.length && input.selectionEnd === input.value.length);

  if (isSpace) {
    handled();
    if (ev.shiftKey) leaveTo('backwards', 'keep');
    else leaveTo('forwards', 'word');
  } else if (ev.key === '-') {
    handled();
    leaveTo('forwards', 'hyphen');
  } else if (ev.key === '_') {
    handled();
    leaveTo('forwards', 'extender');
  } else if (ev.key === 'ArrowLeft' && atStart && !ev.shiftKey) {
    handled();
    leaveTo('backwards', 'keep');
  } else if (ev.key === 'ArrowRight' && atEnd && !ev.shiftKey) {
    handled();
    leaveTo('forwards', 'keep');
  } else if (ev.key === 'Backspace' && input.value.length === 0) {
    handled();
    leaveTo('backwards', 'keep');
  } else if (ev.key === 'Tab') {
    handled();
    leaveTo(ev.shiftKey ? 'backwards' : 'forwards', 'keep');
  } else if (ev.key === 'ArrowUp' || ev.key === 'ArrowDown') {
    handled();
    changeVerse(ev.key === 'ArrowUp' ? -1 : 1);
  } else if (ev.key === 'Enter') {
    handled();
    changeVerse(1, true);
  } else if (ev.key === 'Escape') {
    handled();
    endLyricsEntry();
  } else if (!active.editable && (ev.key.length === 1 || ev.key === 'Backspace' || ev.key === 'Delete')) {
    v.showAlert(reasonText(active.reason), 'info', 5000);
  }
} // onKeyDown()

// several syllables are spread over the notes from here on, a single word goes into the box
function onPaste(ev) {
  const tokens = lyrics.parseLyricsText(ev.clipboardData?.getData('text/plain') || '');
  if (!active.editable) {
    ev.preventDefault();
    v.showAlert(reasonText(active.reason), 'info', 5000);
    return;
  }
  if (tokens.length === 0 || (tokens.length === 1 && tokens[0].connector === 'none')) return;
  ev.preventDefault();
  const result = lyrics.setSyllables(v, cm, active.hostId, active.verse, tokens);
  if (result.changed) render();
  if (!result.ok) v.showAlert(reasonText(result.reason, tokens.length - result.applied), 'warning');
  open(result.nextHostId || result.lastHostId || active.hostId, active.verse);
} // onPaste()

// a click on a note or syllable moves the box there, a click anywhere else ends the entry
function onMouseDown(ev) {
  if (ev.target === input) return;
  const inNotation = document.getElementById('verovio-panel').contains(ev.target);
  const target = inNotation ? ev.target.closest?.('g.syl, g.verse, g.note, g.chord') : null;
  if (target) {
    ev.preventDefault(); // the keyboard stays with the box
    ev.stopPropagation(); // and no selection is dragged
    jumpTo(target.id);
  } else {
    endLyricsEntry(true, false);
  }
} // onMouseDown()

// while lyrics are entered, clicks in the notation select nothing
function onClick(ev) {
  if (ev.target !== input && document.getElementById('verovio-panel').contains(ev.target)) {
    ev.preventDefault();
    ev.stopPropagation();
  }
} // onClick()
