/**
 * Compare view of the editor: shows the differences between the current encoding and
 * its version in the last commit, for encodings opened from GitHub (or another git
 * provider). It takes the place of the editor within the encoding panel, with the
 * last commit (read-only) at the left and the current encoding (editable) at the
 * right, and a header with the commit, the number of changes and buttons to go from
 * one change to the next, to maximise the view over the notation, and to close it.
 *
 * It builds on the merge addon of CodeMirror (addon/merge/merge.js), which brings its
 * own two editors. The one at the right shows a document linked to the document of
 * the editor (cm), with a shared undo history: whatever is typed or reverted in the
 * compare view happens in the encoding, and the other way round. The editor itself
 * stays in place, invisible, behind the compare view; the cursors of the two are kept
 * together, so that the notation follows the compare view and vice versa.
 */

import { cm, fileChanged, fileLocationType, gm, translator, v } from './main.js';
import { isLetsEncodeMode } from './lets-encode.js';
import { handleSmartBreaksOption } from './control-menu.js';
import { isScoreDiffActive, setScoreDiffBase } from './score-diff.js';
import * as icon from '../css/icons.js';

const UPDATE_DELAY = 400; // ms, after a change of the encoding (the merge addon needs 250 ms for its own diff)
const COLLAPSE_MARGIN = 3; // lines kept visible around a change; longer identical stretches are collapsed

const closeIcon =
  '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16"><path d="M3.72 3.72a.75.75 0 011.06 0L8 6.94l3.22-3.22a.75.75 0 111.06 1.06L9.06 8l3.22 3.22a.75.75 0 11-1.06 1.06L8 9.06l-3.22 3.22a.75.75 0 01-1.06-1.06L6.94 8 3.72 4.78a.75.75 0 010-1.06z"/></svg>';
// screen-full and screen-normal octicons, https://github.com/primer/octicons (MIT)
const maximizeIcon =
  '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16"><path d="M1.75 10a.75.75 0 0 1 .75.75v2.5c0 .138.112.25.25.25h2.5a.75.75 0 0 1 0 1.5h-2.5A1.75 1.75 0 0 1 1 13.25v-2.5a.75.75 0 0 1 .75-.75Zm12.5 0a.75.75 0 0 1 .75.75v2.5A1.75 1.75 0 0 1 13.25 15h-2.5a.75.75 0 0 1 0-1.5h2.5a.25.25 0 0 0 .25-.25v-2.5a.75.75 0 0 1 .75-.75ZM2.75 2.5a.25.25 0 0 0-.25.25v2.5a.75.75 0 0 1-1.5 0v-2.5C1 1.784 1.784 1 2.75 1h2.5a.75.75 0 0 1 0 1.5ZM10 1.75a.75.75 0 0 1 .75-.75h2.5c.966 0 1.75.784 1.75 1.75v2.5a.75.75 0 0 1-1.5 0v-2.5a.25.25 0 0 0-.25-.25h-2.5a.75.75 0 0 1-.75-.75Z"/></svg>';
const restoreIcon =
  '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16"><path d="M10.75 1a.75.75 0 0 1 .75.75v2.5c0 .138.112.25.25.25h2.5a.75.75 0 0 1 0 1.5h-2.5A1.75 1.75 0 0 1 10 4.25v-2.5a.75.75 0 0 1 .75-.75Zm-5.5 0a.75.75 0 0 1 .75.75v2.5A1.75 1.75 0 0 1 4.25 6h-2.5a.75.75 0 0 1 0-1.5h2.5a.25.25 0 0 0 .25-.25v-2.5A.75.75 0 0 1 5.25 1ZM1 10.75a.75.75 0 0 1 .75-.75h2.5c.966 0 1.75.784 1.75 1.75v2.5a.75.75 0 0 1-1.5 0v-2.5a.25.25 0 0 0-.25-.25h-2.5a.75.75 0 0 1-.75-.75Zm9 1c0-.966.784-1.75 1.75-1.75h2.5a.75.75 0 0 1 0 1.5h-2.5a.25.25 0 0 0-.25.25v2.5a.75.75 0 0 1-1.5 0Z"/></svg>';

// space and tab between two arrows
const whitespaceIcon =
  '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16"><path d="M1.5 9.5a.75.75 0 0 1 1.5 0v1.75h10V9.5a.75.75 0 0 1 1.5 0V12a.75.75 0 0 1-.75.75H2.25A.75.75 0 0 1 1.5 12Z"/><path d="M5 3.25a.75.75 0 0 1 .75-.75h4.5a.75.75 0 0 1 0 1.5h-4.5A.75.75 0 0 1 5 3.25Zm0 3a.75.75 0 0 1 .75-.75h4.5a.75.75 0 0 1 0 1.5h-4.5A.75.75 0 0 1 5 6.25Z" opacity="0.45"/></svg>';

// a note with a plus and a minus
const scoreDiffIcon =
  '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16"><ellipse cx="4.6" cy="12.3" rx="3" ry="2.2" transform="rotate(-20 4.6 12.3)"/><rect x="6.5" y="2" width="1.2" height="10.2"/><rect x="11.4" y="1.6" width="1.2" height="5"/><rect x="9.5" y="3.5" width="5" height="1.2"/><rect x="9.5" y="10" width="5" height="1.2"/></svg>';

const STORAGE_KEY = 'mf-compareIgnoreWhitespace';
const SCORE_DIFF_STORAGE_KEY = 'mf-compareScoreDiff';

// texts: [language key, English text]
const texts = {
  lastCommit: ['compareViewLastCommit', 'Last commit'],
  current: ['compareViewCurrent', 'Current encoding'],
  changes: ['compareViewChanges', 'Changes'],
  noChanges: ['compareViewNoChanges', 'No changes'],
  previous: ['compareViewPrevious', 'Previous change'],
  next: ['compareViewNext', 'Next change'],
  whitespace: ['compareViewIgnoreWhitespace', 'Ignore changes of spaces and tabs (such as indentation)'],
  scoreDiff: [
    'compareViewScoreDiff',
    'Show the changes in the notation: added in green, deleted in red (speed mode is off meanwhile)',
  ],
  maximize: ['compareViewMaximize', 'Maximise or restore the compare view'],
  close: ['compareViewClose', 'Close (Escape)'],
  revert: ['compareViewRevert', 'Revert this change to the last commit'],
  collapsed: ['compareViewCollapsed', 'Identical text collapsed. Click to expand.'],
  notAvailable: ['compareViewNotAvailable', 'This file has no version in the last commit to compare with.'],
  showChanges: ['compareViewShowChanges', 'Show changes since the last commit'],
  unchanged: ['compareViewUnchanged', 'Not available: the encoding has no changes since the last commit.'],
  notFromGithub: ['compareViewNotFromGithub', 'Not available: only for encodings opened from GitHub.'],
};

const t = (name) => translator?.lang?.[texts[name][0]]?.text ?? texts[name][1];

// editor options the editors of the compare view take over from the editor
const editorOptions = [
  'mode',
  'theme',
  'lineNumbers',
  'lineWrapping',
  'tabSize',
  'indentUnit',
  'indentWithTabs',
  'matchTags',
  'autoCloseTags',
  'autoCloseBrackets',
];

// the validation messages of the editor, for the lint addon of CodeMirror in the right
// editor of the compare view (lintEditor)
let validationAnnotations = [];
let lintEditor = null;

// changes of spaces and tabs are not shown as changes: by default, unless switched
// off (remembered across sessions)
let ignoreWhitespace = true;
let showScoreDiff = false; // show the changes in the notation as well (score-diff.js)
let speedModeBefore = false; // speed mode is off while they are shown
let rebuilding = false; // the compare view is closed only to be built anew
try {
  ignoreWhitespace = window.localStorage.getItem(STORAGE_KEY) !== 'false';
  showScoreDiff = window.localStorage.getItem(SCORE_DIFF_STORAGE_KEY) === 'true';
} catch (err) {
  // no storage
}

let view = null; // the open compare view: {panel, ui, mv, linkedDoc, collapseMarks, ...}, or null
let opening = false; // the last commit is being read
let listening = false; // the listeners outside the compare view have been set

// ############################################################################
// public functions
// ############################################################################

/**
 * @returns {boolean} whether the current encoding may have a last commit to compare
 * with: it has been opened from GitHub (or another git provider)
 */
export function compareViewAvailable() {
  return fileLocationType === 'github' && !!gm && !!gm.filepath;
} // compareViewAvailable()

/**
 * @returns {boolean} whether the compare view is shown
 */
export function isCompareViewOpen() {
  return !!view;
} // isCompareViewOpen()

/**
 * Gives the keyboard focus to the editor of the compare view, if it is shown
 */
export function focusCompareView() {
  if (view) view.mv.editor().focus();
} // focusCompareView()

/**
 * Opens the compare view, or closes it if it is open
 */
export function toggleCompareView() {
  if (view) closeCompareView();
  else openCompareView();
} // toggleCompareView()

/**
 * Shows the differences between the current encoding and the last commit
 */
export async function openCompareView() {
  if (view || opening || !compareViewAvailable() || !fileChanged) return;
  opening = true;
  let base;
  try {
    base = await gm.readFileAtHead();
  } catch (err) {
    console.log('compare view: could not read the last commit', err);
    v.showAlert(t('notAvailable'), 'warning', 8000);
    return;
  } finally {
    opening = false;
  }
  if (!compareViewAvailable()) return; // another file has been opened in the meantime
  build(base);
  updateCompareViewControls();
} // openCompareView()

/**
 * Closes the compare view and returns to the editor, at the cursor of the compare view
 */
export function closeCompareView() {
  if (!view) return;
  const closing = view;
  view = null;
  if (!rebuilding) setScoreDiff(false);
  clearTimeout(closing.updateTimer);
  clearTimeout(closing.markTimer);
  cancelAnimationFrame(closing.refreshFrame);
  closing.resizeObserver.disconnect();
  window.removeEventListener('resize', placeMaximized);
  cm.off('cursorActivity', onEditorCursor);
  const hadFocus = closing.panel.contains(document.activeElement);
  lintEditor = null;
  lineDiffActive = false;
  validationAnnotations = [];
  // the validation status icon returns to the editor
  const status = document.getElementById('validation-status');
  const encodingPanel = document.getElementById('encoding');
  if (status && encodingPanel) encodingPanel.insertBefore(status, closing.statusNextSibling);
  cm.getDoc().unlinkDoc(closing.linkedDoc);
  closing.panel.remove();
  document.getElementById('encoding')?.classList.remove('comparing');
  cm.refresh();
  cm.scrollIntoView(cm.getCursor(), cm.getScrollInfo().clientHeight / 3);
  if (hadFocus) cm.focus();
  updateCompareViewControls();
} // closeCompareView()

/**
 * Shows the validation messages of the editor in the right editor of the compare
 * view as well (wavy lines and gutter markers). To be called whenever the editor has
 * received them (onUpdateLinting of its lint option).
 */
export function updateValidationMarks() {
  if (!view || !lintEditor) return;
  // taken from the marks of the editor, which have moved with whatever has been
  // edited since the validation
  validationAnnotations = [];
  (cm.state.lint?.marked || []).forEach((mark) => {
    const range = mark.find();
    if (range && mark.__annotation) validationAnnotations.push({ ...mark.__annotation, from: range.from, to: range.to });
  });
  lintEditor.performLint();
} // updateValidationMarks()

/**
 * Enables, or disables, what leads to the compare view: the change indicator (*) of
 * the file status display, the item of the Code menu and the button of the GitHub
 * menu. To be called whenever the file, or whether it has changes, may have changed.
 */
export function updateCompareViewControls() {
  if (!listening) {
    listening = true;
    document.addEventListener('mf-language-changed', () => {
      updateCompareViewControls();
      applyTexts();
    });
  }
  const available = compareViewAvailable();
  const changed = available && !!fileChanged;

  const indicator = document.getElementById('fileChanged');
  if (indicator) {
    const clickable = changed && !isLetsEncodeMode();
    indicator.classList.toggle('clickable', clickable);
    if (clickable) indicator.title = t('showChanges');
    else indicator.removeAttribute('title');
  }
  // why there is nothing to compare
  const reason = !available ? t('notFromGithub') : !changed ? t('unchanged') : '';
  // the menu item is greyed out without changes, unless it is needed to close the
  // compare view (after the last change has been reverted there)
  const item = document.getElementById('compareWithLastCommit');
  if (item) {
    const enabled = changed || !!view;
    item.classList.toggle('disabled', !enabled);
    item.setAttribute('aria-disabled', String(!enabled));
    if (enabled) item.removeAttribute('title');
    else item.title = reason;
  }
  const button = document.getElementById('githubCompareButton');
  if (button) {
    button.value = translator?.lang?.githubCompareButton?.value ?? 'Show changes';
    button.title = changed ? t('showChanges') : reason;
    button.toggleAttribute('disabled', !changed);
  }
} // updateCompareViewControls()

// ############################################################################
// building the compare view
// ############################################################################

/**
 * @param {{content: string, oid: string, message: string, timestamp: number}} base
 * the encoding in the last commit, cf. GitManager.readFileAtHead()
 */
function build(base) {
  const encoding = document.getElementById('encoding');
  const panel = document.createElement('div');
  panel.id = 'compareView';

  const button = (name, html, onClick) => {
    const b = document.createElement('button');
    b.type = 'button';
    b.className = 'compareViewButton';
    b.dataset.text = name;
    b.innerHTML = html;
    b.addEventListener('click', onClick);
    return b;
  };
  const span = (className, text = '') => {
    const s = document.createElement('span');
    s.className = className;
    s.textContent = text;
    return s;
  };

  const ui = {
    lastCommit: span('compareViewSide'),
    current: span('compareViewSide'),
    count: span('compareViewCount'),
    previous: button('previous', icon.arrowUp, () => goToChange(-1)),
    next: button('next', icon.arrowDown, () => goToChange(1)),
    whitespace: button('whitespace', whitespaceIcon, toggleIgnoreWhitespace),
    scoreDiff: button('scoreDiff', scoreDiffIcon, toggleScoreDiff),
    maximize: button('maximize', maximizeIcon, toggleMaximized),
    close: button('close', closeIcon, closeCompareView),
  };

  // header: the last commit above the left editor, everything else above the right one
  const header = document.createElement('div');
  header.className = 'compareViewHeader';
  const left = document.createElement('div');
  left.className = 'compareViewHeaderLeft';
  const firstLine = base.message.split('\n')[0];
  const date = new Date(base.timestamp * 1000).toLocaleString();
  const message = span('compareViewMessage', firstLine);
  message.title = firstLine + '\n' + date;
  left.append(ui.lastCommit, span('compareViewSha', base.oid.substring(0, 7)), message);
  const right = document.createElement('div');
  right.className = 'compareViewHeaderRight';
  const controls = document.createElement('div');
  controls.className = 'compareViewControls';
  ui.whitespace.classList.toggle('active', ignoreWhitespace);
  ui.whitespace.setAttribute('aria-pressed', String(ignoreWhitespace));
  ui.scoreDiff.classList.toggle('active', showScoreDiff);
  ui.scoreDiff.setAttribute('aria-pressed', String(showScoreDiff));
  controls.append(ui.count, ui.previous, ui.next, ui.whitespace, ui.scoreDiff, ui.maximize, ui.close);
  right.append(ui.current, controls);
  header.append(left, right);

  const body = document.createElement('div');
  body.className = 'compareViewBody';
  panel.append(header, body);
  encoding.appendChild(panel);
  encoding.classList.add('comparing');

  // the two editors of the merge addon
  const options = {};
  editorOptions.forEach((option) => (options[option] = cm.getOption(option)));
  // the validation messages of the editor, in the right editor only (the left one
  // keeps an empty gutter for them, so that the two look alike)
  options.gutters = cm.getOption('gutters').filter((gutter) => gutter !== 'CodeMirror-foldgutter');
  options.lint = {
    lintOnChange: false, // the editor validates, cf. updateValidationMarks()
    getAnnotations: (text, linterOptions, editor) => (editor === lintEditor ? validationAnnotations : []),
  };
  const linkedDoc = cm.getDoc().linkedDoc({ sharedHist: true });
  const collapseMarks = [];
  const extraKeys = { Esc: closeCompareView };
  installLineDiff();
  lineDiffActive = true;
  const mv = CodeMirror.MergeView(body, {
    ignoreWhitespace,
    ...options,
    value: linkedDoc,
    origLeft: base.content,
    connect: 'align',
    revertButtons: true,
    collapseIdentical: COLLAPSE_MARGIN,
    onCollapse: (mergeView, line, size, mark) => collapseMarks.push(mark),
    extraKeys,
    phrases: {
      'Revert chunk': t('revert'),
      'Identical text collapsed. Click to expand.': t('collapsed'),
    },
  });
  const edit = mv.editor();

  view = {
    base,
    panel,
    ui,
    mv,
    linkedDoc,
    collapseMarks,
    updateTimer: null,
    refreshFrame: 0,
    resizeObserver: null,
    syncing: false,
    statusNextSibling: null,
    characterMarks: [], // of markChangedCharacters()
    markTimer: null,
  };
  panel.classList.toggle('ignoreWhitespace', ignoreWhitespace);
  // the changed characters follow the changes, and what is in view
  edit.on('updateDiff', scheduleMarkChangedCharacters);
  edit.on('viewportChange', scheduleMarkChangedCharacters);
  markChangedCharacters();

  // the validation status icon moves from the editor to the right editor, and the
  // validation messages are shown there
  const status = document.getElementById('validation-status');
  if (status) {
    view.statusNextSibling = status.nextSibling;
    edit.getWrapperElement().parentElement.appendChild(status);
  }
  lintEditor = edit;
  updateValidationMarks();

  // Escape closes the compare view from its header as well
  panel.addEventListener('keydown', (ev) => {
    if (ev.key === 'Escape' && !ev.defaultPrevented && !ev.target.closest('.CodeMirror')) {
      ev.preventDefault();
      closeCompareView();
    }
  });

  // the editors follow the size of the compare view
  view.resizeObserver = new ResizeObserver(() => {
    if (!view) return;
    cancelAnimationFrame(view.refreshFrame);
    view.refreshFrame = requestAnimationFrame(() => {
      if (!view) return;
      view.mv.editor().refresh();
      view.mv.leftOriginal().refresh();
    });
  });
  view.resizeObserver.observe(body);

  // the number of changes follows the encoding
  edit.on('changes', () => {
    if (!view) return;
    clearTimeout(view.updateTimer);
    view.updateTimer = setTimeout(update, UPDATE_DELAY);
  });

  // the cursor of the editor follows the one of the compare view (so that the
  // notation does), and the other way round
  edit.on('cursorActivity', onCompareCursor);
  cm.on('cursorActivity', onEditorCursor);

  applyTexts();
  update();
  if (showScoreDiff) setScoreDiff(true);

  // start at the cursor of the editor, or at the first change after it
  const cursor = cm.getCursor();
  const chunks = mv.leftChunks() || [];
  const here = chunks.find((chunk) => chunk.editTo > cursor.line) || chunks[0];
  const inChunk = here && here.editFrom <= cursor.line;
  const start = !here || inChunk ? cursor : { line: Math.min(here.editFrom, edit.lastLine()), ch: 0 };
  edit.setCursor(start);
  edit.scrollIntoView(start, edit.getScrollInfo().clientHeight / 3);
  edit.focus();
} // build()

function applyTexts() {
  if (!view) return;
  const ui = view.ui;
  ui.lastCommit.textContent = t('lastCommit');
  ui.current.textContent = t('current');
  view.panel.querySelectorAll('[data-text]').forEach((b) => {
    const text = t(b.dataset.text);
    b.title = text;
    b.setAttribute('aria-label', text);
  });
  updateCount();
} // applyTexts()

// ############################################################################
// changes
// ############################################################################

/**
 * After a change of the encoding: updates the number of changes, and expands the
 * collapsed stretches that are not identical any more (a change made in the notation,
 * or by undo, may lie within one)
 */
function update() {
  if (!view) return;
  const chunks = view.mv.leftChunks() || [];
  view.collapseMarks = view.collapseMarks.filter((mark) => {
    const range = mark.find();
    if (!range) return false; // expanded
    if (chunks.some((chunk) => chunk.editFrom <= range.to.line && chunk.editTo > range.from.line)) {
      mark.clear();
      return false;
    }
    return true;
  });
  updateCount();
} // update()

function updateCount() {
  if (!view) return;
  const n = (view.mv.leftChunks() || []).length;
  view.ui.count.textContent = n > 0 ? t('changes') + ': ' + n : t('noChanges');
  view.ui.previous.disabled = view.ui.next.disabled = n === 0;
} // updateCount()

/**
 * Moves the cursor to the next (or previous) change, starting again at the other end
 * of the encoding after the last (first) one
 * @param {number} dir 1 or -1
 */
function goToChange(dir) {
  if (!view) return;
  const edit = view.mv.editor();
  const chunks = view.mv.leftChunks() || [];
  if (chunks.length === 0) return;
  const line = edit.getCursor().line;
  let target;
  if (dir > 0) target = chunks.find((chunk) => chunk.editFrom > line) || chunks[0];
  else target = [...chunks].reverse().find((chunk) => chunk.editTo <= line) || chunks[chunks.length - 1];
  const pos = { line: Math.min(target.editFrom, edit.lastLine()), ch: 0 };
  edit.setCursor(pos);
  edit.scrollIntoView(pos, edit.getScrollInfo().clientHeight / 3);
  edit.focus();
} // goToChange()

// ############################################################################
// ignoring changes of whitespace
// ############################################################################

/**
 * Switches between showing and ignoring changes of spaces and tabs, and builds the
 * compare view again (the changes, and with them the collapsed stretches, differ)
 */
function toggleIgnoreWhitespace() {
  if (!view) return;
  ignoreWhitespace = !ignoreWhitespace;
  try {
    window.localStorage.setItem(STORAGE_KEY, String(ignoreWhitespace));
  } catch (err) {
    // no storage
  }
  const base = view.base;
  const maximized = view.panel.classList.contains('maximized');
  const cursor = view.mv.editor().getCursor();
  rebuilding = true;
  try {
    closeCompareView();
  } finally {
    rebuilding = false;
  }
  cm.setCursor(cursor);
  build(base);
  if (maximized) toggleMaximized();
  updateCompareViewControls();
} // toggleIgnoreWhitespace()

// ############################################################################
// changes in the notation
// ############################################################################

/**
 * Shows the changes since the last commit in the notation as well, or not, and
 * remembers the choice
 */
function toggleScoreDiff() {
  if (!view) return;
  showScoreDiff = !showScoreDiff;
  try {
    window.localStorage.setItem(SCORE_DIFF_STORAGE_KEY, String(showScoreDiff));
  } catch (err) {
    // no storage
  }
  view.ui.scoreDiff.classList.toggle('active', showScoreDiff);
  view.ui.scoreDiff.setAttribute('aria-pressed', String(showScoreDiff));
  setScoreDiff(showScoreDiff);
} // toggleScoreDiff()

/**
 * Switches the score diff on, against the last commit of the compare view, or off,
 * and renders the notation anew. It needs all of the encoding to be rendered, so
 * speed mode is off while it is on; the stored setting of speed mode stays as it is.
 * @param {boolean} on
 */
function setScoreDiff(on) {
  if (on === isScoreDiffActive()) return;
  if (on && (!view || !setScoreDiffBase(view.base.content))) return;
  if (!on) setScoreDiffBase(null);

  const speedControls = ['speedCheckbox', 'toggleSpeedMode', 'midiSpeedmodeCheckbox']
    .map((id) => document.getElementById(id))
    .filter((el) => el);
  if (on) speedModeBefore = v.speedMode;
  const speedMode = on ? false : speedModeBefore;
  speedControls.forEach((el) => {
    el.disabled = on;
    el.checked = speedMode;
  });
  if (v.speedMode !== speedMode) {
    v.speedMode = speedMode;
    handleSmartBreaksOption(speedMode);
    if (speedMode && Object.keys(v.pageBreaks).length > 0) v.pageCount = Object.keys(v.pageBreaks).length;
    v.applySpeedModeUi();
  }
  v.updateAll(cm, {}, v.selectedElements[0]);
} // setScoreDiff()

const MARK_MARGIN = 20; // lines around what is shown, in which the changed characters are marked
const MARK_MAX_LENGTH = 200000; // characters of a change, beyond which they are not
const MARK_DELAY = 50; // ms

/**
 * If whitespace is ignored: marks the characters that have changed within the changes
 * that are in view (or close to it), in both editors. Changes of whitespace beside
 * them stay unmarked. Takes the place of the marks of the addon, which are not shown
 * then (cf. default.css), as the addon is given whole lines (cf. lineDiff()).
 */
function markChangedCharacters() {
  if (!view) return;
  const edit = view.mv.editor();
  const orig = view.mv.leftOriginal();
  const mark = () => {
    view.characterMarks.forEach((m) => m.clear());
    view.characterMarks = [];
    if (!ignoreWhitespace || !plainCharDiff) return;
    const viewport = edit.getViewport();
    const advance = (pos, text) => {
      const lines = text.split('\n');
      if (lines.length === 1) return { line: pos.line, ch: pos.ch + text.length };
      return { line: pos.line + lines.length - 1, ch: lines[lines.length - 1].length };
    };
    (view.mv.leftChunks() || []).forEach((chunk) => {
      if (chunk.editTo < viewport.from - MARK_MARGIN || chunk.editFrom > viewport.to + MARK_MARGIN) return;
      let posOrig = { line: chunk.origFrom, ch: 0 };
      let posEdit = { line: chunk.editFrom, ch: 0 };
      const textOrig = orig.getRange(posOrig, { line: chunk.origTo, ch: 0 });
      const textEdit = edit.getRange(posEdit, { line: chunk.editTo, ch: 0 });
      if (textOrig.length + textEdit.length > MARK_MAX_LENGTH) return;
      // marks a part of the diff, but for the spaces and tabs at its beginning and end
      const markPart = (editor, pos, text, className) => {
        const end = advance(pos, text);
        const inner = text.replace(/^[ \t]+/, '');
        if (inner) {
          const from = advance(pos, text.substring(0, text.length - inner.length));
          const to = advance(from, inner.replace(/[ \t]+$/, ''));
          view.characterMarks.push(editor.markText(from, to, { className }));
        }
        return end;
      };
      plainCharDiff(textOrig, textEdit).forEach(([operation, text]) => {
        if (operation < 0) posOrig = markPart(orig, posOrig, text, 'compareViewDeleted');
        else if (operation > 0) posEdit = markPart(edit, posEdit, text, 'compareViewInserted');
        else {
          posOrig = advance(posOrig, text);
          posEdit = advance(posEdit, text);
        }
      });
    });
  };
  orig.operation(() => edit.operation(mark));
} // markChangedCharacters()

function scheduleMarkChangedCharacters() {
  if (!view || !ignoreWhitespace) return;
  clearTimeout(view.markTimer);
  view.markTimer = setTimeout(markChangedCharacters, MARK_DELAY);
} // scheduleMarkChangedCharacters()

const withoutWhitespace = (text) => text.replace(/[ \t]+/g, '');

let lineDiffInstalled = false;
let lineDiffActive = false; // while the compare view is shown, and being built
let plainCharDiff = null; // (x, y) => diff of two texts by characters, as of diff-match-patch

/**
 * The merge addon of CodeMirror has its diff computed by diff-match-patch, by
 * character and within one second: with changes in thousands of lines it runs out of
 * time and reports large parts of the encoding as one change. Whitespace is ignored
 * by the addon only afterwards, by dropping those parts of the diff that consist of
 * spaces and tabs: nothing to drop in such a change, as after a change of the
 * indentation of all lines. For the compare view the diff is therefore computed by
 * lineDiff() below instead, which compares the lines first. Installed once, at the
 * first use; without effect while the compare view is closed (lineDiffActive).
 */
function installLineDiff() {
  if (lineDiffInstalled) return;
  lineDiffInstalled = true;
  const charDiff = diff_match_patch.prototype.diff_main;
  let inside = false; // diff_main calls itself
  const dmp = new diff_match_patch();
  plainCharDiff = (x, y) => {
    const before = inside;
    inside = true;
    try {
      return charDiff.call(dmp, x, y, false);
    } finally {
      inside = before;
    }
  };
  diff_match_patch.prototype.diff_main = function (a, b, ...rest) {
    if (!lineDiffActive || inside) return charDiff.call(this, a, b, ...rest);
    inside = true;
    try {
      return lineDiff(a, b, (x, y) => charDiff.call(this, x, y, false), ignoreWhitespace);
    } catch (err) {
      console.warn('compare view: line diff failed', err);
      return charDiff.call(this, a, b, ...rest);
    } finally {
      inside = false;
    }
  };
} // installLineDiff()

/**
 * Computes a diff of two texts by lines first, and by characters only within the
 * lines that have changed. If whitespace is ignored, lines that differ in spaces and
 * tabs only are found to correspond, however many there are.
 * @param {string} a
 * @param {string} b
 * @param {Function} charDiff (x, y) => diff of two texts by characters
 * @param {boolean} ignore ignore changes of spaces and tabs
 * @returns {Array} diff as of diff-match-patch: [[operation, text], ...], with
 * operation -1 (only in a), 1 (only in b), 0 (in both). If whitespace is ignored, the
 * lines that differ in whitespace only are given as being in both, as they are in b.
 */
function lineDiff(a, b, charDiff, ignore) {
  const diff = [];
  const push = (operation, text) => {
    if (!text) return;
    const last = diff[diff.length - 1];
    if (last && last[0] === operation) last[1] += text;
    else diff.push([operation, text]);
  };
  // lines, each with its line break, and what is compared of them
  const linesOf = (text) => text.match(/[^\n]*\n|[^\n]+$/g) || [];
  const linesA = linesOf(a);
  const linesB = linesOf(b);
  const keysA = ignore ? linesA.map(withoutWhitespace) : linesA;
  const keysB = ignore ? linesB.map(withoutWhitespace) : linesB;

  // two lines that are the same, but for their whitespace: given as the same, in
  // the wording of b. The addon would drop the changes of whitespace from the diff
  // anyway, one by one, which takes minutes for a large encoding with another
  // indentation in every line. What it needs to be right is the number of lines.
  const pair = (x, y) => push(0, y);
  // lines that have been replaced by others: the changes within them by character.
  // Not so if whitespace is ignored: the addon cannot tell the characters that have
  // changed from changes of whitespace beside them. They are marked by
  // markChangedCharacters() instead.
  const replaced = (x, y) => {
    if (!x || !y || ignore) {
      push(-1, x);
      push(1, y);
    } else charDiff(x, y).forEach((part) => push(part[0], part[1]));
  };
  // a stretch of lines: each distinct line becomes one character, for a diff by lines
  const stretch = (fromA, toA, fromB, toB) => {
    if (fromA === toA || fromB === toB) {
      replaced(linesA.slice(fromA, toA).join(''), linesB.slice(fromB, toB).join(''));
      return;
    }
    const codes = new Map();
    const encode = (keys, from, to) => {
      const text = [];
      for (let i = from; i < to; i++) {
        let code = codes.get(keys[i]);
        if (code === undefined) {
          code = codes.size + 1;
          codes.set(keys[i], code);
        }
        text.push(String.fromCharCode(code));
      }
      return text.join('');
    };
    const textA = encode(keysA, fromA, toA);
    const textB = encode(keysB, fromB, toB);
    if (codes.size >= 0xd7ff) {
      // more distinct lines than there are characters for them
      replaced(linesA.slice(fromA, toA).join(''), linesB.slice(fromB, toB).join(''));
      return;
    }
    let ia = fromA;
    let ib = fromB;
    let removed = '';
    let added = '';
    const flush = () => {
      if (removed || added) replaced(removed, added);
      removed = added = '';
    };
    charDiff(textA, textB).forEach(([operation, text]) => {
      const n = text.length;
      if (operation === 0) {
        flush();
        for (let i = 0; i < n; i++) pair(linesA[ia++], linesB[ib++]);
      } else if (operation < 0) {
        removed += linesA.slice(ia, ia + n).join('');
        ia += n;
      } else {
        added += linesB.slice(ib, ib + n).join('');
        ib += n;
      }
    });
    flush();
  };

  // the same lines at the beginning and at the end
  let start = 0;
  const maxStart = Math.min(keysA.length, keysB.length);
  while (start < maxStart && keysA[start] === keysB[start]) start++;
  let endA = keysA.length;
  let endB = keysB.length;
  while (endA > start && endB > start && keysA[endA - 1] === keysB[endB - 1]) {
    endA--;
    endB--;
  }
  for (let i = 0; i < start; i++) pair(linesA[i], linesB[i]);

  // In between, the lines that occur exactly once in both texts (most lines of an
  // encoding, with their xml:ids) and in the same order are taken to correspond,
  // which leaves short stretches between them to compare (patience diff).
  const count = new Map(); // key => [occurrences in a, in b, index in b]
  for (let i = start; i < endA; i++) {
    const entry = count.get(keysA[i]);
    if (entry) entry[0]++;
    else count.set(keysA[i], [1, 0, -1]);
  }
  for (let j = start; j < endB; j++) {
    const entry = count.get(keysB[j]);
    if (entry) {
      entry[1]++;
      entry[2] = j;
    }
  }
  const candidates = []; // [index in a, index in b], ascending in a
  for (let i = start; i < endA; i++) {
    const entry = count.get(keysA[i]);
    if (entry[0] === 1 && entry[1] === 1) candidates.push([i, entry[2]]);
  }
  // of these, the longest series that ascends in b as well
  const tails = []; // index into candidates of the last one of a series of length n + 1
  const previous = new Array(candidates.length).fill(-1);
  candidates.forEach(([, j], c) => {
    let low = 0;
    let high = tails.length;
    while (low < high) {
      const mid = (low + high) >> 1;
      if (candidates[tails[mid]][1] < j) low = mid + 1;
      else high = mid;
    }
    if (low > 0) previous[c] = tails[low - 1];
    tails[low] = c;
  });
  const anchors = [];
  for (let c = tails.length ? tails[tails.length - 1] : -1; c >= 0; c = previous[c]) anchors.push(candidates[c]);
  anchors.reverse();

  let fromA = start;
  let fromB = start;
  anchors.forEach(([i, j]) => {
    if (i > fromA || j > fromB) stretch(fromA, i, fromB, j);
    pair(linesA[i], linesB[j]);
    fromA = i + 1;
    fromB = j + 1;
  });
  if (endA > fromA || endB > fromB) stretch(fromA, endA, fromB, endB);
  for (let i = endA, j = endB; i < linesA.length; i++, j++) pair(linesA[i], linesB[j]);
  return diff;
} // lineDiff()

// ############################################################################
// cursors of the compare view and of the editor
// ############################################################################

const samePos = (a, b) => a.line === b.line && a.ch === b.ch;

function onCompareCursor() {
  if (!view || view.syncing) return;
  const pos = view.mv.editor().getCursor();
  if (samePos(pos, cm.getCursor())) return;
  view.syncing = true;
  try {
    cm.setCursor(pos);
  } finally {
    view.syncing = false;
  }
} // onCompareCursor()

function onEditorCursor() {
  if (!view || view.syncing) return;
  const edit = view.mv.editor();
  if (edit.hasFocus()) return; // the compare view leads
  const anchor = cm.getCursor('anchor');
  const head = cm.getCursor('head');
  if (samePos(head, edit.getCursor('head')) && samePos(anchor, edit.getCursor('anchor'))) return;
  view.syncing = true;
  try {
    edit.setSelection(anchor, head);
    edit.scrollIntoView(head, edit.getScrollInfo().clientHeight / 3);
  } finally {
    view.syncing = false;
  }
} // onEditorCursor()

// ############################################################################
// maximising the compare view
// ############################################################################

/**
 * Lets the compare view take the place of notation and encoding together, or
 * returns it into the encoding panel
 */
function toggleMaximized() {
  if (!view) return;
  const maximized = view.panel.classList.toggle('maximized');
  view.ui.maximize.innerHTML = maximized ? restoreIcon : maximizeIcon;
  if (maximized) {
    placeMaximized();
    window.addEventListener('resize', placeMaximized);
  } else {
    window.removeEventListener('resize', placeMaximized);
    ['top', 'left', 'width', 'height'].forEach((property) => view.panel.style.removeProperty(property));
  }
  view.mv.editor().focus();
} // toggleMaximized()

function placeMaximized() {
  if (!view) return;
  const container = document.getElementById('friendContainer');
  if (!container) return;
  const rect = container.getBoundingClientRect();
  const style = view.panel.style;
  style.top = rect.top + 'px';
  style.left = rect.left + 'px';
  style.width = rect.width + 'px';
  style.height = rect.height + 'px';
} // placeMaximized()
