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
 *   ALT-Right         push: the syllable and those after it move one note on
 *   ALT-Left          pull: the syllable and those after it move one note back
 *   CTRL (ALT on macOS) with Space, - or _   the character itself
 *
 * Pasted text of more than one syllable is spread over the following notes.
 * Each syllable is written to the encoding when the box leaves it, as one undo
 * step; all reading and writing is done by lyrics.js.
 *
 * A click on a syllable only shows the box: the syllable is selected as ever,
 * and the keyboard stays with the notation. A double-click, a click into the
 * box, the shortcut, or Return on a selected note or syllable that has lyrics
 * starts typing; a character typed while the box is shown
 * does so too, and takes the place of the text. So does a click in the empty space
 * below a note, where its syllable would be, if the staff carries lyrics
 * anywhere in the encoding (the pointer shows it); on other staves, where a
 * click is too easily a stray one, it takes a double-click.
 *
 * Box and encoding show the same text at all times. What is typed into the
 * box shows in the encoding key by key, held back from everything else until
 * the box is left (see mirrorToEncoding()). The cursor of the encoding in a
 * syllable shows its box, and what is typed into the encoding there goes into
 * the box.
 *
 * A pull tab on either side of the box pushes or pulls with the mouse, by one
 * note when clicked, by as many as it is dragged across; it is there only
 * where the move is possible (see shiftSyllables() in lyrics.js). While a tab
 * is dragged nothing is written: the syllables that would move are shifted in
 * the rendered notation, as a preview, and the move is written on release.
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
let tabs = null; // the pull tabs on its sides, by direction: {backwards, forwards}
let observer = null; // watches the notation panel for renders
let active = null; // while the box is there: the host, the verse, what its syllable was, and whether it is typed in
let pageTimer = null; // runs while waiting for the page with the host to be rendered
let pressed = null; // where the mouse button went down in the notation
let slotPressed = null; // while typing, and the button is down on a free place of a lyric line: where, and its note and verse
let drag = null; // while a tab is pressed: its direction and, once it is dragged, where it can go
const previewed = new Map(); // the rendered elements shifted for a preview, each with what restores it
const sungStaves = new WeakMap(); // by rendering: the staves known to carry lyrics, or not, by their @n
let mirror = null; // while what is typed shows in the encoding: what takes it back, and the xml:ids it was given
let typedMark = null; // the mark of the editor on the text of the syllable that is typed
let ruler = null; // a canvas context to measure text with, created on first use

const pageTimeout = 8000; // ms
const dragThreshold = 4; // px that the pointer moves before a press becomes a drag

/**
 * Whether lyrics are being entered in the notation.
 * @returns {boolean}
 */
export function isLyricsEntryActive() {
  return !!active && active.typing;
} // isLyricsEntryActive()

/**
 * Starts entering lyrics at a note, chord, or syllable.
 * @param {string} id xml:id of the element to start at; by default the first
 * selected element or, without a selection, the element at the encoding cursor
 * @param {string} verse verse number; by default that of the syllable started
 * at, or 1
 * @param {boolean} typing give the keyboard to the box (default); otherwise
 * the box is only shown, with its tabs, and nothing is reported if it cannot be
 */
export function startLyricsEntry(id = '', verse = '', typing = true) {
  if (active) {
    // a box that was only shown is typed in from now on, with its text selected and in view
    if (typing && !active.typing) open(active.hostId, active.verse, true);
    else if (typing) input.focus({ preventScroll: true });
    return;
  }
  if (!v.allowNotationInteraction) return; // such as in the print preview
  const target = resolve(id || v.selectedElements[0] || utils.getElementIdAtCursor(cm), verse, !typing);
  if (!target) return;
  createInput();
  const panel = document.getElementById('verovio-panel');
  observer = new MutationObserver(onRendered);
  observer.observe(panel, { childList: true });
  panel.addEventListener('scroll', place);
  window.addEventListener('resize', place);
  document.addEventListener('mousedown', onMouseDown, true);
  document.addEventListener('click', onClick, true);
  document.addEventListener('keydown', onKeyDownAnywhere, true);
  document.addEventListener('mouseup', onMouseUpAnywhere, true);
  input.style.display = 'block';
  open(target.hostId, target.verse, typing);
} // startLyricsEntry()

/**
 * Starts typing over the lyrics of what is selected: the syllable of a note or
 * chord, or the selected syllable itself, with its text selected. Where the
 * selected element has no lyrics, nothing happens (startLyricsEntry() is for
 * new ones).
 */
export function editSelectedLyrics() {
  if (active) {
    startLyricsEntry(); // the box is there already: it is typed in from now on
    return;
  }
  const id = v.selectedElements[0];
  if (!id) return;
  v.loadXml(cm.getValue());
  const host = lyrics.findHost(v.xmlDoc, id);
  if (!host) return;
  // the verse of the selected syllable, or the first verse in which the note has one
  let verse = v.xmlDoc.querySelector('[*|id="' + id + '"]')?.closest('verse')?.getAttribute('n') || '';
  if (!verse) verse = lyrics.verseNumbers(host).find((n) => lyrics.readSyllable(host, n).exists) || '';
  if (verse) startLyricsEntry(id, verse);
} // editSelectedLyrics()

/**
 * Stops entering lyrics, or takes away the box that was only shown.
 * @param {boolean} keep write what the box holds to the encoding (default), or drop it
 * @param {boolean} focusNotation give the keyboard back to the notation (default)
 */
export function endLyricsEntry(keep = true, focusNotation = true) {
  if (!active) return;
  cancelDrag();
  forgetSlotPressed();
  const typing = active.typing;
  if (keep && typing) commit('keep');
  unmirror(); // if it was not to be kept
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
  document.removeEventListener('keydown', onKeyDownAnywhere, true);
  document.removeEventListener('mouseup', onMouseUpAnywhere, true);
  input.style.display = 'none';
  placeTabs(false);
  showRenderedSyllable();
  markTextInEditor(); // which takes the mark off the encoding
  if (!typing) return; // selection and keyboard are where they were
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
 * Lets a click on a syllable in the notation show the box there, and a
 * double-click start lyrics entry.
 */
export function addLyricsEntryListeners() {
  const panel = document.getElementById('verovio-panel');
  const syllableAt = (ev) => ev.target.closest?.('g.syl, g.verse');
  // before the notation's own listeners, which let no click through; they select the syllable as ever
  panel.addEventListener('mousedown', (ev) => (pressed = { x: ev.clientX, y: ev.clientY }), true);
  panel.addEventListener(
    'click',
    (ev) => {
      // a click with a modifier adds to the selection, and a press that moved has dragged one
      const plain = ev.button === 0 && !ev.altKey && !ev.ctrlKey && !ev.metaKey && !ev.shiftKey;
      const still = !pressed || Math.hypot(ev.clientX - pressed.x, ev.clientY - pressed.y) < dragThreshold;
      pressed = null;
      if (plain && still && syllableAt(ev)) {
        showBoxOn(syllableAt(ev).id);
        return;
      }
      // in the empty space below a note of a staff with lyrics, where its syllable would be, typing starts at once
      const slot = plain && still && onNothing(ev) ? slotAt(ev.clientX, ev.clientY) : null;
      if (slot?.sung) startLyricsEntry(slot.hostId, slot.verse);
      else setTimeout(checkShown); // once the click has selected what it selects
    },
    true
  );
  panel.addEventListener('dblclick', (ev) => {
    // the second click of a double-click on a syllable falls into the box, as a rule; this is for where it does not
    if (syllableAt(ev)) {
      startLyricsEntry(syllableAt(ev).id);
      return;
    }
    // below a note of a staff without lyrics, it takes this double-click: a click there is too easily a stray one
    const slot = onNothing(ev) ? slotAt(ev.clientX, ev.clientY) : null;
    if (slot) startLyricsEntry(slot.hostId, slot.verse);
  });
  // where a click starts typing, the pointer shows it; looked at once per frame
  let moved = null;
  const showZone = () => {
    const ev = moved;
    moved = null;
    const free = ev.buttons === 0 && v.allowNotationInteraction && onNothing(ev);
    panel.classList.toggle('lyricsEntryZone', free && !!slotAt(ev.clientX, ev.clientY, true)?.sung);
  };
  panel.addEventListener('mousemove', (ev) => {
    if (!moved) requestAnimationFrame(showZone);
    moved = ev;
  });
  panel.addEventListener('mouseleave', () => panel.classList.remove('lyricsEntryZone'));
  // the encoding's side: its cursor in a syllable shows the box, and what is typed there goes into the box
  cm.on('cursorActivity', onEditorCursor);
  cm.on('changes', onEditorChanges);
} // addLyricsEntryListeners()

// whether a staff carries lyrics anywhere in the encoding; looked up once per rendering
function staffIsSung(panel, n) {
  const rendering = panel.querySelector('svg');
  if (!rendering) return false;
  if (!sungStaves.has(rendering)) sungStaves.set(rendering, new Map());
  const known = sungStaves.get(rendering);
  if (!known.has(n)) {
    v.loadXml(cm.getValue());
    const inStaff = 'staff[n="' + CSS.escape(n) + '"] ';
    known.set(n, !!v.xmlDoc.querySelector(inStaff + 'verse, ' + inStaff + 'syl, ' + inStaff + '[syl]'));
  }
  return known.get(n);
} // staffIsSung()

// whether the mouse is on no element of the notation, the staff and what contains it aside
function onNothing(ev) {
  const element = ev.target.closest?.('g[id]');
  return !element || element.matches('.system, .measure, .staff, .layer');
} // onNothing()

/**
 * The note or chord, and the verse, that a point below a staff belongs to.
 * The space below a staff, down to the next staff of the system, is that
 * staff's; the note is the nearest one, if the point is more or less below it
 * and at the height of the staff's lyrics, and the verse the one whose line of
 * lyrics is nearest. Where the staff has no lyrics in this system, the height
 * is that at which its first verse would be drawn.
 * @param {number} x
 * @param {number} y in the viewport
 * @param {boolean} noteOnly leave the verse open, which is the costlier part to find (default false)
 * @returns {{hostId: string, verse: string, sung: boolean}|null} sung tells
 * whether the staff carries lyrics anywhere in the encoding
 */
function slotAt(x, y, noteOnly = false) {
  const panel = document.getElementById('verovio-panel');
  for (const system of panel.querySelectorAll('g.system')) {
    if (y < system.getBoundingClientRect().top) break; // this system and those after it are further down
    // the staves of the system from top to bottom, each by its lines in the first measure
    const staves = new Map();
    system.querySelectorAll('g.staff[data-n]').forEach((staff) => {
      const n = staff.getAttribute('data-n');
      if (staves.has(n)) return;
      const lines = Array.from(staff.querySelectorAll(':scope > path'), (line) => line.getBoundingClientRect().top);
      if (lines.length > 0) staves.set(n, { n: n, top: Math.min(...lines), bottom: Math.max(...lines) });
    });
    const ordered = Array.from(staves.values()).sort((a, b) => a.top - b.top);
    for (let i = 0; i < ordered.length; i++) {
      const staff = ordered[i];
      const until = i + 1 < ordered.length ? ordered[i + 1].top : staff.bottom + 2 * (staff.bottom - staff.top || 40);
      if (y > staff.bottom && y < until) return slotBelowStaff(panel, system, staff.n, x, y, noteOnly);
    }
  }
  return null;
} // slotAt()

function slotBelowStaff(panel, system, n, x, y, noteOnly) {
  const staves = Array.from(system.querySelectorAll('g.staff[data-n="' + n + '"]'));
  const fontSize = lyricsFont(panel, staves[0]).size;
  // the nearest note or chord; of two at the same place, the one in a layer that has lyrics
  let nearest = null;
  staves.forEach((staff) => {
    staff.querySelectorAll('g.chord, g.note').forEach((element) => {
      if (!element.id || (element.matches('g.note') && element.closest('g.chord'))) return;
      const distance = Math.abs(noteheadMiddle(element).x - x);
      const sung = !!element.closest('g.layer')?.querySelector('g.verse');
      const closer = !nearest || distance < nearest.distance - 1;
      const asCloseAndSung = nearest && Math.abs(distance - nearest.distance) <= 1 && sung && !nearest.sung;
      if (closer || asCloseAndSung) nearest = { element: element, distance: distance, sung: sung };
    });
  });
  if (!nearest || nearest.distance > 1.5 * fontSize) return null;
  // and only at the height of the lyrics: of the lines the staff has in this system, or of where its first would go
  const heights = [];
  staves.forEach((staff) => {
    staff.querySelectorAll('g.verse text').forEach((text) => heights.push(middle(text.getBoundingClientRect()).y));
  });
  if (heights.length === 0) heights.push(verseMiddle(panel, nearest.element, '1', fontSize));
  if (y < Math.min(...heights) - 0.9 * fontSize || y > Math.max(...heights) + 0.9 * fontSize) return null;
  const sung = staffIsSung(panel, n);
  if (noteOnly) return { hostId: nearest.element.id, verse: '', sung: sung };
  // the lines of lyrics the staff has in this system, by verse
  v.loadXml(cm.getValue());
  const lines = new Map();
  staves.forEach((staff) => {
    staff.querySelectorAll('g.verse').forEach((verse) => {
      const text = verse.querySelector('text');
      const number = v.xmlDoc.querySelector('[*|id="' + verse.id + '"]')?.getAttribute('n') || '1';
      if (text && !lines.has(number)) lines.set(number, middle(text.getBoundingClientRect()).y);
    });
  });
  let verse = '1';
  lines.forEach((lineY, number) => {
    if (!lines.has(verse) || Math.abs(lineY - y) < Math.abs(lines.get(verse) - y)) verse = number;
  });
  return { hostId: nearest.element.id, verse: verse, sung: sung };
} // slotBelowStaff()

// ############################################################################
// # Where the box is                                                         #
// ############################################################################

// the host and verse that an element stands for; null (with an alert, unless quiet) if there is none
function resolve(id, verse = '', quiet = false) {
  v.loadXml(cm.getValue());
  const host = lyrics.findHost(v.xmlDoc, id);
  if (!host) {
    if (!quiet) v.showAlert(translator.lang.lyricsEntryNoNote.text, 'info', 5000);
    return null;
  }
  const hostId = host.getAttribute('xml:id');
  if (!hostId) {
    if (!quiet) v.showMissingIdsWarning(host.localName);
    return null;
  }
  if (!verse) verse = v.xmlDoc.querySelector('[*|id="' + id + '"]')?.closest('verse')?.getAttribute('n') || '1';
  return { hostId: hostId, verse: String(verse) };
} // resolve()

// shows the box on a syllable that was clicked, without the keyboard
function showBoxOn(id) {
  if (active?.typing) return;
  if (!active) {
    startLyricsEntry(id, '', false);
    return;
  }
  const target = resolve(id, '', true);
  if (target) open(target.hostId, target.verse, false);
  else endLyricsEntry();
} // showBoxOn()

/**
 * Puts the box on the syllable of a host.
 * @param {string} hostId
 * @param {string} verse
 * @param {boolean} typing give the keyboard to the box, with its text
 * selected; by default as it is, or true when the box is new
 */
function open(hostId, verse, typing = active ? active.typing : true) {
  unmirror(); // nothing typed elsewhere is left showing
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
    typing: typing,
    text: syllable.text,
    connector: syllable.connector,
    exists: syllable.exists,
    editable: syllable.editable,
    reason: syllable.reason,
    sylId: syllable.syl?.getAttribute('xml:id') || '',
    awaitsPage: false,
    canShift: { backwards: false, forwards: false },
    previewAt: null, // the middle of the box while a tab is dragged
  };
  active.selected = active.sylId || hostId; // what is selected while the box is here
  input.value = syllable.text;
  input.classList.toggle('lyricsEntryShown', !typing);
  updateTabs();
  input.readOnly = !syllable.editable;
  input.title = syllable.editable ? '' : reasonText(syllable.reason);
  select(active.selected, hostId);
  const panel = document.getElementById('verovio-panel');
  const hostInNotation = panel.querySelector('#' + CSS.escape(hostId));
  hostInNotation?.scrollIntoView({ block: 'nearest', inline: 'nearest' });
  renderedText(panel, active.sylId)?.scrollIntoView({ block: 'nearest', inline: 'nearest' }); // lower than its note
  clearTimeout(pageTimer);
  show();
  if (typing) {
    input.focus({ preventScroll: true });
    input.select();
  }
} // open()

// the box is typed in from now on
function startTyping() {
  if (!active || active.typing) return;
  active.typing = true;
  input.classList.remove('lyricsEntryShown');
  updateTabs();
  markTextInEditor();
} // startTyping()

// takes away the box that is only shown, once its syllable is no longer what is selected
function checkShown() {
  if (!active || active.typing || drag) return;
  if (v.selectedElements.length !== 1 || v.selectedElements[0] !== active.selected) endLyricsEntry();
} // checkShown()

// The editor's cursor has moved, by the keyboard or the mouse in the editor: in a syllable that is on the
// page, it shows the box, as a click on the syllable does; anywhere else, the box leaves
function onEditorCursor() {
  if (!cm.hasFocus() || !v.allowCursorActivity || active?.typing) return;
  setTimeout(() => {
    // by now the editor has selected the element at its cursor
    if (!cm.hasFocus() || active?.typing) return;
    const id = utils.getElementIdAtCursor(cm);
    const rendered = id ? document.getElementById('verovio-panel').querySelector('#' + CSS.escape(id)) : null;
    if (!rendered?.classList.contains('syl')) checkShown();
    else if (!active || active.selected !== id) showBoxOn(id);
  });
} // onEditorCursor()

// where a syllable is in the editor, looking near its cursor: {from, textFrom, textTo, to}; null if it is
// not there, or has no end tag
function syllableRangeInEditor(id) {
  const near = { line: Math.max(cm.getCursor().line - 20, 0), ch: 0 };
  const start = cm.getSearchCursor(new RegExp('<syl\\b[^>]*xml:id=["\']' + id + '["\'][^>]*>'), near);
  if (!start.findNext() || cm.getRange(start.from(), start.to()).endsWith('/>')) return null;
  const end = cm.getSearchCursor('</syl>', start.to());
  if (!end.findNext()) return null;
  return { from: start.from(), textFrom: start.to(), textTo: end.from(), to: end.to() };
} // syllableRangeInEditor()

// the text of a syllable as the editor has it right now; null if it is not there, or not well-formed
function syllableInEditor(id) {
  const range = syllableRangeInEditor(id);
  if (!range) return null;
  const syl = new DOMParser().parseFromString(cm.getRange(range.from, range.to), 'text/xml');
  if (syl.querySelector('parsererror') || syl.documentElement.localName !== 'syl') return null;
  return syl.documentElement.textContent.replace(/\s+/g, ' ').trim();
} // syllableInEditor()

/**
 * While the box is typed in, the encoding marks the text of the syllable, not
 * its tags: the cursor of the editor goes to where the text begins (on a tag,
 * the editor would mark the pair of tags), and the text is given the same mark.
 */
function markTextInEditor() {
  typedMark?.clear();
  typedMark = null;
  const id = active?.typing ? active.sylId || mirror?.ids.syl : '';
  const range = id ? syllableRangeInEditor(id) : null;
  if (!range) return;
  typedMark = cm.markText(range.textFrom, range.textTo, { className: 'CodeMirror-matchingtag' });
  v.allowCursorActivity = false;
  cm.setCursor(range.textFrom);
  v.allowCursorActivity = true;
} // markTextInEditor()

// the encoding has been edited by hand: the box that is shown on a syllable takes its text from there
function onEditorChanges() {
  if (cm.blockChanges || !active || active.typing || !active.sylId || !cm.hasFocus()) return;
  const text = syllableInEditor(active.sylId);
  if (text === null || text === input.value) return;
  input.value = text;
  active.text = text;
  updateTabs();
  place();
} // onEditorChanges()

// the box that is only shown follows its syllable through a new rendering, or leaves
function refreshShown() {
  checkShown();
  if (!active) return;
  const target = resolve(active.selected, active.verse, true);
  const panel = document.getElementById('verovio-panel');
  if (target && panel.querySelector('#' + CSS.escape(target.hostId))) open(target.hostId, target.verse, false);
  else endLyricsEntry();
} // refreshShown()

// shows where the box is: in the encoding, and as the selected element
function select(id, hostId) {
  if (!cm.hasFocus()) {
    // (while the encoding is being edited, its cursor is where it is wanted)
    v.allowCursorActivity = false;
    utils.setCursorToId(cm, id);
    v.allowCursorActivity = true;
  }
  v.selectedElements = [id];
  v.lastNoteId = hostId;
  v.updateHighlight(cm);
  markTextInEditor();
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

// the width in px of a text set in the lyrics font; counting characters would be wrong for
// every word that is not made of average letters
function textWidth(text, font) {
  ruler = ruler || document.createElement('canvas').getContext('2d');
  ruler.font = font.size + 'px ' + font.family;
  return ruler.measureText(text).width;
} // textWidth()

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
    placeTabs(false);
    return false;
  }
  const font = lyricsFont(panel, hostInNotation.closest('g.staff'));
  input.style.fontSize = font.size + 'px';
  input.style.fontFamily = font.family;
  // as wide as its text is in that font, with some air; an empty box has room for a digit
  const digit = textWidth('0', font);
  input.style.width = Math.max(textWidth(input.value, font), digit) + 0.6 * digit + 'px';

  let at;
  const text = renderedText(panel, active.sylId);
  if (text) text.closest('g.syl').classList.add('lyricsEntryEdited'); // the box stands in for it
  if (active.previewAt) {
    at = active.previewAt;
  } else if (text) {
    at = middle(text.getBoundingClientRect());
  } else {
    const head = hostInNotation.querySelector('.notehead') || hostInNotation;
    at = { x: middle(head.getBoundingClientRect()).x, y: verseMiddle(panel, hostInNotation, active.verse, font.size) };
  }
  input.style.left = at.x - input.offsetWidth / 2 + 'px';
  input.style.top = at.y - input.offsetHeight / 2 + 'px';
  const frame = panel.getBoundingClientRect();
  const inside = at.x >= frame.left && at.x <= frame.right && at.y >= frame.top && at.y <= frame.bottom;
  input.style.visibility = inside ? 'visible' : 'hidden';
  placeTabs(inside);
  return true;
} // place()

// puts the tabs at the middle of the box's sides; a tab shows only where its move is possible
function placeTabs(boxShown) {
  const box = input.getBoundingClientRect();
  for (const [dir, tab] of Object.entries(tabs)) {
    tab.style.display = boxShown && active?.canShift[dir] ? 'block' : 'none';
    tab.style.fontSize = input.style.fontSize;
    tab.style.left = (dir === 'forwards' ? box.right + 1 : box.left - 1) + 'px'; // beyond the outline
    tab.style.top = box.top + box.height / 2 + 'px';
  }
} // placeTabs()

// works out which way the syllable in the box can be moved; nothing moves from an empty box
function updateTabs() {
  const host = lyrics.findHost(v.xmlDoc, active.hostId);
  const typed = /[^ \t\n\r]/.test(input.value);
  for (const dir of Object.keys(tabs)) {
    active.canShift[dir] =
      !!host && typed && lyrics.canShiftSyllables(host, active.verse, dir, { assumeSyllable: true }).ok;
  }
  // the keys are the box's: on the notation, they shift the syllable itself
  tabs.backwards.title = translator.lang.lyricsEntryPull.text + (active.typing ? ' (ALT + ←)' : '');
  tabs.forwards.title = translator.lang.lyricsEntryPush.text + (active.typing ? ' (ALT + →)' : '');
} // updateTabs()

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

// the notation has been rendered: the box is placed anew, and keeps the keyboard if it had it
function onRendered() {
  if (!active) return;
  cancelDrag(); // what it showed went with the old rendering
  clearPreview();
  if (!active.typing) {
    refreshShown();
    return;
  }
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
 * Shows what the box holds in the encoding while it is typed, as the syllable
 * it would be if the box were left now. This is for the eye only: nothing is
 * stored, validated or rendered, and no undo step is left, until commit()
 * takes it back and writes the syllable for good (see lyrics.js).
 */
function mirrorToEncoding() {
  if (!active || !active.typing || !active.editable) return;
  if (!mirror) {
    const id = (name) => utils.generateXmlId(name, v.xmlIdStyle);
    mirror = { shown: lyrics.beginShownSyllable(v, cm), ids: { verse: id('verse'), syl: id('syl') } };
  }
  const connector = active.exists ? active.connector : 'none';
  lyrics.showSyllable(v, cm, mirror.shown, active.hostId, active.verse, input.value, connector, mirror.ids);
  // the encoding's cursor is on the syllable, or on its note once the text is gone
  v.allowCursorActivity = false;
  const found = utils.setCursorToId(cm, active.sylId) || utils.setCursorToId(cm, mirror.ids.syl);
  if (!found) utils.setCursorToId(cm, active.hostId);
  v.allowCursorActivity = true;
  markTextInEditor();
} // mirrorToEncoding()

// takes back what mirrorToEncoding() has shown
function unmirror() {
  if (!mirror) return;
  lyrics.hideSyllable(v, cm, mirror.shown);
  mirror = null;
} // unmirror()

// writes what is typed so far for good, and stays; for where something else is about to change the encoding
function settle() {
  if (!mirror || !commit('keep')) return;
  v.loadXml(cm.getValue());
  const host = lyrics.findHost(v.xmlDoc, active.hostId);
  if (!host) return;
  const syllable = lyrics.readSyllable(host, active.verse);
  Object.assign(active, { text: syllable.text, connector: syllable.connector, exists: syllable.exists });
  active.sylId = syllable.syl?.getAttribute('xml:id') || '';
  active.selected = active.sylId || active.hostId;
} // settle()

/**
 * Writes what the box holds to the encoding.
 * @param {string} how 'word' (the word ends here), 'hyphen', 'extender', or
 * 'keep' (the connector stays as it is)
 * @returns {boolean} false if it could not be written
 */
function commit(how) {
  const ids = mirror ? mirror.ids : {}; // elements shown in the encoding already keep their xml:ids
  unmirror();
  if (!active.editable) return true;
  let connector = how;
  if (how === 'word') connector = active.connector === 'extender' ? 'extender' : 'none'; // both end a word
  if (how === 'keep') connector = active.exists ? active.connector : 'none';
  const result = lyrics.setSyllable(v, cm, active.hostId, active.verse, input.value, connector, ids);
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

// pushes ('forwards') or pulls ('backwards') the syllable in the box, and those after it, by one note or more
function shift(dir, steps = 1) {
  if (!commit('keep')) {
    clearPreview();
    return;
  }
  const result = lyrics.shiftSyllables(v, cm, active.hostId, active.verse, dir, steps);
  if (result.changed) render();
  // a preview stays until the notation is rendered anew, if it will be
  if (!result.changed || !document.getElementById('liveUpdateCheckbox')?.checked) clearPreview();
  if (!result.ok) {
    const lang = translator.lang;
    let text = reasonText(result.reason);
    if (result.reason === 'noSyllable') text = lang.lyricsEntryNothingToMove.text;
    else if (['occupied', 'rest', 'endOfLine'].includes(result.reason)) {
      text = dir === 'forwards' ? lang.lyricsEntryNoPush.text : lang.lyricsEntryNoPull.text;
    }
    v.showAlert(text, 'info', 5000);
  }
  open(result.hostId || active.hostId, active.verse); // the box follows its syllable
} // shift()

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

// writes what the box holds and moves it to the note or syllable clicked on; a click below a note names the verse
function jumpTo(id, verse = '') {
  if (!commit('keep')) return;
  v.loadXml(cm.getValue());
  const inVerse = !!v.xmlDoc.querySelector('[*|id="' + id + '"]')?.closest('verse');
  const target = resolve(id, verse || (inVerse ? '' : active.verse)) || active; // stays where it is, if there is no note
  open(target.hostId, target.verse);
} // jumpTo()

function insert(text) {
  input.setRangeText(text, input.selectionStart, input.selectionEnd, 'end');
  mirrorToEncoding();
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
  input.addEventListener('input', () => {
    mirrorToEncoding();
    updateTabs();
    place();
  });
  input.addEventListener('paste', onPaste);
  // a click into the box that is only shown starts typing; the second click of a double-click selects its text
  input.addEventListener('focus', startTyping);
  input.addEventListener('mousedown', (ev) => {
    if (!active || active.typing || ev.detail < 2) return;
    ev.preventDefault();
    input.focus({ preventScroll: true });
    input.select();
  });
  document.body.appendChild(input);
  tabs = { backwards: createTab('backwards'), forwards: createTab('forwards') };
} // createInput()

function createTab(dir) {
  const tab = document.createElement('div');
  // not the name of a translation, whose text would replace the drawing when the language changes
  tab.id = dir === 'forwards' ? 'lyricsEntryPushTab' : 'lyricsEntryPullTab';
  tab.classList.add('lyricsEntryTab');
  // a strip that ends in a point, open where it meets the box; drawn for the left side
  tab.innerHTML = '<svg viewBox="0 0 6 9" preserveAspectRatio="none"><path d="M6 0H3.5L0 4.5L3.5 9H6"/></svg>';
  tab.style.display = 'none';
  tab.addEventListener('mousedown', (ev) => {
    ev.preventDefault(); // the keyboard stays where it is
    if (ev.button !== 0 || drag || !active) return;
    drag = { dir: dir, x: ev.clientX, y: ev.clientY, path: null, stops: [], line: [], step: 0 };
    document.addEventListener('mousemove', onDragMove, true);
    document.addEventListener('mouseup', onDragEnd, true);
  });
  document.body.appendChild(tab);
  return tab;
} // createTab()

// ############################################################################
// # Dragging a tab                                                           #
// ############################################################################

function noteheadMiddle(element) {
  return middle((element.querySelector('.notehead') || element).getBoundingClientRect());
} // noteheadMiddle()

// the rendered verse that a host carries: by its xml:id; a syllable of the first verse may be encoded
// without a verse element, and is then the first one rendered
function renderedVerse(hostInNotation, verseId, n) {
  if (verseId) return hostInNotation.querySelector('#' + CSS.escape(verseId));
  return n === '1' ? hostInNotation.querySelector('g.verse') : null;
} // renderedVerse()

// shifts a rendered element on screen, by px, in addition to how far it is shifted already
function shiftRendered(element, x, y) {
  if (!previewed.has(element)) previewed.set(element, { transform: element.getAttribute('transform'), x: 0, y: 0 });
  const shifted = previewed.get(element);
  shifted.x += x;
  shifted.y += y;
  const matrix = element.parentNode.getScreenCTM();
  const scale = Math.hypot(matrix.a, matrix.b) || 1;
  const translate = 'translate(' + shifted.x / scale + ',' + shifted.y / scale + ')';
  element.setAttribute('transform', shifted.transform ? translate + ' ' + shifted.transform : translate);
  element.classList.add('lyricsEntryPreview');
} // shiftRendered()

// puts every rendered element shifted for a preview back where the notation drew it
function clearPreview() {
  previewed.forEach((shifted, element) => {
    if (shifted.transform === null) element.removeAttribute('transform');
    else element.setAttribute('transform', shifted.transform);
    element.classList.remove('lyricsEntryPreview');
  });
  previewed.clear();
} // clearPreview()

// the press on a tab has become a drag: works out how far the syllable can go, and where the box stops on the way
function startDrag() {
  const panel = document.getElementById('verovio-panel');
  const origin = panel.querySelector('#' + CSS.escape(active.hostId));
  const from = middle(input.getBoundingClientRect());
  const fontSize = parseFloat(input.style.fontSize) || 16;
  drag.stops = [from];
  drag.path = [];
  if (!origin) return;
  v.loadXml(cm.getValue());
  const options = { assumeSyllable: true }; // what is typed may not be written yet
  for (const step of lyrics.shiftPath(v.xmlDoc, active.hostId, active.verse, drag.dir, options)) {
    const target = panel.querySelector('#' + CSS.escape(step.hostId));
    if (!target) break; // on another page
    const sameSystem = target.closest('g.system') === origin.closest('g.system');
    drag.stops.push({
      x: from.x + noteheadMiddle(target).x - noteheadMiddle(origin).x,
      y: sameSystem ? from.y : verseMiddle(panel, target, active.verse, fontSize),
    });
    drag.path.push(step);
  }
  // the rendered syllables of the lyric line, which are kept apart while some of them are shifted
  const staffN = origin.closest('g.staff')?.getAttribute('data-n');
  panel.querySelectorAll('g.verse').forEach((verse) => {
    if (!verse.querySelector('text') || verse.closest('g.staff')?.getAttribute('data-n') !== staffN) return;
    const n = v.xmlDoc.querySelector('[*|id="' + verse.id + '"]')?.getAttribute('n') || '1';
    if (n === active.verse) drag.line.push(verse);
  });
  document.body.classList.add(drag.dir === 'forwards' ? 'lyricsEntryPushing' : 'lyricsEntryPulling');
} // startDrag()

/**
 * Shows what the notation will look like once the tab is let go where it is:
 * the syllables that move are shifted, in the rendered notation, by the
 * distance between the note they are on and the note they go to, and kept
 * apart where that brings them too close. The box goes with its syllable.
 * Hyphens and extenders were drawn for the old spacing, and are left out.
 */
function showPreview() {
  clearPreview();
  active.previewAt = null;
  if (drag.step === 0) {
    place();
    return;
  }
  const panel = document.getElementById('verovio-panel');
  const fontSize = parseFloat(input.style.fontSize) || 16;
  const moves = [];
  for (const [fromId, move] of Object.entries(drag.path[drag.step - 1].moved)) {
    const from = panel.querySelector('#' + CSS.escape(fromId));
    const to = panel.querySelector('#' + CSS.escape(move.to));
    if (!from || !to) continue; // on another page
    if (fromId === active.hostId && !active.sylId) continue; // typed and not rendered yet: the box alone shows it
    const verse = renderedVerse(from, move.verseId, active.verse);
    const text = verse?.querySelector('text');
    if (!text) continue;
    const sameSystem = to.closest('g.system') === from.closest('g.system');
    moves.push({
      verse: verse,
      x: noteheadMiddle(to).x - noteheadMiddle(from).x,
      y: sameSystem ? 0 : verseMiddle(panel, to, active.verse, fontSize) - middle(text.getBoundingClientRect()).y,
    });
  }
  moves.forEach((move) => shiftRendered(move.verse, move.x, move.y));

  // the items of the lyric line: its rendered syllables, and the box where its syllable is not rendered
  const ownText = renderedText(panel, active.sylId);
  const own = { at: { ...drag.stops[drag.step] }, width: input.offsetWidth, height: input.offsetHeight };
  const items = drag.line.map((verse) => {
    const text = verse.querySelector('text');
    return { rect: () => text.getBoundingClientRect(), shift: (x) => shiftRendered(verse, x, 0), text: text };
  });
  if (!ownText) {
    items.push({
      rect: () => ({ left: own.at.x - own.width / 2, right: own.at.x + own.width / 2, top: own.at.y - own.height / 2 }),
      shift: (x) => (own.at.x += x),
      moved: true,
    });
  }
  // row by row and from the left, each one that was shifted, or meets one that was, keeps its distance
  const gap = fontSize * 0.15;
  const isShifted = (item) => item.moved || previewed.has(item.text?.closest('g.verse'));
  items.sort((a, b) => a.rect().top - b.rect().top);
  let row = [];
  const rows = [row];
  items.forEach((item) => {
    if (row.length > 0 && item.rect().top - row[0].rect().top > fontSize * 0.6) rows.push((row = []));
    row.push(item);
  });
  rows.forEach((inRow) => {
    inRow.sort((a, b) => a.rect().left - b.rect().left);
    for (let i = 1; i < inRow.length; i++) {
      const lack = inRow[i - 1].rect().right + gap - inRow[i].rect().left;
      if (lack > 0 && (isShifted(inRow[i - 1]) || isShifted(inRow[i]))) inRow[i].shift(lack);
    }
  });
  active.previewAt = ownText ? middle(ownText.getBoundingClientRect()) : own.at;
  place();
} // showPreview()

function onDragMove(ev) {
  if (!drag || !active) return;
  ev.preventDefault();
  if (!drag.path) {
    if (Math.hypot(ev.clientX - drag.x, ev.clientY - drag.y) < dragThreshold) return;
    startDrag();
  }
  // the box goes to the stop nearest to where the pointer has taken it
  const at = { x: drag.stops[0].x + ev.clientX - drag.x, y: drag.stops[0].y + ev.clientY - drag.y };
  let step = 0;
  drag.stops.forEach((stop, i) => {
    const nearest = drag.stops[step];
    if (Math.hypot(stop.x - at.x, stop.y - at.y) < Math.hypot(nearest.x - at.x, nearest.y - at.y)) step = i;
  });
  if (step === drag.step) return;
  drag.step = step;
  showPreview();
} // onDragMove()

function endDrag() {
  document.removeEventListener('mousemove', onDragMove, true);
  document.removeEventListener('mouseup', onDragEnd, true);
  document.body.classList.remove('lyricsEntryPushing', 'lyricsEntryPulling');
  const ended = drag;
  drag = null;
  return ended;
} // endDrag()

// the tab is let go: a press without a drag is a click, a drag is written if it led anywhere
function onDragEnd() {
  if (!drag) return;
  const { dir, path, step } = endDrag();
  if (!active) return;
  if (!path) {
    shift(dir);
  } else if (step > 0) {
    shift(dir, step);
  } else {
    clearPreview();
    active.previewAt = null;
    place();
  }
} // onDragEnd()

// gives up a drag, leaving everything as it was
function cancelDrag() {
  if (!drag) return;
  endDrag();
  clearPreview();
  if (active) {
    active.previewAt = null;
    place();
  }
} // cancelDrag()

// ############################################################################
// # The keys of the box, and the mouse around it                             #
// ############################################################################

function onKeyDown(ev) {
  if (ev.isComposing) return;
  const isMac = platform.startsWith('mac');
  const isSpace = ev.code === 'Space' || ev.key === ' ';
  const handled = () => ev.preventDefault();
  if (ev.metaKey || ev.ctrlKey || ev.altKey) {
    // ALT with the left or right arrow pulls or pushes. The key is taken whether or not anything
    // can move: left to the browser, it goes back or forward in the history (Windows, Linux)
    const arrow = ev.key === 'ArrowLeft' || ev.key === 'ArrowRight';
    if (arrow && ev.altKey && !ev.metaKey && !ev.ctrlKey && !ev.shiftKey) {
      handled();
      ev.stopPropagation();
      shift(ev.key === 'ArrowLeft' ? 'backwards' : 'forwards');
      return;
    }
    // CTRL (ALT on macOS) types the character itself; ALT turns the hyphen key into a dash on macOS
    const literal = isMac ? ev.altKey && !ev.metaKey && !ev.ctrlKey : ev.ctrlKey && !ev.metaKey && !ev.altKey;
    const character = isSpace ? ' ' : '-–'.includes(ev.key) ? '-' : '_—'.includes(ev.key) ? '_' : '';
    if (!literal || !character) {
      // A shortcut of the app, or a character typed with AltGr. The shortcut may well change the encoding:
      // what is typed so far is written first (not for the keys that edit the text of the box itself)
      const shortcut = (ev.ctrlKey || ev.metaKey) && !ev.altKey && ev.key.length === 1;
      if (shortcut && !'acvxyz'.includes(ev.key.toLowerCase())) settle();
      return;
    }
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
  unmirror(); // the pasted lyrics take the place of what was typed
  const result = lyrics.setSyllables(v, cm, active.hostId, active.verse, tokens);
  if (result.changed) render();
  if (!result.ok) v.showAlert(reasonText(result.reason, tokens.length - result.applied), 'warning');
  open(result.nextHostId || result.lastHostId || active.hostId, active.verse);
} // onPaste()

// A press on a note or syllable moves the box there, a press anywhere else but on a tab ends the entry.
// A press on a free place of a lyric line decides nothing yet: released there, it moves the box to that
// note; moved first, it is a drag, and ends the entry. Ending it at the press would have the notation
// drawn anew under the pointer, and a browser sends no click whose press and release fall on different
// renderings, so the box would not open at the new place.
function onMouseDown(ev) {
  forgetSlotPressed(); // of a press whose release never came
  if (ev.target === input || ev.target.closest?.('.lyricsEntryTab')) return;
  const inNotation = document.getElementById('verovio-panel').contains(ev.target);
  if (!active.typing) {
    // the box is only shown: the click does what it always does, and the box leaves unless it may follow
    if (!(inNotation && ev.target.closest?.('g.syl, g.verse'))) endLyricsEntry();
    return;
  }
  const target = inNotation ? ev.target.closest?.('g.syl, g.verse, g.note, g.chord') : null;
  if (target) {
    ev.preventDefault(); // the keyboard stays with the box
    ev.stopPropagation(); // and no selection is dragged
    jumpTo(target.id);
    return;
  }
  // as for the click that starts typing there (see addLyricsEntryListeners()): no modifier, a staff with lyrics
  const plain = ev.button === 0 && !ev.altKey && !ev.ctrlKey && !ev.metaKey && !ev.shiftKey;
  const slot = inNotation && plain && onNothing(ev) ? slotAt(ev.clientX, ev.clientY) : null;
  if (slot?.sung) {
    slotPressed = { hostId: slot.hostId, verse: slot.verse, x: ev.clientX, y: ev.clientY };
    document.addEventListener('mousemove', onSlotPressMoved, true);
  } else {
    endLyricsEntry(true, false);
  }
} // onMouseDown()

// the press on a free place of a lyric line has become a drag: the entry ends, as at any other press outside
function onSlotPressMoved(ev) {
  if (!slotPressed || Math.hypot(ev.clientX - slotPressed.x, ev.clientY - slotPressed.y) < dragThreshold) return;
  endLyricsEntry(true, false);
} // onSlotPressMoved()

function forgetSlotPressed() {
  if (!slotPressed) return;
  slotPressed = null;
  document.removeEventListener('mousemove', onSlotPressMoved, true);
} // forgetSlotPressed()

// while lyrics are entered, clicks in the notation select nothing
function onClick(ev) {
  if (!active.typing) return;
  if (ev.target !== input && document.getElementById('verovio-panel').contains(ev.target)) {
    ev.preventDefault();
    ev.stopPropagation();
  }
} // onClick()

// Whether a key pressed while the box is only shown is the first character of a new text for it: a
// character on its own, typed in the notation. Space, hyphen and underscore, which begin no syllable,
// are left to the notation, and so is any key with CTRL, CMD or ALT.
function typesOver(ev) {
  if (!active.editable || ev.isComposing || ev.ctrlKey || ev.metaKey || ev.altKey) return false;
  if (ev.key.length !== 1 || ' -_'.includes(ev.key)) return false;
  const focused = document.activeElement;
  return !focused || focused === document.body || document.getElementById('notation').contains(focused);
} // typesOver()

// Escape gives up a drag. A key pressed while the box is only shown either types over its syllable, as
// in the cell of a spreadsheet, or acts on the notation and may well select something else: the box is
// looked at again once the key has done its work
function onKeyDownAnywhere(ev) {
  if (drag) {
    if (ev.key !== 'Escape') return;
    ev.preventDefault();
    ev.stopPropagation();
    cancelDrag();
  } else if (active && !active.typing) {
    if (ev.key === 'Escape') {
      endLyricsEntry();
    } else if (typesOver(ev)) {
      ev.preventDefault();
      ev.stopPropagation(); // most letters are shortcuts of the notation
      open(active.hostId, active.verse, true);
      input.value = ev.key;
      mirrorToEncoding();
      updateTabs();
      place();
    } else {
      setTimeout(checkShown);
    }
  }
} // onKeyDownAnywhere()

// The button is released. After a press on a free place of a lyric line that has not moved, the box
// goes to that note, writing what it holds (see onMouseDown()). While the box is only shown, it is
// looked at again as after a key: a click with a modifier, or a dragged selection
function onMouseUpAnywhere(ev) {
  if (slotPressed && active?.typing) {
    const slot = slotPressed;
    forgetSlotPressed();
    if (Math.hypot(ev.clientX - slot.x, ev.clientY - slot.y) < dragThreshold) jumpTo(slot.hostId, slot.verse);
    else endLyricsEntry(true, false);
    return;
  }
  if (active && !active.typing) setTimeout(checkShown);
} // onMouseUpAnywhere()
