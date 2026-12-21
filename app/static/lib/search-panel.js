/**
 * Search panel of the editor: a small panel at the top right of the encoding with a
 * search field, the options match case, match whole word and regular expression,
 * the number of results (x of y) and buttons to go from one to the next. An arrow at
 * its left unfolds a second row to replace the current result or all of them.
 * It closes with its close button or the Escape key.
 *
 * The panel takes the place of the search dialogs of CodeMirror (addon/search/search.js):
 * the CodeMirror commands find, findNext, findPrev, replace, ... lead here.
 */

import { cm, translator } from './main.js';
import * as icon from '../css/icons.js';

const MAX_RESULTS = 20000; // counted and stepped through; more are reported as '20000+'
const SEARCH_DELAY = 150; // ms, after typing or a change of the encoding

const closeIcon =
  '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16"><path d="M3.72 3.72a.75.75 0 011.06 0L8 6.94l3.22-3.22a.75.75 0 111.06 1.06L9.06 8l3.22 3.22a.75.75 0 11-1.06 1.06L8 9.06l-3.22 3.22a.75.75 0 01-1.06-1.06L6.94 8 3.72 4.78a.75.75 0 010-1.06z"/></svg>';

// texts: [language key, English text]
const texts = {
  find: ['searchPanelFind', 'Find'],
  replace: ['searchPanelReplace', 'Replace'],
  matchCase: ['searchPanelMatchCase', 'Match case'],
  wholeWord: ['searchPanelWholeWord', 'Match whole word'],
  regex: ['searchPanelRegex', 'Use regular expression'],
  previous: ['searchPanelPrevious', 'Previous result (Shift+Enter)'],
  next: ['searchPanelNext', 'Next result (Enter)'],
  close: ['searchPanelClose', 'Close (Escape)'],
  toggleReplace: ['searchPanelToggleReplace', 'Show or hide replace'],
  replaceOne: ['searchPanelReplaceOne', 'Replace'],
  replaceAll: ['searchPanelReplaceAll', 'Replace all'],
  noResults: ['searchPanelNoResults', 'No results'],
  of: ['searchPanelOf', 'of'],
  invalidRegex: ['searchPanelInvalidRegex', 'Invalid expression'],
};

let panel = null; // #searchPanel element, once built
let ui = {}; // its elements
let results = []; // [{from, to}] character offsets within the encoding
let tooMany = false; // more results than MAX_RESULTS
let current = -1; // index into results
let currentMark = null; // marks the current result in the editor
let overlay = null; // highlights all results in the editor
let invalid = false; // the search text is not a valid regular expression
let searchTimer = null;
let ownChange = false; // the encoding is being changed by a replacement of the panel
let undoInEditor = false; // undo and redo within the panel are meant for the encoding: its last action was a replacement

const t = (name) => translator?.lang?.[texts[name][0]]?.text ?? texts[name][1];

// ############################################################################
// public functions
// ############################################################################

/**
 * Shows the search panel, with the text selected in the editor (if within one line)
 * as search text, and puts the cursor into the search field
 * @param {boolean} withReplace unfold the replace row and put the cursor there,
 * when there is something to search for already
 */
export function openSearchPanel(withReplace = false) {
  if (!cm) return;
  if (!panel) build();
  const wasOpen = searchPanelVisible();
  panel.classList.add('visible');
  if (withReplace) setReplaceRow(true);
  // what is selected in the editor is what to search for (not when coming from the panel itself)
  const selection = cm.hasFocus() ? cm.getSelection() : '';
  if (selection && !selection.includes('\n')) ui.find.value = selection;
  if (!wasOpen) cm.on('changes', encodingChanged);
  updateReadOnly();
  search(false);
  const field = withReplace && ui.find.value ? ui.replace : ui.find;
  field.focus();
  field.select();
} // openSearchPanel()

/**
 * Hides the search panel, takes the highlighting of the results away and gives the
 * focus back to the editor
 */
export function closeSearchPanel() {
  if (!searchPanelVisible()) return;
  panel.classList.remove('visible');
  clearTimeout(searchTimer);
  searchTimer = null;
  cm.off('changes', encodingChanged);
  clearHighlights();
  cm.focus();
} // closeSearchPanel()

export function searchPanelVisible() {
  return !!panel && panel.classList.contains('visible');
} // searchPanelVisible()

/**
 * Goes to the next result (or the previous one), opening the panel when it is closed
 * @param {number} direction 1 or -1
 */
export function findNext(direction = 1) {
  if (!searchPanelVisible()) {
    openSearchPanel();
    return;
  }
  if (searchPending()) search(false); // what has just been typed
  if (results.length === 0) return;
  // from where the cursor is: the editor may have been used since the last result
  const sel = cm.listSelections()[0];
  if (onCurrentResult()) {
    current = (current + direction + results.length) % results.length;
  } else if (direction > 0) {
    current = firstResultFrom(cm.indexFromPos(sel.to()));
  } else {
    const before = firstResultFrom(cm.indexFromPos(sel.from())) - 1;
    current = (before + results.length) % results.length;
  }
  showCurrent();
} // findNext()

// ############################################################################
// searching
// ############################################################################

// a search is waiting for the typing to pause
function searchPending() {
  return searchTimer !== null;
} // searchPending()

function searchLater(select) {
  clearTimeout(searchTimer);
  searchTimer = setTimeout(() => search(select), SEARCH_DELAY);
} // searchLater()

// the selection of the editor is the current result
function onCurrentResult() {
  const sel = cm.listSelections()[0];
  const r = results[current];
  return !!r && cm.indexFromPos(sel.from()) === r.from && cm.indexFromPos(sel.to()) === r.to;
} // onCurrentResult()

/**
 * The regular expression to search with, from the search text and the options;
 * null when there is nothing to search for or the expression is invalid
 * @param {string} flags
 * @returns {RegExp|null}
 */
function searchExpression(flags = 'g') {
  invalid = false;
  const text = ui.find.value;
  if (!text) return null;
  let source = ui.regex.classList.contains('active') ? text : text.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  if (ui.wholeWord.classList.contains('active')) source = '\\b(?:' + source + ')\\b';
  if (!ui.matchCase.classList.contains('active')) flags += 'i';
  try {
    return new RegExp(source, flags + 'm');
  } catch (err) {
    invalid = true;
    return null;
  }
} // searchExpression()

/**
 * Searches the encoding and highlights the results
 * @param {boolean} select go to the first result from the cursor onwards; otherwise
 * the result the cursor is on stays the current one, if there is one
 */
function search(select = true) {
  clearTimeout(searchTimer);
  searchTimer = null;
  results = [];
  tooMany = false;
  const re = searchExpression();
  if (re) {
    const text = cm.getValue();
    let m;
    while ((m = re.exec(text))) {
      if (m[0].length === 0) {
        re.lastIndex++; // an expression that matches nothing, as 'a*' does
        continue;
      }
      if (results.length >= MAX_RESULTS) {
        tooMany = true;
        break;
      }
      results.push({ from: m.index, to: m.index + m[0].length });
    }
  }
  highlightAll();
  const sel = cm.listSelections()[0];
  const start = cm.indexFromPos(sel.from());
  if (results.length === 0) {
    current = -1;
  } else if (select) {
    current = firstResultFrom(start);
  } else {
    const i = firstResultFrom(start);
    current = results[i].from === start && results[i].to === cm.indexFromPos(sel.to()) ? i : -1;
  }
  if (select && current >= 0) showCurrent();
  else {
    markCurrent();
    updateCount();
  }
} // search()

// index of the first result that begins at or after the given offset (the first one of all, if none does)
function firstResultFrom(offset) {
  let low = 0;
  let high = results.length;
  while (low < high) {
    const mid = (low + high) >> 1;
    if (results[mid].from < offset) low = mid + 1;
    else high = mid;
  }
  return low < results.length ? low : 0;
} // firstResultFrom()

// selects the current result in the editor and scrolls to it
function showCurrent() {
  const r = results[current];
  if (r) {
    const from = cm.posFromIndex(r.from);
    const to = cm.posFromIndex(r.to);
    cm.setSelection(from, to, { scroll: false });
    cm.scrollIntoView({ from, to }, 80);
  }
  markCurrent();
  updateCount();
} // showCurrent()

function markCurrent() {
  if (currentMark) currentMark.clear();
  currentMark = null;
  const r = results[current];
  if (r) currentMark = cm.markText(cm.posFromIndex(r.from), cm.posFromIndex(r.to), { className: 'searchCurrent' });
} // markCurrent()

// highlights all results, line by line as the editor draws them
function highlightAll() {
  if (overlay) cm.removeOverlay(overlay);
  overlay = null;
  const re = searchExpression('g');
  if (!re) return;
  overlay = {
    token: (stream) => {
      re.lastIndex = stream.pos;
      const m = re.exec(stream.string);
      if (m && m.index === stream.pos && m[0].length > 0) {
        stream.pos += m[0].length;
        return 'searching';
      } else if (m && m.index > stream.pos) {
        stream.pos = m.index;
      } else if (m) {
        stream.next(); // an empty match where we are
      } else {
        stream.skipToEnd();
      }
      return null;
    },
  };
  cm.addOverlay(overlay);
} // highlightAll()

function clearHighlights() {
  if (overlay) cm.removeOverlay(overlay);
  overlay = null;
  if (currentMark) currentMark.clear();
  currentMark = null;
} // clearHighlights()

function updateCount() {
  const total = results.length + (tooMany ? '+' : '');
  let text;
  if (invalid) text = t('invalidRegex');
  else if (results.length === 0) text = ui.find.value ? t('noResults') : '';
  else text = (current >= 0 ? current + 1 : '?') + ' ' + t('of') + ' ' + total;
  ui.count.textContent = text;
  ui.count.classList.toggle('none', invalid || (results.length === 0 && !!ui.find.value));
  const none = results.length === 0;
  ui.previous.disabled = ui.next.disabled = none;
  const readOnly = !!cm.getOption('readOnly');
  ui.replaceOne.disabled = ui.replaceAll.disabled = none || readOnly;
} // updateCount()

function updateReadOnly() {
  if (panel) ui.replace.disabled = !!cm.getOption('readOnly');
} // updateReadOnly()

// the encoding changed while the panel is open: the results are searched anew
function encodingChanged() {
  if (!ownChange) searchLater(false);
} // encodingChanged()

// ############################################################################
// replacing
// ############################################################################

/**
 * What a match is replaced with: the replace text as typed or, for a regular
 * expression, with $1, $<name>, $& and $$ filled in and \n and \t as line break and tab
 * @param {Array} m match of the search expression
 * @returns {string}
 */
function replacement(m) {
  const text = ui.replace.value;
  if (!ui.regex.classList.contains('active')) return text;
  return text.replace(/\$(\$|&|\d{1,2}|<[^>]+>)|\\([nt\\])/g, (all, ref, escaped) => {
    if (escaped) return escaped === 'n' ? '\n' : escaped === 't' ? '\t' : '\\';
    if (ref === '$') return '$';
    if (ref === '&') return m[0];
    if (ref[0] === '<') return m.groups?.[ref.slice(1, -1)] ?? '';
    // $12 is group 12 if there is one, otherwise group 1 followed by '2'
    if (ref.length === 2 && Number(ref) >= m.length && Number(ref[0]) > 0 && Number(ref[0]) < m.length)
      return (m[Number(ref[0])] ?? '') + ref[1];
    return Number(ref) > 0 && Number(ref) < m.length ? (m[Number(ref)] ?? '') : all;
  });
} // replacement()

// replaces the current result and goes to the next one
function replaceCurrent() {
  if (searchPending()) search(false);
  if (results.length === 0 || cm.getOption('readOnly')) return;
  if (!onCurrentResult()) {
    findNext(1); // first show what is going to be replaced
    return;
  }
  const r = results[current];
  const re = searchExpression('y'); // matches where it is told to, with what is around it in view
  re.lastIndex = r.from;
  const m = re.exec(cm.getValue());
  if (!m) return;
  const text = replacement(m);
  ownChange = true;
  cm.replaceRange(text, cm.posFromIndex(r.from), cm.posFromIndex(r.to), '+replace');
  ownChange = false;
  undoInEditor = true;
  cm.setCursor(cm.posFromIndex(r.from + text.length)); // go on behind what has been inserted
  search(true);
} // replaceCurrent()

// replaces all results in one step, which is undone as one
function replaceAll() {
  if (searchPending()) search(false);
  if (results.length === 0 || cm.getOption('readOnly')) return;
  const re = searchExpression();
  const text = cm.getValue();
  // The encoding is changed once, from the first result to the last one, rather
  // than once per result: thousands of changes take the editor many seconds.
  const cursor = cm.indexFromPos(cm.getCursor());
  let newCursor = cursor; // where the cursor is afterwards: at the same text
  const parts = [];
  let first = -1; // where the first result begins
  let last = 0; // where the last result ends
  let m; // all results, also beyond those counted
  while ((m = re.exec(text))) {
    if (m[0].length === 0) {
      re.lastIndex++;
      continue;
    }
    const by = replacement(m);
    if (first < 0) first = m.index;
    else parts.push(text.slice(last, m.index));
    parts.push(by);
    last = m.index + m[0].length;
    if (last <= cursor) newCursor += by.length - m[0].length;
    else if (m.index < cursor) newCursor = m.index + (newCursor - cursor); // within a result: before it
  }
  if (first < 0) return;
  const scroll = cm.getScrollInfo();
  ownChange = true;
  cm.operation(() => {
    cm.replaceRange(parts.join(''), cm.posFromIndex(first), cm.posFromIndex(last), '+replaceAll');
    cm.setCursor(cm.posFromIndex(newCursor), null, { scroll: false });
    cm.scrollTo(scroll.left, scroll.top);
  });
  ownChange = false;
  undoInEditor = true;
  search(false);
} // replaceAll()

// ############################################################################
// building the panel
// ############################################################################

function setReplaceRow(show) {
  panel.classList.toggle('withReplace', show);
  ui.toggleReplace.setAttribute('aria-expanded', show ? 'true' : 'false');
} // setReplaceRow()

function button(className, html, textName, onClick) {
  const b = document.createElement('button');
  b.type = 'button';
  b.className = 'searchPanelButton ' + className;
  b.innerHTML = html;
  b.dataset.text = textName;
  b.addEventListener('click', onClick);
  return b;
} // button()

// a button that stays pressed: an option of the search
function option(className, html, textName) {
  const b = button('searchPanelOption ' + className, html, textName, () => {
    const active = b.classList.toggle('active');
    b.setAttribute('aria-checked', active ? 'true' : 'false');
    search(true);
    ui.find.focus();
  });
  b.setAttribute('role', 'checkbox');
  b.setAttribute('aria-checked', 'false');
  return b;
} // option()

function build() {
  panel = document.createElement('div');
  panel.id = 'searchPanel';
  panel.setAttribute('role', 'search');

  ui.toggleReplace = button('searchPanelToggle', icon.chevronRight, 'toggleReplace', () => {
    setReplaceRow(!panel.classList.contains('withReplace'));
    (panel.classList.contains('withReplace') ? ui.replace : ui.find).focus();
  });

  ui.find = document.createElement('input');
  ui.find.type = 'text';
  ui.find.id = 'searchPanelFind';
  ui.find.className = 'preventKeyBindings';
  ui.find.spellcheck = false;
  ui.find.autocomplete = 'off';
  ui.find.addEventListener('input', () => searchLater(true));
  // typing into a field: undo is for what has been typed again
  panel.addEventListener('input', () => (undoInEditor = false));

  ui.matchCase = option('searchPanelMatchCase', 'Aa', 'matchCase');
  ui.wholeWord = option('searchPanelWholeWord', '<u>ab</u>', 'wholeWord');
  ui.regex = option('searchPanelRegex', '.*', 'regex');
  const findField = document.createElement('span');
  findField.className = 'searchPanelField';
  findField.append(ui.find, ui.matchCase, ui.wholeWord, ui.regex);

  ui.count = document.createElement('span');
  ui.count.id = 'searchPanelCount';
  ui.count.setAttribute('aria-live', 'polite');
  ui.previous = button('searchPanelPrevious', icon.arrowUp, 'previous', () => findNext(-1));
  ui.next = button('searchPanelNext', icon.arrowDown, 'next', () => findNext(1));
  ui.close = button('searchPanelClose', closeIcon, 'close', closeSearchPanel);

  ui.replace = document.createElement('input');
  ui.replace.type = 'text';
  ui.replace.id = 'searchPanelReplace';
  ui.replace.className = 'preventKeyBindings';
  ui.replace.spellcheck = false;
  ui.replace.autocomplete = 'off';
  const replaceField = document.createElement('span');
  replaceField.className = 'searchPanelField';
  replaceField.append(ui.replace);
  // The focus goes back to the field: a button that has nothing left to replace is
  // disabled, and a disabled button with the focus swallows the keys (Escape, undo).
  const thenToField = (action) => () => {
    action();
    ui.replace.focus();
  };
  ui.replaceOne = button('searchPanelReplaceOne searchPanelTextButton', '', 'replaceOne', thenToField(replaceCurrent));
  ui.replaceAll = button('searchPanelReplaceAll searchPanelTextButton', '', 'replaceAll', thenToField(replaceAll));

  const findRow = document.createElement('div');
  findRow.className = 'searchPanelRow';
  findRow.append(findField, ui.count, ui.previous, ui.next, ui.close);
  const replaceRow = document.createElement('div');
  replaceRow.className = 'searchPanelRow searchPanelReplaceRow';
  replaceRow.append(replaceField, ui.replaceOne, ui.replaceAll);
  const rows = document.createElement('div');
  rows.className = 'searchPanelRows';
  rows.append(findRow, replaceRow);
  panel.append(ui.toggleReplace, rows);

  // keys within the panel: Enter and Shift+Enter go through the results (in the
  // replace field, Enter replaces), Escape closes
  panel.addEventListener('keydown', (ev) => {
    if (ev.key === 'Escape') {
      ev.preventDefault();
      ev.stopPropagation();
      closeSearchPanel();
    } else if (ev.key === 'Enter' && (ev.target === ui.find || ev.target === ui.replace)) {
      ev.preventDefault();
      ev.stopPropagation();
      if (ev.target === ui.replace && (ev.metaKey || ev.ctrlKey)) replaceAll();
      else if (ev.target === ui.replace) replaceCurrent();
      else findNext(ev.shiftKey ? -1 : 1);
    } else if ((ev.metaKey || ev.ctrlKey) && !ev.altKey && ['z', 'y'].includes(ev.key.toLowerCase())) {
      // Undo and redo: after a replacement (or from a button) they are for the
      // encoding. Otherwise the browser would undo what has been typed into the
      // field, and the replacement only after that.
      const inField = ev.target === ui.find || ev.target === ui.replace;
      if (undoInEditor || !inField) {
        ev.preventDefault();
        ev.stopPropagation();
        if (ev.key.toLowerCase() === 'y' || ev.shiftKey) cm.redo();
        else cm.undo();
      }
    } else if (!ev.metaKey && !ev.ctrlKey && !ev.altKey) {
      ev.stopPropagation(); // typing is no keyboard shortcut of the application
    }
  });

  document.getElementById('encoding').appendChild(panel);
  document.addEventListener('mf-language-changed', applyTexts);
  applyTexts();
} // build()

function applyTexts() {
  if (!panel) return;
  panel.querySelectorAll('[data-text]').forEach((b) => {
    const text = t(b.dataset.text);
    b.title = text;
    b.setAttribute('aria-label', text);
    if (b.classList.contains('searchPanelTextButton')) b.textContent = text;
  });
  ui.find.placeholder = t('find');
  ui.find.setAttribute('aria-label', t('find'));
  ui.replace.placeholder = t('replace');
  ui.replace.setAttribute('aria-label', t('replace'));
  updateCount();
} // applyTexts()

// ############################################################################
// the search commands of CodeMirror lead to the panel
// ############################################################################

if (typeof CodeMirror !== 'undefined') {
  CodeMirror.commands.find = () => openSearchPanel();
  CodeMirror.commands.findPersistent = () => openSearchPanel();
  CodeMirror.commands.findNext = () => findNext(1);
  CodeMirror.commands.findPersistentNext = () => findNext(1);
  CodeMirror.commands.findPrev = () => findNext(-1);
  CodeMirror.commands.findPersistentPrev = () => findNext(-1);
  CodeMirror.commands.replace = () => openSearchPanel(true);
  CodeMirror.commands.replaceAll = () => openSearchPanel(true);
  CodeMirror.commands.clearSearch = () => closeSearchPanel();
}
