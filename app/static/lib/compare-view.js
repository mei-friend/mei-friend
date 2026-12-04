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

// texts: [language key, English text]
const texts = {
  lastCommit: ['compareViewLastCommit', 'Last commit'],
  current: ['compareViewCurrent', 'Current encoding'],
  changes: ['compareViewChanges', 'Changes'],
  noChanges: ['compareViewNoChanges', 'No changes'],
  previous: ['compareViewPrevious', 'Previous change'],
  next: ['compareViewNext', 'Next change'],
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
  clearTimeout(closing.updateTimer);
  cancelAnimationFrame(closing.refreshFrame);
  closing.resizeObserver.disconnect();
  window.removeEventListener('resize', placeMaximized);
  cm.off('cursorActivity', onEditorCursor);
  const hadFocus = closing.panel.contains(document.activeElement);
  lintEditor = null;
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
  controls.append(ui.count, ui.previous, ui.next, ui.maximize, ui.close);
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
  const mv = CodeMirror.MergeView(body, {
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
  };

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
