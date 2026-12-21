/**
 * MEI toolbox panel beside the encoding, with ten tabs:
 *   Validate:  validation against the schema and its Schematron rules: the options
 *              (mirrored from the settings panel) and the validation report
 *   Check:     accid.ges, metcon and linked-element checks (mei-checker.js)
 *   Convert:   attributes to elements (attribute-conversion.js)
 *   Renumber:  renumbering measures (utils.renumberMeasures())
 *   Ids:       adding, changing and removing xml:ids (editor.manipulateXmlIds())
 *   Facsimile: ingesting a facsimile, or adding an empty facsimile skeleton
 *   Reformat:  writing the encoding anew through Verovio or the XML parser, with
 *              the attribute order used when writing elements back
 *   Transpose: transposing the notation through the Verovio transpose option
 *   Lyrics:    the lyrics of a staff as plain text: read from the encoding, and
 *              written to it (lyrics.js)
 *   Expand:    writing repeats out as an <expansion> element lists them, in the
 *              notation only or in the encoding too
 * Each tab has an options section with the buttons running its action, and a
 * result list with a text filter. Each tab keeps its results; results are marked
 * as outdated when the encoding changes afterwards. In a narrow panel, the
 * options fold away after a run; in a wide panel (CSS container query in
 * default.css), they are shown beside the results.
 *
 * Checks (and other actions) report through startRun(), addEntry() and finishRun().
 * An entry is {xmlId, html, correct, className}: clicking it moves the editor cursor
 * to xmlId; the optional function correct() fixes the issue (Fix/Ignore buttons).
 */

import { conversionGroups } from './attribute-conversion.js';
import * as dutils from './dom-utils.js';
import * as e from './editor.js';
import { ingestFacsimile } from './facsimile.js';
import * as hyphenation from './hyphenation.js';
import * as lyrics from './lyrics.js';
import { addModifyerKeys, adjustCtrlMenuOverflow, hideAllOverflowContents, wrapControlMenu } from './control-menu.js';
import { cleanUpExpanded } from './expansion-cleanup.js';
import {
  cm,
  cmd,
  fileLocationType,
  handleEditorChanges,
  isCtrlOrCmd,
  meiFileLocation,
  meiFileName,
  shortcutForCommand,
  tkVersionNumber,
  translator,
  v,
} from './main.js';
import * as checker from './mei-checker.js';
import { meiToolboxVisible, setOrientation } from './resizer.js';
import * as utils from './utils.js';
import * as icon from '../css/icons.js';

const tabs = [
  'validate',
  'check',
  'convert',
  'renumber',
  'ids',
  'reformat',
  'lyrics',
  'transpose',
  'expand',
  'facsimile',
];

// the validation options of the settings panel (ids of their controls there, which
// are their language keys as well) that the Validate tab mirrors
const validationOptions = ['autoValidate', 'schemaValidate', 'validatorEngine', 'schematronValidate'];

// check types and the language keys of their labels
const checkTypes = {
  accidGes: 'meiToolboxCheckAccidGes',
  metcon: 'meiToolboxCheckMetcon',
  linked: 'meiToolboxCheckLinked',
};

// language keys of the labels of attribute groups (attribute-conversion.js)
const groupLabels = {
  accid: 'convertGroupAccid',
  accidGes: 'convertGroupAccidGes',
  artic: 'convertGroupArtic',
  syl: 'convertGroupSyl',
  fermata: 'convertGroupFermata',
  tie: 'convertGroupTie',
  slur: 'convertGroupSlur',
  gliss: 'convertGroupGliss',
  definitions: 'convertGroupDefinitions',
  labels: 'convertGroupLabels',
};

// values of the renumber suffix selects
const suffixAtMeasuresValues = ['none', '-cont'];
const suffixAtEndingsValues = ['none', 'ending@n', 'a/b/c', 'A/B/C', '-a/-b/-c', '-A/-B/-C'];

// values of the Transpose tab selects, in the order of the labels of the language
// packs; they are the Verovio transpose option (keys as pitch names, intervals in
// the base-40 system, direction prefixed)
const transposeKeyValues = ['cs', 'fs', 'b', 'e', 'a', 'd', 'g', 'c', 'f', 'bf', 'ef', 'af', 'df', 'gf', 'cf'];
// prettier-ignore
const transposeIntervalValues = [
  'P1', 'A1', 'd2', 'm2', 'M2', 'A2', 'd3', 'm3', 'M3', 'A3', 'd4', 'P4', 'A4',
  'd5', 'P5', 'A5', 'd6', 'm6', 'M6', 'A6', 'd7', 'm7', 'M7', 'A7', 'd8', 'P8',
];
const transposeDirectionValues = ['+', '-', ''];

// where the keys of the Transpose tab sit on the line of fifths: the values run from
// seven sharps (cs) to seven flats (cf), so the index gives the key signature
const transposeKeyFifths = (value) => 7 - transposeKeyValues.indexOf(value);
// fifths of the degrees of a major scale, counted from its tonic (C D E F G A B)
const fifthsOfDegree = [0, 2, 4, -1, 1, 3, 5];
// what a quality adds to that; 'd' on an imperfectable degree lowers by two fifths more
const fifthsOfQuality = { P: 0, M: 0, m: -7, A: 7, d: -7 };

// the two modes of the Transpose tab: the name in `storageKey` under which the
// select of a mode is stored, its values, and the value used when nothing is stored
const transposeModes = {
  key: { store: 'transposeKey', values: transposeKeyValues, fallback: 'c' },
  interval: { store: 'transposeInterval', values: transposeIntervalValues, fallback: 'P1' },
};

// modes of the Ids tab and the language keys of their labels
const idModes = {
  add: 'meiToolboxIdsAdd',
  change: 'meiToolboxIdsChange',
  remove: 'meiToolboxIdsRemove',
};

/**
 * Attribute order presets of the Reformat tab. The pattern is read by
 * dutils.parseAttributeOrder(): names separated by whitespace and/or commas, a
 * trailing '*' as prefix wildcard ('clef.*'), a lone '*' for all attributes not
 * named elsewhere (alphabetically), an empty pattern for 'leave as encoded'.
 * 'custom' takes its pattern from the text field next to the select.
 */
const attributeOrderPresets = {
  keep: '',
  alphabetical: '*',
  xmlIdFirst: 'xml:id *',
  custom: null,
};
const defaultAttributeOrderPreset = 'xmlIdFirst';
const defaultAttributeOrderPattern = 'xml:id n label dur dots *';

// localStorage keys (renumber keys as formerly used by the settings panel)
const storageKey = {
  checkType: 'mf-meiToolboxCheckType',
  groups: 'mf-meiToolboxConvertGroups',
  groupsBeforeAccidGes: 'mf-convertAttributeGroups', // until accid and accid.ges were separate groups
  startNumber: 'mf-renumberMeasuresStartNumber',
  continueAcrossIncompleteMeasures: 'mf-renumberMeasureContinueAcrossIncompleteMeasures',
  suffixAtMeasures: 'mf-renumberMeasuresUseSuffixAtMeasures',
  continueAcrossEndings: 'mf-renumberMeasuresContinueAcrossEndings',
  suffixAtEndings: 'mf-renumberMeasuresUseSuffixAtEndings',
  restartAtMdiv: 'mf-renumberMeasuresRestartAtMdiv',
  idMode: 'mf-meiToolboxIdMode',
  attributeOrderPreset: 'mf-meiToolboxAttributeOrderPreset',
  attributeOrderPattern: 'mf-meiToolboxAttributeOrderPattern',
  transposeMode: 'mf-meiToolboxTransposeMode',
  // transpose keys as formerly used by the settings panel
  transposeKey: 'mf-transposeKey',
  transposeInterval: 'mf-transposeInterval',
  transposeDirection: 'mf-transposeDirection',
  transposeDirective: 'mf-meiToolboxTransposeDirective',
  lyricsPerSlur: 'mf-meiToolboxLyricsPerSlur',
  lyricsPerSlurKept: 'mf-meiToolboxLyricsPerSlurKept', // the encodings for which the user switched it on, see lyricsSlurKept()
  lyricsLanguage: 'mf-meiToolboxLyricsLanguage', // the language last chosen for Hyphenate
  expandTarget: 'mf-meiToolboxExpandTarget',
  expandVerses: 'mf-meiToolboxExpandVerses',
  expandRepeats: 'mf-meiToolboxExpandRepeats',
  expandDirectives: 'mf-meiToolboxExpandDirectives',
  expandSpanners: 'mf-meiToolboxExpandSpanners',
};

// what the Expand tab changes, and the language keys of the labels
const expandTargets = {
  notation: 'meiToolboxExpandNotation',
  encoding: 'meiToolboxExpandEncoding',
};
// elements an expansion can list, and that Verovio removes when it does not list them
const expansionParts = ['section', 'ending', 'lem', 'rdg'];
// what is tidied in an expanded encoding (see expansion-cleanup.js); the language
// key of each is 'meiToolboxExpand' + the capitalized name
const expandCleanups = ['repeats', 'directives', 'spanners', 'verses'];
const expandCleanupKey = (name) => 'expand' + name[0].toUpperCase() + name.slice(1);

const BUDGET_MS = 30; // work per time slice before yielding to the GUI

let panel = null; // #meiToolbox element, once built
let tabBar = null; // #meiToolboxTabs, the tab buttons that fit into the header
let activeTab = 'validate';
let runTab = null; // tab of the current (or last) run
let running = false;
let ownChangeTab = null; // tab whose fix is currently changing the encoding
let validationReport = null; // last report of showValidation(), also from before the panel was built
let validationTimer = null; // counts the seconds of a validation under way
const panes = {}; // tab -> pane object, see buildPane()
// Expand tab: what Verovio makes of an encoding without <expansion> element, see requestGenerated()
let generated = null; // {text, pending, doc, expansion}
let expandCallback = null; // takes the next answer of the Verovio worker to 'expandMei'
let expandRefreshTimer = null;

// Lyrics tab: where its text belongs, and how it stands to the encoding. startId is the
// xml:id of the note or chord that takes the first syllable; endId that of the last one of
// a stretch that was selected, or empty for the staff to its end. auto says that the tab
// has set the start note itself, to where the lyrics begin, and moves it when they begin
// elsewhere (see followLyricsStart()); a start note that the user set stays. slurOff says that
// the tab has switched "one syllable per slur" off for this encoding (see adaptLyricsSlurOption()).
// encodingText is the
// lyrics there as last read from the encoding; inSync says that the text field said what
// the encoding has when the two were last compared, and fieldText is what the field held
// then (see lyricsFieldInSync()); underneath says that the lyrics of the
// encoding have changed while the field held other text; applying, that the tab is
// writing to the encoding itself, or to the text field. languageFor is the place (start note,
// verse, and what the encoding says there) for which the language of Hyphenate was last set,
// see updateLyricsLanguage(); note is what Hyphenate has to say about its last run, shown
// while the field holds the text that run left (noteText); detected is the language that the
// text of the field was found to be in, while "Detect language" is chosen ('' for none).
// links says which note each syllable of the text belongs to (lyrics.lyricsLinks(), read with
// the encoding), linkIndex the same from the xml:ids of the notes and of what is in them;
// linkTokens are the syllables of the text linkText with their places in it; marked says what
// the text field marks at the moment (see showLyricsSelection()). verseOf says the verse of
// each xml:id inside a verse of the staff and layer (null until asked for, see
// lyricsVerseToShow()), and selection what was selected when the tab last looked; caret is
// where the caret of the text field was last seen (only one that has moved selects notes), and
// verse the verse that was last read.
const detectLanguageValue = 'detect'; // the entry of the language list that guesses the language
const lyricsScope = {
  languageFor: null,
  detected: '',
  note: '',
  noteText: '',
  startId: '',
  endId: '',
  auto: false,
  slurOff: false,
  encodingText: null,
  fieldText: '',
  inSync: true,
  underneath: false,
  applying: false,
  links: [],
  linkIndex: new Map(),
  linkText: null,
  linkTokens: [],
  marked: '',
  verseOf: null,
  selection: '',
  caret: '',
  verse: '1',
};

// ############################################################################
// public functions
// ############################################################################

/**
 * Shows the MEI toolbox (building it on first use) with the given tab
 * @param {string} tab one of `tabs`
 */
export function openToolbox(tab = activeTab) {
  if (!panel) build();
  showPanel(true);
  selectTab(tab);
} // openToolbox()

/**
 * Hides the MEI toolbox (results are kept)
 */
export function closeToolbox() {
  showPanel(false);
} // closeToolbox()

/**
 * Shows the MEI toolbox when it is hidden and vice versa
 * @param {string} tab shows the toolbox with this tab; hides it only when it is
 * showing that tab already
 */
export function toggleToolbox(tab = '') {
  if (typeof tab !== 'string' || !tabs.includes(tab)) tab = '';
  if (meiToolboxVisible() && (!tab || tab === activeTab)) closeToolbox();
  else openToolbox(tab || activeTab);
} // toggleToolbox()

/**
 * Lists the results of validation in the Validate tab (without showing the toolbox):
 * one line per validation stating its result, each followed by its messages. A
 * click on a message moves the editor cursor to its line.
 * @param {Object} report {title, sections: [{state: 'ok'|'error'|'running'|'off'|
 * 'noRules', text, meta, messages: [{line, message, source, severity}]}]}; meta
 * says when the validation came to its result and how long it took, since (ms)
 * from when one is under way
 * @param {boolean} sameReport true when the report is the one shown already, in
 * another language: the pane stays as it is, outdated or with its options unfolded
 */
export function showValidation(report = validationReport, sameReport = false) {
  validationReport = report;
  clearInterval(validationTimer);
  if (!panel || !report) return; // shown once the panel is built
  const p = panes.validate;
  if (sameReport && !p.hasResults) return; // dropped in the meantime
  clearResults(p);
  p.hasResults = true;
  setTitle(p, esc(report.title)); // stated anew by the viewer when the language changes
  p.title.parentElement.title = report.title;
  p.summary.innerHTML = '';
  if (!sameReport) {
    p.pane.classList.remove('stale');
    // make room for the report by folding the options away, unless they are being
    // looked at (a narrow panel shows them above the report, with a line summing them up)
    if (!meiToolboxVisible() || activeTab !== 'validate') p.options.classList.add('collapsed');
  }
  for (const section of report.sections) {
    const div = el('div', 'validation-item mtInfo validation-section ' + section.state, section.text);
    if (section.meta) div.append(' ', el('span', 'validation-meta', section.meta));
    if (section.state === 'running') {
      // the seconds it has been under way, to show that it is still at work
      const elapsed = el('span', 'validation-meta');
      const start = section.since || Date.now();
      const count = () => (elapsed.textContent = Math.round((Date.now() - start) / 1000) + ' s');
      if (Date.now() - start >= 1000) count();
      validationTimer = setInterval(count, 1000);
      div.append(' ', elapsed);
    }
    p.list.appendChild(div);
    for (const m of section.messages) {
      addEntry(
        {
          line: m.line,
          html: esc(t('meiToolboxValidateLine', 'Line') + ' ' + m.line + ': ' + m.message),
          className: m.severity === 'warning' ? 'warning' : m.source === 'schematron' ? 'schematron' : '',
        },
        'validate'
      );
    }
  }
  stripeValidation(p);
  updateCounts(p);
} // showValidation()

/**
 * Stripes the messages of the validation report anew below each of its headings,
 * beginning with the darker stripe, as a heading is bright
 */
function stripeValidation(p) {
  let n = 0;
  for (const div of p.list.children) {
    if (div.classList.contains('validation-section')) n = 0;
    else if (div.classList.contains('mtEntry') && div.style.display !== 'none')
      div.classList.toggle('odd', n++ % 2 === 0);
  }
} // stripeValidation()

/**
 * Brings the validation options of the Validate tab in line with those of the
 * settings panel, which they mirror, and shows the buttons that fit them
 */
export function syncValidationOptions() {
  if (!panel) return;
  const p = panes.validate;
  for (const id of validationOptions) {
    const setting = document.getElementById(id);
    const mirror = p.content.querySelector('[data-setting="' + id + '"]');
    if (!setting || !mirror) continue;
    if (mirror.type === 'checkbox') mirror.checked = setting.checked;
    else mirror.value = setting.value;
    mirror.disabled = setting.disabled;
    mirror.closest('.mtOption').classList.toggle('disabled', setting.disabled);
  }
  // validating on demand, where it does not happen by itself
  p.validateButton.disabled = !!document.getElementById('autoValidate')?.checked;
  updateOptionsSummary('validate');
} // syncValidationOptions()

/**
 * Shows or hides the panel. Like the facsimile panel, the settings checkbox is the
 * single source of truth for the visibility; setOrientation() reads it and lays the
 * encoding panel out accordingly. Where the panel is as asked for already, nothing is
 * laid out: setOrientation() draws the notation anew, and each action of the toolbox
 * comes through here. (Drawn anew under a mouse button that is down, the notation
 * loses that click.)
 * @param {boolean} show
 */
function showPanel(show) {
  if (show && !panel) build();
  const checkbox = document.getElementById('showMeiToolbox');
  const shown = document.getElementById('meiToolbox')?.style.display === 'flex';
  const asAsked = !!checkbox && checkbox.checked === show && shown === show;
  if (checkbox) checkbox.checked = show;
  if (!asAsked) setOrientation(cm, '', '', v);
} // showPanel()

/**
 * Clears all results, e.g. when a new encoding is loaded: they belong to the one
 * before. The panel itself stays as it is, open or closed, as the settings and the
 * annotation panel do.
 */
export function resetToolbox() {
  if (!panel) return;
  if (v) v.toolboxAbort = true; // stop a check in progress
  // the expansion chosen for the notation belongs to the encoding before
  if (v?.vrvOptions?.expand) delete v.vrvOptions.expand;
  generated = null;
  scheduleExpandRefresh();
  tabs.forEach((tab) => {
    const p = panes[tab];
    clearResults(p);
    p.hasResults = false;
    setTitle(p, '');
    p.summary.innerHTML = '';
    p.pane.classList.remove('stale', 'running');
    p.options.classList.remove('collapsed');
    showPlaceholder(p);
  });
  // Lyrics tab: the start note belonged to that encoding, and so did lyrics that were read
  // from it; text that was typed and not applied stays
  if (lyricsScope.startId && lyricsFieldInSync()) panes.lyrics.text.value = '';
  lyricsScope.startId = '';
  lyricsScope.endId = '';
  panes.lyrics.perSlur.checked = load(storageKey.lyricsPerSlur, 'true') === 'true';
  lyricsScope.slurOff = false;
  refreshLyrics('place');
} // resetToolbox()

/**
 * Starts a new run in a tab: shows the panel at that tab, clears the result
 * list, shows the title and the Stop button, and folds the options away.
 * @param {string} tab
 * @param {string|Function} title (html), or a function that returns it: such a
 * title follows a change of language
 */
export function startRun(tab, title) {
  openToolbox(tab);
  const p = panes[tab];
  runTab = tab;
  running = true;
  v.toolboxAbort = false;
  clearResults(p);
  p.hasResults = true;
  setTitle(p, title);
  p.summary.innerHTML = '';
  p.pane.classList.remove('stale');
  p.pane.classList.add('running');
  p.stop.disabled = false;
  if (!p.keepOptions) p.options.classList.add('collapsed');
  updateOptionsSummary(tab);
  updateCounts(p);
} // startRun()

/**
 * Adds an entry to the result list of a tab (by default, of the current run)
 * @param {Object} data {xmlId, html, correct, className}; line (starting at 1) in
 * place of xmlId for an entry that points to a line of the editor
 * @param {string} tab
 */
export function addEntry(data, tab = runTab) {
  const p = panes[tab];
  if (!p) return;
  const div = document.createElement('div');
  div.classList.add('validation-item', 'mtEntry');
  if (data.className) div.classList.add(data.className);

  const span = document.createElement('span');
  span.classList.add('codeCheckerMessage');
  span.innerHTML = data.html;
  span.title = span.textContent;
  span.addEventListener('click', () => {
    if (data.xmlId) {
      utils.setCursorToId(cm, data.xmlId);
      cm.focus();
    } else if (data.line) {
      // an entry that knows its line only (validation messages)
      const line = Math.min(Math.max(data.line - 1, 0), cm.lineCount() - 1);
      cm.setCursor(line, 0);
      cm.scrollIntoView({ line, ch: 0 }, cm.getScrollInfo().clientHeight / 3);
      cm.focus();
    }
  });
  div.appendChild(span);

  if (data.correct) {
    p.fixable++;
    const fixButton = document.createElement('button');
    fixButton.textContent = t('codeCheckerFix', 'Fix');
    fixButton.classList.add('btn', 'fix');
    const ignoreButton = document.createElement('button');
    ignoreButton.textContent = t('codeCheckerIgnore', 'Ignore');
    ignoreButton.classList.add('btn', 'ignore');
    // applyFix() is also called directly by "Fix all"
    fixButton.applyFix = () => {
      ownChangeTab = tab;
      try {
        data.correct();
      } finally {
        ownChangeTab = null;
      }
      const checked = document.createElement('span');
      checked.innerHTML = icon.check;
      div.appendChild(checked);
      for (const b of [fixButton, ignoreButton]) {
        b.disabled = true;
        b.classList.add('disabled');
      }
      p.fixed++;
      if (!p.fixingAll) updateCounts(p);
    };
    fixButton.addEventListener('click', fixButton.applyFix);
    ignoreButton.addEventListener('click', () => {
      const ignored = span.classList.toggle('strikethrough');
      fixButton.disabled = ignored;
      fixButton.classList.toggle('disabled', ignored);
      updateCounts(p);
    });
    div.append(fixButton, ignoreButton);
  }

  // apply current filter
  if (p.filterText && !div.textContent.toLowerCase().includes(p.filterText)) {
    div.style.display = 'none';
  } else {
    if (p.shown % 2 === 1) div.classList.add('odd');
    p.shown++;
  }
  p.total++;
  p.list.appendChild(div);
  if (!running) updateCounts(p);
} // addEntry()

/**
 * Finishes the current run
 * @param {string} emptyText shown when the run produced no entries
 * @param {string} summary (html) shown next to the title
 */
export function finishRun(emptyText = '', summary = '') {
  const p = panes[runTab];
  if (!p) return;
  running = false;
  p.pane.classList.remove('running');
  const stopped = v.toolboxAbort;
  if (stopped) summary = (summary ? summary + ' ' : '') + t('codeCheckerStopped', 'Stopped.');
  p.summary.innerHTML = summary;
  p.title.parentElement.title = p.title.textContent + ' ' + p.summary.textContent; // full text, if truncated
  if (p.total === 0 && emptyText && !stopped) {
    const div = document.createElement('div');
    div.classList.add('validation-item', 'mtInfo');
    div.innerHTML = emptyText;
    p.list.appendChild(div);
  }
  updateCounts(p);
} // finishRun()

/**
 * Runs a check in the Check tab
 * @param {string} type 'accidGes', 'metcon' or 'linked'; currently selected type, if omitted
 */
export function runCheck(type = '') {
  openToolbox('check');
  const radios = panes.check.content.querySelectorAll('input[name="mtCheckType"]');
  if (type && type in checkTypes) {
    radios.forEach((r) => (r.checked = r.value === type));
    save(storageKey.checkType, type);
  } else {
    type = Array.from(radios).find((r) => r.checked)?.value || 'accidGes';
  }
  panes.check.lastAction = () => runCheck(type);
  switch (type) {
    case 'accidGes':
      checker.checkAccidGes(v, cm);
      break;
    case 'metcon':
      setTimeout(() => checker.checkMeterConformance(v, cm), 10);
      break;
    case 'linked':
      setTimeout(() => checker.checkLinkedElements(v, cm), 10);
      break;
  }
} // runCheck()

/**
 * Converts attributes to elements, or elements to attributes (reverse), for the
 * groups selected in the Convert tab, restricted to the editor selection if text is
 * selected; in test mode, only lists what would be converted. Before converting
 * elements to attributes, the user confirms the removal of xml:ids (see confirmElementRemoval()).
 * @param {boolean} test
 * @param {boolean} reverse elements to attributes
 * @param {boolean} confirmed removal of xml:ids already confirmed by the user
 */
export function runConvert(test = false, reverse = false, confirmed = false) {
  openToolbox('convert');
  const p = panes.convert;
  const groups = selectedGroups();
  if (reverse && !test && !confirmed) {
    confirmElementRemoval(groups, () => runConvert(test, reverse, true));
    return;
  }
  p.lastAction = () => runConvert(test, reverse);
  const key = reverse ? 'convertElementsToAttributes' : 'convertAttributesToElements';
  const selection = cm.somethingSelected();
  startRun('convert', () => {
    const title = reverse
      ? t('meiToolboxElToAttrButton', 'Elements → attributes')
      : t('meiToolboxAttrToElButton', 'Attributes → elements');
    const suffix = [];
    if (test) suffix.push(t('meiToolboxTestButton', 'Test'));
    if (selection) suffix.push(t('convertSelectionSuffix', 'selection'));
    return title + (suffix.length > 0 ? ' (' + suffix.join(', ') + ')' : '');
  });
  setTimeout(() => {
    const result = e.convertAttributesToElements(v, cm, { groups, test, reverse, selection: true });
    const total = Object.values(result.counts).reduce((sum, n) => sum + n, 0);
    let summary = '';
    if (total > 0) {
      const list = Object.entries(result.counts)
        .map(([name, n]) => n + '&times;&nbsp;&lt;' + name + '&gt;')
        .join(', ');
      summary = t(key + (test ? 'TestSummary' : 'Summary')).replace('{list}', list);
    }
    if (result.warnings.length > 0) {
      summary += ' ' + t(key + 'Problems').replace('{count}', result.warnings.length);
    }
    const entries = reverse ? reverseConversionEntries(result, test) : conversionEntries(result, test);
    addEntriesSliced('convert', entries, () => finishRun(t(key + 'None'), summary));
  }, 10);
} // runConvert()

/**
 * Renumbers measures (or, in test mode, lists the new numbers) with the
 * options of the Renumber tab
 * @param {boolean} change
 */
export function runRenumber(change = false) {
  openToolbox('renumber');
  const options = renumberOptions();
  panes.renumber.lastAction = () => runRenumber(change);
  startRun('renumber', () => t('renumberMeasuresModalText', 'Renumber measures') + (change ? '' : testSuffix()));
  setTimeout(() => {
    const result = e.renumberMeasures(v, cm, change, options);
    let changed = 0;
    const entries = result.map((r) => {
      const isChanged = r.oldN !== r.newN;
      if (isChanged) changed++;
      return {
        xmlId: r.measure.getAttribute('xml:id') || '',
        className: isChanged ? '' : 'mtMuted',
        html:
          '<b>measure</b>' +
          idHtml(r.measure) +
          ' n="' +
          esc(r.oldN) +
          '" ' +
          (isChanged ? '&rarr; n="' + esc(r.newN) + '"' : '(' + t('renumberMeasuresUnchanged', 'unchanged') + ')') +
          (r.notes.length > 0 ? ' &middot; ' + esc(r.notes.join(', ')) : ''),
      };
    });
    const summary = t(change ? 'renumberMeasuresSummary' : 'renumberMeasuresSummaryTest')
      .replace('{total}', result.length)
      .replace('{changed}', changed);
    addEntriesSliced('renumber', entries, () => finishRun(t('renumberMeasuresNoMeasures'), summary));
  }, 10);
} // runRenumber()

/**
 * Adds, changes or removes xml:ids, restricted to the editor selection if text is
 * selected. Lists the xml:ids that could not be removed because they are pointed to.
 * @param {string} mode 'add', 'change' or 'remove'; empty: the mode selected in the tab
 */
export function runIds(mode = '') {
  openToolbox('ids');
  const radios = panes.ids.content.querySelectorAll('input[name="mtIdMode"]');
  if (mode && mode in idModes) {
    radios.forEach((r) => (r.checked = r.value === mode));
    save(storageKey.idMode, mode);
  } else {
    mode = Array.from(radios).find((r) => r.checked)?.value || 'add';
  }
  panes.ids.lastAction = () => runIds(mode);
  const selection = cm.somethingSelected();
  startRun('ids', () => t(idModes[mode]) + (selection ? ' (' + t('convertSelectionSuffix', 'selection') + ')' : ''));
  setTimeout(() => {
    // showReport false: the result is reported in the panel, not as an alert
    e.manipulateXmlIds(v, cm, mode, [], false, (report) => {
      if (report.cancelled) {
        finishRun(t('meiToolboxIdsCancelled', 'Cancelled, the encoding is unchanged.'), '');
        return;
      }
      const parts = [];
      if (report.added > 0) parts.push(t('meiToolboxIdsAdded', '{n} added').replace('{n}', report.added));
      if (report.changed > 0) parts.push(t('meiToolboxIdsChanged', '{n} changed').replace('{n}', report.changed));
      if (report.removed > 0) parts.push(t('meiToolboxIdsRemoved', '{n} removed').replace('{n}', report.removed));
      if (report.kept > 0) parts.push(t('meiToolboxIdsKept', '{n} kept').replace('{n}', report.kept));
      if (report.references > 0)
        parts.push(t('meiToolboxIdsReferences', '{n} references updated').replace('{n}', report.references));
      // only the xml:ids kept despite a removal are worth listing: they are the ones
      // the user may want to look at (they are pointed to from within the encoding)
      const entries = report.keptIds.map((id) => ({
        xmlId: id,
        className: 'mtMuted',
        html: '<code>#' + esc(id) + '</code> ' + t('meiToolboxIdsKeptReason', 'pointed to within the encoding'),
      }));
      // the placeholder is for runs that did nothing at all; a run that added or
      // changed xml:ids has no entries to list, but is not 'nothing to do'
      const nothing = parts.length === 0 ? t('meiToolboxIdsNothing', 'Nothing to do.') : '';
      addEntriesSliced('ids', entries, () => finishRun(nothing, parts.join(', ')));
    });
  }, 10);
} // runIds()

/**
 * Ingests a facsimile from another file, or adds an empty facsimile skeleton with
 * one surface per page break, and lists the resulting facsimile structure.
 * @param {string} action 'ingest' or 'empty'
 */
export function runFacsimile(action = 'empty') {
  openToolbox('facsimile');
  panes.facsimile.lastAction = () => runFacsimile(action);
  const title = () => (action === 'ingest' ? t('meiToolboxFacsimileIngest') : t('meiToolboxFacsimileAddMissing'));
  if (action === 'ingest') {
    // The ingestion reports here instead of into modal prompts: progress in the
    // summary line, each problem as an entry, the result through finishRun(). It
    // only starts once a file has been chosen, so cancelling the file dialog
    // leaves the tab as it was.
    ingestFacsimile({
      started: (runTitle, fileName) =>
        startRun('facsimile', () => esc(runTitle()) + ' &middot; <code>' + esc(fileName) + '</code>'),
      progress: (text) => (panes.facsimile.summary.textContent = text),
      warn: (entry) => addEntry({ ...entry, className: 'mtWarning' }, 'facsimile'),
      aborted: () => v.toolboxAbort,
      failed: (message) => {
        startRun('facsimile', title);
        finishRun(esc(message), '');
      },
      finished: (runTitle, summary, warningCount) => {
        setTitle(panes.facsimile, () => esc(runTitle()));
        // without problems to look at, show what the encoding now has instead
        if (warningCount === 0) listFacsimile(summary);
        else finishRun('', summary);
      },
    });
  } else {
    startRun('facsimile', title);
    setTimeout(() => {
      const report = e.addFacsimile(v, cm);
      const parts = [];
      if (report.surfacesAdded > 0)
        parts.push(t('meiToolboxFacsimileAdded', '{n} surfaces added').replace('{n}', report.surfacesAdded));
      if (report.pagesLinked > 0)
        parts.push(t('meiToolboxFacsimileLinked', '{n} pages linked').replace('{n}', report.pagesLinked));
      // an encoding without page breaks only gets the empty facsimile element itself
      if (parts.length === 0 && report.facsimileAdded) parts.push(t('meiToolboxFacsimileCreated', 'Facsimile added.'));
      if (parts.length === 0) parts.push(t('meiToolboxFacsimileUpToDate', 'Every page already has its surface.'));
      listFacsimile(parts.join(', '));
    }, 10);
  }
} // runFacsimile()

/**
 * Re-renders the encoding through Verovio (which rewrites it from its own
 * representation) or through the XML parser (editor.reformatEncoding(), which keeps
 * the content and only normalizes formatting and attribute order).
 * @param {string} mode 'verovio' or 'xml'
 */
export function runReformat(mode = 'xml') {
  openToolbox('reformat');
  panes.reformat.lastAction = () => runReformat(mode);
  applyAttributeOrder();
  startRun('reformat', () => t(mode === 'verovio' ? 'meiToolboxReformatVerovio' : 'meiToolboxReformatXml'));
  if (mode === 'verovio') {
    // Verovio re-renders in its worker and writes the result back asynchronously
    onceEncodingChanged(
      () => finishRun('', linesSummary()),
      () => finishRun(t('meiToolboxReformatUnchanged', 'The encoding is unchanged.'), '')
    );
    v.reRenderMei(cm, false);
  } else {
    setTimeout(() => {
      const result = e.reformatEncoding(v, cm);
      if (result === null) {
        finishRun(t('reformatEncodingParseError', 'The encoding could not be parsed.'), '');
      } else {
        finishRun('', linesSummary());
      }
    }, 10);
  }
} // runReformat()

/**
 * Transposes the notation with the options of the Transpose tab, or removes a
 * transposition again. Only the notation is transposed: Verovio renders the encoding
 * with its transpose option, the encoding itself stays as it is until it is written
 * anew with "Via Verovio" in the Reformat tab.
 * @param {boolean} reset remove the transposition instead of applying one
 */
export function runTranspose(reset = false) {
  openToolbox('transpose');
  panes.transpose.lastAction = () => runTranspose(reset);
  startRun('transpose', () => t(reset ? 'meiToolboxTransposeReset' : 'transposeButton'));
  v.loadXml(cm.getValue(), true); // the directive is read from and written into the encoding
  const option = reset ? '' : transposeOption();
  const wasTransposed = !!v.vrvOptions.transpose;
  v.vrvOptions.transpose = option;
  // the directive states the transposition, so it is written before the notation is drawn;
  // when it is not wanted, one of an earlier run is taken out rather than left contradicting
  const wanted = !reset && document.getElementById('mtTransposeDirective')?.checked;
  const directive = e.setTranspositionDirective(v, cm, wanted ? directiveText() : '');
  if (reset && !wasTransposed && !directive) {
    finishRun(t('meiToolboxTransposeNone', 'No transposition is applied.'), '');
    return;
  }
  v.updateAll(cm);
  // the rendered MIDI is no longer the notation shown, so the playback bar is closed
  if (document.getElementById('showMidiPlaybackControlBar')?.checked) cmd.toggleMidiPlaybackControlBar();
  const message = reset
    ? t('meiToolboxTransposeRemoved', 'The transposition has been removed.')
    : t('meiToolboxTransposeDone', 'The notation is transposed ({what}).').replace('{what}', transposeSummary());
  // what became of the encoding: it only ever changes through the directive
  const aboutEncoding =
    directive === 'added'
      ? t('meiToolboxTransposeDirectiveAdded', 'The transposition directive was written into the pgHead.')
      : directive === 'removed'
        ? t('meiToolboxTransposeDirectiveRemoved', 'The transposition directive was removed from the pgHead.')
        : t('meiToolboxReformatUnchanged', 'The encoding is unchanged.');
  finishRun(message + ' ' + aboutEncoding, option ? '<code>' + esc(option) + '</code>' : '');
} // runTranspose()

/**
 * Expands the notation, or the notation and the encoding, with the expansion chosen
 * in the Expand tab, or shows the notation as encoded again. Expanding the notation
 * sets Verovio's expandAlways and expand options; expanding the encoding replaces it
 * by the MEI Verovio writes for the expanded score, without its <expansion> elements
 * (they would expand it once more), after a warning.
 * @param {boolean} reset show the notation as encoded again
 * @param {boolean} confirmed the change of the encoding is confirmed by the user
 */
export function runExpand(reset = false, confirmed = false) {
  openToolbox('expand');
  const p = panes.expand;
  p.lastAction = () => runExpand(reset);
  refreshExpandOptions();
  const title = () => t(reset ? 'meiToolboxExpandReset' : 'meiToolboxExpandButton', reset ? 'Reset' : 'Expand');
  const stop = (message) => {
    startRun('expand', title);
    finishRun(message, '');
  };
  if (tkVersionNumber < 6.0) {
    stop(t('meiToolboxExpandNeedsVerovio6', 'Expanding needs Verovio 6.0.0 or later.'));
    return;
  }
  if (reset) {
    const wasExpanded = v.getExpansionMode() === 'always';
    delete v.vrvOptions.expand;
    v.toolkitDataOutdated = true; // Verovio expands on loading the encoding, not on laying it out
    if (wasExpanded) v.setExpansionMode('default');
    stop(
      wasExpanded
        ? t('meiToolboxExpandRemoved', 'The notation is shown as encoded again.')
        : t('meiToolboxExpandNotExpanded', 'Nothing to do: the notation is not expanded.')
    );
    return;
  }
  const id = p.select.value;
  const plan = expansionPlan(id);
  if (!plan) {
    stop(
      generated?.pending
        ? t('meiToolboxExpandWaiting', 'Verovio is still working out the expansion; try again in a moment.')
        : t('meiToolboxExpandNoGenerated')
    );
    return;
  }
  const target = expandTarget();
  const what = id ? '<code>#' + esc(id) + '</code>' : esc(t('meiToolboxExpandGenerated', 'Generated by Verovio'));
  const summary = t('meiToolboxExpandMeasures', '{before} → {after} measures')
    .replace('{before}', plan.before)
    .replace('{after}', plan.after);

  if (target === 'notation') {
    if (v.speedMode) {
      stop(t('meiToolboxExpandSpeedMode', 'Switch off speed mode to expand the notation.'));
      return;
    }
    startRun('expand', () => title() + ' (' + t(expandTargets.notation) + ') &middot; ' + what);
    if (id) {
      // the notation and the MIDI playback follow the same expansion
      v.vrvOptions.expand = id;
      v.expansionId = id;
      for (const selectId of ['selectMidiExpansion', 'controlbar-midi-expansion-selector']) {
        const select = document.getElementById(selectId);
        if (select) select.value = id;
      }
    } else {
      delete v.vrvOptions.expand;
    }
    v.toolkitDataOutdated = true; // Verovio expands on loading the encoding, not on laying it out
    v.setExpansionMode('always');
    addEntriesSliced('expand', planEntries(plan), () =>
      finishRun('', summary + '. ' + t('meiToolboxReformatUnchanged', 'The encoding is unchanged.'))
    );
    return;
  }

  // the encoding
  if (!confirmed) {
    confirmExpandEncoding(id, plan, () => runExpand(false, true));
    return;
  }
  startRun('expand', () => title() + ' (' + t(expandTargets.encoding) + ') &middot; ' + what);
  const entries = planEntries(plan);
  const cleanups = expandCleanupOptions();
  requestExpandedMei(id, (mei) => {
    const { text: expanded, report } = tidyExpandedMei(mei, id, cleanups);
    entries.push(...cleanupEntries(report));
    if (!expanded || expanded === cm.getValue()) {
      finishRun(t('meiToolboxExpandFailed', 'Verovio could not expand the encoding; it is unchanged.'), '');
      return;
    }
    // the notation is drawn from the expanded encoding, so it is not expanded any more
    delete v.vrvOptions.expand;
    v.setExpansionMode('default', { reRender: false });
    ownChangeTab = 'expand';
    try {
      e.withSingleUndoStep(cm, () => {
        v.allowCursorActivity = false;
        cm.blockChanges = true;
        cm.setValue(expanded);
        cm.blockChanges = false;
        v.allowCursorActivity = true;
      });
    } finally {
      ownChangeTab = null;
    }
    handleEditorChanges();
    generated = null;
    refreshExpandOptions();
    addEntriesSliced('expand', entries, () =>
      finishRun('', summary + '. ' + t('meiToolboxExpandEncodingDone', 'The encoding is expanded.'))
    );
  });
} // runExpand()

/**
 * Writes the expansion Verovio generates into an encoding that has none, without
 * repeating anything (editor.addGeneratedExpansion()).
 */
export function runAddExpansion() {
  openToolbox('expand');
  const p = panes.expand;
  p.lastAction = () => runAddExpansion();
  startRun('expand', () => t('meiToolboxExpandAdd', 'Add expansion to encoding'));
  refreshExpandOptions();
  if (generated?.pending) {
    finishRun(t('meiToolboxExpandWaiting', 'Verovio is still working out the expansion; try again in a moment.'), '');
    return;
  }
  if (encodedExpansions().length > 0 || !generated?.expansion) {
    finishRun(t('meiToolboxExpandNoGenerated'), '');
    return;
  }
  ownChangeTab = 'expand';
  let result;
  try {
    result = e.addGeneratedExpansion(v, cm, generated.doc);
  } finally {
    ownChangeTab = null;
  }
  if (result.error) {
    finishRun(
      result.error === 'ids'
        ? t('meiToolboxExpandAddNeedsIds')
        : t(
            'meiToolboxExpandAddFailed',
            'The generated expansion could not be matched to the encoding; it is unchanged.'
          ),
      ''
    );
    return;
  }
  v.loadXml(cm.getValue(), true);
  refreshExpandOptions();
  const entries = [
    { xmlId: result.expansionId, html: '<b>expansion</b> <code>#' + esc(result.expansionId) + '</code>' },
    ...result.sections.map((id) => ({ xmlId: id, html: '<b>section</b> <code>#' + esc(id) + '</code>' })),
  ];
  addEntriesSliced('expand', entries, () =>
    finishRun('', t('meiToolboxExpandAdded', 'The expansion is written into the encoding.'))
  );
} // runAddExpansion()

/**
 * Takes the answer of the Verovio worker to 'expandMei' (through main.js)
 * @param {Object} data {mei, log}; mei is empty when Verovio could not load the encoding
 */
export function receiveExpandedMei(data) {
  const callback = expandCallback;
  expandCallback = null;
  if (data.log) console.info('Verovio on expanding: ' + data.log);
  if (callback) callback(data.mei || '');
} // receiveExpandedMei()

/**
 * Asks the Verovio worker for the encoding as it expands it
 * @param {string} id xml:id of the expansion; empty for the first or a generated one
 * @param {Function} callback called with the expanded MEI (empty when it failed)
 */
function requestExpandedMei(id, callback) {
  const waiting = expandCallback; // an answer still due is taken as failed
  expandCallback = callback;
  if (waiting) waiting('');
  v.vrvWorker.postMessage({ cmd: 'expandMei', mei: cm.getValue(), expand: id });
} // requestExpandedMei()

/**
 * The expanded encoding as it goes into the editor: tidied as chosen in the tab
 * (expansion-cleanup.js), and without its <expansion> elements, which would expand
 * it once more.
 * @param {string} mei the encoding as Verovio expanded it
 * @param {string} id xml:id of the expansion; empty for the first or a generated one
 * @param {Object} cleanups see expandCleanupOptions()
 * @returns {{text: string, report: Object|null}} report: see cleanUpExpanded()
 */
function tidyExpandedMei(mei, id, cleanups) {
  const doc = mei ? new DOMParser().parseFromString(mei, 'text/xml') : null;
  if (!doc || doc.querySelector('parsererror')) return { text: removeExpansionElements(mei), report: null };
  const report = cleanUpExpanded(doc, id, cleanups);
  for (const expansion of Array.from(doc.querySelectorAll('expansion'))) {
    const before = expansion.previousSibling;
    if (before?.nodeType === Node.TEXT_NODE && !before.textContent.trim()) before.remove();
    expansion.remove();
  }
  return { text: e.serializeXmlDocument(doc, mei), report };
} // tidyExpandedMei()

// the encoding without its <expansion> elements, as text (when it cannot be parsed)
function removeExpansionElements(mei) {
  return mei.replace(/[ \t]*<expansion\b[^>]*?(?:\/>|>[\s\S]*?<\/expansion\s*>)[ \t]*\r?\n?/g, '');
} // removeExpansionElements()

// what is to be tidied in the expanded encoding, as chosen in the Expand tab
function expandCleanupOptions() {
  const options = {};
  for (const name of expandCleanups) options[name] = !!panes.expand.cleanups?.[name]?.checked;
  return options;
} // expandCleanupOptions()

/**
 * What tidying the expanded encoding did, as entries of the result list
 * @param {Object|null} report see cleanUpExpanded()
 * @returns {Object[]}
 */
function cleanupEntries(report) {
  if (!report) return [];
  const entries = [];
  const fill = (key, values) =>
    Object.entries(values).reduce((text, [name, value]) => text.replace('{' + name + '}', value), t(key));
  const measure = (n) =>
    n ? ' &middot; ' + esc(t('meiToolboxExpandMeasureRange', 'm. {range}').replace('{range}', n)) : '';
  const head = (name, id) => '<b>' + esc(name) + '</b>' + (id ? ' <code>#' + esc(id) + '</code>' : '');
  for (const spanner of report.spanners) {
    const removed = spanner.action === 'removed';
    const key = {
      adjusted: 'meiToolboxExpandSpannerAdjusted',
      linked: 'meiToolboxExpandTieLinked',
      linkedNext: 'meiToolboxExpandTieLinkedNext',
    }[spanner.action];
    entries.push({
      xmlId: removed ? '' : spanner.id,
      className: removed ? 'mtMuted' : '',
      html:
        head(spanner.name, spanner.id) +
        ': ' +
        esc(t(key || 'meiToolboxExpandSpannerRemoved')) +
        measure(spanner.measure),
    });
  }
  for (const directive of report.directives) {
    entries.push({
      className: 'mtMuted',
      html:
        head(directive.name) +
        (directive.text ? ' “' + esc(directive.text) + '”' : '') +
        ': ' +
        esc(t('meiToolboxExpandDirectiveRemoved')) +
        measure(directive.measure),
    });
  }
  if (report.repeatSigns) {
    entries.push({ html: esc(fill('meiToolboxExpandRepeatSignsRemoved', { count: report.repeatSigns })) });
  }
  if (report.endings) entries.push({ html: esc(fill('meiToolboxExpandEndingsChanged', { count: report.endings })) });
  for (const part of report.verses) {
    const values = { verses: part.numbers.join(', '), count: part.numbers.length, passes: part.passes };
    entries.push({
      xmlId: part.id,
      className: part.distributed ? '' : 'mtWarning',
      html:
        (part.distributed ? '' : '&#9888; ') +
        head(part.name, part.id) +
        ': ' +
        esc(fill(part.distributed ? 'meiToolboxExpandVersesDistributed' : 'meiToolboxExpandVersesMismatch', values)),
    });
  }
  return entries;
} // cleanupEntries()

// the <expansion> elements of the encoding
function encodedExpansions() {
  return v.xmlDoc ? Array.from(v.xmlDoc.querySelectorAll('music expansion')) : [];
} // encodedExpansions()

// the target chosen in the Expand tab: 'notation' or 'encoding'
function expandTarget() {
  return panes.expand.content.querySelector('input[name="mtExpandTarget"]:checked')?.value || 'notation';
} // expandTarget()

/**
 * The elements an expansion lists, in the order it lists them; an expansion listed
 * in turn is replaced by what it lists.
 * @param {Element} expansion
 * @param {Set} seen expansions on the way here (an expansion listing itself is skipped)
 * @returns {Element[]}
 */
function listedElements(expansion, seen = new Set()) {
  if (seen.has(expansion)) return [];
  seen.add(expansion);
  const elements = [];
  for (const ref of (expansion.getAttribute('plist') || '').split(/\s+/).filter(Boolean)) {
    const element = expansion.ownerDocument.querySelector('[*|id="' + utils.rmHash(ref) + '"]');
    if (!element) continue;
    if (element.nodeName === 'expansion') elements.push(...listedElements(element, new Set(seen)));
    else elements.push(element);
  }
  return elements;
} // listedElements()

/**
 * What expanding with an expansion does: the parts in the order they are played,
 * and the number of measures before and after.
 * @param {string} id xml:id of an expansion of the encoding; empty for the one
 * Verovio generates (known once the worker has answered, see requestGenerated())
 * @returns {{parts: Object[], before: number, after: number} | null} null when
 * there is no such expansion; a part is {id, name, label, repeated}
 */
function expansionPlan(id) {
  const measures = (element) => element.querySelectorAll('measure').length;
  const range = (element) => {
    const ns = Array.from(element.querySelectorAll('measure')).map((m) => m.getAttribute('n') || '?');
    if (ns.length === 0) return '';
    return ns.length === 1 ? ns[0] : ns[0] + '–' + ns[ns.length - 1];
  };
  const seen = new Set();
  const part = (element, partId) => {
    const repeated = seen.has(partId);
    seen.add(partId);
    return { id: partId, name: element.nodeName, label: range(element), repeated };
  };
  if (id) {
    const expansion = encodedExpansions().find((x) => x.getAttribute('xml:id') === id);
    if (!expansion) return null;
    const listed = listedElements(expansion);
    const score = expansion.closest('score') || v.xmlDoc;
    // Verovio removes the parts beside the expansion that it does not list
    const beside = Array.from(expansion.parentElement.children).filter((c) => expansionParts.includes(c.nodeName));
    const sum = (elements) => elements.reduce((n, element) => n + measures(element), 0);
    const before = measures(score);
    return {
      parts: listed.map((element) => part(element, element.getAttribute('xml:id') || '')),
      before,
      after: before - sum(beside) + sum(listed),
    };
  }
  if (!generated?.expansion || generated.text !== cm.getValue()) return null;
  // the copies Verovio made carry xml:ids ending in -rendN; they stand in the
  // expanded encoding in the order played
  const parts = (generated.expansion.getAttribute('plist') || '')
    .split(/\s+/)
    .filter(Boolean)
    .map((ref) => generated.doc.querySelector('[*|id="' + utils.rmHash(ref) + '"]'))
    .filter(Boolean)
    .map((element) => {
      const first = element.querySelector('measure');
      return part(element, first?.getAttribute('xml:id') || '');
    });
  return { parts, before: measures(v.xmlDoc), after: measures(generated.doc) };
} // expansionPlan()

// the parts of an expansion plan as entries of the result list
function planEntries(plan) {
  return plan.parts.map((part) => ({
    xmlId: part.id,
    html:
      '<b>' +
      esc(part.name) +
      '</b>' +
      (part.id ? ' <code>#' + esc(part.id) + '</code>' : '') +
      (part.label
        ? ' &middot; ' + esc(t('meiToolboxExpandMeasureRange', 'm. {range}').replace('{range}', part.label))
        : '') +
      (part.repeated ? ' &middot; ' + esc(t('meiToolboxExpandRepeated', 'repeated')) : ''),
  }));
} // planEntries()

/**
 * Asks Verovio what it makes of an encoding without <expansion> element: it
 * generates one for plain repeats. The answer is kept in `generated` for the text
 * of the encoding it was asked for.
 */
function requestGenerated() {
  const text = cm.getValue();
  if (generated?.text === text || tkVersionNumber < 6.0) return;
  generated = { text, pending: true, doc: null, expansion: null };
  requestExpandedMei('', (mei) => {
    if (generated?.text !== text) return; // the encoding has changed in the meantime
    generated.pending = false;
    if (mei) {
      const doc = new DOMParser().parseFromString(mei, 'text/xml');
      if (!doc.querySelector('parsererror')) {
        generated.doc = doc;
        generated.expansion = doc.querySelector('music expansion');
      }
    }
    refreshExpandOptions();
  });
} // requestGenerated()

// refreshes the Expand tab shortly, when it is the tab shown
function scheduleExpandRefresh() {
  clearTimeout(expandRefreshTimer);
  expandRefreshTimer = setTimeout(() => {
    if (panel && meiToolboxVisible() && activeTab === 'expand') refreshExpandOptions();
  }, 600);
} // scheduleExpandRefresh()

/**
 * Brings the Expand tab in line with the encoding: the expansions to choose from
 * (or the one Verovio generates when the encoding has none), the order of the
 * parts of the one chosen, and what can be done.
 */
function refreshExpandOptions() {
  const p = panes.expand;
  if (!p?.select) return;
  v.loadXml(cm.getValue());
  const expansions = dutils.generateExpansionList(v.xmlDoc, 'music', '').slice(1);
  const encoded = expansions.length > 0;
  // an expansion the notation is still expanded with, but that the encoding has lost
  if (v.vrvOptions.expand && !expansions.some((x) => x[1] === v.vrvOptions.expand)) delete v.vrvOptions.expand;

  const previous = p.select.value;
  p.select.innerHTML = '';
  if (encoded) {
    expansions.forEach(([text, id]) => p.select.add(new Option(text, id)));
    const wanted = [previous, v.vrvOptions.expand, v.expansionId].find(
      (id) => id && expansions.some((x) => x[1] === id)
    );
    if (wanted) p.select.value = wanted;
  } else {
    p.select.add(new Option(t('meiToolboxExpandGenerated', 'Generated by Verovio'), ''));
    requestGenerated();
  }
  p.select.disabled = !encoded;

  const supported = tkVersionNumber >= 6.0;
  const plan = supported ? expansionPlan(p.select.value) : null;
  // the order of the parts, each a button leading to it in the encoding
  p.order.innerHTML = '';
  if (plan) {
    plan.parts.forEach((part, i) => {
      if (i > 0) p.order.append(el('span', 'mtExpandArrow', '→'));
      const chip = el('button', 'mtExpandPart' + (part.repeated ? ' repeated' : ''), encoded ? part.id : part.label);
      chip.title =
        part.name +
        (part.label ? ' · ' + t('meiToolboxExpandMeasureRange', 'm. {range}').replace('{range}', part.label) : '');
      chip.addEventListener('click', () => {
        utils.setCursorToId(cm, part.id);
        cm.focus();
      });
      p.order.append(chip);
    });
    p.order.append(
      el(
        'span',
        'mtExpandCount',
        t('meiToolboxExpandMeasures', '{before} → {after} measures')
          .replace('{before}', plan.before)
          .replace('{after}', plan.after)
      )
    );
  }
  // what stands in the way, or what to know about a generated expansion
  let note = '';
  if (!supported) note = t('meiToolboxExpandNeedsVerovio6', 'Expanding needs Verovio 6.0.0 or later.');
  else if (!encoded && generated?.pending) note = t('meiToolboxExpandWaiting');
  else if (!encoded && !plan) note = t('meiToolboxExpandNoGenerated');
  else if (!encoded) note = t('meiToolboxExpandGeneratedNote');
  p.note.textContent = note;
  p.note.style.display = note ? '' : 'none';
  p.note.classList.toggle('mtWarningNote', supported && !encoded && !generated?.pending);

  p.expandButton.disabled = !plan;
  p.resetButton.disabled = !supported;
  p.addButton.style.display = encoded ? 'none' : '';
  p.addButton.disabled = !plan;
  updateOptionsSummary('expand');
} // refreshExpandOptions()

/**
 * Expanding rewrites the encoding as a whole, so the user confirms it in a prompt
 * saying what will happen to it.
 * @param {string} id xml:id of the expansion; empty for the one Verovio generates
 * @param {Object} plan see expansionPlan()
 * @param {Function} proceed called when confirmed
 */
function confirmExpandEncoding(id, plan, proceed) {
  const what = id ? '<code>#' + esc(id) + '</code>' : esc(t('meiToolboxExpandGenerated', 'Generated by Verovio'));
  const message = t('meiToolboxExpandConfirmation')
    .replace('{expansion}', what)
    .replace('{before}', plan.before)
    .replace('{after}', plan.after)
    .replace('{cleanup}', expandCleanupSummary())
    .split('\n\n')
    .map((paragraph) => '<p>' + paragraph + '</p>')
    .join('');
  v.showUserPrompt(
    message,
    [
      { label: t('elementsToAttributesCancel', 'Cancel'), cancel: true, event: () => v.hideUserPrompt() },
      {
        label: t('meiToolboxExpandConfirm', 'Expand encoding'),
        event: () => {
          v.hideUserPrompt();
          proceed();
        },
      },
    ],
    'warning'
  );
} // confirmExpandEncoding()

// what will be tidied in the expanded encoding, as a sentence of the warning
function expandCleanupSummary() {
  const chosen = expandCleanups.filter((name) => panes.expand.cleanups?.[name]?.checked);
  if (chosen.length === 0) return t('meiToolboxExpandCleanupNone');
  return t('meiToolboxExpandCleanupSome').replace(
    '{list}',
    chosen.map((name) => t(langKeyOf(storageKey[expandCleanupKey(name)]))).join('; ')
  );
} // expandCleanupSummary()

/**
 * Lyrics tab: takes the note, chord or syllable selected in the notation (or
 * the one the editor cursor is in) as the place where the text begins. With
 * several notes of one staff and layer selected, the text stands for the
 * stretch from the first to the last of them; else for the staff from the
 * start note to its end. The text field then shows the lyrics there, unless
 * it holds text that has not been applied.
 * @returns {boolean} false if nothing is selected that takes lyrics
 */
export function setLyricsStart() {
  openToolbox('lyrics');
  const p = panes.lyrics;
  v.loadXml(cm.getValue());
  const ids = v.selectedElements.length > 0 ? v.selectedElements : [utils.getElementIdAtCursor(cm)];
  const hosts = Array.from(new Set(ids.map((id) => lyrics.findHost(v.xmlDoc, id)).filter(Boolean)));
  hosts.sort((a, b) => (a.compareDocumentPosition(b) & Node.DOCUMENT_POSITION_FOLLOWING ? -1 : 1));
  const start = hosts[0];
  if (!start?.getAttribute('xml:id')) {
    v.showAlert(t('lyricsEntryNoNote', 'Select a note, a chord, or a syllable to enter lyrics.'), 'info');
    return false;
  }
  const end = hosts.filter((host) => host !== start && lyrics.onSameLine(start, host)).pop();
  lyricsScope.startId = start.getAttribute('xml:id');
  lyricsScope.endId = end?.getAttribute('xml:id') || '';
  lyricsScope.auto = false; // the user's choice: it stays
  // a selected syllable also says which verse is meant
  const verse = ids
    .map(
      (id) =>
        id &&
        v.xmlDoc
          .querySelector('[*|id="' + id + '"]')
          ?.closest('verse')
          ?.getAttribute('n')
    )
    .find(Boolean);
  if (verse && /^\d+$/.test(verse)) p.verse.value = verse;
  refreshLyrics('place');
  return true;
} // setLyricsStart()

/**
 * Lyrics tab: puts the lyrics as the encoding has them into the text field, in
 * place of what the field holds.
 */
export function reloadLyrics() {
  openToolbox('lyrics');
  refreshLyrics('reload');
} // reloadLyrics()

/**
 * Lyrics tab: writes the text to the encoding, from the start note on, as one
 * step that can be undone. See lyrics.planLyrics() for the rules.
 */
export function applyLyricsText() {
  openToolbox('lyrics');
  const p = panes.lyrics;
  if (!lyricsScope.startId) {
    v.showAlert(t('meiToolboxLyricsNoStart', 'Select a note, then click “Start at selected note”.'), 'info');
    return;
  }
  const tokens = lyrics.parseLyricsText(p.text.value, { positions: true });
  let result;
  lyricsScope.applying = true; // the changes of the editor, and of the text field below, are this tab's own
  try {
    result = lyrics.applyLyrics(v, cm, lyricsScope.startId, p.verse.value, tokens, lyricsOptions());
    // Lyrics that are lost are said aloud, as when they are pasted in the notation, and are taken
    // out of the text field, which says what the encoding has from then on. That is an edit of the
    // field like one typed, so that undo in the field brings them back.
    if (result.ok && result.plan.surplus.length > 0) {
      v.showAlert(
        t('meiToolboxLyricsSurplusDropped', '{n} syllables dropped')
          .replace('{n}', result.plan.surplus.length)
          .replace('{text}', () => lyricsSurplusText(result.plan)),
        'warning'
      );
      const text = p.text.value;
      const kept = text.slice(0, tokens[result.plan.used].at).replace(/[ \t\n\r]+$/, '').length;
      p.text.focus();
      p.text.setSelectionRange(kept, text.length);
      if (!document.execCommand('delete') || p.text.value.length !== kept) p.text.value = text.slice(0, kept);
    }
  } finally {
    lyricsScope.applying = false;
  }
  refreshLyrics('applied', result);
} // applyLyricsText()

/**
 * Lyrics tab: puts hyphens between the syllables of the words in the text
 * field, by the hyphenation patterns of the chosen language: of the words the
 * selection touches, or of all words without a selection. Only the text field
 * changes, as one edit that undo in the field takes back; Apply writes it. See
 * hyphenation.hyphenateLyricsText() for what is left alone.
 * @returns {Promise<Object|null>} what hyphenateLyricsText() returned, null if
 * there was nothing to do or the patterns could not be loaded
 */
export async function hyphenateLyricsText() {
  openToolbox('lyrics');
  const p = panes.lyrics;
  const code = lyricsLanguageCode();
  if (!hyphenation.languages[code] || !p.text.value.trim()) return null;
  const languageName = lyricsLanguageName(code);
  let patterns;
  p.hyphenate.disabled = true; // while the patterns are fetched, at the first use of a language
  try {
    patterns = await hyphenation.loadPatterns(code);
  } catch (err) {
    console.warn('Hyphenation patterns for ' + code + ' could not be loaded: ', err);
    v.showAlert(
      t('meiToolboxLyricsHyphenateFailed', 'The hyphenation rules for {language} could not be loaded.').replace(
        '{language}',
        languageName
      ),
      'warning'
    );
    return null;
  } finally {
    p.hyphenate.disabled = false;
  }
  const text = p.text.value;
  const from = p.text.selectionStart;
  const to = p.text.selectionEnd;
  const result = hyphenation.hyphenateLyricsText(text, patterns, hyphenation.languages[code], from, to);
  if (result.text !== text) {
    // The part that differs is replaced as an edit of the field like one typed, so that undo in
    // the field takes it back in one step (setting the value would drop the field's history).
    let start = 0;
    while (start < text.length && text[start] === result.text[start]) start++;
    let end = 0; // counted from the end of either text
    const changed = result.text;
    while (end < text.length - start && text[text.length - 1 - end] === changed[changed.length - 1 - end]) end++;
    lyricsScope.applying = true; // the tab's own edit: compared below, not after the pause of typing
    try {
      p.text.focus();
      p.text.setSelectionRange(start, text.length - end);
      const done = document.execCommand('insertText', false, changed.slice(start, changed.length - end));
      if (!done || p.text.value !== changed) p.text.value = changed;
    } finally {
      lyricsScope.applying = false;
    }
  }
  const notes = [];
  if (result.divided === 1) {
    notes.push(t('meiToolboxLyricsHyphenatedOne', '1 word divided'));
  } else if (result.divided > 1) {
    notes.push(t('meiToolboxLyricsHyphenated', '{n} words divided').replace('{n}', result.divided));
  } else {
    notes.push(t('meiToolboxLyricsHyphenatedNone', 'no word divided'));
  }
  if (result.kept > 0) {
    notes.push(t('meiToolboxLyricsHyphenatedKept', 'already hyphenated: {n}').replace('{n}', result.kept));
  }
  lyricsScope.note = notes.join(', ');
  lyricsScope.noteText = p.text.value;
  refreshLyrics('text');
  return result;
} // hyphenateLyricsText()

/**
 * Lyrics tab: the language of the lyrics as the encoding says it, by the
 * nearest xml:lang on the syllable of the start note, its verse, or an element
 * that contains them.
 * @returns {string|null} a language that Hyphenate offers; '' if the encoding
 * names another one; null if it names none
 */
function lyricsLanguageOfEncoding() {
  const host = lyricsScope.startId && v.xmlDoc ? lyrics.findHost(v.xmlDoc, lyricsScope.startId) : null;
  if (!host) return null;
  const syllable = lyrics.readSyllable(host, panes.lyrics.verse.value);
  for (let node = syllable.syl || syllable.verse || host; node && node.nodeType === 1; node = node.parentNode) {
    const tag = node.getAttribute('xml:lang');
    if (tag) return hyphenation.languageForTag(tag);
  }
  return null;
} // lyricsLanguageOfEncoding()

/**
 * Lyrics tab: sets the language of Hyphenate where the text has come to belong
 * to another place: to what the encoding says there (no language, if it names
 * one that is not on offer), else to the entry chosen last, which is "Detect
 * language" for someone who has not chosen yet. What the user chooses stays
 * until then.
 */
function updateLyricsLanguage() {
  const p = panes.lyrics;
  const encoded = lyricsLanguageOfEncoding();
  const place = [lyricsScope.startId, p.verse.value, String(encoded)].join('|'); // "null": none named
  if (place !== lyricsScope.languageFor) {
    lyricsScope.languageFor = place;
    const stored = load(storageKey.lyricsLanguage, detectLanguageValue);
    const known = hyphenation.languages[stored] || stored === detectLanguageValue;
    p.language.value = encoded !== null ? encoded : known ? stored : '';
  }
  updateLyricsHyphenate();
} // updateLyricsLanguage()

/**
 * Lyrics tab: the language that Hyphenate divides by: the one chosen, or with
 * "Detect language" the one that the text of the field was found to be in.
 * @returns {string} a key of hyphenation.languages, or '' for none
 */
function lyricsLanguageCode() {
  const value = panes.lyrics.language.value;
  return value === detectLanguageValue ? lyricsScope.detected : value;
} // lyricsLanguageCode()

// Lyrics tab: the name of a language as the list has it, after "no language" and "Detect language"
function lyricsLanguageName(code) {
  const index = Object.keys(hyphenation.languages).indexOf(code);
  return (index >= 0 && translator?.lang?.meiToolboxLyricsLanguage?.labels?.[index + 2]) || code;
} // lyricsLanguageName()

/**
 * Lyrics tab: with "Detect language" chosen, guesses the language of the text
 * in the field, from all of it, and says so in the list ("Detected: German").
 * Hyphenate is on only with a language and a text: where no language is found,
 * the user chooses one.
 */
function updateLyricsHyphenate() {
  const p = panes.lyrics;
  const detecting = p.language.value === detectLanguageValue;
  lyricsScope.detected = detecting ? hyphenation.detectLanguage(p.text.value) : '';
  const entry = p.language.querySelector('option[value="' + detectLanguageValue + '"]');
  entry.textContent = lyricsScope.detected
    ? t('meiToolboxLyricsLanguageDetected', 'Detected: {language}').replace(
        '{language}',
        lyricsLanguageName(lyricsScope.detected)
      )
    : (translator?.lang?.meiToolboxLyricsLanguage?.labels?.[1] ?? 'Detect language');
  p.hyphenate.disabled = !lyricsLanguageCode() || !p.text.value.trim();
} // updateLyricsHyphenate()

/**
 * Lyrics tab: sets the start note to where the encoding has lyrics, so that the tab
 * opens with them: the first note that carries a syllable, on the staff and layer of
 * the selected note if that has lyrics, else on the first that has; in the lowest
 * verse there. "Start at selected note" chooses another place.
 * @returns {boolean} false if the encoding has no lyrics (on notes with an xml:id)
 */
function preloadLyricsStart() {
  v.loadXml(cm.getValue());
  const hosts = lyricsHosts();
  if (hosts.length === 0) return false;
  const selected = lyrics.findHost(v.xmlDoc, v.selectedElements[0] || '');
  const first = (selected && hosts.find((host) => lyrics.onSameLine(selected, host))) || hosts[0];
  const line = hosts.filter((host) => lyrics.onSameLine(first, host));
  const verses = Array.from(new Set(line.flatMap((host) => lyrics.verseNumbers(host))))
    .filter((n) => /^[1-9]\d*$/.test(n))
    .sort((a, b) => Number(a) - Number(b));
  const verse = verses[0] || '1';
  const start = line.find((host) => lyrics.readSyllable(host, verse).exists);
  if (!start) return false;
  lyricsScope.startId = start.getAttribute('xml:id');
  lyricsScope.endId = '';
  lyricsScope.auto = true;
  panes.lyrics.verse.value = verse;
  return true;
} // preloadLyricsStart()

// the notes and chords of the encoding (v.xmlDoc) that carry lyrics and can be addressed, in order
function lyricsHosts() {
  return Array.from(
    new Set(
      Array.from(v.xmlDoc.querySelectorAll('verse, syl, [syl]')).map(
        (element) => element.closest('chord') || element.closest('note')
      )
    )
  ).filter((host) => host && host.getAttribute('xml:id') && host.closest('layer'));
} // lyricsHosts()

/**
 * Lyrics tab: keeps a start note that the tab has set itself on the first note of its
 * staff and layer that carries a syllable of the verse, so that the tab goes on showing
 * all the lyrics there are when they begin elsewhere: a syllable entered or moved to an
 * earlier note, the first one removed, another verse chosen. Where the verse has no
 * syllable on that staff (yet), the start note stays where it is.
 */
function followLyricsStart() {
  v.loadXml(cm.getValue());
  const start = lyrics.findHost(v.xmlDoc, lyricsScope.startId);
  if (!start) return;
  const verse = panes.lyrics.verse.value;
  const first = lyricsHosts().find((host) => lyrics.onSameLine(start, host) && lyrics.readSyllable(host, verse).exists);
  if (first) lyricsScope.startId = first.getAttribute('xml:id');
} // followLyricsStart()

/**
 * Lyrics tab, "one syllable per slur": the encodings for which the user has switched the
 * option on although they have syllables on notes under slurs. For those, the tab leaves
 * the option alone (adaptLyricsSlurOption()), also after the page is loaded anew. An
 * encoding is known by where it comes from and its name; the last 30 are remembered.
 * @returns {string[]}
 */
function lyricsSlurKept() {
  try {
    const list = JSON.parse(load(storageKey.lyricsPerSlurKept, '[]'));
    return Array.isArray(list) ? list : [];
  } catch (err) {
    return [];
  }
} // lyricsSlurKept()

// the encoding in the editor, for lyricsSlurKept()
function lyricsFileKey() {
  return [fileLocationType, meiFileLocation, meiFileName].join('|');
} // lyricsFileKey()

// remembers (or forgets) that the user wants one syllable per slur for the encoding in the editor
function keepLyricsSlurOn(keep) {
  const key = lyricsFileKey();
  const list = lyricsSlurKept().filter((other) => other !== key);
  if (keep) list.push(key);
  save(storageKey.lyricsPerSlurKept, JSON.stringify(list.slice(-30)));
} // keepLyricsSlurOn()

// how many notes of the stretch a slur reaches that carry a syllable all the same
function lyricsUnderSlur() {
  if (!lyricsScope.startId) return 0;
  v.loadXml(cm.getValue());
  const options = { ...lyricsOptions(), perSlur: true };
  return lyrics
    .lyricSlots(v.xmlDoc, lyricsScope.startId, panes.lyrics.verse.value, options)
    .slots.filter((slot) => slot.under).length;
} // lyricsUnderSlur()

/**
 * Lyrics tab: switches "one syllable per slur" off where the encoding does not go by it,
 * i.e. has syllables on notes under slurs, so that the tab shows the lyrics as they are
 * and not as something to be applied. The user's stored preference stays as it is: it
 * holds again for the next encoding. Not done for an encoding for which the user has
 * switched the option on (lyricsSlurKept()).
 * @returns {boolean} whether the option has been switched off
 */
function adaptLyricsSlurOption() {
  const p = panes.lyrics;
  if (!p.perSlur.checked || lyricsSlurKept().includes(lyricsFileKey()) || lyricsUnderSlur() === 0) return false;
  p.perSlur.checked = false;
  lyricsScope.slurOff = true;
  return true;
} // adaptLyricsSlurOption()

// the options of the Lyrics tab, as lyrics.js takes them: the text is all there is in its stretch
function lyricsOptions() {
  const options = { perSlur: panes.lyrics.perSlur.checked, clearRest: true };
  if (lyricsScope.endId) options.endId = lyricsScope.endId;
  return options;
} // lyricsOptions()

/**
 * Lyrics tab: compares the text field with the encoding, and shows the outcome:
 * where the text belongs, how many syllables it has for how many notes, whether
 * it says what the encoding has, and the list of what Apply would change. While
 * the field says what the encoding has, it follows the encoding: lyrics changed
 * elsewhere (in the notation, in the editor, by undo) appear in it. A field that
 * was edited keeps its text until it is applied or reloaded.
 * @param {string} reason what calls for the comparison: 'text' (the field was
 * edited), 'encoding' or 'tab' (the encoding may have changed), 'place' (another
 * start note), 'option' (verse, slur option), 'reload', 'applied'
 * @param {Object} applied what lyrics.applyLyrics() returned, after an Apply:
 * the list then shows what was written
 */
function refreshLyrics(reason = 'encoding', applied = null, keepPlace = false) {
  const p = panes.lyrics;
  if (!p) return;
  let options = null;
  let plan = null;
  let replaced = false; // the text of the field has given way to another
  // the lyrics of the stretch as the encoding has them; null without a start note, or if it is gone
  const readOut = () => {
    if (!lyricsScope.startId) return null;
    v.loadXml(cm.getValue());
    options = lyricsOptions();
    const result = lyrics.lyricsToText(v.xmlDoc, lyricsScope.startId, p.verse.value, options);
    return result.reason ? null : result;
  };
  // a start note of the tab's own follows the lyrics, as long as the field holds nothing else
  if (
    lyricsScope.auto &&
    lyricsScope.startId &&
    ['encoding', 'tab', 'option'].includes(reason) &&
    lyricsFieldInSync()
  ) {
    followLyricsStart();
  }
  let read = readOut();
  // Without a start note (none set yet, or the encoding it was in has given way to another), the
  // tab that is looked at shows the lyrics there are, unless the field holds text of the user's.
  const untouched = lyricsScope.startId ? lyricsFieldInSync() : !p.text.value.trim();
  if (
    !read &&
    untouched &&
    (reason === 'tab' || reason === 'encoding') &&
    activeTab === 'lyrics' &&
    meiToolboxVisible()
  ) {
    if (preloadLyricsStart()) {
      reason = 'place';
      lyricsScope.inSync = true; // nothing of the user's is in the field
      lyricsScope.fieldText = p.text.value;
      read = readOut();
    } else if (lyricsScope.startId) {
      // lyrics read from an encoding that is gone
      lyricsScope.startId = '';
      lyricsScope.endId = '';
      p.text.value = '';
    }
  }
  // where the tab shows the lyrics of the encoding (not text of the user's), it reads them the
  // way the encoding has them
  if (read && reason !== 'text' && reason !== 'applied' && lyricsFieldInSync() && adaptLyricsSlurOption()) {
    read = readOut();
  }
  if (read) {
    const changed = read.text !== lyricsScope.encodingText;
    const follow =
      reason === 'reload' ||
      (lyricsFieldInSync() &&
        (reason === 'place' || reason === 'option' || ((reason === 'encoding' || reason === 'tab') && changed)));
    if (follow) {
      replaced = p.text.value !== read.text;
      p.text.value = read.text;
    } else if (changed && lyricsScope.encodingText !== null && (reason === 'encoding' || reason === 'tab')) {
      lyricsScope.underneath = true;
    }
    if (['place', 'option', 'reload', 'applied'].includes(reason)) lyricsScope.underneath = false;
    lyricsScope.encodingText = read.text;
    const tokens = lyrics.parseLyricsText(p.text.value);
    plan = lyrics.planLyrics(v.xmlDoc, lyricsScope.startId, p.verse.value, tokens, options);
    lyricsScope.inSync = plan.ok && lyricsChanges(plan) === 0 && plan.surplus.length === 0;
    if (lyricsScope.inSync) lyricsScope.underneath = false;
  } else {
    lyricsScope.encodingText = null;
    lyricsScope.underneath = false;
    lyricsScope.inSync = !lyricsScope.startId && !p.text.value.trim();
  }

  lyricsScope.fieldText = p.text.value;
  // which note each syllable of the text belongs to, to show the one where the other is selected
  lyricsScope.links = read ? lyrics.lyricsLinks(v.xmlDoc, lyricsScope.startId, p.verse.value, options) : [];
  lyricsScope.linkIndex = new Map();
  lyricsScope.verseOf = null;
  lyricsScope.links.forEach((link, i) => link.ids.forEach((id) => lyricsScope.linkIndex.set(id, i)));
  lyricsScope.verse = p.verse.value;
  if (replaced || keepPlace) keepLyricsPlace(replaced, keepPlace);
  showLyricsSelection();

  p.showScope();
  updateLyricsLanguage();
  // what Hyphenate said about its run stands, beside the counts, while the field holds the text it left
  if (p.text.value !== lyricsScope.noteText) lyricsScope.note = '';
  // the count of syllables and notes, and how text and encoding stand to each other
  const tokens = lyrics.parseLyricsText(p.text.value);
  const counts = [
    t('meiToolboxLyricsCountText', '{syllables} syllables on {notes} notes')
      .replace('{syllables}', tokens.filter((token) => !token.skip).length)
      .replace('{notes}', tokens.length),
  ];
  const states = [];
  if (plan && !plan.reason) {
    const notesThere = t('meiToolboxLyricsCountNotes', 'encoding: {notes} notes that can take a syllable');
    counts.push(notesThere.replace('{notes}', plan.slots));
    const changes = lyricsChanges(plan);
    if (lyricsScope.inSync) states.push(t('meiToolboxLyricsInSync', 'in sync with the encoding'));
    if (changes === 1) states.push(t('meiToolboxLyricsNotAppliedOne', '1 change not applied'));
    if (changes > 1) states.push(t('meiToolboxLyricsNotApplied', '{n} changes not applied').replace('{n}', changes));
    if (plan.problems > 0) {
      states.push(t('meiToolboxLyricsProblemsTest', '{n} problems').replace('{n}', plan.problems));
    }
    if (plan.surplus.length > 0) {
      states.push(t('meiToolboxLyricsLeftOver', '{n} without a note').replace('{n}', plan.surplus.length));
    }
  } else if (!lyricsScope.startId && p.text.value.trim()) {
    states.push(t('meiToolboxLyricsNotWritten', 'not in the encoding yet'));
  }
  if (lyricsScope.note) counts.push(lyricsScope.note);
  p.lyricsCount.textContent = counts.join(' · ');
  p.lyricsState.textContent = states.join(' · ');
  // Text that the encoding does not have (yet) is marked wherever it can be overlooked: on the
  // field, beside the Apply button, and on the tab, which is in view from the other tabs, too.
  const dirty = lyricsScope.startId ? !!read && !lyricsScope.inSync : !!p.text.value.trim();
  const over = !!plan && (plan.surplus.length > 0 || plan.problems > 0);
  p.lyricsState.classList.toggle('mtLyricsOver', over);
  p.lyricsState.classList.toggle('mtLyricsInSync', !!plan && lyricsScope.inSync);
  p.pane.classList.toggle('mtLyricsDirty', dirty);
  const tabButton = panel.querySelector('.mtTab[data-tab="lyrics"]');
  if (tabButton && tabButton.classList.contains('mtTabDirty') !== dirty) {
    tabButton.classList.toggle('mtTabDirty', dirty);
    tabButton.title = dirty ? t('meiToolboxLyricsTabDirty', 'The text has not been applied.') : '';
    adjustTabOverflow(); // the mark makes the tab wider
  }
  // Apply is for what it can write: syllables that find no note are no reason for it, and are
  // still not in the encoding after it (the state goes on saying so)
  p.apply.disabled = !plan || !plan.ok || lyricsChanges(plan) === 0;
  p.reload.style.display = read && !lyricsScope.inSync ? '' : 'none';

  // the list: what Apply would change, or has changed just now
  const shown = applied ? applied.plan : plan;
  const written = !!applied && applied.ok;
  clearResults(p);
  p.hasResults = !!shown;
  p.pane.classList.remove('stale', 'running');
  setTitle(
    p,
    () => t('meiToolboxTabLyrics', 'Lyrics') + (written ? ': ' + t('meiToolboxLyricsApplied', 'applied') : '')
  );
  p.summary.innerHTML = '';
  // without a start note there is nothing to compare: the room goes to the syntax of the text
  let emptyText = t('meiToolboxLyricsInfo', '');
  if (lyricsScope.startId && !read) {
    emptyText = '';
    addEntry(
      {
        className: 'mtWarning',
        html:
          '&#9888; ' +
          esc(t('meiToolboxLyricsStartLost', 'The start note {id} is no longer in the encoding.')).replace(
            '{id}',
            () => '<code>#' + esc(lyricsScope.startId) + '</code>'
          ),
      },
      'lyrics'
    );
  } else if (shown) {
    emptyText = t('meiToolboxLyricsNothing', 'The lyrics above currently match those in the encoding.');
    const entries = [];
    if (shown.reason === 'noEnd') {
      entries.push({
        className: 'mtWarning',
        html: '&#9888; ' + esc(t('meiToolboxLyricsEndLost', 'The end of the stretch is no longer on the line.')),
      });
    } else if (applied && !applied.ok && applied.reason !== 'problems') {
      entries.push({ className: 'mtWarning', html: '&#9888; ' + esc(t('lyricsEntryNotWritten')) });
    }
    if (lyricsScope.underneath && !applied) {
      entries.push({
        className: 'mtWarning',
        html: '&#9888; ' + esc(t('meiToolboxLyricsUnderneath', 'The lyrics in the encoding have changed since.')),
      });
    }
    entries.push(...lyricsEntries(shown, written, options));
    // why the option is off, though the user has not switched it: said first, in place of "in sync",
    // which the state beside the Apply button says as well
    if (lyricsScope.slurOff && !options.perSlur && lyricsUnderSlur() > 0) {
      emptyText = t('meiToolboxLyricsSlurSwitchedOff', 'One syllable per slur is switched off.').replace(
        '{n}',
        lyricsUnderSlur()
      );
    }
    if (read.protected > 0) {
      entries.push({
        className: 'mtMuted',
        html: esc(t('meiToolboxLyricsReadProtected', '{n} syllables are in braces').replace('{n}', read.protected)),
      });
    }
    // a text that moves a whole verse changes every note of it: the first of them say enough
    const limit = 200;
    entries.slice(0, limit).forEach((entry) => addEntry(entry, 'lyrics'));
    if (entries.length > limit) {
      addEntry(
        {
          className: 'mtMuted',
          html: esc(t('meiToolboxLyricsMore', '… and {n} more').replace('{n}', entries.length - limit)),
        },
        'lyrics'
      );
    }
    if (!shown.reason) p.summary.innerHTML = lyricsSummary(shown, written);
  }
  p.title.parentElement.title = p.title.textContent + ' ' + p.summary.textContent;
  // said first, also where notes on the reading follow (syllables in braces, slurs not read)
  if (emptyText && (p.total === 0 || (!applied && lyricsScope.inSync))) {
    p.list.prepend(el('div', 'validation-item mtInfo mtLyricsInfo', emptyText));
  }
  updateCounts(p);
  updateOptionsSummary('lyrics');
} // refreshLyrics()

// ---- Lyrics tab: the syllables of the text and the notes they belong to, shown in each other ----
//
// A syllable of the text and a note belong together as Apply lays the text under the notes
// (lyrics.lyricsLinks()): the n-th syllable, asterisk, or further hyphen or underscore of the text
// goes to the n-th note that takes one. That holds for text that is not applied, too: it is
// then the note the syllable would be written to. The two directions cannot call each other in
// a circle: the caret of the text field selects notes (selectLyricsNotes()), and selected notes
// are only ever marked in the text (showLyricsSelection()), which moves no caret.

// the syllables of the text in the field, with their places in it
function lyricsLinkTokens() {
  const text = panes.lyrics.text.value;
  if (text !== lyricsScope.linkText) {
    lyricsScope.linkText = text;
    lyricsScope.linkTokens = lyrics.parseLyricsText(text, { positions: true });
  }
  return lyricsScope.linkTokens;
} // lyricsLinkTokens()

// the layer under the text field covers what the field shows of its text, beside its scroll bar
function fitLyricsBackdrop() {
  const p = panes.lyrics;
  if (!p?.backdrop) return;
  const style = p.backdrop.style;
  style.left = p.text.clientLeft + 'px';
  style.top = p.text.clientTop + 'px';
  style.width = p.text.clientWidth + 'px';
  style.height = p.text.clientHeight + 'px';
  p.backdrop.scrollTop = p.text.scrollTop;
} // fitLyricsBackdrop()

// marks the syllables with these indices in the text field (none: no mark)
function markLyricsTokens(indices) {
  const p = panes.lyrics;
  const text = p.text.value;
  const tokens = lyricsLinkTokens();
  const ranges = indices
    .map((i) => tokens[i])
    .filter(Boolean)
    .sort((a, b) => a.at - b.at);
  const places = ranges.map((range) => range.at + '-' + range.to).join(' ');
  const moved = places !== lyricsScope.marked;
  lyricsScope.marked = places;
  p.backdrop.textContent = '';
  let done = 0;
  let first = null;
  for (const range of ranges) {
    const mark = el('mark', '', text.slice(range.at, range.to));
    p.backdrop.append(text.slice(done, range.at), mark);
    first = first || mark;
    done = range.to;
  }
  // (a line break at the very end shows no line of its own, unless something follows it)
  p.backdrop.append(text.slice(done) + String.fromCharCode(0x200b));
  fitLyricsBackdrop();
  // a mark set from elsewhere is brought into view; the field is not scrolled under who types in it
  if (first && moved && document.activeElement !== p.text) {
    const top = first.offsetTop;
    const bottom = top + first.offsetHeight;
    if (top < p.text.scrollTop || bottom > p.text.scrollTop + p.text.clientHeight) {
      p.text.scrollTop = Math.max(0, top - (p.text.clientHeight - first.offsetHeight) / 2);
      p.backdrop.scrollTop = p.text.scrollTop;
    }
  }
} // markLyricsTokens()

/**
 * Lyrics tab: marks in the text field the syllables of the notes that are
 * selected (in the notation, or by the cursor of the editor), wherever their
 * staff, layer and stretch are the ones the text is for. A note that takes no
 * syllable of its own (it continues a tie, or a slur reaches it) marks the
 * syllable that is sung on it. Called whenever the selection is shown anew
 * (Viewer.updateHighlight()); does nothing while the tab is not in view.
 */
export function showLyricsSelection() {
  const p = panes.lyrics;
  if (!p?.backdrop || activeTab !== 'lyrics' || !meiToolboxVisible()) return;
  const indices = new Set();
  if (lyricsScope.links.length > 0) {
    const ids = v.selectedElements.length > 0 ? v.selectedElements : [utils.getElementIdAtCursor(cm)];
    // a syllable of another verse takes the tab there when it is selected, not for as long as it
    // is: the verse can still be set by hand after that
    const selection = ids.join(' ');
    const verse = selection !== lyricsScope.selection ? lyricsVerseToShow(ids) : '';
    lyricsScope.selection = selection;
    if (verse) {
      p.verse.value = verse;
      refreshLyrics('option'); // reads the other verse, and comes back here to mark the syllable
      return;
    }
    ids.forEach((id) => {
      if (lyricsScope.linkIndex.has(id)) indices.add(lyricsScope.linkIndex.get(id));
    });
  }
  markLyricsTokens(Array.from(indices));
} // showLyricsSelection()

// The verse that the tab has to change to for a selection: the one of a selected syllable (or of
// what else is in a verse element) on the staff and layer of the text, where nothing of the
// verse that the tab shows is selected with it. '' if the tab stays: also while the field holds
// text that is not applied, which would then stand for the other verse, and for a syllable
// outside a stretch that the user has set.
function lyricsVerseToShow(ids) {
  if (!lyricsFieldInSync()) return '';
  if (!lyricsScope.verseOf) {
    // read with the encoding (refreshLyrics()), at the first selection after it
    lyricsScope.verseOf = new Map();
    const start = lyrics.findHost(v.xmlDoc, lyricsScope.startId);
    if (!start) return '';
    v.xmlDoc.querySelectorAll('verse, note > syl, chord > syl').forEach((element) => {
      const host = element.closest('chord') || element.closest('note');
      if (!host || !lyrics.onSameLine(start, host)) return;
      const n = element.closest('verse')?.getAttribute('n') || '1';
      [element, ...element.querySelectorAll('*')].forEach((inside) => {
        const id = inside.getAttribute('xml:id');
        if (id) lyricsScope.verseOf.set(id, n);
      });
    });
  }
  const current = panes.lyrics.verse.value;
  let verse = '';
  for (const id of ids) {
    const n = lyricsScope.verseOf.get(id);
    if (n === current) return '';
    if (n && !verse && /^[1-9]\d*$/.test(n) && (lyricsScope.auto || lyricsScope.linkIndex.has(id))) verse = n;
  }
  return verse;
} // lyricsVerseToShow()

// Selects the notes of the syllables that the caret or the selection of the text field touches,
// in the notation and in the encoding: the syl element where the note carries one in the verse,
// else the note. The focus stays in the text field.
function selectLyricsNotes() {
  const p = panes.lyrics;
  if (document.activeElement !== p.text || lyricsScope.links.length === 0) return;
  const from = p.text.selectionStart;
  const to = p.text.selectionEnd;
  const tokens = lyricsLinkTokens();
  let touched = [];
  if (from === to) {
    // the syllable that begins at the caret, else the one the caret is in or at the end of
    let i = tokens.findIndex((token) => token.at === from);
    if (i < 0) i = tokens.findIndex((token) => token.at < from && from <= token.to);
    if (i >= 0) touched = [i];
  } else {
    tokens.forEach((token, i) => {
      if (token.at < to && token.to > from) touched.push(i);
    });
  }
  selectLyricsLinks(touched);
} // selectLyricsNotes()

// Selects the notes of the syllables with these indices, in the notation and in the encoding.
function selectLyricsLinks(indices) {
  const links = indices.map((i) => lyricsScope.links[i]).filter((link) => link && (link.sylId || link.hostId));
  // A syllable without a note, or no syllable at all: the selection stays as it is, and so does
  // the mark in the text, which always says what is selected in the notation.
  if (links.length === 0) return;
  const ids = links.map((link) => link.sylId || link.hostId);
  v.allowCursorActivity = false; // the notation is shown here, not from the cursor of the editor
  utils.setCursorToId(cm, ids[0]);
  v.allowCursorActivity = true;
  v.selectedElements = ids;
  v.lastNoteId = links[0].hostId;
  const onPage = document.querySelector('#verovio-panel g#' + utils.escapeXmlId(ids[0]));
  if (!onPage && document.getElementById('flipCheckbox')?.checked) {
    v.updatePage(cm, '', ids[0], false); // as for the cursor of the editor
    showLyricsSelection(); // the text need not wait for the page
  } else {
    v.scrollSvgTo(ids[0]);
    v.updateHighlight(cm);
  }
} // selectLyricsLinks()

// Keeps the place in a text that the tab has put into the field in place of another, which
// leaves the caret at its end: the caret goes to the syllable of what is selected (to the
// beginning of the text without one), and counts as seen there, so that the field does not
// select its last syllable when it next takes the focus. After a change of verse by hand
// (select), the selection goes along: to the syllable of the other verse on the same note, or
// to that note where it has none; where the text of the verse does not reach the note, to its
// nearest syllable, the first or the last.
function keepLyricsPlace(moveCaret, select) {
  const p = panes.lyrics;
  const tokens = lyricsLinkTokens();
  const ids = v.selectedElements.length > 0 ? v.selectedElements : [utils.getElementIdAtCursor(cm)];
  let indices = ids.map((id) => lyricsScope.linkIndex.get(id)).filter((index) => index !== undefined);
  if (select && indices.length === 0) {
    // a note of the staff and layer outside the stretch that is read: before it, or after it
    const start = lyrics.findHost(v.xmlDoc, lyricsScope.startId);
    const host = ids.map((id) => lyrics.findHost(v.xmlDoc, id)).find(Boolean);
    if (start && host && lyrics.onSameLine(start, host)) {
      indices = [host.compareDocumentPosition(start) & Node.DOCUMENT_POSITION_FOLLOWING ? 0 : lyricsScope.links.length - 1];
    }
  }
  // the notes that the text reaches; if it reaches none of them, its last syllable
  const reached = Array.from(new Set(indices.filter((index) => index < tokens.length))).sort((a, b) => a - b);
  if (select && reached.length === 0 && indices.length > 0 && tokens.length > 0) reached.push(tokens.length - 1);
  if (moveCaret) {
    const at = reached.length > 0 ? tokens[reached[0]].at : 0;
    p.text.setSelectionRange(at, at);
    lyricsScope.caret = at + ':' + at;
  }
  if (select && reached.length > 0) {
    const there = reached.map((index) => lyricsScope.links[index].sylId || lyricsScope.links[index].hostId);
    if (there.join(' ') !== v.selectedElements.join(' ')) selectLyricsLinks(reached);
  }
} // keepLyricsPlace()

// Whether the text field says what the encoding has: it did when the two were last compared, and
// has not been edited since. (The comparison follows an edit with a delay, so the flag alone
// would let an option that is changed right after typing replace what was typed.)
function lyricsFieldInSync() {
  return lyricsScope.inSync && panes.lyrics.text.value === lyricsScope.fieldText;
} // lyricsFieldInSync()

// the number of notes whose syllable a plan would add, change or remove
function lyricsChanges(plan) {
  return plan.counts.added + plan.counts.changed + plan.counts.removed;
} // lyricsChanges()

// the summary line of a plan: its syllables, and what becomes (or became) of them
function lyricsSummary(plan, written) {
  const c = plan.counts;
  const parts = [
    ['meiToolboxLyricsUnchanged', c.unchanged + c.kept],
    ['meiToolboxLyricsAdded', c.added],
    ['meiToolboxLyricsChanged', c.changed],
    ['meiToolboxLyricsRemoved', c.removed],
  ]
    .filter(([key, n]) => n > 0)
    .map(([key, n]) => t(key, '{n}').replace('{n}', n));
  let summary = t('meiToolboxLyricsSummary', '{syllables} syllables').replace('{syllables}', plan.syllables);
  if (parts.length > 0) summary += ': ' + parts.join(', ');
  if (c.extendersAdded + c.extendersDropped > 0) {
    summary +=
      ' &middot; ' +
      t('meiToolboxLyricsExtenders', 'extenders: {added} added, {dropped} dropped')
        .replace('{added}', c.extendersAdded)
        .replace('{dropped}', c.extendersDropped);
  }
  if (plan.problems > 0) {
    summary +=
      ' &middot; ' +
      t(written ? 'meiToolboxLyricsProblems' : 'meiToolboxLyricsProblemsTest', '{n} problems').replace(
        '{n}',
        plan.problems
      );
  }
  if (plan.surplus.length > 0) {
    summary +=
      ' &middot; ' +
      t(written ? 'meiToolboxLyricsDropped' : 'meiToolboxLyricsLeftOver', '{n} without a note').replace(
        '{n}',
        plan.surplus.length
      );
  }
  return summary;
} // lyricsSummary()

// result entry: slur elements that could not be read as melismas
function lyricsSlursEntry(n) {
  return {
    className: 'mtMuted',
    html: esc(
      t('meiToolboxLyricsSlursNotRead', '{n} slurs without @startid and @endid were not read.').replace('{n}', n)
    ),
  };
} // lyricsSlursEntry()

// a syllable as the text field writes it, for the result list
function lyricsSyllableHtml(syllable, braces = false) {
  const text = syllable.text + ({ hyphen: '-', extender: '_' }[syllable.connector] || '');
  return braces ? '<code>{' + esc(syllable.text) + '}</code>' : '&ldquo;' + esc(text) + '&rdquo;';
} // lyricsSyllableHtml()

// the syllables of a plan that find no note, as text (the first of them)
function lyricsSurplusText(plan) {
  const shown = plan.surplus.slice(0, 12).map((s) => s.text + ({ hyphen: '-', extender: '_' }[s.connector] || ''));
  return shown.join(' ') + (plan.surplus.length > shown.length ? ' …' : '');
} // lyricsSurplusText()

/**
 * Result entries of the Lyrics tab: what is left over and what stands in the
 * way first, then the changes in the order of the notes
 * @param {Object} plan as lyrics.planLyrics() returns it
 * @param {boolean} written whether the plan has been written to the encoding
 * @param {Object} options the options the plan was made with
 */
function lyricsEntries(plan, written, options) {
  const entries = [];
  const where = (entry) =>
    t('meiToolboxLyricsMeasure', 'm. {n}').replace('{n}', esc(entry.measure)) +
    ' <b>' +
    entry.element +
    '</b>' +
    (entry.hostId ? ' <code>#' + esc(entry.hostId) + '</code>' : '');
  const warning = (xmlId, html) => entries.push({ xmlId: xmlId, className: 'mtWarning', html: '&#9888; ' + html });

  // first, as it is the reason for much of what follows
  if (plan.counts.underSlur > 0 && !written) {
    warning(
      plan.entries.find((entry) => entry.under)?.hostId || '',
      esc(
        t('meiToolboxLyricsUnderSlur', '{n} notes under a slur carry a syllable').replace('{n}', plan.counts.underSlur)
      )
    );
  }
  if (plan.surplus.length > 0) {
    warning(
      plan.endHostId,
      esc(
        t(written ? 'meiToolboxLyricsSurplusDropped' : 'meiToolboxLyricsSurplus', '{n} syllables have no note: {text}')
          .replace('{n}', plan.surplus.length)
          .replace('{text}', () => lyricsSurplusText(plan))
      )
    );
  }
  for (const entry of plan.entries) {
    if (entry.action === 'protected') {
      warning(
        entry.hostId,
        where(entry) +
          ': ' +
          esc(t('meiToolboxLyricsProtected', 'carries {syllable}, which cannot be edited here')).replace(
            '{syllable}',
            () => lyricsSyllableHtml(entry.from, true)
          )
      );
    } else if (entry.action === 'misplaced') {
      warning(
        entry.hostId,
        where(entry) +
          ': ' +
          esc(t('meiToolboxLyricsMisplaced', '{syllable} is not what this note carries')).replace('{syllable}', () =>
            lyricsSyllableHtml(entry.to, true)
          )
      );
    } else if (entry.action === 'noId') {
      warning('', where(entry) + ': ' + esc(t('meiToolboxLyricsNoId', 'has no xml:id and cannot be written to')));
    }
  }
  for (const entry of plan.entries) {
    let change = '';
    if (entry.action === 'add') change = '+ ' + lyricsSyllableHtml(entry.to);
    else if (entry.action === 'remove') {
      change = '&minus; ' + lyricsSyllableHtml(entry.from);
      if (entry.under) change += ' (' + esc(t('meiToolboxLyricsUnderSlurNote', 'under a slur')) + ')';
    } else if (entry.action === 'change')
      change = lyricsSyllableHtml(entry.from) + ' &rarr; ' + lyricsSyllableHtml(entry.to);
    if (change) entries.push({ xmlId: entry.hostId, html: where(entry) + ': ' + change });
  }
  if (options.perSlur && plan.slursNotRead > 0) entries.push(lyricsSlursEntry(plan.slursNotRead));
  return entries;
} // lyricsEntries()

/**
 * Lists the facsimile of the encoding (surfaces with their graphic and zones, and
 * the page break pointing to each surface) as the result of the Facsimile tab.
 * @param {string} summaryPrefix put before the summary, e.g. what an ingestion did
 */
function listFacsimile(summaryPrefix = '') {
  v.loadXml(cm.getValue(), true);
  const surfaces = Array.from(v.xmlDoc.querySelectorAll('facsimile surface'));
  const entries = surfaces.map((surface) => {
    const id = surface.getAttribute('xml:id') || '';
    const graphic = surface.querySelector('graphic');
    const zones = surface.querySelectorAll('zone').length;
    const pb = id ? v.xmlDoc.querySelector('pb[facs="#' + id + '"], pb[facs="' + id + '"]') : null;
    const details = [];
    if (graphic?.getAttribute('target')) details.push(esc(graphic.getAttribute('target')));
    details.push(t('meiToolboxFacsimileZones', '{n} zones').replace('{n}', zones));
    if (pb) details.push('<b>pb</b>' + idHtml(pb));
    return { xmlId: id, html: '<b>surface</b>' + idHtml(surface) + ' &middot; ' + details.join(' &middot; ') };
  });
  const summary = [
    summaryPrefix,
    t('meiToolboxFacsimileSummary', '{surfaces} surfaces, {zones} zones')
      .replace('{surfaces}', surfaces.length)
      .replace('{zones}', v.xmlDoc.querySelectorAll('facsimile zone').length),
  ]
    .filter(Boolean)
    .join(' &middot; ');
  addEntriesSliced('facsimile', entries, () =>
    finishRun(t('meiToolboxFacsimileNone', 'This encoding has no facsimile.'), summary)
  );
} // listFacsimile()

// summary line of a reformat: the resulting number of lines
function linesSummary() {
  return t('meiToolboxReformatDone', '{lines} lines').replace('{lines}', cm.lineCount());
} // linesSummary()

/**
 * Calls `changed` the next time the encoding changes, or `timedOut` when it has not
 * changed within `ms` (the user cancelled a dialog, or nothing had to be done).
 * @param {Function} changed
 * @param {Function} timedOut
 * @param {number} ms
 */
function onceEncodingChanged(changed, timedOut, ms = 120000) {
  let timer = null;
  const handler = () => {
    clearTimeout(timer);
    cm.off('changes', handler);
    setTimeout(changed, 10); // let the editor settle before reading it
  };
  timer = setTimeout(() => {
    cm.off('changes', handler);
    timedOut();
  }, ms);
  cm.on('changes', handler);
} // onceEncodingChanged()

/**
 * Hands the attribute order chosen in the Reformat tab to dom-utils, where
 * sortNodeAttributes() uses it whenever elements are written back to the editor.
 */
export function applyAttributeOrder() {
  dutils.setAttributeOrder(attributeOrderPattern());
} // applyAttributeOrder()

// the attribute order pattern currently configured (preset, or the custom field)
function attributeOrderPattern() {
  const preset = load(storageKey.attributeOrderPreset, defaultAttributeOrderPreset);
  if (preset === 'custom') return load(storageKey.attributeOrderPattern, defaultAttributeOrderPattern);
  return attributeOrderPresets[preset] ?? attributeOrderPresets[defaultAttributeOrderPreset];
} // attributeOrderPattern()

/**
 * Elements converted to attributes lose their xml:ids. References within the file
 * are respected by the conversion, but links from elsewhere (other files, annotations
 * stored outside the file, facsimile tools, URLs) would break: the user confirms
 * the conversion in a prompt stating the number of affected xml:ids.
 * @param {Array<string>} groups
 * @param {Function} proceed called when confirmed
 */
function confirmElementRemoval(groups, proceed) {
  const test = e.convertAttributesToElements(v, cm, { groups, test: true, reverse: true, selection: true });
  // elements that remain (only some attributes converted) keep their xml:id
  const count = test.changes
    .flatMap((c) => c.removed)
    .filter((r) => !r.partial && r.element.hasAttribute('xml:id')).length;
  if (count === 0) {
    proceed();
    return;
  }
  const message = t('elementsToAttributesConfirmation')
    .replace('{count}', count)
    .split('\n\n')
    .map((paragraph) => '<p>' + paragraph + '</p>')
    .join('');
  v.showUserPrompt(
    message,
    [
      { label: t('elementsToAttributesCancel', 'Cancel'), cancel: true, event: () => v.hideUserPrompt() },
      {
        label: t('elementsToAttributesProceed', 'Convert'),
        event: () => {
          v.hideUserPrompt();
          proceed();
        },
      },
    ],
    'warning'
  );
} // confirmElementRemoval()

// ############################################################################
// building the panel
// ############################################################################

function build() {
  panel = document.getElementById('meiToolbox');
  panel.innerHTML = '';

  // the tabs sit in a control menu, so that those that do not fit into the width
  // of the toolbox move into its overflow menu instead of wrapping
  tabBar = el('div', 'control-menu mtTabs');
  tabBar.id = 'meiToolboxTabs';
  for (const tab of tabs) {
    const button = el('button', 'mtTab');
    button.dataset.tab = tab;
    button.dataset.lang = 'meiToolboxTab' + tab[0].toUpperCase() + tab.slice(1);
    button.addEventListener('click', () => selectTab(tab));
    tabBar.appendChild(button);
  }
  const close = el('span', 'mtClose rightButton');
  close.innerHTML = '&times;';
  close.dataset.langTitle = 'meiToolboxClose';
  close.addEventListener('click', closeToolbox);
  panel.appendChild(tabBar);
  const header = wrapControlMenu(tabBar, null, [close]);
  header.classList.add('mtHeader');
  document.getElementById('meiToolboxTabsOverflowIcon').dataset.langTitle = 'meiToolboxMoreTabs';

  buildPane('validate', buildValidateOptions);
  buildPane('check', buildCheckOptions);
  buildPane('convert', buildConvertOptions);
  buildPane('renumber', buildRenumberOptions);
  buildPane('ids', buildIdsOptions);
  buildPane('facsimile', buildFacsimileOptions);
  buildPane('reformat', buildReformatOptions);
  buildPane('transpose', buildTransposeOptions);
  buildPane('expand', buildExpandOptions);
  buildPane('lyrics', buildLyricsOptions);
  applyAttributeOrder();

  applyTexts();
  syncValidationOptions();
  showValidation(); // what was validated before the panel was there
  addModifyerKeys(panel); // renders the keyboard shortcuts as in the menu bar
  document.addEventListener('mf-language-changed', () => {
    applyTexts();
    adjustTabOverflow(); // the tab labels have changed their widths
  });
  cm.on('changes', onEditorChanges);
  // whenever the toolbox is shown, resized or moved to another side
  new ResizeObserver(adjustTabOverflow).observe(panel);
} // build()

/**
 * Moves the tabs that do not fit into the width of the toolbox into the overflow
 * menu of the tab row. The active tab always stays in the row: where it would be
 * one of the hidden ones, it becomes the last tab of the row instead, and the tabs
 * before it give way.
 */
function adjustTabOverflow() {
  if (!tabBar || !meiToolboxVisible() || !panel.clientWidth) return;
  const content = document.getElementById('meiToolboxTabsOverflowContent');
  const buttons = [...tabBar.children, ...content.children];
  // start from all tabs in the row, in their order, so that the result depends
  // on the width and the active tab alone
  document.getElementById('meiToolboxTabsOverflow').style.display = 'none';
  buttons.sort((a, b) => tabs.indexOf(a.dataset.tab) - tabs.indexOf(b.dataset.tab));
  buttons.forEach((button) => tabBar.appendChild(button));
  adjustCtrlMenuOverflow(tabBar);

  const active = content.querySelector('.mtTab.active');
  if (active) {
    tabBar.appendChild(active);
    const right = tabBar.getBoundingClientRect().right;
    while (active.previousElementSibling && active.getBoundingClientRect().right > right - 1) {
      content.insertBefore(active.previousElementSibling, content.firstChild);
    }
  }
  // the toolbox clips the overflow menu, so it scrolls where the toolbox is low
  const header = tabBar.parentElement;
  content.style.maxHeight = Math.max(0, panel.clientHeight - header.offsetHeight - 4) + 'px';
} // adjustTabOverflow()

/**
 * Builds the pane of a tab: options (with a one-line summary shown when folded)
 * and the result list with its header (title, filter, counter, buttons)
 */
function buildPane(tab, buildOptions) {
  const pane = el('div', 'mtPane');
  pane.dataset.tab = tab;

  // options
  const options = el('div', 'mtOptions');
  const optionsSummary = el('div', 'mtOptionsSummary');
  const summaryText = el('span', 'mtOptionsSummaryText');
  const rerun = el('button', 'btn mtRerun');
  rerun.dataset.lang = 'meiToolboxRunAgain';
  optionsSummary.append(el('span', 'mtFoldIcon', '▸'), summaryText, rerun);
  optionsSummary.addEventListener('click', (ev) => {
    if (!ev.target.closest('.mtRerun')) options.classList.remove('collapsed');
  });
  rerun.addEventListener('click', () => p.lastAction?.());
  const content = el('div', 'mtOptionsContent');
  const fold = el('span', 'mtFold', '▴');
  fold.dataset.langTitle = 'meiToolboxHideOptions';
  fold.addEventListener('click', () => options.classList.add('collapsed'));
  content.appendChild(fold);
  options.append(optionsSummary, content);

  // results
  const results = el('div', 'mtResults');
  const resultsHeader = el('div', 'mtResultsHeader');
  const titleWrapper = el('span', 'mtRunTitleWrapper');
  const title = el('span', 'mtRunTitle');
  const summary = el('span', 'mtRunSummary');
  const stale = el('span', 'mtStale');
  stale.dataset.lang = 'meiToolboxOutdated';
  titleWrapper.append(title, summary, stale);
  const filter = el('input', 'mtFilter');
  filter.type = 'search';
  filter.dataset.langPlaceholder = 'meiToolboxFilter';
  const count = el('span', 'mtCount');
  const fixAll = el('button', 'btn mtFixAll');
  const ignoreAll = el('button', 'btn mtIgnoreAll');
  const stop = el('button', 'btn mtStop');
  stop.dataset.lang = 'codeCheckerStop';
  resultsHeader.append(titleWrapper, filter, count, fixAll, ignoreAll, stop);
  const list = el('div', 'mtList');
  results.append(resultsHeader, list);

  pane.append(options, results);
  panel.appendChild(pane);

  const p = {
    tab,
    pane,
    options,
    content,
    summaryText,
    title,
    summary,
    filter,
    count,
    fixAll,
    ignoreAll,
    stop,
    list,
    filterText: '',
    total: 0,
    shown: 0,
    fixable: 0,
    fixed: 0,
    fixingAll: false,
    hasResults: false,
    lastAction: null,
  };
  panes[tab] = p;

  let filterTimeout = null;
  filter.addEventListener('input', () => {
    clearTimeout(filterTimeout);
    filterTimeout = setTimeout(() => applyFilter(p), p.total > 2000 ? 200 : 0);
  });
  fixAll.addEventListener('click', () => fixAllShown(p));
  ignoreAll.addEventListener('click', () => {
    shownEntries(p).forEach((div) => {
      const button = div.querySelector('button.ignore');
      const span = div.querySelector('.codeCheckerMessage');
      if (button && !button.disabled && !span.classList.contains('strikethrough')) button.click();
    });
  });
  stop.addEventListener('click', () => {
    v.toolboxAbort = true;
    stop.disabled = true;
  });

  buildOptions(content, p);

  // Touching the options invalidates what is shown beside them: the results belong
  // to the options they were run with, so they are dropped as soon as those change
  // (a run that is still going is left alone; it clears the list itself anyway).
  const dropResults = (ev) => {
    // not for the action buttons: they start a run, which clears the list itself
    // (and a run that finishes synchronously would otherwise be wiped right away)
    if (ev?.target?.closest('.mtActions')) return;
    // a pane that keeps its list up to date itself has nothing to drop
    if (p.liveResults) return;
    if (!p.hasResults || (running && runTab === tab)) return;
    clearResults(p);
    p.hasResults = false;
    setTitle(p, '');
    p.summary.innerHTML = '';
    p.title.parentElement.title = '';
    p.pane.classList.remove('stale');
    showPlaceholder(p);
    updateCounts(p);
  };
  content.addEventListener('click', dropResults);
  content.addEventListener('input', dropResults);

  showPlaceholder(p);
} // buildPane()

/**
 * The Validate tab: a button to validate on demand, and the options of validation.
 * The options are settings of the settings panel (editor settings), mirrored here
 * and kept in sync in both directions; the settings panel acts on them. What an
 * option does is said by its title (the description of the setting).
 */
function buildValidateOptions(content, p) {
  // first, as it is what the tab is for when validation is not automatic
  const buttons = actions([{ lang: 'meiToolboxValidateButton', action: () => v.manualValidate() }]);
  p.validateButton = buttons.querySelector('button');
  content.appendChild(buttons);
  p.lastAction = () => v.manualValidate();

  const group = el('div', 'mtOptionGroup mtStriped');
  const rows = {};
  for (const id of validationOptions) {
    const setting = document.getElementById(id);
    if (!setting) continue;
    const row = el('label', 'mtOption mtRow');
    const name = el('span');
    name.dataset.lang = id;
    let mirror;
    if (setting.tagName.toLowerCase() === 'select') {
      mirror = el('select');
      Array.from(setting.options).forEach((o) => {
        const option = el('option', '', o.textContent);
        option.value = o.value;
        option.title = o.title;
        mirror.appendChild(option);
      });
    } else {
      mirror = el('input');
      mirror.type = 'checkbox';
    }
    mirror.id = 'mt' + id[0].toUpperCase() + id.slice(1);
    mirror.dataset.setting = id;
    // the settings panel listens for 'input' and acts on it; its controls are made
    // anew when the settings are reset, so they are looked up when needed
    mirror.addEventListener('change', () => {
      const control = document.getElementById(id);
      if (!control) return;
      if (mirror.type === 'checkbox') control.checked = mirror.checked;
      else control.value = mirror.value;
      control.dispatchEvent(new Event('input', { bubbles: true }));
    });
    row.append(name, mirror);
    group.appendChild(row);
    rows[id] = row;
  }
  content.appendChild(group);
  // changes in the settings panel come here through Viewer.updateValidationOptions(),
  // which calls syncValidationOptions()

  // the description of a setting as title of its whole row
  p.updateTitles = () => {
    for (const [id, row] of Object.entries(rows)) row.title = translator?.lang?.[id]?.description || '';
  };
} // buildValidateOptions()

function buildCheckOptions(content, p) {
  const stored = load(storageKey.checkType, 'accidGes');
  const group = el('div', 'mtOptionGroup');
  for (const [type, langKey] of Object.entries(checkTypes)) {
    const label = el('label', 'mtOption mtChoice');
    const radio = el('input');
    radio.type = 'radio';
    radio.name = 'mtCheckType';
    radio.value = type;
    radio.checked = type === stored;
    radio.addEventListener('change', () => {
      save(storageKey.checkType, type);
      updateOptionsSummary('check');
    });
    const text = el('span');
    text.dataset.lang = langKey;
    text.dataset.split = 'block'; // attribute names in parentheses as detail line
    label.append(radio, text);
    group.appendChild(label);
  }
  content.appendChild(group);
  content.appendChild(actions([{ lang: 'meiToolboxCheckButton', action: () => runCheck() }]));
} // buildCheckOptions()

function buildConvertOptions(content, p) {
  const stored = load(storageKey.groups, null);
  let selected = stored === null ? conversionGroups : stored.split(',');
  if (stored === null) {
    // groups saved before @accid and @accid.ges became separate groups: 'accid' meant both
    const before = load(storageKey.groupsBeforeAccidGes, null);
    if (before !== null) {
      selected = before.split(',');
      if (selected.includes('accid')) selected.push('accidGes');
    }
  }
  const allNone = el('div', 'mtAllNone');
  const all = el('button', 'mtLink');
  all.dataset.lang = 'meiToolboxAll';
  const none = el('button', 'mtLink');
  none.dataset.lang = 'meiToolboxNone';
  allNone.append(all, el('span', '', ' | '), none);
  content.appendChild(allNone);

  const group = el('div', 'mtOptionGroup mtGrid');
  for (const g of conversionGroups) {
    const label = el('label', 'mtOption mtChoice');
    const checkbox = el('input');
    checkbox.type = 'checkbox';
    checkbox.name = 'mtConvertGroup';
    checkbox.value = g;
    checkbox.checked = selected.includes(g);
    checkbox.addEventListener('change', saveGroups);
    const text = el('span');
    text.dataset.lang = groupLabels[g];
    text.dataset.split = 'inline';
    label.append(checkbox, text);
    group.appendChild(label);
  }
  content.appendChild(group);
  const setAll = (checked) => {
    group.querySelectorAll('input').forEach((c) => (c.checked = checked));
    saveGroups();
  };
  all.addEventListener('click', () => setAll(true));
  none.addEventListener('click', () => setAll(false));

  // one row per direction, each with its Test button
  const buttons = el('div', 'mtActions mtActionRows');
  buttons.append(
    actions(
      [
        { lang: 'meiToolboxTestButton', action: () => runConvert(true) },
        { lang: 'meiToolboxAttrToElButton', action: () => runConvert(false) },
      ],
      'mtActionRow'
    ),
    actions(
      [
        { lang: 'meiToolboxTestButton', action: () => runConvert(true, true) },
        { lang: 'meiToolboxElToAttrButton', action: () => runConvert(false, true) },
      ],
      'mtActionRow'
    )
  );
  content.appendChild(buttons);
  // scope (entire encoding or editor selection), shown in the sticky row of buttons
  // so that it remains visible
  buttons.prepend(scopeInfo(p));
  // disable action buttons when no group is selected
  const updateButtons = () => {
    const anySelected = selectedGroups().length > 0;
    buttons.querySelectorAll('button[data-enabled]').forEach((b) => (b.disabled = !anySelected));
  };
  group.addEventListener('change', updateButtons);
  allNone.addEventListener('click', updateButtons);
  updateButtons();

  function saveGroups() {
    save(storageKey.groups, selectedGroups().join(','));
    updateOptionsSummary('convert');
  }
} // buildConvertOptions()

function buildRenumberOptions(content, p) {
  // one row per option (label left, control right), striped as in the settings panel
  const group = el('div', 'mtOptionGroup mtStriped');

  // start number
  const startLabel = el('label', 'mtOption mtRow');
  const startText = el('span');
  startText.dataset.lang = 'renumberMeasuresStartNumber';
  const start = el('input', 'mtNumber');
  start.type = 'number';
  start.id = 'mtRenumberStartNumber';
  start.value = load(storageKey.startNumber, '1');
  start.addEventListener('change', () => {
    save(storageKey.startNumber, start.value);
    updateOptionsSummary('renumber');
  });
  startLabel.append(startText, start);
  group.appendChild(startLabel);

  // restart at each mdiv
  const restartLabel = el('label', 'mtOption mtRow');
  const restartText = el('span');
  restartText.dataset.lang = langKeyOf(storageKey.restartAtMdiv);
  const restart = el('input');
  restart.type = 'checkbox';
  restart.id = 'mtRenumber-restartAtMdiv';
  restart.checked = load(storageKey.restartAtMdiv, 'false') === 'true';
  restart.addEventListener('change', () => save(storageKey.restartAtMdiv, restart.checked));
  restartLabel.append(restartText, restart);
  group.appendChild(restartLabel);

  // incomplete measures and endings: checkbox "continue across" and suffix select (when not continuing)
  for (const [checkboxKey, selectKey, values] of [
    ['continueAcrossIncompleteMeasures', 'suffixAtMeasures', suffixAtMeasuresValues],
    ['continueAcrossEndings', 'suffixAtEndings', suffixAtEndingsValues],
  ]) {
    const checkboxLabel = el('label', 'mtOption mtRow');
    const checkbox = el('input');
    checkbox.type = 'checkbox';
    checkbox.id = 'mtRenumber-' + checkboxKey;
    checkbox.checked = load(storageKey[checkboxKey], 'false') === 'true';
    const checkboxText = el('span');
    checkboxText.dataset.lang = langKeyOf(storageKey[checkboxKey]);
    checkboxLabel.append(checkboxText, checkbox);

    const selectLabel = el('label', 'mtOption mtRow');
    const selectText = el('span');
    selectText.dataset.lang = langKeyOf(storageKey[selectKey]);
    const select = el('select');
    select.id = 'mtRenumber-' + selectKey;
    select.dataset.langLabels = langKeyOf(storageKey[selectKey]);
    values.forEach((value) => {
      const option = el('option', '', value);
      option.value = value;
      select.appendChild(option);
    });
    const storedValue = load(storageKey[selectKey], selectKey === 'suffixAtEndings' ? 'a/b/c' : 'none');
    select.value = values.includes(storedValue) ? storedValue : values[0];
    selectLabel.append(selectText, select);

    const updateDisabled = () => {
      select.disabled = checkbox.checked;
      selectLabel.classList.toggle('disabled', checkbox.checked);
    };
    checkbox.addEventListener('change', () => {
      save(storageKey[checkboxKey], checkbox.checked);
      updateDisabled();
      updateOptionsSummary('renumber');
    });
    select.addEventListener('change', () => save(storageKey[selectKey], select.value));
    updateDisabled();
    group.append(checkboxLabel, selectLabel);
  }
  content.appendChild(group);
  content.appendChild(
    actions([
      { lang: 'meiToolboxTestButton', action: () => runRenumber(false) },
      { lang: 'meiToolboxRenumberButton', action: () => runRenumber(true) },
    ])
  );
} // buildRenumberOptions()

function buildIdsOptions(content, p) {
  const stored = load(storageKey.idMode, 'add');
  const group = el('div', 'mtOptionGroup');
  for (const [mode, langKey] of Object.entries(idModes)) {
    const label = el('label', 'mtOption mtChoice');
    const radio = el('input');
    radio.type = 'radio';
    radio.name = 'mtIdMode';
    radio.value = mode;
    radio.checked = mode === stored;
    radio.addEventListener('change', () => {
      save(storageKey.idMode, mode);
      updateOptionsSummary('ids');
    });
    const text = el('span');
    text.dataset.lang = langKey;
    text.dataset.split = 'block';
    label.append(radio, text);
    // 'add' and 'remove' have a keyboard shortcut; state it where it acts
    const shortcut = shortcutHtml(mode === 'add' ? 'addIds' : mode === 'remove' ? 'removeIds' : '');
    if (shortcut) label.appendChild(shortcut);
    group.appendChild(label);
  }
  content.appendChild(group);

  // the xml:id style is a setting of the settings panel; mirror it here, where new
  // xml:ids are made, and keep both controls in sync
  const styleSelect = document.getElementById('selectIdStyle');
  if (styleSelect) {
    const styleRow = el('label', 'mtOption mtRow');
    const styleText = el('span');
    styleText.dataset.lang = 'selectIdStyle';
    const mirror = el('select');
    mirror.id = 'mtIdStyle';
    Array.from(styleSelect.options).forEach((o) => {
      const option = el('option', '', o.textContent);
      option.value = o.value;
      option.title = o.title;
      mirror.appendChild(option);
    });
    mirror.value = styleSelect.value;
    // the settings panel listens for 'input', so that is what keeps it in sync
    mirror.addEventListener('change', () => {
      styleSelect.value = mirror.value;
      styleSelect.dispatchEvent(new Event('input', { bubbles: true }));
      updateOptionsSummary('ids');
    });
    styleSelect.addEventListener('input', () => {
      mirror.value = styleSelect.value;
      updateOptionsSummary('ids');
    });
    styleRow.append(styleText, mirror);
    content.appendChild(el('div', 'mtOptionGroup mtStriped')).appendChild(styleRow);
  }

  const buttons = actions([{ lang: 'meiToolboxIdsButton', action: () => runIds() }]);
  buttons.prepend(scopeInfo(p));
  content.appendChild(buttons);
} // buildIdsOptions()

function buildFacsimileOptions(content, p) {
  const info = el('div', 'mtMethodNote');
  info.dataset.lang = 'meiToolboxFacsimileInfo';
  content.appendChild(info);
  content.appendChild(
    actions([
      { lang: 'meiToolboxFacsimileIngest', action: () => runFacsimile('ingest') },
      { lang: 'meiToolboxFacsimileAddMissing', action: () => runFacsimile('empty') },
    ])
  );
} // buildFacsimileOptions()

function buildReformatOptions(content, p) {
  // One block per method, each with its own button: the attribute order below only
  // applies to the XML parser, which writes the encoding itself. Verovio writes it
  // from its own representation and is not influenced by anything set here.
  const verovio = methodBlock(content, 'meiToolboxReformatVerovio');
  verovio.body.appendChild(el('div', 'mtMethodNote')).dataset.lang = 'meiToolboxReformatVerovioNote';
  verovio.body.appendChild(actions([{ lang: 'meiToolboxReformatVerovio', action: () => runReformat('verovio') }]));

  const xml = methodBlock(content, 'meiToolboxReformatXml');
  const group = el('div', 'mtOptionGroup mtStriped');

  // attribute order: preset select, plus a pattern field when 'custom' is chosen
  const presetRow = el('label', 'mtOption mtRow');
  const presetText = el('span');
  presetText.dataset.lang = 'meiToolboxAttributeOrder';
  const preset = el('select');
  preset.id = 'mtAttributeOrderPreset';
  preset.dataset.langLabels = 'meiToolboxAttributeOrder';
  Object.keys(attributeOrderPresets).forEach((value) => {
    const option = el('option', '', value);
    option.value = value;
    preset.appendChild(option);
  });
  const storedPreset = load(storageKey.attributeOrderPreset, defaultAttributeOrderPreset);
  preset.value = storedPreset in attributeOrderPresets ? storedPreset : defaultAttributeOrderPreset;
  presetRow.append(presetText, preset);

  const patternRow = el('label', 'mtOption mtRow');
  const patternText = el('span');
  patternText.dataset.lang = 'meiToolboxAttributeOrderPattern';
  const pattern = el('input', 'mtPattern');
  pattern.type = 'text';
  pattern.id = 'mtAttributeOrderPattern';
  pattern.spellcheck = false;
  pattern.value = load(storageKey.attributeOrderPattern, defaultAttributeOrderPattern);
  patternRow.append(patternText, pattern);

  // live preview of the resulting attribute order on an example element
  const preview = el('div', 'mtPreview');
  const updatePreview = () => {
    patternRow.style.display = preset.value === 'custom' ? '' : 'none';
    preview.innerHTML = attributeOrderPreview();
  };
  preset.addEventListener('change', () => {
    save(storageKey.attributeOrderPreset, preset.value);
    applyAttributeOrder();
    updatePreview();
    updateOptionsSummary('reformat');
  });
  pattern.addEventListener('input', () => {
    save(storageKey.attributeOrderPattern, pattern.value);
    applyAttributeOrder();
    updatePreview();
    updateOptionsSummary('reformat');
  });
  group.append(presetRow, patternRow);
  xml.body.append(group, preview);
  p.updatePreview = updatePreview;
  updatePreview();

  xml.body.appendChild(
    actions([{ lang: 'meiToolboxReformatXml', action: () => runReformat('xml'), command: 'reformatEncoding' }])
  );
} // buildReformatOptions()

function buildTransposeOptions(content, p) {
  const info = el('div', 'mtMethodNote');
  info.dataset.lang = 'meiToolboxTransposeInfo';
  content.appendChild(info);

  // one row per mode, the radio choosing it and its select at the right edge; the
  // select of the mode not chosen is disabled, so that it is visible what applies
  const storedMode = load(storageKey.transposeMode, 'key');
  const group = el('div', 'mtOptionGroup');
  const selects = {};
  const radios = {};
  const updateMode = () => {
    for (const mode of Object.keys(transposeModes)) selects[mode].disabled = !radios[mode].checked;
  };
  for (const [mode, { store, values, fallback }] of Object.entries(transposeModes)) {
    const langKey = langKeyOf(storageKey[store]);
    const label = el('label', 'mtOption mtChoice');
    const radio = el('input');
    radio.type = 'radio';
    radio.name = 'mtTransposeMode';
    radio.value = mode;
    radio.checked = mode === storedMode;
    const text = el('span');
    text.dataset.lang = langKey;
    const select = el('select');
    select.id = 'mtTranspose-' + mode;
    select.dataset.langLabels = langKey;
    values.forEach((value) => {
      const option = el('option', '', value);
      option.value = value;
      select.appendChild(option);
    });
    const storedValue = load(storageKey[store], fallback);
    select.value = values.includes(storedValue) ? storedValue : fallback;
    select.addEventListener('change', () => {
      save(storageKey[store], select.value);
      updateOptionsSummary('transpose');
    });
    radio.addEventListener('change', () => {
      save(storageKey.transposeMode, mode);
      updateMode();
      updateOptionsSummary('transpose');
    });
    label.append(radio, text, select);
    group.appendChild(label);
    selects[mode] = select;
    radios[mode] = radio;
  }
  updateMode();
  content.appendChild(group);

  // pitch direction, applying to both modes
  const directionGroup = el('div', 'mtOptionGroup mtStriped');
  const directionRow = el('label', 'mtOption mtRow');
  const directionText = el('span');
  directionText.dataset.lang = langKeyOf(storageKey.transposeDirection);
  const direction = el('select');
  direction.id = 'mtTransposeDirection';
  direction.dataset.langLabels = langKeyOf(storageKey.transposeDirection);
  transposeDirectionValues.forEach((value) => {
    const option = el('option', '', value);
    option.value = value;
    direction.appendChild(option);
  });
  const storedDirection = load(storageKey.transposeDirection, '+');
  direction.value = transposeDirectionValues.includes(storedDirection) ? storedDirection : '+';
  direction.addEventListener('change', () => {
    save(storageKey.transposeDirection, direction.value);
    updateOptionsSummary('transpose');
  });
  directionRow.append(directionText, direction);
  directionGroup.appendChild(directionRow);

  // directive in the pgHead, naming the key transposed to and the original one
  const directiveRow = el('label', 'mtOption mtRow');
  const directiveText = el('span');
  directiveText.dataset.lang = 'meiToolboxTransposeAddDirective';
  const directive = el('input');
  directive.type = 'checkbox';
  directive.id = 'mtTransposeDirective';
  directive.checked = load(storageKey.transposeDirective, 'false') === 'true';
  directive.addEventListener('change', () => save(storageKey.transposeDirective, directive.checked));
  directiveRow.append(directiveText, directive);
  directionGroup.appendChild(directiveRow);
  content.appendChild(directionGroup);

  content.appendChild(
    actions([
      { lang: 'meiToolboxTransposeReset', action: () => runTranspose(true) },
      { lang: 'transposeButton', action: () => runTranspose(false) },
    ])
  );
} // buildTransposeOptions()

/**
 * The Expand tab: the expansion to expand with, the order of its parts, whether the
 * notation alone or the encoding too is expanded, and the buttons. What the select
 * and the order show is filled in by refreshExpandOptions().
 */
function buildExpandOptions(content, p) {
  const info = el('div', 'mtMethodNote');
  info.dataset.lang = 'meiToolboxExpandInfo';
  content.appendChild(info);

  const group = el('div', 'mtOptionGroup mtStriped');
  const row = el('label', 'mtOption mtRow');
  const text = el('span');
  text.dataset.lang = 'meiToolboxExpandSelect';
  p.select = el('select');
  p.select.id = 'mtExpandSelect';
  p.select.addEventListener('change', refreshExpandOptions);
  row.append(text, p.select);
  p.order = el('div', 'mtOption mtExpandOrder');
  group.append(row, p.order);
  content.appendChild(group);

  p.note = el('div', 'mtMethodNote');
  content.appendChild(p.note);

  // what is expanded: the notation alone, or the encoding too
  const stored = load(storageKey.expandTarget, 'notation');
  const targets = el('div', 'mtOptionGroup');
  for (const [target, langKey] of Object.entries(expandTargets)) {
    const label = el('label', 'mtOption mtChoice');
    const radio = el('input');
    radio.type = 'radio';
    radio.name = 'mtExpandTarget';
    radio.value = target;
    radio.checked = target === (stored in expandTargets ? stored : 'notation');
    radio.addEventListener('change', () => {
      save(storageKey.expandTarget, target);
      updateCleanups();
      updateOptionsSummary('expand');
    });
    const name = el('span');
    name.dataset.lang = langKey;
    label.append(radio, name);
    targets.appendChild(label);
  }
  content.appendChild(targets);

  // what is tidied in the expanded encoding (expansion-cleanup.js)
  const { body } = methodBlock(content, 'meiToolboxExpandCleanup');
  const cleanupGroup = el('div', 'mtOptionGroup mtStriped');
  p.cleanups = {};
  for (const name of expandCleanups) {
    const key = storageKey[expandCleanupKey(name)];
    const label = el('label', 'mtOption mtRow');
    const labelText = el('span');
    labelText.dataset.lang = langKeyOf(key);
    const checkbox = el('input');
    checkbox.type = 'checkbox';
    checkbox.id = 'mtExpand-' + name;
    checkbox.checked = load(key, 'true') === 'true';
    checkbox.addEventListener('change', () => save(key, checkbox.checked));
    label.append(labelText, checkbox);
    cleanupGroup.appendChild(label);
    p.cleanups[name] = checkbox;
  }
  body.appendChild(cleanupGroup);
  // they apply to the encoding only: Verovio draws an expanded notation as it copies it
  const updateCleanups = () => {
    const off = expandTarget() !== 'encoding';
    Object.values(p.cleanups).forEach((checkbox) => {
      checkbox.disabled = off;
      checkbox.parentElement.classList.toggle('disabled', off);
    });
  };
  updateCleanups();

  const buttons = actions([
    { lang: 'meiToolboxExpandAdd', action: () => runAddExpansion() },
    { lang: 'meiToolboxExpandReset', action: () => runExpand(true) },
    { lang: 'meiToolboxExpandButton', action: () => runExpand(false) },
  ]);
  [p.addButton, p.resetButton, p.expandButton] = buttons.querySelectorAll('button');
  content.appendChild(buttons);
  p.lastAction = () => runExpand(false);
} // buildExpandOptions()

/**
 * The Lyrics tab: a text field for the lyrics of one verse of a staff, in the
 * plain-text syntax of lyrics.parseLyricsText(). Where the text belongs is said by
 * the scope line: it is set from the selection in the notation with a button, and
 * stays until it is set again, whatever is selected meanwhile. Text field and
 * encoding are compared whenever one of them changes (refreshLyrics()), and the
 * result list shows what Apply would write.
 */
function buildLyricsOptions(content, p) {
  p.keepOptions = true; // the text is what the results are about: it stays in view
  p.liveResults = true; // the list follows text and encoding, there is nothing to drop

  // where the text belongs
  const place = el('div', 'mtLyricsPlace');
  p.scope = el('div', 'mtScope mtLyricsScope');
  p.scope.id = 'mtLyricsScope';
  p.scope.addEventListener('click', () => {
    if (lyricsScope.startId && utils.setCursorToId(cm, lyricsScope.startId)) cm.focus();
  });
  const setStart = el('button', 'btn');
  setStart.id = 'mtLyricsSetStart';
  setStart.dataset.lang = 'meiToolboxLyricsSetStart';
  setStart.addEventListener('click', () => setLyricsStart());

  const verseRow = el('label', 'mtOption mtRow');
  const verseText = el('span');
  verseText.dataset.lang = 'meiToolboxLyricsVerse';
  p.verse = el('input', 'mtNumber');
  p.verse.id = 'mtLyricsVerse';
  p.verse.type = 'number';
  p.verse.min = '1';
  p.verse.step = '1';
  p.verse.value = '1';
  p.verse.addEventListener('change', () => {
    if (!/^[1-9]\d*$/.test(p.verse.value)) p.verse.value = '1';
    // the selection goes along to another verse (the event also comes for the verse that is shown)
    refreshLyrics('option', null, p.verse.value !== lyricsScope.verse);
  });
  verseRow.append(verseText, p.verse);

  const slurRow = el('label', 'mtOption mtRow');
  const slurText = el('span');
  slurText.dataset.lang = 'meiToolboxLyricsPerSlur';
  p.perSlur = el('input');
  p.perSlur.id = 'mtLyricsPerSlur';
  p.perSlur.type = 'checkbox';
  p.perSlur.checked = load(storageKey.lyricsPerSlur, 'true') === 'true';
  p.perSlur.addEventListener('change', () => {
    save(storageKey.lyricsPerSlur, p.perSlur.checked);
    lyricsScope.slurOff = false; // the user's own choice from here on
    // switched on over syllables under slurs: that is meant, and remembered for this encoding
    keepLyricsSlurOn(p.perSlur.checked && lyricsUnderSlur() > 0);
    // The notes are counted differently now. The text stays as it is, also where it was in sync:
    // the option says how it is laid under the notes, so the same text may ask for other syllables
    // on other notes, and Apply is there to write them. ("Reload from encoding" shows the lyrics
    // as the option reads them.)
    refreshLyrics('text');
  });
  slurRow.append(slurText, p.perSlur);
  // one row where the toolbox is wide, wrapping where it is narrow
  place.append(p.scope, setStart, verseRow, slurRow);
  content.appendChild(place);

  p.text = el('textarea', 'mtLyricsText');
  p.text.id = 'mtLyricsText';
  p.text.rows = 8;
  p.text.spellcheck = false;
  p.text.dataset.langPlaceholder = 'meiToolboxLyricsPlaceholder';
  p.text.dataset.langTitle = 'meiToolboxLyricsInfo'; // the syntax; the list says it, too, until a start note is set
  let textTimeout = null;
  p.text.addEventListener('input', () => {
    if (lyricsScope.applying) return; // the tab's own edit after an Apply or by Hyphenate, compared there
    updateLyricsHyphenate();
    clearTimeout(textTimeout);
    textTimeout = setTimeout(() => refreshLyrics('text'), 200);
    showLyricsSelection(); // the marked syllables have moved with the text
    caretMoved(true);
  });
  // The editor and the notation have keyboard shortcuts of their own. The field has one: Enter
  // with Ctrl (Cmd on the Mac) is a click on Apply, so that the text need not be left to write it.
  p.text.addEventListener('keydown', (ev) => {
    ev.stopPropagation();
    if (ev.key !== 'Enter' || !isCtrlOrCmd(ev) || ev.shiftKey || ev.altKey || ev.isComposing) return;
    ev.preventDefault(); // no line break
    // the comparison follows typing with a delay: Apply must know the text as it is now
    if (p.text.value !== lyricsScope.fieldText) {
      clearTimeout(textTimeout);
      refreshLyrics('text');
    }
    if (!p.apply.disabled) applyLyricsText();
  });
  // A text field cannot mark a part of its text without selecting it, and shows no selection
  // while the focus is elsewhere. So the field is see-through and lies on a layer that repeats
  // its text, line for line, and marks the syllables of the selected notes
  // (showLyricsSelection()); the layer is never touched or read by anything else.
  const field = el('div', 'mtLyricsField');
  p.backdrop = el('div', 'mtLyricsBackdrop');
  p.backdrop.setAttribute('aria-hidden', 'true');
  field.append(p.backdrop, p.text);
  content.appendChild(field);
  p.text.addEventListener('scroll', () => (p.backdrop.scrollTop = p.text.scrollTop));
  new ResizeObserver(() => fitLyricsBackdrop()).observe(p.text);
  // The syllable the caret is in is shown in the notation and in the encoding, once the caret
  // rests. Only a caret that has moved counts (or a click into the field, or typing): a change of
  // selection elsewhere in the document, as by a click on the notation, is no reason to take the
  // selection back to where the caret stands.
  let caretTimeout = null;
  const caretMoved = (anyway = false) => {
    const at = p.text.selectionStart + ':' + p.text.selectionEnd;
    if (!anyway && at === lyricsScope.caret) return;
    lyricsScope.caret = at;
    clearTimeout(caretTimeout);
    caretTimeout = setTimeout(selectLyricsNotes, 150);
  };
  p.text.addEventListener('mouseup', () => caretMoved(true));
  p.text.addEventListener('keyup', () => caretMoved());
  p.text.addEventListener('select', () => caretMoved());
  document.addEventListener('selectionchange', () => {
    if (document.activeElement === p.text) caretMoved();
  });

  const buttons = actions([{ lang: 'meiToolboxLyricsApplyButton', action: () => applyLyricsText() }]);
  p.apply = buttons.querySelector('button');
  p.apply.id = 'mtLyricsApply';
  p.apply.appendChild(el('span', 'keyShortCut cmdKey', '\u21B5')); // Ctrl/Cmd + Enter in the text field
  // Dividing the words into syllables comes before applying them: a language and a button. The
  // labels of the languages are in the order of hyphenation.languages, after "no language" and
  // "Detect language".
  p.language = el('select', 'mtLyricsLanguage');
  p.language.id = 'mtLyricsLanguage';
  p.language.dataset.langLabels = 'meiToolboxLyricsLanguage';
  p.language.dataset.langTitle = 'meiToolboxLyricsLanguageInfo';
  ['', detectLanguageValue, ...Object.keys(hyphenation.languages)].forEach((code) => {
    const option = el('option', '', code);
    option.value = code;
    p.language.appendChild(option);
  });
  p.language.addEventListener('change', () => {
    save(storageKey.lyricsLanguage, p.language.value); // the user's choice, for the next time
    updateLyricsHyphenate();
  });
  p.hyphenate = el('button', 'btn mtLyricsHyphenate');
  p.hyphenate.id = 'mtLyricsHyphenate';
  p.hyphenate.dataset.lang = 'meiToolboxLyricsHyphenate';
  p.hyphenate.disabled = true;
  // the selection of the text field must outlive the click: the button does not take the focus
  p.hyphenate.addEventListener('mousedown', (ev) => ev.preventDefault());
  p.hyphenate.addEventListener('click', () => hyphenateLyricsText());
  buttons.prepend(p.language, p.hyphenate);
  // only there while the text field differs from the encoding
  p.reload = el('button', 'btn');
  p.reload.id = 'mtLyricsReload';
  p.reload.dataset.lang = 'meiToolboxLyricsReload';
  p.reload.addEventListener('click', () => reloadLyrics());
  // how text and encoding stand to each other, and the count of syllables and notes
  p.lyricsState = el('span', 'mtLyricsState');
  p.lyricsState.id = 'mtLyricsState';
  p.lyricsCount = el('span', 'mtLyricsCount');
  p.lyricsCount.id = 'mtLyricsCount';
  buttons.append(p.reload, p.lyricsState, p.lyricsCount); // beside the buttons, to save a line
  content.appendChild(buttons);

  // staff, layer, verse, and the notes the text begins and ends at
  p.showScope = () => {
    p.scope.classList.toggle('mtScopeSelection', !!lyricsScope.startId);
    if (!lyricsScope.startId) {
      p.scope.textContent = t('meiToolboxLyricsNoStart', 'No start note yet.');
      return;
    }
    const start = lyrics.findHost(v.xmlDoc, lyricsScope.startId);
    if (!start) {
      p.scope.innerHTML = esc(
        t('meiToolboxLyricsStartLost', 'The start note {id} is no longer in the encoding.')
      ).replace('{id}', () => '<code>#' + esc(lyricsScope.startId) + '</code>');
      return;
    }
    const noteHtml = (host) =>
      esc(t('meiToolboxLyricsMeasure', 'm. {n}').replace('{n}', host.closest('measure')?.getAttribute('n') || '?')) +
      idHtml(host);
    const staffN = start.closest('staff')?.getAttribute('n') || '';
    let label = '';
    for (const def of v.xmlDoc.querySelectorAll('staffDef[n="' + staffN + '"]')) {
      const child = Array.from(def.children).find((c) => c.localName === 'label');
      label = (child?.textContent || def.getAttribute('label') || '').replace(/\s+/g, ' ').trim();
      if (label) break;
    }
    const end = lyricsScope.endId ? lyrics.findHost(v.xmlDoc, lyricsScope.endId) : null;
    const parts = [
      esc(t('meiToolboxLyricsScopeStaff', 'Staff {n}').replace('{n}', staffN) + (label ? ' (' + label + ')' : '')),
      esc(t('meiToolboxLyricsScopeLayer', 'layer {n}').replace('{n}', start.closest('layer')?.getAttribute('n') || '')),
      esc(t('meiToolboxLyricsScopeVerse', 'verse {n}').replace('{n}', p.verse.value)),
      esc(t('meiToolboxLyricsScopeFrom', 'from {note}')).replace('{note}', () => noteHtml(start)),
      end
        ? esc(t('meiToolboxLyricsScopeTo', 'to {note}')).replace('{note}', () => noteHtml(end))
        : esc(t('meiToolboxLyricsScopeToEnd', 'to the end of the staff')),
    ];
    p.scope.innerHTML = parts.join(' &middot; ');
  };

  // the lyrics may change with the encoding; the changes of an Apply are this tab's own
  let changeTimeout = null;
  cm.on('changes', () => {
    if (lyricsScope.applying || activeTab !== 'lyrics' || !meiToolboxVisible()) return;
    clearTimeout(changeTimeout);
    changeTimeout = setTimeout(() => refreshLyrics('encoding'), 400);
  });
} // buildLyricsOptions()

/**
 * Adds a titled block to the options of a tab, for options that apply to one
 * method only. Returns the block and its body, to be filled by the caller.
 * @param {Element} content options content of the tab
 * @param {string} langKey language key of the block title
 * @returns {{block: Element, body: Element}}
 */
function methodBlock(content, langKey) {
  const block = el('div', 'mtMethod');
  const title = el('div', 'mtMethodTitle');
  title.dataset.lang = langKey;
  const body = el('div', 'mtMethodBody');
  block.append(title, body);
  content.appendChild(block);
  return { block, body };
} // methodBlock()

/**
 * Shows the configured attribute order on an example element, so that the effect of
 * a pattern can be seen before reformatting.
 * @returns {string} html
 */
function attributeOrderPreview() {
  const example = {
    'xml:id': 'note-1',
    dots: '1',
    dur: '4',
    label: 'motto',
    n: '3',
    oct: '4',
    pname: 'c',
    'stem.dir': 'up',
    type: 'ed',
  };
  const order = dutils.parseAttributeOrder(attributeOrderPattern());
  const names = Object.keys(example);
  const doc = document.implementation.createDocument(null, 'note', null);
  names.forEach((name) => doc.documentElement.setAttribute(name, example[name]));
  dutils.sortNodeAttributes(doc.documentElement, order);
  const sorted = Array.from(doc.documentElement.attributes).map((a) => a.name + '="' + esc(example[a.name]) + '"');
  return '<code>&lt;note ' + sorted.join(' ') + '/&gt;</code>';
} // attributeOrderPreview()

/**
 * Scope line (entire encoding or editor selection) for tabs acting on a selection;
 * keeps itself up to date and is shown with the action buttons.
 * @param {Object} p pane
 * @returns {Element}
 */
function scopeInfo(p) {
  const scope = el('div', 'mtScope');
  p.updateScope = () => {
    if (cm.somethingSelected()) {
      scope.textContent = t('convertScopeSelection', 'Scope: selection, lines {from}-{to}')
        .replace('{from}', cm.getCursor('from').line + 1)
        .replace('{to}', cm.getCursor('to').line + 1);
      scope.classList.add('mtScopeSelection');
    } else {
      scope.textContent = t('convertScopeAll', 'Scope: entire encoding');
      scope.classList.remove('mtScopeSelection');
    }
  };
  p.updateScope();
  cm.on('cursorActivity', p.updateScope);
  return scope;
} // scopeInfo()

/**
 * Row of action buttons; buttons without action are disabled (not yet implemented).
 * A button with `command` also shows the keyboard shortcut that command is bound to
 * in the keymap, so the shortcut is stated where the action is offered.
 * @param {Array<{lang: string, action?: Function, command?: string}>} buttons
 * @param {string} className
 * @returns {Element}
 */
function actions(buttons, className = 'mtActions') {
  const div = el('div', className);
  for (const b of buttons) {
    const button = el('button', 'btn');
    button.dataset.lang = b.lang;
    if (b.action) {
      button.dataset.enabled = 'true';
      button.addEventListener('click', b.action);
    } else {
      button.disabled = true;
    }
    const shortcut = b.command && shortcutHtml(b.command);
    if (shortcut) button.appendChild(shortcut);
    div.appendChild(button);
  }
  return div;
} // actions()

/**
 * The keyboard shortcut of a command as the menu bar writes it, so that
 * addModifyerKeys() renders it with the same symbols. Returns null when the command
 * has no shortcut, so that nothing has to be kept in sync with the keymap by hand.
 * @param {string} commandName name of a method of `cmd`, e.g. 'addIds'
 * @returns {Element|null}
 */
function shortcutHtml(commandName) {
  const shortcut = shortcutForCommand(commandName);
  if (!shortcut) return null;
  const span = el('span', ['keyShortCut', ...shortcut.classes].join(' '), shortcut.key);
  return span;
} // shortcutHtml()

// ############################################################################
// internal helpers
// ############################################################################

/**
 * Sets the title of the run of a pane
 * @param {Object} p pane
 * @param {string|Function} title (html), or a function that returns it, which is
 * called again when the language changes
 */
function setTitle(p, title) {
  p.titleText = typeof title === 'function' ? title : null;
  p.title.innerHTML = p.titleText ? p.titleText() : title;
} // setTitle()

function selectTab(tab) {
  if (!panes[tab]) return;
  activeTab = tab;
  panel.querySelectorAll('.mtTab').forEach((b) => b.classList.toggle('active', b.dataset.tab === tab));
  tabs.forEach((tb) => panes[tb].pane.classList.toggle('active', tb === tab));
  if (tab === 'expand') refreshExpandOptions();
  hideAllOverflowContents(); // the tab may have been chosen from the overflow menu
  if (tab === 'lyrics') refreshLyrics('tab'); // the encoding may have changed meanwhile
  adjustTabOverflow(); // the active tab stays in the row, and is bold, thereby wider
} // selectTab()

function clearResults(p) {
  p.list.innerHTML = '';
  p.total = 0;
  p.shown = 0;
  p.fixable = 0;
  p.fixed = 0;
} // clearResults()

function showPlaceholder(p) {
  const div = el('div', 'validation-item mtInfo');
  div.dataset.lang = 'meiToolboxNoResults';
  div.textContent = t('meiToolboxNoResults');
  p.list.appendChild(div);
  updateCounts(p);
} // showPlaceholder()

// adds entries in time slices to keep the GUI responsive for long lists
function addEntriesSliced(tab, entries, onDone) {
  let i = 0;
  const addSlice = () => {
    const t0 = performance.now();
    while (i < entries.length && performance.now() - t0 < BUDGET_MS) addEntry(entries[i++], tab);
    if (i < entries.length && !v.toolboxAbort) setTimeout(addSlice, 0);
    else onDone();
  };
  addSlice();
} // addEntriesSliced()

// result entries of the attribute conversion: unconverted attributes first, then conversions
function conversionEntries(result, test) {
  const idOf = (el) => el.getAttribute('xml:id') || '';
  const inDocumentOrder = (a, b) => (a.compareDocumentPosition(b) & Node.DOCUMENT_POSITION_FOLLOWING ? -1 : 1);
  const entries = [];
  result.warnings
    .sort((a, b) => inDocumentOrder(a.element, b.element))
    .forEach((w) =>
      entries.push({
        xmlId: idOf(w.element),
        className: 'mtWarning',
        html: '&#9888; <b>' + w.element.localName + '</b>' + idHtml(w.element) + ': ' + esc(w.message),
      })
    );
  result.changes
    .sort((a, b) => inDocumentOrder(a.sources[0].element, b.sources[0].element))
    .forEach((c) => {
      // in test mode, new elements are not in the editor: jump to the element carrying the attribute
      const target = (!test && c.targets.find((tg) => idOf(tg))) || c.sources.find((s) => idOf(s.element))?.element;
      entries.push({
        xmlId: target ? idOf(target) : '',
        html:
          c.sources
            .map((s) => '<b>' + s.element.localName + '</b>' + idHtml(s.element) + ' ' + esc(s.attributes))
            .join(', ') +
          ' &rarr; ' +
          c.targets.map((tg) => '<b>&lt;' + tg.localName + '&gt;</b>' + (test ? '' : idHtml(tg))).join(', '),
      });
    });
  return entries;
} // conversionEntries()

// result entries of the reverse conversion: unconverted elements first, then conversions
function reverseConversionEntries(result, test) {
  const idOf = (el) => el.getAttribute('xml:id') || '';
  const inDocumentOrder = (a, b) => (a.compareDocumentPosition(b) & Node.DOCUMENT_POSITION_FOLLOWING ? -1 : 1);
  const entries = [];
  result.warnings
    .sort((a, b) => inDocumentOrder(a.element, b.element))
    .forEach((w) =>
      entries.push({
        xmlId: idOf(w.element) || idOf(w.element.closest('[*|id]') || w.element),
        className: 'mtWarning',
        html: '&#9888; <b>&lt;' + w.element.localName + '&gt;</b>' + idHtml(w.element) + ': ' + esc(w.message),
      })
    );
  result.changes
    .sort((a, b) => inDocumentOrder(a.targets[0].element, b.targets[0].element))
    .forEach((c) => {
      // in test mode, the elements are still in the editor; otherwise jump to the element receiving the attribute
      const target =
        (test && c.removed.map((r) => r.element).find((el) => idOf(el))) ||
        c.targets.find((tg) => idOf(tg.element))?.element;
      entries.push({
        xmlId: target ? idOf(target) : '',
        html:
          c.removed.map((r) => '<b>&lt;' + r.element.localName + '&gt;</b>' + idHtml(r.element)).join(', ') +
          ' &rarr; ' +
          c.targets
            .map((tg) => '<b>' + tg.element.localName + '</b>' + idHtml(tg.element) + ' ' + esc(tg.attributes))
            .join(', '),
      });
    });
  return entries;
} // reverseConversionEntries()

function shownEntries(p) {
  return Array.from(p.list.querySelectorAll('.mtEntry')).filter((div) => div.style.display !== 'none');
}

function applyFilter(p) {
  p.filterText = p.filter.value.trim().toLowerCase();
  p.shown = 0;
  p.list.querySelectorAll('.mtEntry').forEach((div) => {
    const match = !p.filterText || div.textContent.toLowerCase().includes(p.filterText);
    div.style.display = match ? '' : 'none';
    div.classList.toggle('odd', match && p.shown % 2 === 1);
    if (match) p.shown++;
  });
  if (p.tab === 'validate') stripeValidation(p);
  updateCounts(p);
} // applyFilter()

// updates the counter and the Fix/Ignore buttons of the result header
function updateCounts(p) {
  const filtered = !!p.filterText;
  let text = filtered ? p.shown + ' / ' + p.total : p.total > 0 ? String(p.total) : '';
  if (p.fixed > 0) text += ' · ' + p.fixed + ' ✓';
  p.count.textContent = text;
  const openFixes = p.fixable > 0 ? shownEntries(p).filter((d) => d.querySelector('button.fix:not(:disabled)')) : [];
  p.fixAll.style.display = p.fixable > 0 ? '' : 'none';
  p.ignoreAll.style.display = p.fixable > 0 ? '' : 'none';
  p.fixAll.disabled = openFixes.length === 0 || running;
  p.ignoreAll.disabled = openFixes.length === 0 || running;
  p.fixAll.textContent = filtered
    ? t('codeCheckerFixShown', 'Fix {n} shown').replace('{n}', openFixes.length)
    : t('codeCheckerFixAll', 'Fix all');
  p.ignoreAll.textContent = filtered
    ? t('codeCheckerIgnoreShown', 'Ignore {n} shown').replace('{n}', openFixes.length)
    : t('codeCheckerIgnoreAll', 'Ignore all');
} // updateCounts()

/**
 * Applies the fixes of all shown (not filtered, not ignored) entries in time
 * slices, each as one CodeMirror operation. Editor change handling is blocked
 * while fixing and run once at the end.
 */
function fixAllShown(p) {
  const buttons = shownEntries(p)
    .map((d) => d.querySelector('button.fix'))
    .filter((b) => b && !b.disabled);
  if (buttons.length === 0) return;
  let i = 0;
  running = true;
  runTab = p.tab;
  p.fixingAll = true;
  v.toolboxAbort = false;
  p.stop.disabled = false;
  p.pane.classList.add('running');
  updateCounts(p);
  cm.blockChanges = true;
  const applyFixes = () => {
    try {
      cm.operation(() => {
        const t0 = performance.now();
        while (i < buttons.length) {
          buttons[i++].applyFix();
          if (performance.now() - t0 > BUDGET_MS) break;
        }
        v.allowCursorActivity = false; // fix callbacks re-enable it; keep it off until done
      });
    } catch (err) {
      console.error('Fix all: error applying fix ' + i + ':', err);
      i = buttons.length;
    }
    if (i < buttons.length && !v.toolboxAbort) {
      setTimeout(applyFixes, 0);
    } else {
      cm.blockChanges = false;
      v.allowCursorActivity = true;
      running = false;
      p.fixingAll = false;
      p.pane.classList.remove('running');
      updateCounts(p);
      handleEditorChanges();
    }
  };
  setTimeout(applyFixes, 0);
} // fixAllShown()

// marks results of other tabs (and of finished runs) as outdated when the encoding changes
function onEditorChanges() {
  for (const tab of tabs) {
    const p = panes[tab];
    if (!p.hasResults || tab === ownChangeTab || (running && tab === runTab)) continue;
    p.pane.classList.add('stale');
  }
  scheduleExpandRefresh();
} // onEditorChanges()

// one-line description of the options, shown when the options are folded away
function updateOptionsSummary(tab) {
  const p = panes[tab];
  let text = '';
  switch (tab) {
    case 'validate': {
      const on = (id) => document.getElementById(id)?.checked;
      const parts = [];
      if (on('schemaValidate')) {
        parts.push(
          t('schemaValidation', 'Schema validation') + ' (' + document.getElementById('validatorEngine')?.value + ')'
        );
      }
      if (on('schematronValidate')) parts.push(t('schematronValidation', 'Schematron validation'));
      if (parts.length === 0) parts.push(t('meiToolboxValidateNothing', 'Validation switched off'));
      parts.push(t(on('autoValidate') ? 'meiToolboxValidateAutomatic' : 'meiToolboxValidateOnDemand'));
      text = parts.join(' \u00b7 ');
      break;
    }
    case 'check': {
      const type = p.content.querySelector('input[name="mtCheckType"]:checked')?.value;
      text = type ? t(checkTypes[type]) : '';
      break;
    }
    case 'convert':
      text = t('meiToolboxGroupsSelected', '{n} of {total} attribute groups')
        .replace('{n}', selectedGroups().length)
        .replace('{total}', conversionGroups.length);
      break;
    case 'renumber':
      text = t('renumberMeasuresStartNumber', 'Start number') + ': ' + renumberOptions().startNumber;
      break;
    case 'ids': {
      const mode = p.content.querySelector('input[name="mtIdMode"]:checked')?.value;
      text = mode ? t(idModes[mode]) : '';
      const style = document.getElementById('mtIdStyle');
      if (mode !== 'remove' && style) text += ' \u00b7 ' + style.value;
      break;
    }
    case 'facsimile':
      text = t('meiToolboxFacsimileInfo', '');
      break;
    case 'transpose':
      text = transposeSummary();
      break;
    case 'expand': {
      const option = p.select?.selectedOptions[0];
      text =
        (option ? option.textContent.replace(/^[\u2502 ]+/, '') + ' \u00b7 ' : '') + t(expandTargets[expandTarget()]);
      break;
    }
    case 'lyrics':
      text = p.scope?.textContent || '';
      break;
    case 'reformat': {
      const preset = document.getElementById('mtAttributeOrderPreset');
      const labels = translator?.lang?.meiToolboxAttributeOrder?.labels;
      const index = preset ? Object.keys(attributeOrderPresets).indexOf(preset.value) : -1;
      text =
        t('meiToolboxAttributeOrder', 'Attribute order') +
        ': ' +
        (labels && index >= 0 ? labels[index] : attributeOrderPattern() || '\u2014');
      break;
    }
  }
  p.summaryText.textContent = text;
} // updateOptionsSummary()

function selectedGroups() {
  return Array.from(panes.convert.content.querySelectorAll('input[name="mtConvertGroup"]:checked')).map((c) => c.value);
}

/**
 * The Verovio transpose option built from the Transpose tab: the pitch direction
 * followed by the key or the interval of the mode chosen, e.g. '+c' or '-P5'.
 * @returns {string}
 */
function transposeOption() {
  const mode = transposeMode();
  return (document.getElementById('mtTransposeDirection')?.value ?? '') + (transposeSelect(mode)?.value || '');
}

// what the Transpose tab is set to, in words: the key or interval, and the direction
function transposeSummary() {
  const label = (select) => select?.selectedOptions[0]?.textContent || '';
  return [label(transposeSelect(transposeMode())), label(document.getElementById('mtTransposeDirection'))]
    .filter(Boolean)
    .join(' \u00b7 ');
}

/**
 * The text of the transposition directive: the key the notation is transposed to and
 * the key of the encoding, both named as the Transpose tab names them. Where the mode
 * of the encoding is known, only that half of a label such as 'C major / A minor' is
 * used. When the key cannot be told (an unreadable key signature, or an interval
 * leading beyond the fifteen keys), it states what was transposed by instead.
 * @returns {string}
 */
function directiveText() {
  const labels = translator?.lang?.transposeKey?.labels;
  const original = encodingKeyFifths();
  const target = targetKeyFifths(original);
  // every label names the major key and its relative minor, separated by a slash;
  // transposing keeps the mode, so the same half of the label applies to both keys
  const mode = encodingKeyMode();
  const half = mode === 'major' ? 0 : mode === 'minor' ? 1 : -1;
  const keyName = (fifths) => {
    if (!labels || fifths === null || Math.abs(fifths) > 7) return '';
    const label = labels[7 - fifths];
    const parts = label.split(' / ');
    return half >= 0 && parts.length === 2 ? parts[half] : label;
  };
  if (!keyName(original) || !keyName(target)) {
    return t('meiToolboxTransposeDirectiveUnknown', 'Transposed: {what}').replace('{what}', transposeSummary());
  }
  return t('meiToolboxTransposeDirectiveText', 'Transposed to {new}\noriginal: {original}')
    .replace('{new}', keyName(target))
    .replace('{original}', keyName(original));
} // directiveText()

/**
 * Whether the encoding is in a major or a minor key: what it says itself (@key.mode up
 * to MEI 4.0.1, keySig@mode from MEI 5.0), or else what the music shows. The two keys a
 * key signature stands for have different tonics, so the note the music ends on tells
 * them apart: the lowest note of the last measure, which is the bass of the final
 * chord. Anything else leaves the mode open, and both keys are named.
 * @returns {string} 'major', 'minor' or '' when it cannot be told
 */
function encodingKeyMode() {
  const stated = openingKeyElement(
    (element) => element.hasAttribute('key.mode') || !!childKeySig(element)?.hasAttribute('mode')
  );
  const mode = stated ? (stated.getAttribute('key.mode') ?? childKeySig(stated)?.getAttribute('mode')) : '';
  if (mode === 'major' || mode === 'minor') return mode;

  const fifths = encodingKeyFifths();
  if (fifths === null) return '';
  const finalNote = lowestNoteOfLastMeasure();
  if (!finalNote) return '';
  // the tonics on the line of fifths: the major one where the key signature stands,
  // the minor one three fifths further (C major 0 and A minor 3, G major 1 and E minor 4)
  const letterAt = (f) => 'fcgdaeb'[(((f + 1) % 7) + 7) % 7];
  const pname = finalNote.getAttribute('pname');
  if (pname === letterAt(fifths)) return 'major';
  if (pname === letterAt(fifths + 3)) return 'minor';
  return '';
} // encodingKeyMode()

/**
 * The lowest note of the last measure of the score, by written pitch: deep enough to
 * be the bass of the final chord, and read without accidentals, which the two tonics
 * of a key signature do not need to be told apart (their note names already differ).
 * @returns {Element|null}
 */
function lowestNoteOfLastMeasure() {
  const measures = v.xmlDoc?.querySelectorAll('measure');
  const notes = measures?.length ? Array.from(measures[measures.length - 1].querySelectorAll('note')) : [];
  const height = (note) => parseInt(note.getAttribute('oct'), 10) * 7 + 'cdefgab'.indexOf(note.getAttribute('pname'));
  return notes
    .filter((note) => note.getAttribute('pname') && Number.isFinite(height(note)))
    .reduce((lowest, note) => (!lowest || height(note) < height(lowest) ? note : lowest), null);
} // lowestNoteOfLastMeasure()

/**
 * The key the notation is transposed to, on the line of fifths: the key chosen, or the
 * key of the encoding moved by the interval chosen (downwards for a falling interval).
 * @param {number|null} original fifths of the key of the encoding
 * @returns {number|null} null when it cannot be told
 */
function targetKeyFifths(original) {
  if (transposeMode() === 'key') return transposeKeyFifths(transposeSelect('key')?.value);
  const fifths = intervalFifths(transposeSelect('interval')?.value);
  if (fifths === null || original === null) return null;
  // 'closest' (an empty direction) transposes upwards, as a Verovio interval without a sign does
  return original + (document.getElementById('mtTransposeDirection')?.value === '-' ? -fifths : fifths);
} // targetKeyFifths()

/**
 * Where an interval moves the key signature on the line of fifths when the music is
 * transposed up by it: 'P5' → 1 (a sharp more), 'm3' → -3. Unison, fourth, fifth and
 * octave are perfectable (P), the other degrees major or minor.
 * @param {string} name interval as the Verovio transpose option writes it, e.g. 'M2'
 * @returns {number|null} null when the name cannot be read
 */
function intervalFifths(name) {
  const match = /^([PMmAd])(\d+)$/.exec(name || '');
  if (!match) return null;
  const [, quality, number] = match;
  const degree = (parseInt(number, 10) - 1) % 7;
  const perfectable = [0, 3, 4].includes(degree);
  if (perfectable === 'Mm'.includes(quality)) return null; // M/m only on the others, P only here
  return fifthsOfDegree[degree] + fifthsOfQuality[quality] - (!perfectable && quality === 'd' ? 7 : 0);
} // intervalFifths()

/**
 * The key signature the score opens with, on the line of fifths (2 for '2s', -3 for
 * '3f'). It is read from the scoreDef the score opens with and from nowhere else in the
 * document: a later movement or variation may well stand in another key. An empty
 * keySig element, and a score that states no key signature at all, mean none.
 * @returns {number|null} null when the key signature cannot be read ('mixed')
 */
function encodingKeyFifths() {
  const holder = openingKeyElement(
    (element) => element.hasAttribute('key.sig') || element.hasAttribute('keysig') || !!childKeySig(element)
  );
  if (!holder) return 0;
  // '@key.sig' up to MEI 4.0.1, '@keysig' from MEI 5.0, '@sig' on the keySig element of either
  const sig =
    holder.getAttribute('key.sig') ?? holder.getAttribute('keysig') ?? childKeySig(holder).getAttribute('sig') ?? '0';
  if (sig === '0') return 0;
  const match = /^(\d+)([fs])$/.exec(sig);
  return match ? parseInt(match[1], 10) * (match[2] === 's' ? 1 : -1) : null;
} // encodingKeyFifths()

/**
 * The first element of the opening scoreDef — the scoreDef itself or a staffDef within
 * it — that the test accepts: that is where a score states the key it begins in.
 * @param {Function} test
 * @returns {Element|null}
 */
function openingKeyElement(test) {
  const scoreDef = v.xmlDoc?.querySelector('score > scoreDef') || v.xmlDoc?.querySelector('scoreDef');
  if (!scoreDef) return null;
  return [scoreDef, ...scoreDef.querySelectorAll('staffDef')].find(test) || null;
} // openingKeyElement()

function childKeySig(element) {
  return Array.from(element.children).find((c) => c.localName === 'keySig');
} // childKeySig()

function transposeMode() {
  return panes.transpose?.content.querySelector('input[name="mtTransposeMode"]:checked')?.value || 'key';
}

function transposeSelect(mode) {
  return document.getElementById('mtTranspose-' + mode);
}

function renumberOptions() {
  const value = (id) => document.getElementById('mtRenumber-' + id);
  return {
    startNumber: parseInt(document.getElementById('mtRenumberStartNumber').value, 10) || 0,
    continueAcrossIncompleteMeasures: value('continueAcrossIncompleteMeasures').checked,
    suffixAtMeasures: value('suffixAtMeasures').value,
    continueAcrossEndings: value('continueAcrossEndings').checked,
    suffixAtEndings: value('suffixAtEndings').value,
    restartAtMdiv: value('restartAtMdiv').checked,
  };
} // renumberOptions()

// sets texts, titles, placeholders and select labels of elements with data-lang* attributes
function applyTexts() {
  if (!panel) return;
  const lang = translator?.lang || {};
  panel.querySelectorAll('[data-lang]').forEach((elm) => {
    const item = lang[elm.dataset.lang];
    if (!item) return;
    if ('text' in item) {
      // optionally show a trailing '(...)' as detail, e.g. 'Ties (@tie)'
      // a keyboard shortcut shown inside a translated element survives the new text
      const shortcut = elm.querySelector(':scope > .keyShortCut');
      const m = elm.dataset.split && item.text.match(/^(.*?)\s*[(（](.*)[)）]\s*$/);
      if (m) {
        elm.textContent = m[1];
        const detail = el('span', 'mtDetail mtDetail-' + elm.dataset.split, m[2]);
        elm.appendChild(detail);
      } else {
        elm.textContent = item.text;
      }
      if (shortcut) elm.appendChild(shortcut);
    }
    if ('description' in item) elm.title = item.description;
  });
  panel.querySelectorAll('[data-lang-placeholder]').forEach((elm) => {
    elm.placeholder = lang[elm.dataset.langPlaceholder]?.text || '';
  });
  panel.querySelectorAll('[data-lang-title]').forEach((elm) => {
    elm.title = lang[elm.dataset.langTitle]?.text || '';
  });
  panel.querySelectorAll('select[data-lang-labels]').forEach((select) => {
    const labels = lang[select.dataset.langLabels]?.labels;
    if (labels) select.querySelectorAll('option').forEach((o, i) => i < labels.length && (o.textContent = labels[i]));
  });
  tabs.forEach((tab) => {
    const p = panes[tab];
    if (p.titleText) {
      // the title of a run, in the new language
      p.title.innerHTML = p.titleText();
      if (p.title.parentElement.title) p.title.parentElement.title = p.title.textContent + ' ' + p.summary.textContent;
    }
    updateOptionsSummary(tab);
    updateCounts(p);
  });
  panes.validate?.updateTitles?.();
  panes.convert?.updateScope?.();
  panes.ids?.updateScope?.();
  panes.reformat?.updatePreview?.();
  if (panes.expand?.select && activeTab === 'expand') refreshExpandOptions();
  if (panes.lyrics?.showScope) refreshLyrics('tab');
} // applyTexts()

function t(key, fallback = '') {
  return translator?.lang?.[key]?.text ?? fallback;
}

function testSuffix() {
  return ' (' + t('meiToolboxTestButton', 'Test') + ')';
}

// language key of a renumber option = its storage key without 'mf-'
function langKeyOf(key) {
  return key.replace(/^mf-/, '');
}

function el(tag, className = '', text = '') {
  const elm = document.createElement(tag);
  if (className) elm.className = className;
  if (text) elm.textContent = text;
  return elm;
}

function esc(str) {
  return String(str).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

function idHtml(elm) {
  const id = elm.getAttribute('xml:id');
  return id ? ' <code>#' + esc(id) + '</code>' : '';
}

function load(key, fallback) {
  try {
    const value = window.localStorage.getItem(key);
    return value === null ? fallback : value;
  } catch (err) {
    return fallback;
  }
}

function save(key, value) {
  try {
    window.localStorage.setItem(key, String(value));
  } catch (err) {
    // storage not available
  }
}
