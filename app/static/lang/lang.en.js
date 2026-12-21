/**
 * Language file for English
 */

import * as att from '../lib/attribute-classes.js';
import { heart } from '../css/icons.js';
import { getChangelogUrl, getDocsUrl } from '../lib/utils.js';

export const lang = {
  // Splash screen
  aboutMeiFriend: { text: 'About mei-friend ' },
  showSplashScreen: {
    text: 'Show splash screen on load',
    description: 'Show the mei-friend splash screen when the application is loaded',
  },
  splashUpdateIndicator: {
    html: `
      The following text has been updated since the last time you acknowledged the splash screen. For details, please <a href="${getChangelogUrl()}" target="_blank">consult the changelog</a>.`,
  },
  splashLastUpdated: { text: 'Text last updated on: ' },
  splashBody: {
    html: `
      <p>
        mei-friend is an editor for <a href="https://music-encoding.org" target="_blank">music encodings</a>, hosted at the
        <a href="https://mdw.ac.at" target="_blank">mdw &ndash; University of Music and Performing Arts Vienna</a>.
        Please consult our <a href="${getDocsUrl()}" target="_blank">extensive documentation</a> for
        further information.
      </p>
      <p>
        Though mei-friend is a browser-based application, your personal data (including the encoding you
        are editing and your application settings) are stored in your browser's
        <a href="https://developer.mozilla.org/en-US/docs/Web/API/Window/localStorage" target="_blank">local storage</a>
        and are not stored on our servers. To protect your GitHub access credentials, your GitHub login session
        (including your access token) is kept on the mei-friend server rather than in your browser; your browser
        holds only an opaque session identifier.
      </p>
      <p>
        Data is transmitted to GitHub only when you explicitly request it (e.g., when you log in to GitHub, load
        your encoding from or commit to a GitHub repository, or when you request a GitHub Action workflow to be
        run for you). Similarly, data is transmitted to your chosen Solid provider only when you explicitly
        request it (e.g., when you log in to Solid, or load or save stand-off annotations). To keep your access
        credentials secure, all interactions with GitHub are routed through a proxy server hosted by the
        mdw &ndash; University of Music and Performing Arts Vienna, which attaches your credentials to these
        requests from your login session. This server acts as an intermediary between your browser and GitHub,
        and does not store the content transmitted through it; as with any web server, request metadata (such as
        the names of repositories and files you access) may appear in its technical logs.
      </p>
      <p>
        We use <a href="https://matomo.org/" target="_blank">Matomo</a>
        to collect anonymous usage statistics. These include your truncated IP address (permitting geolocation on
        the country level but no further identification), your browser and operating system, where you arrived
        from (i.e., the referring website), the time and duration of your visit, and the pages you visited. This
        information is stored on the Matomo instance running on servers of the mdw &ndash; University of Music and
        Performing Arts Vienna, and is not shared with any third party.
      </p>
      <p>
        Lute tablatures are converted to MEI using
        <a href="https://bitbucket.org/bayleaf/luteconv/" target="_blank">luteconv</a> developed by Paul Overell,
        via the <a href="https://codeberg.org/mdwRepository/luteconv-webui" target="_blank">luteconv-webui service</a>
        developed by Stefan Szepe and <a href="https://luteconv.mdw.ac.at" target="_blank">hosted by the mdw</a>.
        This service creates Web-accessible copies of your encodings as part of the conversion process, but these are
        accessible only via a unique link hash value, and are periodically deleted.
      </p>
      <p>
        The Verovio toolkit is loaded from <a href="https://verovio.org" target="_blank">https://verovio.org</a>, hosted by
        <a href="https://rism.digital/" target="_blank">RISM Digital Switzerland</a>.
        This allows mei-friend to stay up-to-date with the latest toolkit version and
        to provide the choice of all supported versions through the settings panel.
        When using mei-friend, your IP address is therefore visible by RISM Digital.
      </p>
      <p>
        Finally, MIDI playback is presented using the SGM_plus sound font provided by Google Magenta, and served
        via googleapis.com. Your IP address is therefore visible to Google when initiating MIDI playback. If you
        do not wish for this to happen, please refrain from using the MIDI playback feature.
      </p>
      <p>
        mei-friend is developed by
        <a href="https://iwk.mdw.ac.at/werner-goebl" target="_blank">Werner Goebl</a> and
        <a href="https://iwk.mdw.ac.at/david-weigl" target="_blank">David M. Weigl</a> at the Department of Music
        Acoustics &ndash; Wiener Klangstil at the mdw &ndash; University of Music and Performing Arts Vienna, and
        is licensed under the
        <a href="https://spdx.org/licenses/AGPL-3.0-or-later.html" target="_blank"
          >GNU Affero General Public License v3.0</a
        >. Please consult our
        <a href="${getDocsUrl('about/')}" target="_blank">acknowledgements page</a> for further
        information about contributors and the open-source components reused within our project. We thank our
        colleagues for their contributions and guidance.
      </p>
      <p>
        Development of the mei-friend Web application is funded by the
        <a href="https://fwf.ac.at" target="_blank">Austrian Science Fund (FWF)</a> under projects
        <a href="https://iwk.mdw.ac.at/signature-sound-vienna/" target="_blank"
          >P 34664-G (Signature Sound Vienna)</a
        >,
        <a href="https://e-laute.info" target="_blank">I 6019 (E-LAUTE)</a>, and <a href="https://lets-encode.mdw.ac.at" target="_blank">PAT 2277625 (Let's\u00a0Encode!)</a>.
      </p>`,
  },
  splashGotItButtonText: { text: 'Got it!' },
  splashVersionText: { text: 'Version' },
  splashAlwaysShow: {
    text: 'Always show this splash screen',
    description: 'Always show this splash screen on application load',
  },
  splashAlwaysShowLabel: {
    text: 'Always show this splash screen',
    description: 'Always show this splash screen on application load',
  },

  // Main menu bar
  githubLoginLink: { text: 'Login' },

  month: {
    jan: 'January',
    feb: 'February',
    mar: 'March',
    apr: 'April',
    may: 'May',
    jun: 'June',
    jul: 'July',
    aug: 'August',
    sep: 'September',
    oct: 'October',
    nov: 'November',
    dec: 'December',
  },

  // FILE MENU ITEM
  fileMenuTitle: { text: 'File' },
  openMeiText: { text: 'Open file' },
  openUrlText: { text: 'Open URL' },
  openExample: {
    text: 'Public repertoire',
    description: 'Open a list of public-domain repertoire',
  },
  importMusicXml: { text: 'Import MusicXML' },
  importHumdrum: { text: 'Import Humdrum' },
  importPae: { text: 'Import PAE, ABC' },
  saveMeiText: { text: 'Save MEI' },
  saveMeiBasicText: { text: 'Save as MEI Basic' },
  saveMusicXml: { text: 'Save as MusicXML' },
  musicXmlExportFailed: { text: 'MusicXML export failed' },
  saveSvg: { text: 'Save SVG' },
  saveMidi: { text: 'Save MIDI' },
  printPreviewText: { text: 'Preview PDF' },
  generateUrlText: { text: 'Generate mei-friend URL' },

  // EDIT/CODE MENU ITEM
  editMenuTitle: { text: 'Code' },
  undoMenuText: { text: 'Undo' },
  redoMenuText: { text: 'Redo' },
  startSearchText: { text: 'Search' },
  findNextText: { text: 'Find next' },
  findPreviousText: { text: 'Find previous' },
  replaceMenuText: { text: 'Replace' },

  // search panel of the editor
  searchPanelFind: { text: 'Find' },
  searchPanelReplace: { text: 'Replace' },
  searchPanelMatchCase: { text: 'Match case' },
  searchPanelWholeWord: { text: 'Match whole word' },
  searchPanelRegex: { text: 'Use regular expression' },
  searchPanelPrevious: { text: 'Previous result (Shift+Enter)' },
  searchPanelNext: { text: 'Next result (Enter)' },
  searchPanelClose: { text: 'Close (Escape)' },
  searchPanelToggleReplace: { text: 'Show or hide replace' },
  searchPanelReplaceOne: { text: 'Replace' },
  searchPanelReplaceAll: { text: 'Replace all' },
  searchPanelNoResults: { text: 'No results' },
  searchPanelOf: { text: 'of' },
  searchPanelInvalidRegex: { text: 'Invalid expression' },

  // compare view of the editor (differences to the last commit)
  compareWithLastCommitText: { text: 'Compare with last commit' },
  githubCompareButton: { value: 'Show changes' },
  compareViewLastCommit: { text: 'Last commit' },
  compareViewCurrent: { text: 'Current encoding' },
  compareViewChanges: { text: 'Changes' },
  compareViewNoChanges: { text: 'No changes' },
  compareViewPrevious: { text: 'Previous change' },
  compareViewNext: { text: 'Next change' },
  compareViewIgnoreWhitespace: { text: 'Ignore changes of spaces and tabs (such as indentation)' },
  compareViewMaximize: { text: 'Maximise or restore the compare view' },
  compareViewClose: { text: 'Close (Escape)' },
  compareViewRevert: { text: 'Revert this change to the last commit' },
  compareViewCollapsed: { text: 'Identical text collapsed. Click to expand.' },
  compareViewNotAvailable: { text: 'This file has no version in the last commit to compare with.' },
  compareViewShowChanges: { text: 'Show changes since the last commit' },
  compareViewUnchanged: { text: 'Not available: the encoding has no changes since the last commit.' },
  compareViewNotFromGithub: { text: 'Not available: only for encodings opened from GitHub.' },

  indentSelectionText: { text: 'Indent selection' },
  reformatEncodingText: {
    text: 'Reformat via XML parser',
    description:
      'Reformats the entire encoding through the XML parser: attributes sorted (xml:id first, then alphabetically), normalized XML serialization (e.g., double quotes, empty elements as self-closing tags, character references as characters), all lines indented.',
  },
  reformatEncodingDone: { text: 'Encoding reformatted through the XML parser ({lines} lines).' },
  reformatEncodingParseError: { text: 'Cannot reformat: the encoding is not well-formed XML.' },
  surroundWithTagsText: { text: 'Surround with tags' },
  surroundWithLastTagText: { text: 'Surround with ' },
  jumpToLineText: { text: 'Jump to line' },
  toMatchingTagText: { text: 'Go to matching tag' },
  manualValidateText: { text: 'Validate' },

  // VIEW MENU ITEM
  viewMenuTitle: { text: 'View' },
  notationTop: { text: 'Notation top' },
  notationBottom: { text: 'Notation bottom' },
  notationLeft: { text: 'Notation left' },
  notationRight: { text: 'Notation right' },
  showSettingsMenuText: { text: 'Settings panel' },
  showAnnotationMenuText: { text: 'Annotations panel' },
  showFacsimileMenuText: { text: 'Facsimile panel' },
  showPlaybackControlsText: { text: 'Playback controls' },
  showMeiToolboxMenuText: { text: 'MEI toolbox' },
  facsimileTop: { text: 'Facsimile top' },
  facsimileBottom: { text: 'Facsimile bottom' },
  facsimileLeft: { text: 'Facsimile left' },
  facsimileRight: { text: 'Facsimile right' },
  meiToolboxTop: { text: 'MEI toolbox top' },
  meiToolboxBottom: { text: 'MEI toolbox bottom' },
  meiToolboxLeft: { text: 'MEI toolbox left' },
  meiToolboxRight: { text: 'MEI toolbox right' },

  // MANIPULATE MENU ITEM
  manipulateMenuTitle: { text: 'Manipulate' },
  invertPlacementText: { text: 'Invert placement' },
  betweenPlacementText: { text: 'Between placement' },
  addVerticalGroupText: { text: 'Add vertical group' },
  deleteText: { text: 'Delete element' },
  pitchChromUpText: { text: 'Pitch chromatically up' },
  pitchChromDownText: { text: 'Pitch chromatically down' },
  pitchUpDiatText: { text: 'Pitch diatonically up' },
  pitchDownDiatText: { text: 'Pitch diatonically down' },
  pitchOctaveUpText: { text: 'Pitch 1 octave up' },
  pitchOctaveDownText: { text: 'Pitch 1 octave down' },
  staffUpText: { text: 'Element 1 staff up' },
  staffDownText: { text: 'Element 1 staff down' },
  increaseDurText: { text: 'Increase duration' },
  decreaseDurText: { text: 'Decrease duration' },
  toggleDotsText: { text: 'Toggle dotting' },
  increaseHorizontalOffsetText: { text: 'Increase horizontal offset' },
  decreaseHorizontalOffsetText: { text: 'Decrease horizontal offset' },
  increaseVerticalOffsetText: { text: 'Increase vertical offset' },
  decreaseVerticalOffsetText: { text: 'Decrease vertical offset' },
  cleanAccidText: { text: 'Check @accid.ges' },
  meterConformanceText: { text: 'Check @metcon' },
  checkLinkedElementsText: { text: 'Check linked elements' },
  renumberMeasuresTestText: { text: ' Renumber measures (test)' },
  renumberMeasuresExecText: { text: ' Renumber measures (exec)' },
  convertAttributesToElementsText: {
    text: 'Convert attributes to elements',
    description:
      'Converts attributes that can also be expressed as elements into these elements, e.g., @accid, @artic, @syl, @fermata, @tie, @slur, @gliss on notes and chords, or clef, key and meter attributes on staffDef and scoreDef.',
  },
  convertAttributesToElementsSummary: { text: 'Attributes converted to {list}.' },
  convertAttributesToElementsNone: { text: 'No attributes found that could be converted to elements.' },
  convertAttributesToElementsProblems: { text: '{count} attributes could not be converted.' },
  // MEI TOOLBOX
  meiToolboxClose: { text: 'Close MEI toolbox' },
  meiToolboxMoreTabs: { text: 'More tabs' },
  meiToolboxTabValidate: {
    text: 'Validate',
    description:
      'Validates the encoding in two steps: against its schema (RelaxNG), which defines the elements and attributes allowed, and against the Schematron rules embedded in the schema, which state further conditions (for instance, that a slur needs an end). Messages are marked in the editor; click a message to go to its line. The validation status icon in the corner of the editor shows the result and opens this tab.',
  },
  meiToolboxValidateButton: {
    text: 'Validate',
    description:
      'Validates the encoding now, as the options below say. Not needed while auto validation is switched on.',
  },
  meiToolboxValidateLine: { text: 'Line' },
  meiToolboxValidateNothing: { text: 'Validation switched off' },
  meiToolboxValidateAutomatic: { text: 'automatic' },
  meiToolboxValidateOnDemand: { text: 'on demand' },
  meiToolboxTabCheck: {
    text: 'Check',
    description:
      'Checks the encoding for gestural accidentals (@accid.ges), measure durations (@metcon) and links between elements (@startid, @endid, @plist, …). Lists each issue found, with a fix where one is possible.',
  },
  meiToolboxTabConvert: {
    text: 'Convert',
    description:
      'Converts selected attributes into equivalent elements (such as @accid into <accid>), or elements back into attributes where no information is lost.',
  },
  meiToolboxTabRenumber: {
    text: 'Renumber',
    description:
      'Renumbers the measures (@n) consecutively, with configurable suffixes for measures that continue a previous one and for measures in endings.',
  },
  meiToolboxTabIds: {
    text: 'Ids',
    description:
      'Adds xml:ids to elements that have none, gives every element a new one, or removes them, keeping those that are pointed to. References within the encoding are updated.',
  },
  meiToolboxTabFacsimile: {
    text: 'Facsimile',
    description:
      'Links the encoding to page images: ingests a facsimile from another file, or adds the missing surfaces, one per page break.',
  },
  meiToolboxTabReformat: {
    text: 'Reformat',
    description:
      'Writes the whole encoding anew, through Verovio or the XML parser, and sets the attribute order mei-friend uses when it writes elements back.',
  },
  meiToolboxTabTranspose: {
    text: 'Transpose',
    description:
      'Transposes the notation to another key or by an interval. Only the notation is transposed; the encoding stays as it is.',
  },
  meiToolboxTabExpand: {
    text: 'Expand',
    description:
      'Writes repeats out in the order an <expansion> element lists them, in the notation only or in the encoding too. Without such an element, the one Verovio generates for plain repeats is used.',
  },
  meiToolboxCheckButton: { text: 'Check' },
  meiToolboxTestButton: { text: 'Test', description: 'List what would be changed, without changing the encoding' },
  meiToolboxRenumberButton: { text: 'Renumber' },
  meiToolboxAttrToElButton: { text: 'Attributes → elements' },
  meiToolboxElToAttrButton: { text: 'Elements → attributes', description: 'Converts elements into attributes where no information is lost; other elements are kept and listed.' },
  meiToolboxAll: { text: 'all' },
  meiToolboxNone: { text: 'none' },
  meiToolboxFilter: { text: 'Filter results' },
  meiToolboxRunAgain: { text: 'Run again' },
  meiToolboxHideOptions: { text: 'Hide options' },
  meiToolboxOutdated: { text: '(encoding changed since, results may be outdated)' },
  meiToolboxNoResults: { text: 'No results yet. Choose the options and run.' },
  meiToolboxGroupsSelected: { text: '{n} of {total} attribute groups' },
  meiToolboxCheckAccidGes: { text: 'Accidentals (@accid.ges)' },
  meiToolboxCheckMetcon: { text: 'Measure durations (@metcon)' },
  meiToolboxCheckLinked: { text: 'Linked elements (@startid, @endid, @plist, …)' },

  // MEI TOOLBOX: Ids tab
  meiToolboxIdsAdd: { text: 'Add xml:ids (to elements without one)' },
  meiToolboxIdsChange: {
    text: 'Change xml:ids (a new one for every element)',
    description:
      'Assigns a new xml:id to every element. References within this encoding are updated, but links from other files, annotations, facsimile tools or URLs that point to the old xml:ids will no longer work.',
  },
  meiToolboxIdsRemove: { text: 'Remove xml:ids (except those pointed to)' },
  meiToolboxIdsButton: { text: 'Apply' },
  meiToolboxIdsAdded: { text: '{n} added' },
  meiToolboxIdsChanged: { text: '{n} changed' },
  meiToolboxIdsRemoved: { text: '{n} removed' },
  meiToolboxIdsKept: { text: '{n} kept' },
  meiToolboxIdsReferences: { text: '{n} references updated' },
  meiToolboxIdsKeptReason: { text: 'pointed to within the encoding' },
  meiToolboxIdsNothing: { text: 'Nothing to do: no xml:ids were added, changed or removed.' },
  meiToolboxIdsCancelled: { text: 'Cancelled, the encoding is unchanged.' },

  // MEI TOOLBOX: Facsimile tab
  meiToolboxFacsimileInfo: {
    text: 'Link the encoding to page images: ingest a facsimile from another file, or add the surfaces that are still missing, one per page break.',
  },
  meiToolboxFacsimileIngest: { text: 'Ingest facsimile…' },
  meiToolboxFacsimileAddMissing: {
    text: 'Add missing surfaces',
    description:
      'Adds what is missing: a facsimile when there is none, a surface with a placeholder graphic for every page that has none yet, and pb@facs pointing to it. Pages are matched to the surfaces already there, which are left as they are.',
  },
  meiToolboxFacsimileAdded: { text: 'Surfaces added: {n}' },
  meiToolboxFacsimileLinked: { text: 'Pages linked to a surface that was already there: {n}' },
  meiToolboxFacsimileCreated: { text: 'Facsimile added.' },
  meiToolboxFacsimileUpToDate: { text: 'Every page already has its surface; nothing added.' },
  meiToolboxFacsimileZones: { text: '{n} zones' },
  meiToolboxFacsimileSummary: { text: '{surfaces} surfaces, {zones} zones' },
  meiToolboxFacsimileNone: { text: 'This encoding has no facsimile.' },

  // MEI TOOLBOX: Rerender tab
  meiToolboxReformatVerovio: {
    text: 'Via Verovio',
    description: 'Lets Verovio write the encoding anew from its own representation.',
  },
  meiToolboxReformatVerovioNote: {
    text: 'Verovio writes the encoding from its own representation, in its own formatting and attribute order.',
  },
  meiToolboxReformatXml: {
    text: 'Via XML parser',
    description:
      'Reformats the encoding through the XML parser: the content is kept, only the formatting and the attribute order change. Same as Code → Reformat via XML parser.',
  },
  meiToolboxReformatUnchanged: { text: 'The encoding is unchanged.' },
  meiToolboxReformatDone: { text: '{lines} lines' },
  meiToolboxAttributeOrder: {
    text: 'Attribute order',
    labels: ['as encoded', 'alphabetically', 'xml:id first, then alphabetically', 'custom…'],
    description: 'The order in which attributes are written whenever mei-friend writes an element back.',
  },
  meiToolboxAttributeOrderPattern: {
    text: 'Order pattern',
    description:
      'Attribute names separated by spaces or commas, in the order you want them, e.g. “xml:id n label *”. A name ending in * matches all attributes with that prefix (clef.*). A single * stands for all attributes not named, in alphabetical order; without it they keep their order at the end. Namespace declarations always come first.',
  },

  // MEI TOOLBOX: Transpose tab
  meiToolboxTransposeInfo: {
    text: 'Transposes the notation only; the encoding stays as it is, apart from the directive below. To transpose the encoding too, transpose here and then write it anew with “Via Verovio” in the Reformat tab.',
  },
  meiToolboxTransposeReset: {
    text: 'Reset',
    description: 'Removes the transposition, so that the notation is shown at its encoded pitch again.',
  },
  meiToolboxTransposeDone: { text: 'The notation is transposed ({what}).' },
  meiToolboxTransposeRemoved: { text: 'The transposition has been removed.' },
  meiToolboxTransposeNone: { text: 'Nothing to do: no transposition is applied.' },
  meiToolboxTransposeAddDirective: {
    text: 'Add transposition directive',
    description:
      'Writes a line into the pgHead of the score naming the key it is transposed to and the key of the encoding. It is removed again when the transposition is reset.',
  },
  meiToolboxTransposeDirectiveText: { text: 'Transposed to {new}\nOriginal: {original}' },
  meiToolboxTransposeDirectiveUnknown: { text: 'Transposed: {what}' },
  meiToolboxTransposeDirectiveAdded: { text: 'The transposition directive was written into the pgHead.' },
  meiToolboxTransposeDirectiveRemoved: { text: 'The transposition directive was removed from the pgHead.' },
  // MEI toolbox: Lyrics tab
  meiToolboxTabLyrics: {
    text: 'Lyrics',
    description:
      'The lyrics of one verse of a staff as plain text. The text field shows the lyrics from the start note on; edit, type or paste them there, and Apply writes them to the notes.',
  },
  meiToolboxLyricsInfo: {
    text: 'One syllable per note, such as: In ei-nem Bäch-lein hel-le, da schoss in fro--her__ Eil. A hyphen joins the syllables of a word, an underscore draws an extender line after a word; each further hyphen or underscore holds the syllable over one more note, with or without spaces between them. An asterisk leaves a note without a syllable. Syllables in braces hold markup or an elision and stay as they are.',
  },
  meiToolboxLyricsPlaceholder: { text: 'In ei-nem Bäch-lein hel-le,\nda schoss in fro--her__ Eil\ndie lau-ni-sche Fo-rel-le\nvor-ü-ber__ wie ein Pfeil.' },
  meiToolboxLyricsSetStart: {
    text: 'Start at selected note',
    description:
      'Takes the note, chord or syllable selected in the notation as the place where the text begins, and shows the lyrics from there to the end of the staff. With several notes of a staff selected, the text stands for the stretch from the first to the last of them.',
  },
  meiToolboxLyricsNoStart: {
    text: 'No start note yet: select a note in the notation, then click “Start at selected note”.',
  },
  meiToolboxLyricsStartLost: { text: 'The start note {id} is no longer in the encoding; please set it again.' },
  meiToolboxLyricsEndLost: {
    text: 'The note that the stretch ends with is no longer on this staff; please set the start note again.',
  },
  meiToolboxLyricsMeasure: { text: 'm. {n}' },
  meiToolboxLyricsScopeStaff: { text: 'Staff {n}' },
  meiToolboxLyricsScopeLayer: { text: 'layer {n}' },
  meiToolboxLyricsScopeVerse: { text: 'verse {n}' },
  meiToolboxLyricsScopeFrom: { text: 'from {note}' },
  meiToolboxLyricsScopeTo: { text: 'to {note}' },
  meiToolboxLyricsScopeToEnd: { text: 'to the end of the staff' },
  meiToolboxLyricsVerse: {
    text: 'Verse',
    description: 'The number of the verse that is shown and written.',
  },
  meiToolboxLyricsPerSlur: {
    text: 'One syllable per slur',
    description:
      'Notes under a slur take one syllable together, so that a melisma marked by a slur needs no underscores. Switching this lays the text under the notes anew: if that puts syllables on other notes, Apply writes them; “Reload from encoding” shows the lyrics as the option reads them. Syllables that the encoding has on notes under a slur are shown in the text; with the option on, Apply moves the lyrics to one syllable per slur.',
  },
  meiToolboxLyricsCountText: { text: 'Text: {syllables} syllables on {notes} notes' },
  meiToolboxLyricsCountNotes: { text: 'encoding: {notes} notes that can take a syllable' },
  meiToolboxLyricsInSync: { text: 'in sync with the encoding' },
  meiToolboxLyricsNotApplied: { text: '{n} changes not applied' },
  meiToolboxLyricsNotAppliedOne: { text: '1 change not applied' },
  meiToolboxLyricsNotWritten: { text: 'not in the encoding yet: set a start note, then apply' },
  meiToolboxLyricsTabDirty: { text: 'The text in this tab has changes that are not applied to the encoding.' },
  meiToolboxLyricsApplyButton: {
    text: 'Apply',
    description:
      'Writes the text to the notes, from the start note on, as one step that can be undone. The text is all there is in its stretch: notes that it leaves without a syllable lose theirs.',
  },
  meiToolboxLyricsReload: {
    text: 'Reload from encoding',
    description: 'Drops the changes in the text field and shows the lyrics as the encoding has them.',
  },
  meiToolboxLyricsHyphenate: {
    text: 'Split into syllables',
    description:
      'Puts hyphens between the syllables of the words, by the hyphenation rules of the chosen language: in the selected text, or in all of it. Words that already have a hyphen stay as they are, so a second run keeps your corrections. Only the text changes; Apply writes it to the notes. Do check the result: the rules are made for printed text, and now and then miss a syllable.',
  },
  meiToolboxLyricsLanguage: {
    // no language, "Detect language", then the languages in their order in hyphenation.js
    labels: ['Language…', 'Detect language', 'English', 'French', 'German', 'Italian', 'Latin'],
  },
  meiToolboxLyricsLanguageInfo: {
    text: 'The language whose hyphenation rules divide the words. It is set from xml:lang where the encoding has it on the lyrics, else it is the language chosen last. “Detect language” tells the language from the small words of the text and needs a line or two of it; where it finds none, or the wrong one, choose the language yourself.',
  },
  meiToolboxLyricsLanguageDetected: { text: 'Detected: {language}' },
  meiToolboxLyricsHyphenated: { text: '{n} words divided' },
  meiToolboxLyricsHyphenatedOne: { text: '1 word divided' },
  meiToolboxLyricsHyphenatedNone: { text: 'no word divided' },
  meiToolboxLyricsHyphenatedKept: { text: 'already hyphenated: {n}' },
  meiToolboxLyricsHyphenateFailed: { text: 'The hyphenation rules for {language} could not be loaded.' },
  meiToolboxLyricsApplied: { text: 'applied' },
  meiToolboxLyricsUnderneath: {
    text: 'The lyrics in the encoding have changed since the text field was edited; Apply would overwrite them as listed.',
  },
  meiToolboxLyricsReadProtected: {
    text: '{n} syllables are written in braces: they hold markup or an elision, cannot be edited here, and have to stay on their notes.',
  },
  meiToolboxLyricsNothing: {
    text: 'The lyrics above currently match those in the encoding. If you make changes, their effects on the encoding will be listed here.',
  },
  meiToolboxLyricsMore: { text: '… and {n} more' },
  meiToolboxLyricsSummary: { text: '{syllables} syllables' },
  meiToolboxLyricsUnchanged: { text: '{n} unchanged' },
  meiToolboxLyricsAdded: { text: '{n} new' },
  meiToolboxLyricsChanged: { text: '{n} changed' },
  meiToolboxLyricsRemoved: { text: '{n} removed' },
  meiToolboxLyricsExtenders: { text: 'extenders: {added} added, {dropped} dropped' },
  meiToolboxLyricsProblemsTest: { text: '{n} problems: Apply would write nothing' },
  meiToolboxLyricsProblems: { text: '{n} problems: nothing was written' },
  meiToolboxLyricsLeftOver: { text: '{n} syllables without a note' },
  meiToolboxLyricsDropped: { text: '{n} syllables dropped for lack of notes' },
  meiToolboxLyricsSurplus: { text: '{n} syllables have no note and would be dropped: {text}' },
  meiToolboxLyricsSurplusDropped: { text: '{n} syllables dropped for lack of notes: {text}' },
  meiToolboxLyricsProtected: {
    text: 'carries {syllable}, which cannot be edited here; the text has to keep it, in braces, on this note.',
  },
  meiToolboxLyricsMisplaced: {
    text: '{syllable} is not what this note carries; a syllable in braces cannot be changed or moved here.',
  },
  meiToolboxLyricsNoId: { text: 'has no xml:id and cannot be written to; add xml:ids in the Ids tab first.' },
  meiToolboxLyricsUnderSlur: {
    text: 'Notes under a slur that carry a syllable: {n}. With “One syllable per slur” on, Apply lays the lyrics out anew, one syllable per slur; switch the option off to keep them where they are.',
  },
  meiToolboxLyricsUnderSlurNote: { text: 'under a slur' },
  meiToolboxLyricsSlurSwitchedOff: {
    text: '“One syllable per slur” is switched off for this encoding, as it has syllables on notes under slurs ({n}). Switch it on to lay the lyrics out anew, one syllable per slur.',
  },
  meiToolboxLyricsSlursNotRead: {
    text: '{n} slurs have no start and end note (@startid, @endid) and were not read as melismas.',
  },

  // MEI TOOLBOX: Expand tab
  meiToolboxExpandInfo: {
    text: 'Writes repeats out in the order an <expansion> element lists its sections and endings.',
  },
  meiToolboxExpandSelect: {
    text: 'Expansion',
    description: 'The <expansion> element to expand with; its parts are shown below in the order they are played.',
  },
  meiToolboxExpandGenerated: { text: 'Generated by Verovio' },
  meiToolboxExpandGeneratedNote: {
    text: 'This encoding has no <expansion> element; Verovio derives one from the repeat barlines. It does so for plain repeats in a single section only, not for first and second endings.',
  },
  meiToolboxExpandNoGenerated: {
    text: 'This encoding has no <expansion> element, and Verovio cannot generate one for it. It does so for plain repeat barlines in a single section only, not for first and second endings.',
  },
  meiToolboxExpandWaiting: { text: 'Verovio is working out the expansion …' },
  meiToolboxExpandNotation: {
    text: 'Notation only',
    description: 'Verovio draws the expanded score; the encoding stays as it is. Reset shows it as encoded again.',
  },
  meiToolboxExpandEncoding: {
    text: 'Notation and encoding',
    description:
      'Replaces the encoding by the expanded one as Verovio writes it: repeated parts are copied, the <expansion> elements are removed, and the result is tidied as chosen below.',
  },
  meiToolboxExpandButton: { text: 'Expand' },
  meiToolboxExpandReset: { text: 'Reset', description: 'Shows the notation as encoded again.' },
  meiToolboxExpandAdd: {
    text: 'Add expansion to encoding',
    description:
      'Writes the <expansion> element Verovio generates, and the sections it points to, into the encoding without repeating anything.',
  },
  meiToolboxExpandMeasures: { text: '{before} → {after} measures' },
  meiToolboxExpandMeasureRange: { text: 'm. {range}' },
  meiToolboxExpandRepeated: { text: 'repeated' },
  meiToolboxExpandNeedsVerovio6: { text: 'Expanding needs Verovio 6.0.0 or later.' },
  meiToolboxExpandRemoved: { text: 'The notation is shown as encoded again.' },
  meiToolboxExpandNotExpanded: { text: 'Nothing to do: the notation is not expanded.' },
  meiToolboxExpandSpeedMode: { text: 'Switch off speed mode to expand the notation.' },
  meiToolboxExpandFailed: { text: 'Verovio could not expand the encoding; it is unchanged.' },
  meiToolboxExpandEncodingDone: { text: 'The encoding is expanded.' },
  meiToolboxExpandAdded: { text: 'The expansion is written into the encoding.' },
  meiToolboxExpandAddNeedsIds: {
    text: 'The measures to be wrapped in sections need xml:ids; add them in the Ids tab first.',
  },
  meiToolboxExpandAddFailed: {
    text: 'The generated expansion could not be matched to the encoding; it is unchanged.',
  },
  meiToolboxExpandConfirmation: {
    text: 'Expand the encoding with {expansion}?\n\nVerovio writes the whole encoding anew, with {after} measures instead of {before}. Repeated parts are copied, and the copies get new xml:ids ending in -rend2, -rend3 and so on. Parts the expansion does not list are removed, and so are the <expansion> elements. {cleanup} Measure numbers stay as they are.\n\nYou can take it back with Undo.',
  },
  meiToolboxExpandCleanup: {
    text: 'In the expanded encoding',
    description: 'What is tidied once the repeated parts are written out. Applies to the encoding only.',
  },
  meiToolboxExpandVerses: {
    text: 'Distribute verses over the repeats',
    description:
      'A part played as many times as it has verses (by @n) keeps the first verse the first time, the second verse the second time and so on; an ending keeps the verse of its round. Parts where verses and passes do not line up are left as they are and reported.',
  },
  meiToolboxExpandRepeats: {
    text: 'Remove repeat barlines and endings',
    description:
      'Removes repeat barlines (@left and @right of measures, <barLine>) and turns each <ending> into a <section>.',
  },
  meiToolboxExpandDirectives: {
    text: 'Remove repeat directives',
    description:
      'Removes every <repeatMark>, and each <dir> that says nothing but D.C., D.S., Fine, Coda and the like, or shows a segno or coda sign.',
  },
  meiToolboxExpandSpanners: {
    text: 'Adjust slurs and ties between parts',
    description:
      'A slur, tie or other element with @startid and @endid that leads from one part into another is pointed to the copy played next, or removed where it belongs to another pass. A tie coming into a second ending (@tstamp="0") is linked to the note played before and moved to its measure; a tie leaving a first ending (@startid and @tstamp2) is linked to the note played next.',
  },
  meiToolboxExpandCleanupNone: { text: 'Repeat barlines, endings, directives and lyrics stay as they are.' },
  meiToolboxExpandCleanupSome: { text: 'Afterwards: {list}.' },
  meiToolboxExpandVersesDistributed: { text: 'verses {verses} distributed over {passes} passes' },
  meiToolboxExpandVersesMismatch: {
    text: '{count} verses ({verses}) do not line up with {passes} pass(es); left as encoded',
  },
  meiToolboxExpandSpannerAdjusted: { text: 'now leads to the copy played next' },
  meiToolboxExpandSpannerRemoved: { text: 'removed, it belongs to another pass' },
  meiToolboxExpandTieLinked: { text: 'linked to the note played before, and moved to its measure' },
  meiToolboxExpandTieLinkedNext: { text: 'linked to the note played next' },
  meiToolboxExpandDirectiveRemoved: { text: 'removed' },
  meiToolboxExpandRepeatSignsRemoved: { text: '{count} repeat barline(s) removed' },
  meiToolboxExpandEndingsChanged: { text: '{count} ending(s) turned into sections' },
  meiToolboxExpandConfirm: { text: 'Expand encoding' },

  codeCheckerFixShown: { text: 'Fix {n} shown' },
  codeCheckerIgnoreShown: { text: 'Ignore {n} shown' },
  convertGroupAccid: { text: 'Written accidentals (@accid)' },
  convertGroupAccidGes: { text: 'Gestural accidentals (@accid.ges)' },
  convertGroupArtic: { text: 'Articulations (@artic, @artic.ges)' },
  convertGroupSyl: { text: 'Lyrics (@syl)' },
  convertGroupFermata: { text: 'Fermatas (@fermata)' },
  convertGroupTie: { text: 'Ties (@tie)' },
  convertGroupSlur: { text: 'Slurs (@slur)' },
  convertGroupGliss: { text: 'Glissandi (@gliss)' },
  convertGroupDefinitions: { text: 'Clef, key, meter, mensuration (staffDef, scoreDef)' },
  convertGroupLabels: { text: 'Group symbols and labels (staffGrp, staffDef)' },
  convertAttributesToElementsTestSummary: { text: 'Attributes would be converted to {list}.' },
  convertElementsToAttributesSummary: { text: 'Elements converted to attributes: {list}.' },
  convertElementsToAttributesTestSummary: { text: 'Elements would be converted to attributes: {list}.' },
  convertElementsToAttributesProblems: { text: '{count} elements could not be converted.' },
  convertElementsToAttributesNone: { text: 'No elements found that could be converted to attributes.' },
  elementsToAttributesConfirmation: { text: '<b>Elements → attributes</b>\n\nWarning: this operation may break external links.\n\n{count} of the elements to be converted have an xml:id, which is removed together with the element. Elements referenced within this file are not converted.\n\nLinks from other files, annotations stored outside this file, facsimile tools or URLs that point to these xml:ids will no longer work.' },
  elementsToAttributesProceed: { text: 'Convert' },
  elementsToAttributesCancel: { text: 'Cancel' },
  convertScopeAll: { text: 'Scope: entire encoding (select text in the editor to restrict the conversion)' },
  convertScopeSelection: { text: 'Scope: selection, lines {from}–{to}' },
  convertSelectionSuffix: { text: 'selection' },
  renumberMeasuresStartNumber: {
    text: 'Start number',
    description:
      'Number given to the first complete measure; all following measures are numbered from it. An incomplete first measure (@metcon="false", e.g. an upbeat) gets one less, so a start number of 1 numbers it 0 (unless ‘Continue across incomplete measures’ is on).',
  },
  renumberMeasuresRestartAtMdiv: {
    text: 'Restart at each mdiv',
    description:
      'Start numbering anew from the start number at each mdiv (movement), instead of counting on across the whole encoding.',
  },
  renumberMeasuresUnchanged: { text: 'unchanged' },
  renumberMeasuresSummary: { text: '{total} measures, {changed} renumbered.' },
  renumberMeasuresSummaryTest: { text: '{total} measures, {changed} would be renumbered.' },
  renumberMeasuresNoMeasures: { text: 'No measures found.' },
  addIdsText: { text: 'Add ids to MEI' },
  removeIdsText: { text: 'Remove ids from MEI' },
  changeIdsText: {
    text: 'Change ids in MEI (breaks external links)',
    description:
      'Assigns a new xml:id to every element (or to the selected elements). References within this file are updated, but links from other files, annotations, facsimile tools or URLs that point to the old xml:ids will no longer work.',
  },
  changeIdsConfirmation: {
    text: '<b>Change ids in MEI</b>\n\nWarning: this operation breaks external links.\n\n{changed} xml:ids will be changed and {added} new xml:ids added; {references} references within this file will be updated.\n\nLinks from other files, annotations, facsimile tools or URLs that point to the old xml:ids will no longer work.',
  },
  changeIdsProceed: { text: 'Change ids' },
  changeIdsCancel: { text: 'Cancel' },
  reRenderMeiVerovio: { text: ' Rerender via Verovio' },
  addFacsimile: { text: 'Add facsimile element' },
  ingestFacsimileText: { text: 'Ingest facsimile' },
  ingestFacsimileTitle: { text: 'Ingesting facsimile' },
  ingestFacsimileProgress: { text: '{file}: {done} of {total} zones processed.' },
  ingestFacsimileDoneTitle: { text: 'Facsimile ingested' },
  ingestFacsimileStoppedTitle: { text: 'Facsimile ingestion stopped' },
  ingestFacsimileSummary: {
    text: 'Facsimile from {file} with {surfaces} surfaces and {zones} zones inserted before body; @facs attributes added to {added} elements.',
  },
  ingestFacsimileStopped: {
    text: 'Stopped after {done} of {total} zones. The changes made so far can be undone in one step.',
  },
  ingestFacsimileProblems: { text: '{count} problems were encountered:' },
  ingestFacsimileNotFound: { text: '{type} with n="{n}" not found.' },
  ingestFacsimileNotUnique: { text: '{type} with n="{n}" not unique.' },
  ingestFacsimileNoId: { text: '{type} with n="{n}" has no xml:id, @facs not added.' },
  ingestFacsimileNotInEditor: { text: '{type} with n="{n}" not found in editor, @facs not added.' },
  ingestFacsimileNoFacsimile: { text: 'Ingesting facsimile failed: no facsimile element found in {file}.' },
  ingestFacsimileNoBody: { text: 'Ingesting facsimile failed: no body element found in the encoding.' },
  ingestFacsimileNoBodyInEditor: { text: 'No body element found in the editor, facsimile element not inserted.' },

  // INSERT MENU ITEM
  insertMenuTitle: { text: 'Insert' },
  addNoteText: { text: 'Add note' },
  convertNoteToRestText: { text: 'Note(s) <=> rest(s)' },
  toggleChordText: { text: 'Note(s) <=> chord' },
  addDoubleSharpText: { html: 'Double sharp &#119082;' },
  addSharpText: { html: 'Sharp &#9839;' },
  addNaturalText: { html: 'Natural &#9838;' },
  addFlatText: { html: 'Flat &#9837;' },
  addDoubleFlatText: { html: 'Double flat &#119083;' },
  addTempoText: { text: 'Tempo' },
  addDirectiveText: { text: 'Directive' },
  addDynamicsText: { text: 'Dynamics' },
  addLyricsText: { text: 'Lyrics' },
  addSlurText: { text: 'Slur' },
  addTieText: { text: 'Tie' },
  addCrescendoHairpinText: { text: 'Crescendo hairpin' },
  addDiminuendoHairpinText: { text: 'Diminuendo hairpin' },
  addBeamText: { text: 'Beam' },
  addBeamSpanText: { text: 'Beamspan' },
  addArpeggioText: { text: 'Arpeggio' },
  addFermataText: { text: 'Fermata' },
  addGlissandoText: { text: 'Glissando' },
  addPedalDownText: { text: 'Pedal down' },
  addPedalUpText: { text: 'Pedal up' },
  addTrillText: { text: 'Trill' },
  addTurnText: { text: 'Turn' },
  addTurnLowerText: { text: 'Turn lower' },
  addMordentText: { text: 'Mordent' },
  addMordentUpperText: { text: 'Mordent upper' },
  addOctave8AboveText: { text: 'Octave (8va above)' },
  addOctave15AboveText: { text: 'Octave (15va above)' },
  addOctave8BelowText: { text: 'Octave (8va below)' },
  addOctave15BelowText: { text: 'Octave (15va below)' },
  addGClefChangeBeforeText: { text: 'G clef before' },
  addGClefChangeAfterText: { text: 'G clef after' },
  addFClefChangeBeforeText: { text: 'F clef before' },
  addFClefChangeAfterText: { text: 'F clef after' },
  addCClefChangeBeforeText: { text: 'C clef before' },
  addCClefChangeAfterText: { text: 'C clef after' },
  toggleStaccText: { text: 'Staccato' },
  toggleAccentText: { text: 'Accent' },
  toggleTenutoText: { text: 'Tenuto' },
  toggleMarcatoText: { text: 'Marcato' },
  toggleStaccissText: { text: 'Staccatissimo' },
  toggleSpiccText: { text: 'Spiccato' },

  // HELP MENU ITEM
  helpMenuTitle: { text: 'Help' },
  goToHelpPageText: { text: 'mei-friend help pages' },
  goToCheatSheet: { text: 'mei-friend cheat sheet' },
  showWhatsNew: { text: "What's new in mei-friend" },
  goToGuidelines: { text: 'MEI Guidelines' },
  consultGuidelinesForElementText: { text: "Guidelines' entry for current element" },
  provideFeedback: { text: 'Provide feedback' },
  resetDefault: { text: 'Reset to default' },

  // panel icons
  showMidiPlaybackControlBarButton: { description: 'Toggle MIDI Playback Control Bar' },
  showFacsimileButton: { description: 'Toggle Facsimile Panel' },
  showAnnotationsButton: { description: 'Toggle Annotations Panel' },
  showSettingsButton: { description: 'Show Settings Panel' },

  // Footer texts
  leftFooter: {
    html:
      'Hosted by <a href="https://iwk.mdw.ac.at" target="_blank">IWK</a> ' +
      'at <a href="https://mdw.ac.at" target="_blank">mdw</a>, with ' +
      heart +
      ' from Vienna. ' +
      '<a href="https://iwk.mdw.ac.at/impressum" target="_blank">Imprint</a>.',
  },
  loadingVerovio: { text: 'Loading Verovio' },
  verovioLoaded: { text: 'loaded' },
  convertedToPdf: { text: 'converted to PDF' },
  statusBarCompute: { text: 'Compute' },
  notationStaleXmlInvalid: { text: 'Rendering paused — waiting for valid XML' },
  notationErrorBadgeLabel: { text: 'Verovio error:' },
  notationErrorBadgeLabelPlural: { text: 'Verovio errors:' },
  notationWarningBadgeLabel: { text: 'Verovio warning:' },
  notationWarningBadgeLabelPlural: { text: 'Verovio warnings:' },
  notationBadgeClickToExpand: { text: 'click to expand' },
  notationBadgeClickToContract: { text: 'click to contract' },
  middleFooterPage: { text: 'page' },
  middleFooterOf: { text: 'of' },
  middleFooterLoaded: { text: 'loaded' },

  // Control menu
  verovioIcon: {
    description: `mei-friend worker activity:
    clockwise rotation denotes Verovio activity,
    anticlockwise rotation speed worker activity`,
  },
  decreaseScaleButton: { description: 'Decrease notation' },
  verovioZoom: { description: 'Scale size of notation' },
  increaseScaleButton: { description: 'Increase notation' },
  pagination1: { html: 'Page&nbsp;' },
  pagination3: { html: '&nbsp;of' },
  sectionSelect: { description: 'Navigate encoded section/ending structure' },
  firstPageButton: { description: 'Flip to first page' },
  previousPageButton: { description: 'Flip to previous page' },
  paginationLabel: { description: 'Page navigation: click to manually enter page number to be displayed' },
  nextPageButton: { description: 'Flip to next page' },
  lastPageButton: { description: 'Flip to last page' },
  flipCheckbox: { description: 'Automatically flip page to encoding cursor position' },
  flipButton: { description: 'Flip page manually to encoding cursor position' },
  breaksSelect: { description: 'Define system/page breaks behavior of notation' },
  breaksSelectNone: { text: 'None' },
  breaksSelectAuto: { text: 'Automatic' },
  breaksSelectMeasure: { text: 'Measure' },
  breaksSelectLine: { text: 'System' },
  breaksSelectEncoded: { text: 'System and page' },
  breaksSelectSmart: { text: 'Smart' },
  choiceSelect: { description: 'Choose displayed content for choice elements' },
  choiceDefault: { text: '(default choice)' },
  noChoice: { text: '(no choice available)' },
  updateControlsLabel: { text: 'Update', description: 'Control update behavior of notation after changes in encoding' },
  liveUpdateCheckbox: { description: 'Automatically update notation after changes in encoding' },
  codeManualUpdateButton: { description: 'Update notation manually' },
  engravingFontSelect: { description: 'Select engraving font' },
  textFontSelect: { description: 'Select text font' },
  backwardsButton: { description: 'Navigate to left in notation' },
  forwardsButton: { description: 'Navigate to right in notation' },
  upwardsButton: { description: 'Navigate upwards in notation' },
  downwardsButton: { description: 'Navigate downwards in notation' },
  speedLabel: {
    text: 'Speed mode',
    description: 'In speed mode, only the current page is sent to Verovio to reduce rendering time with large files',
  },

  // PDF/print preview panel
  pdfSaveButton: { text: 'Save PDF', description: 'Save as PDF' },
  pdfCloseButton: { description: 'Close print view' },
  pagesLegendLabel: { text: 'Page range', singlePage: 'page', multiplePages: 'Pages' },
  selectAllPagesLabel: { text: 'All' },
  selectCurrentPageLabel: { text: 'Current page' },
  selectFromLabel: { text: 'from:' },
  selectToLabel: { text: 'to:' },
  selectPageRangeLabel: { text: 'Page range:' },
  pdfPreviewSpeedModeWarning: {
    text:
      'Only the current page is rendered to PDF, because speed mode is activated. ' +
      'Uncheck speed mode to select from all pages.',
  },
  pdfPreviewNormalModeTitle: { text: 'Select page range to be saved in PDF.' },

  // Facsimile panel
  facsimileIcon: { description: 'Facsimile panel' },
  facsimileDecreaseZoomButton: { description: 'Decrease notation image' },
  facsimileZoom: { description: 'Adjust size of notation image' },
  facsimileIncreaseZoomButton: { description: 'Increase notation image' },
  facsimileFullPageLabel: { text: 'Full page', description: 'Display full page of facsimile image' },
  facsimileFullPageCheckbox: { description: 'Display full page of facsimile image' },
  facsimileShowZonesLabel: { text: 'Show zone boxes', description: 'Show zone boxes of facsimile' },
  facsimileShowZonesCheckbox: { description: 'Show zone boxes of facsimile' },
  facsimileEditZonesCheckbox: { description: 'Edit zones of facsimile' },
  facsimileEditZonesLabel: { text: 'Edit zones', description: 'Edit zones of facsimile' },
  facsimileCloseButton: { description: 'Close facsimile panel' },
  facsimileDefaultWarning: { text: 'No facsimile content to display.' },
  facsimileNoSurfaceWarning: {
    text: 'No surface element found for this page.\n(An initial pb element might be missing.)',
  },
  facsimileNoZonesFullPageWarning: { text: 'Facsimile without zones only visible in full page mode.' },
  facsimileImgeNotLoadedWarning: { text: 'Could not load image' },

  // Drag'n'drop
  dragOverlayText: { text: 'Drag your input file here.' },

  // Public repertoire
  openUrlHeading: { text: 'Open Web-hosted encoding by URL' },
  openUrlInstructions: {
    text:
      'Please choose from the public repertoire or enter the URL of ' +
      'a Web-hosted music encoding, below. Note:  Host server must ' +
      'support cross-origin resource sharing (CORS).',
  },
  publicRepertoireSummary: { text: 'Public repertoire' },
  sampleEncodingsComposerLabel: { text: 'Composer:' },
  sampleEncodingsEncodingLabel: { text: 'Encoding:' },
  sampleEncodingsOptionLabel: { text: 'Choose an encoding...' },
  openUrlButton: { text: 'Open URL' },
  openUrlCancel: { text: 'Cancel' },
  proposePublicRepertoire: {
    html:
      'We welcome proposals for ' +
      '<a href="https://github.com/mei-friend/mei-friend/issues/new?template=public_repertoire.md" target="_blank" >' +
      'additions to the public repertoire' +
      '</a>.',
  },
  openUrlChooseEncodingText: { text: 'Choose an encoding...' },
  openUrlChooseComposerText: { text: 'Choose a composer...' },
  openUrlOpenEncodingByUrlText: { text: 'Open Web-hosted encoding by URL' },

  // GitHub actions modal
  githubActionsHeadingText: { text: 'Request GitHub Action workflow:' },
  githubActionStatusMsgWaiting: { text: 'Please be patient while GitHub is processing your workflow...' },
  githubActionStatusMsgFailure: { text: 'Could not run workflow - GitHub status' },
  githubActionsRunCompletedMsg: { text: 'Workflow run completed:' },
  githubActionsRunFailedMsg: { text: 'Could not complete workflow run:' },
  githubActionsGitHubStatusLink: { text: 'GitHub status' },
  githubActionsRunButton: { text: 'Run workflow' },
  githubActionsSupplyWorkpackageDefinition: { text: 'Supply work package definition' },
  githubActionsRequiresWorkpackageDefinition: {
    text: 'This GitHub Action requires a work package definition. Please supply one (URL of a definition JSON object) in the mei-friend settings.',
  },
  githubActionsRunButtonReload: { text: 'Reload MEI file' },
  githubActionsCancelButton: { text: 'Cancel' },
  githubActionsInputSetterFilepath: { text: 'Copy current file path to input' },
  githubActionsInputSetterSelection: { text: 'Copy current MEI selection to input' },
  githubActionsNoSummaryProvided: {
    text: 'No summary provided. Please refer to GitHub Status link above for details.',
  },
  githubActionsWaitingOpenLink: { text: 'Track workflow status on GitHub' },
  githubActionsDisabledTooltip: {
    text: 'Open an encoding from this repository to run GitHub Actions workflows.',
  },
  githubActionsDisabledDirtyTooltip: {
    text: 'Commit your local changes to run GitHub Actions workflows.',
  },
  githubActionsWorkpackageConfigInvalidResponse: {
    text: 'The JSON configuration file you have specified does not conform to the expected schema. Please check the documentation for details.',
  },
  titleGithubActions: {
    text: 'Use GitHub Actions',
    description: 'Work with GitHub Actions when available in a repository',
  },
  enableGithubActions: {
    text: 'Show available GitHub Actions',
    description: 'List available GitHub Actions when navigating within repository in GitHub menu',
  },
  supplyWorkpackageGithubActionsConfiguration: {
    text: 'Work package definition',
    description: 'Use a GitHub Actions work package definition file',
  },
  // Fork modals
  forkRepoGithubText: { text: 'Fork Github Repository' },
  forkRepoGithubExplanation: {
    text:
      'The link you have followed ' +
      'will create a GitHub fork of the following repository for editing in mei-friend:',
  },
  forkRepoGithubConfirm: { text: 'Is this OK?' },
  forkRepositoryInstructions: {
    text:
      'Please choose from the public repertoire or enter the ' +
      'Github (user or organization) name and the repository name of a Github-hosted repository, below. ' +
      'Your forked repository will become available from  the Github menu.',
  },
  forkRepositoryGithubText: { text: 'Fork Github Repository' },
  forkRepertoireSummary: { text: 'Public repertoire' },
  forkRepertoireComposerLabel: { text: 'Composer:' },
  forkRepertoireOrganizationLabel: { text: 'Organization:' },
  forkRepertoireOrganizationOption: { text: 'Choose a GitHub Organization...' },
  forkRepertoireRepositoryLabel: { text: 'Repository:' },
  forkRepertoireRepositoryOption: { text: 'Choose an encoding...' },
  forkRepositoryInputName: { placeholder: 'Github user or organization' },
  forkRepositoryInputRepoOption: { text: 'Choose a repository' },
  forkRepositoryToSelectorText: { text: 'Fork to: ' },
  forkRepositoryButton: { text: 'Fork repository' },
  forkRepositoryCancel: { text: 'Cancel' },
  forkProposePublicRepertoire: {
    html:
      'We welcome proposals for ' +
      '<a target="_blank" href="https://github.com/mei-friend/mei-friend/issues/new?template=public_repertoire.md">' +
      'additions to the public repertoire' +
      '</a>.',
  },

  // CodeMirror editor
  selectTagNameForEnclosure: { text: 'Enclose with tag name' },
  selectTagNameForEnclosureOkButton: { value: 'OK' },
  selectTagNameForEnclosureCancelButton: { value: 'Cancel' },

  // Restore Solid session overlay
  solidExplanation: {
    description:
      'Solid is a decentralised platform for social linked data platform. Log in to Solid to create stand-off annotations using linked data (RDF).',
  },
  solidProvider: { description: 'Please choose a Solid identity provider (IdP) or specify your own.' },
  solidLoginBtn: { text: 'Login' },
  solidOverlayCancel: { html: 'Restoring Solid session - press <span>esc</span> or click here to cancel' },
  solidWelcomeMsg: { text: 'Welcome, ' },
  solidLogout: { text: 'Log out' },
  solidLoggedOutWarning: {
    html: `You have logged out of mei-friend's Solid integration, but your browser is still logged in to Solid!
      <a id="solidIdPLogoutLink" target="_blank">Click here to logout from Solid</a>.`,
  },

  // Annotation panel
  annotationCloseButtonText: { text: 'Close Annotations Panel' },
  hideAnnotationPanelButton: { description: 'Close Annotations Panel' },
  closeAnnotationPanelButton: { description: 'Close Annotations Panel' },
  markupToolsButton: { description: 'Markup tools' },
  annotationToolsButton: { description: 'Annotation tools' },
  annotationListButton: { description: 'List annotations' },
  writeAnnotStandoffText: { text: 'Web Annotation' },
  annotationToolDomainSelectorLegend: { text: 'Select annotation storage' },
  annotationToolTargetTypeSelectorLegend: { text: 'Target type', description: 'Select an annotation target type' },
  annotationToolTargetTypeElements: {
    description: 'Annotate selected MEI elements using @plist.',
  },
  annotationToolTargetTypeElementsLabel: {
    text: 'Element enumeration',
    description: 'Annotate selected MEI elements using @plist.',
  },
  annotationToolTargetTypeRange: {
    description: 'Annotate the range of selected MEI elements using @startid and @endid',
  },
  annotationToolTargetTypeRangeLabel: {
    text: 'Element range',
    description: 'Annotate the range of selected MEI elements using @startid and @endid',
  },
  annotationToolTargetTypeInterval: {
    description: 'Annotate the time interval corresponding to selected MEI elements using @tstamp and @tstamp2',
  },
  annotationToolTargetTypeIntervalLabel: {
    text: 'Metrical range',
    description: 'Annotate the time interval corresponding to selected MEI elements using @tstamp and @tstamp2',
  },

  insertInlineAnnotationLegend: { text: 'Insert annotation' }, // TODO: 'Insert inline annotation'
  insertStandoffAnnotationLegend: { text: 'Insert stand-off annotation' },
  annotationToolsIdentifyTitle: { text: 'Identify' },
  annotationToolsIdentifySpan: { text: 'Identify Musical Object' },
  annotationToolsHighlightTitle: { text: 'Highlight' },
  annotationToolsHighlightSpan: { text: 'Highlight' },
  annotationToolsDescribeTitle: { text: 'Describe' },
  annotationToolsDescribeSpan: { text: 'Describe' },
  annotationToolsLinkTitle: { text: 'Link' },
  annotationToolsLinkSpan: { text: 'Link' },
  listAnnotations: { text: 'No annotations present.' },
  addWebAnnotation: { text: 'Load Web Annotation(s)' },
  loadWebAnnotationMessage: { text: 'Enter URL of Web Annotation or Web Annotation Container' },
  loadWebAnnotationMessage1: { text: 'Could not load URL provided' },
  loadWebAnnotationMessage2: { text: 'please try again' },
  noAnnotationsToDisplay: { text: 'No annotations to display' },
  flipPageToAnnotationText: { description: 'Flip page to this annotation' },
  describeMarkup: { description: 'Describe this markup' },
  deleteMarkup: { description: 'Delete this markup' },
  deleteMarkupConfirmation: { text: 'Are you sure you wish to delete this markup?' },
  deleteAnnotation: { description: 'Delete this annotation' },
  deleteAnnotationConfirmation: { text: 'Are you sure you wish to delete this annotation?' },
  makeStandOffAnnotation: {
    description: 'Stand-off status (RDF)',
    descriptionSolid: 'Write to Solid as RDF',
    descriptionToLocal: 'Open stand-off (RDF) annotation in new tab',
  },
  makeInlineAnnotation: {
    description: 'Click to in-line annotation',
    descriptionCopy: 'Copy <annot> xml:id to clipboard',
  },
  pageAbbreviation: { text: 'p.' },
  elementsPlural: { text: 'elements' },
  askForLinkUrl: { text: 'Please enter a URL to link to' },
  drawLinkUrl: { text: 'Open in new tab' },
  askForDescription: { text: 'Please enter a textual description to apply' },
  maxNumberOfAnnotationAlert: {
    text1: 'Number of annot elements exceeds configurable "Maximum number of annotations"',
    text2: 'New annotations can still be generated and will be displayed if "Show annotations" is set.',
  },
  annotationsOutsideScoreWarning: {
    text: 'Sorry, cannot currently write annotations placed outside &lt;score&gt;',
  },
  rangedAnnotationInvalidSelection: {
    text1: 'Cannot write annotation as at least one element in the selection lacks an xml:id.',
    text2: 'Please assign identifiers by selecting "Manipulate" -> "Add IDs to MEI" and try again.',
  },
  annotationWithoutIdWarning: {
    text1: 'Cannot write annotation as MEI anchor-point lacks xml:id.',
    text2: 'Please assign identifiers by selecting "Manipulate" -> "Add IDs to MEI" and try again.',
  },
  // MARKUP MENU
  respSelect: {
    text: 'Select markup responsibility',
    description: 'Select responsibility id',
  },
  selectionSelect: {
    text: 'Default selection for markup',
    description: 'Choose if newly created markup should enclose the selected elements, articulation or accidentals',
    labels: ['Selected elements', 'Articulation', 'Accidentals'],
    valuesDescriptions: [
      'Add markup to selected elements.',
      'Add markup to articulations within selection.',
      'Add markup to accidentals within selection.',
    ],
  },
  alternativeEncodingsGrp: {
    text: 'Add alternative encoding',
    description: 'Insert markup elements that contain multiple versions.',
  },
  addChoiceText: {
    text: '<choice>',
    description: 'Groups a number of alternative encodings for the same point in a text. ',
  },
  choiceSicCorr: {
    description: 'Put selection in <sic> and add <corr>.',
  },
  choiceCorrSic: {
    description: 'Put selection in <corr> and add <sic>.',
  },
  choiceOrigReg: {
    description: 'Put selection in <orig> and add <reg>.',
  },
  choiceRegOrig: {
    description: 'Put selection in <reg> and add <orig>.',
  },
  choiceContentTarget: {
    description: 'First, select content for this element by hovering over <choice>.',
  },
  addSubstText: {
    text: '<subst>',
    description:
      '(substitution) – Groups transcriptional elements when the combination is to be regarded as a single intervention in the text.',
  },
  substAddDel: {
    description: 'Put selection in <add> and add <del>.',
  },
  substDelAdd: {
    description: 'Put selection in <del> and add <add>.',
  },
  substContentTarget: {
    description: 'First, select content for this element by hovering over <subst>.',
  },
  editInterventionsGrp: {
    text: 'Add editorial intervention',
    description: 'Insert markup elements used to encode editorial interventions.',
  },
  addSuppliedText: {
    text: '<supplied>',
    description: 'Contains material supplied by the transcriber or editor for any reason.',
  },
  addUnclearText: {
    text: '<unclear>',
    description:
      'Contains material that cannot be transcribed with certainty because it is illegible or inaudible in the source.',
  },
  addSicText: { text: '<sic>', description: 'Contains apparently incorrect or inaccurate material.' },
  addCorrText: {
    text: '<corr>',
    description: '(correction) – Contains the correct form of an apparent erroneous passage.',
  },
  addOrigText: {
    text: '<orig>',
    description:
      '(original) – Contains material which is marked as following the original, rather than being normalized or corrected.',
  },
  addRegText: {
    text: '<reg>',
    description: '(regularization) – Contains material which has been regularized or normalized in some sense.',
  },
  descMarkupGrp: {
    text: 'Add descriptive markup',
    description: 'Markup elements used to encode interventions in the source material.',
  },
  addAddText: { text: '<add>', description: '(addition) – Marks an addition to the text.' },
  addDelText: {
    text: '<del>',
    description:
      '(deletion) – Contains information deleted, marked as deleted, or otherwise indicated as superfluous or spurious in the copy text by an author, scribe, annotator, or corrector.',
  },
  missingParentIdWarning: {
    text: 'Action can only be performed if parent element has an xml:id. Please first add xml:ids to the document.',
  },
  handleMissingParentIdAbort: {
    text: 'Cancel',
  },
  handleMissingParentIdProceed: {
    text: 'Add ids to MEI',
  },
  // MIDI
  midiSpeedmodeIndicator: {
    text: 'Speed mode',
    description:
      'Speed mode is active; only playing MIDI for current page. To play the entire encoding, uncheck this box.',
  },
  midiExpansionSelectorTitle: {
    text: 'Select expansion element for MIDI playback',
  },
  midiExpansionSelectorDisabledTitle: {
    text: 'Disabled in speed mode (only the current page is rendered).',
  },
  noExpansionOption: {
    text: 'No expansion',
  },
  closeMidiPlaybackControlBarButton: { description: 'Hide MIDI Playback Control Bar' },

  // mei-friend SETTINGS MENU
  meiFriendSettingsHeader: {
    text: 'mei-friend Settings',
    description: 'mei-friend Settings',
  },
  mfReset: {
    text: 'Default',
    description: 'Reset to mei-friend defaults',
  },
  filterSettings: {
    placeholder: 'Filter settings',
    description: 'Type here to filter settings',
  },
  closeSettingsButton: {
    description: 'Close settings panel',
  },
  hideSettingsButton: {
    description: 'Close settings panel',
  },
  titleGeneral: {
    text: 'General',
    description: 'General mei-friend settings',
  },
  selectToolkitVersion: {
    text: 'Verovio version',
    description:
      'Select Verovio toolkit version ' +
      '(* Switching to older versions before 3.11.0 ' +
      'might require a refresh due to memory issues.)',
  },
  toggleSpeedMode: {
    text: 'Speed mode',
    description:
      'Toggle Verovio Speed Mode. ' +
      'In speed mode, only the current page ' +
      'is sent to Verovio to reduce rendering ' +
      'time with large files',
  },
  selectIdStyle: {
    text: 'Style of generated xml:ids',
    description:
      'Style of newly generated xml:ids (existing xml:ids are not changed)' +
      'e.g., Verovio original: "note-0000001318117900", ' +
      'Verovio base 36: "nophl5o", ' +
      'mei-friend style: "note-ophl5o"',
  },
  addApplicationNote: {
    text: 'Insert application statement',
    description:
      'Insert an application statement to the encoding ' +
      'description in the MEI header, identifying ' +
      'application name, version, date of first ' +
      'and last edit',
  },
  selectLanguage: {
    text: 'Language',
    description: 'Select language of mei-friend interface.',
  },

  // Drag select
  dragSelection: {
    text: 'Drag select',
    description: 'Select elements in notation with mouse drag',
  },
  dragSelectNotes: {
    text: 'Select notes',
    description: 'Select notes',
  },
  dragSelectRests: {
    text: 'Select rests',
    description: 'Select rests and repeats (rest, mRest, beatRpt, halfmRpt, mRpt)',
  },
  dragSelectControlElements: {
    text: 'Select placement elements ',
    description: 'Select placement elements (i.e., with a @placement attribute: ' + att.attPlacement.join(', ') + ')',
  },
  dragSelectSlurs: {
    text: 'Select slurs ',
    description: 'Select slurs (i.e., elements with @curvature attribute: ' + att.attCurvature.join(', ') + ')',
  },
  dragSelectMeasures: {
    text: 'Select measures ',
    description: 'Select measures',
  },

  // Control menu
  controlMenuSettings: {
    text: 'Notation control bar',
    description: 'Define items to be shown in control menu above the notation',
  },
  controlMenuFlipToPageControls: {
    text: 'Show flip to page controls',
    description: 'Show flip to page controls in notation control menu',
  },
  controlMenuUpdateNotation: {
    text: 'Show notation update controls',
    description: 'Show notation update behavior controls in notation control menu',
  },
  controlMenuFontSelector: {
    text: 'Show notation font selector',
    description: 'Show notation font (SMuFL) selector in notation control menu',
  },
  controlMenuNavigateArrows: {
    text: 'Show navigation arrows',
    description: 'Show notation navigation arrows in notation control menu',
  },
  controlMenuSpeedmodeCheckbox: {
    text: 'Show speed mode checkbox',
    description: 'Show speed mode checkbox in notation control menu',
  },

  notationControlMenuOverflowIcon: {
    description: 'Show additional control buttons',
  },

  facsimileControlMenuOverflowIcon: {
    description: 'Show additional control buttons',
  },

  // MIDI Playback
  titleMidiPlayback: {
    text: 'MIDI playback',
    description: 'MIDI playback settings',
  },
  showMidiPlaybackContextualBubble: {
    text: 'Show playback shortcut',
    description:
      'Causes a shortcut (bubble in bottom left corner; ' +
      'click to immediately start playback) to appear ' +
      'when the MIDI playback control bar is closed',
  },
  showMidiPlaybackControlBar: {
    text: 'Show MIDI playback control bar',
    description: 'Show MIDI playback control bar',
  },
  scrollFollowMidiPlayback: {
    text: 'Scroll-follow MIDI playback',
    description: 'Scroll notation panel to follow MIDI playback on current page',
  },
  pageFollowMidiPlayback: {
    text: 'Page-follow MIDI playback',
    description: 'Automatically flip pages to follow MIDI playback',
  },
  highlightCurrentlySoundingNotes: {
    text: 'Highlight currently-sounding notes',
    description: 'Visually highlight currently-sounding notes in the notation panel during MIDI playback ',
  },
  selectMidiExpansion: {
    text: 'Playback expansion',
    description: 'Select expansion element to be used for MIDI playback',
  },

  // Transposition
  transposeInterval: {
    text: 'Transpose by interval',
    description:
      'Transpose encoding by chromatic interval by the most common intervals (Verovio supports the base-40 system)',
    labels: [
      'Perfect Unison',
      'Augmented Unison',
      'Diminished Second',
      'Minor Second',
      'Major Second',
      'Augmented Second',
      'Diminished Third',
      'Minor Third',
      'Major Third',
      'Augmented Third',
      'Diminished Fourth',
      'Perfect Fourth',
      'Augmented Fourth',
      'Diminished Fifth',
      'Perfect Fifth',
      'Augmented Fifth',
      'Diminished Sixth',
      'Minor Sixth',
      'Major Sixth',
      'Augmented Sixth',
      'Diminished Seventh',
      'Minor Seventh',
      'Major Seventh',
      'Augmented Seventh',
      'Diminished Octave',
      'Perfect Octave',
    ],
  },
  transposeKey: {
    text: 'Transpose to key',
    description: 'Transpose to key',
    labels: [
      'C# major / A# minor',
      'F# major / D# minor',
      'B major / G# minor',
      'E major / C# minor',
      'A major / F# minor',
      'D major / B minor',
      'G major / E minor',
      'C major / A minor',
      'F major / D minor',
      'Bb major / G minor',
      'Eb major / C minor',
      'Ab major / F minor',
      'Db major / Bb minor',
      'Gb major / Eb minor',
      'Cb major / Ab minor',
    ],
  },
  transposeDirection: {
    text: 'Pitch direction',
    description: 'Pitch direction of transposition (up/down)',
    labels: ['Up', 'Down', 'Closest'],
  },
  transposeButton: {
    text: 'Transpose',
    description: 'Applies the transposition to the notation; the encoding stays unchanged.',
  },

  // Renumber measures
  renumberMeasureContinueAcrossIncompleteMeasures: {
    text: 'Continue across incomplete measures',
    description: 'Continue measure numbers across incomplete measures (@metcon="false")',
  },
  renumberMeasuresUseSuffixAtMeasures: {
    text: 'Suffix at incomplete measures',
    description: 'Use number suffix at incomplete measures (e.g., 23-cont)',
    labels: ['none', '-cont'],
  },
  renumberMeasuresContinueAcrossEndings: {
    text: 'Continue across endings',
    description: 'Continue measure numbers across endings',
  },
  renumberMeasuresUseSuffixAtEndings: {
    text: 'Suffix at endings',
    description: 'Use number suffix at endings (e.g., 23-a)',
  },

  // Annotations
  titleAnnotations: {
    text: 'Annotations',
    description: 'Annotation settings',
  },
  showAnnotations: {
    text: 'Show annotations',
    description: 'Show annotations in notation',
  },
  showAnnotationPanel: {
    text: 'Show annotation panel',
    description: 'Show annotation panel',
  },
  annotationDisplayLimit: {
    text: 'Maximum number of annotations',
    description: 'Maximum number of annotations to display (large numbers may slow mei-friend)',
  },

  // Facsimile
  titleFacsimilePanel: {
    text: 'Facsimile panel',
    description: 'Show the facsimile images of the source edition, if available',
  },
  showFacsimilePanel: {
    text: 'Show facsimile panel',
    description: 'Show the score images of the source edition provided in the facsimile element',
  },
  selectFacsimilePanelOrientation: {
    text: 'Facsimile panel position',
    description: 'Select facsimile panel position relative to notation',
    labels: ['left', 'right', 'top', 'bottom'],
  },
  titleMeiToolbox: {
    text: 'MEI toolbox',
    description: 'Checks and manipulations of the encoding, in a panel beside the editor',
  },
  showMeiToolbox: {
    text: 'Show MEI toolbox',
    description: 'Show the MEI toolbox with its Check, Convert, Renumber, Ids, Facsimile and Rerender tabs',
  },
  selectMeiToolboxOrientation: {
    text: 'MEI toolbox position',
    description: 'Select the position of the MEI toolbox relative to the editor',
    labels: ['left', 'right', 'top', 'bottom'],
  },
  facsimileZoomInput: {
    text: 'Facsimile image zoom (%)',
    description: 'Zoom level of facsimile image (in percent)',
  },
  showFacsimileFullPage: {
    text: 'Show full page',
    description: 'Show facsimile image on full page',
  },
  showFacsimileZones: {
    text: 'Show facsimile zone boxes',
    description: 'Show facsimile zone bounding boxes',
  },
  editFacsimileZones: {
    text: 'Edit facsimile zones',
    description: 'Edit facsimile zones (will link bounding boxes to facsimile zones)',
  },
  showFacsimileTitles: {
    text: 'Show facsimile titles',
    description: 'Show facsimile titles above source images',
  },

  // Supplied element
  titleSupplied: {
    text: 'Handle editorial content',
    description: 'Control handling of editorial markup',
  },
  showMarkup: {
    text: 'Show editorial markup elements',
    description: 'Highlight all elements contained by editorial markup elements',
  },
  markupToPDF: {
    text: 'Show markup in PDF',
    description: 'Show editorial markup in PDF export',
  },
  alternativeVersionContent: {
    text: 'Content alternative encodings',
    description:
      'Choose default content of alternative encodings: newly created alternative encodings are empty or copies of the original reading',
    labels: ['empty', 'copy'],
  },
  suppliedColor: {
    text: 'Select <supplied> highlight color',
    description: 'Select <supplied> highlight color',
  },
  unclearColor: {
    text: 'Select <unclear> highlight color',
    description: 'Select <unclear> highlight color',
  },
  sicColor: {
    text: 'Select <sic> highlight color',
    description: 'Select <sic> highlight color',
  },
  corrColor: {
    text: 'Select <corr> highlight color',
    description: 'Select <corr> highlight color',
  },
  origColor: {
    text: 'Select <orig> highlight color',
    description: 'Select <orig> highlight color',
  },
  regColor: {
    text: 'Select <reg> highlight color',
    description: 'Select <reg> highlight color',
  },
  addColor: {
    text: 'Select <add> highlight color',
    description: 'Select <add> highlight color',
  },
  delColor: {
    text: 'Select <del> highlight color',
    description: 'Select <del> highlight color',
  },

  //  EDITOR SETTINGS / CODEMIRROR SETTINGS
  editorSettingsHeader: {
    text: 'Editor Settings',
  },
  cmReset: {
    text: 'Default',
    description: 'Reset to mei-friend defaults',
  },
  titleAppearance: {
    text: 'Editor appearance',
    description: 'Controls the appearance of the editor',
  },
  zoomFont: {
    text: 'Font size (%)',
    description: 'Change font size of editor (in percent)',
  },
  theme: {
    text: 'Theme',
    description: 'Select the theme of the editor',
  },
  matchTheme: {
    text: 'Notation matches theme',
    description: 'Match notation to editor color theme',
  },
  tabSize: {
    text: 'Indentation size',
    description: 'Number of space characters for each indentation level',
  },
  lineWrapping: {
    text: 'Line wrapping',
    description: 'Whether or not lines are wrapped at end of panel',
  },
  lineNumbers: {
    text: 'Line numbers',
    description: 'Show line numbers',
  },
  firstLineNumber: {
    text: 'First line number',
    description: 'Set first line number',
  },
  foldGutter: {
    text: 'Code folding',
    description: 'Enable code folding through fold gutters',
  },
  titleEditorOptions: {
    text: 'Editor behavior',
    description: 'Controls the behavior of the editor',
  },
  autoValidate: {
    text: 'Auto validation',
    description:
      'Validate the encoding automatically after each edit. When off, validate with the Validate button of the MEI toolbox or by clicking the validation status icon.',
  },
  schemaValidate: {
    text: 'Schema validation',
    description:
      'Validate the encoding against its RelaxNG schema: elements, attributes and values, as the schema named in the encoding (xml-model) or its MEI version defines them',
  },
  validatorEngine: {
    text: 'Schema validator',
    description:
      'Library used to validate the encoding against its RelaxNG schema: ' +
      'libxml2 (WebAssembly build provided by Verovio) or ' +
      'salve (JavaScript), which gives one message per error, naming the element and attribute concerned',
  },
  schematronValidate: {
    text: 'Schematron validation',
    description:
      'Validate also against the Schematron rules embedded in the schema, after schema validation. Starts once the editor has rested for two seconds and begins anew after each change; slow for large encodings. On by default for the schemas of MEI 4.0.1, 5.0 and 5.1; for other schemas it takes several seconds longer.',
  },
  autoCloseBrackets: {
    text: 'Auto close brackets',
    description: 'Automatically close brackets at input',
  },
  autoCloseTags: {
    text: 'Auto close tags',
    description: 'Automatically close tags at input',
    type: 'bool',
  },
  matchTags: {
    text: 'Match tags',
    description: 'Highlights matched tags around editor cursor',
  },
  showLinkedElements: {
    text: 'Show linked elements',
    description: 'Highlight elements referenced by the selected element (i.e., through @startid/@endid/@plist) in the editor and notation',
  },
  showTrailingSpace: {
    text: 'Highlight trailing spaces',
    description: 'Highlights unnecessary trailing spaces at end of lines',
  },
  keyMap: {
    text: 'Key map',
    description: 'Select key map',
  },

  // Verovio settings
  verovioSettingsHeader: {
    text: 'Verovio Settings',
  },
  vrvReset: {
    text: 'Default',
    description: 'Reset Verovio to mei-friend defaults',
  },

  // main.js alert messages
  safariAutoValidateWarning: {
    text:
      'On Safari, the libxml2 schema validator has to run in the browser window itself, ' +
      'because it does not run in a worker there. With automatic validation ' +
      'switched on, the interface therefore pauses briefly after each change, the ' +
      'longer the larger the encoding. Switch it off to validate on demand, by ' +
      'clicking the validation status icon, or choose salve as schema validator.',
  },
  githubLoggedOutWarning: {
    text: `You have logged out of mei-friend's GitHub integration, but your browser is still logged in to GitHub!
      <a href="https://github.com/logout" target="_blank">Click here to logout from GitHub</a>.`,
  },
  generateUrlError: {
    text: 'Cannot generate URL for local file ',
  },
  generateUrlSuccess: {
    text: 'URL successfully copied to clipboard',
  },
  generateUrlNotCopied: {
    text: 'URL not copied to clipboard, please try again!',
  },
  errorCode: { text: 'Error Code' },
  submitBugReport: { text: 'Submit bug report' },
  loadingSchema: { text: 'Loading Schema' },
  schemaLoaded: { text: 'Schema loaded' },
  noSchemaFound: { text: 'No schema information found in MEI.' },
  schemaNotFound: { text: 'Schema not found' },
  errorLoadingSchema: { text: 'Error at loading schema' },
  notValidated: { text: 'Not validated. Press here to validate.' },
  validatingAgainst: { text: 'Validating against' },
  validatedAgainst: { text: 'Validated against' },
  validationMessages: { text: 'validation messages' },
  schemaValidation: { text: 'Schema validation' },
  schematronValidation: { text: 'Schematron validation' },
  schematronValidationRunning: { text: 'running…' },
  validationSwitchedOff: { text: 'switched off' },
  schematronValidationNoRules: { text: 'no Schematron rules in the schema' },
  validationComplete: { text: 'Validation complete' },
  validationFailed: { text: 'Validation failed' },
  noErrors: { text: 'no errors' },
  errorsFound: { text: 'errors found' }, // 5 errors found

  // GitHub-menu.js
  githubRepository: { text: 'Repository' },
  githubBranch: { text: 'Branch' },
  githubFilepath: { text: 'Path' },
  githubCommit: { text: 'Commit' },
  githubCommitButton: { classes: { commitAsNewFile: { value: 'Commit as new file' } }, value: 'Commit' },
  // Let's Encode! campaign mode (see lib/lets-encode.js)
  splashLetsEncode: {
    html: "<p>You have arrived from <strong>Let's\u00a0Encode!</strong> to work on an encoding task. mei-friend is one of the editors ‘Let's\u00a0Encode!’ offers for this work. Use <strong>Save</strong> in the <strong>Task Management</strong> menu (top left) to keep your progress as you go, and <strong>Complete task</strong> when you are finished, to contribute your work to the campaign.</p>",
  },
  letsEncodeCompleteTaskButton: { text: 'Complete task' },
  letsEncodeMenuLabel: { text: 'Task Management' },
  letsEncodeLoggedInAs: { text: 'Logged in as' },
  letsEncodeSaveButton: { text: 'Save' },
  letsEncodeSaving: { text: 'Saving your work…' },
  letsEncodeSaveFailed: { text: 'Your work could not be saved.' },
  letsEncodeDismiss: { value: 'Dismiss' },
  letsEncodeLastSave: { text: 'Last save:' },
  letsEncodeLastAutosave: { text: 'Autosaved:' },
  letsEncodeSavedAt: { text: 'Saved at' },
  letsEncodeExpiresAt: { text: 'Expires at' },
  letsEncodeTimeRemaining: { text: 'remaining to complete task' },
  letsEncodeHoursShort: { text: 'h' }, // abbreviated, so it needs no plural: "1 h 20 min remaining"
  letsEncodeMinutesShort: { text: 'min' },
  letsEncodeDaysShort: { text: 'd' },
  letsEncodeAgo: { text: '{n} ago' }, // {n} is a span such as "5 min" or "2 h"
  letsEncodeJustNow: { text: 'just now' },
  letsEncodeTimeExpired: { text: 'Time to complete this task has run out' },
  letsEncodeAutosaveMinutes: {
    title: 'Autosave interval (minutes)',
    description:
      'How often your work is saved automatically while you edit, in minutes. It is only saved when you have made changes; set to 0 to turn autosave off.',
  },
  titleLetsEncode: { title: 'Let\'s\u00a0Encode!', description: 'Settings for the ‘Let\'s\u00a0Encode!’ task you are working on' },
  letsEncodeAbandonTaskButton: { text: 'Abandon task' },
  letsEncodeKeepWorking: { value: 'Keep working' },
  letsEncodeCompleteAnyway: { value: 'Complete task anyway' },
  letsEncodeAbandonConfirm: { value: 'Abandon task' },
  letsEncodeNoChangesPrompt: {
    text: 'You haven’t changed this encoding. That counts too: completing the task records that it needed no changes. Or you can keep working on it.',
  },
  letsEncodeConfirmCompletePrompt: {
    text: 'Ready to complete this task? Your work will be saved and passed on to ‘Let\'s\u00a0Encode!’, and the task will be closed.',
  },
  letsEncodeValidating: { text: 'Checking your encoding…' },
  letsEncodeInvalidPrompt: {
    text: 'Your encoding isn’t valid MEI yet, and a task can only be completed once it is. The validation report lists the problems and where to find them. You can keep saving your work in the meantime.',
  },
  letsEncodeCannotValidatePrompt: {
    text: 'Your encoding can’t be checked right now, and a task can only be completed once it is known to be valid MEI. Please save your work and try again later.',
  },
  letsEncodeAbandonPrompt: {
    text: 'Abandon this task? Your work on it will be lost, including anything you have already saved, and ‘Let\'s\u00a0Encode!’ will be told that you did not complete the task.',
  },
  letsEncodeLoading: { text: 'Fetching your task from ‘Let\'s\u00a0Encode!’…' },
  letsEncodeLogoLinkTitle: { text: 'Open your ‘Let\'s\u00a0Encode!’ campaign in a new tab (your task stays open here)' },
  letsEncodeDragOverlayText: { text: "Other files can't be opened during a ‘Let's\u00a0Encode!’ task." },
  letsEncodeCommitting: { text: 'Completing your task…' },
  letsEncodeCompleted: { text: "Task completed — sending you back to ‘Let's\u00a0Encode!’…" },
  letsEncodeCommitFailed: { text: 'Your task could not be completed.' },
  letsEncodeRetryButton: { value: 'Try again' },
  letsEncodeAbandonButton: { value: "Return to ‘Let's\u00a0Encode!’" },
  letsEncodeNoCampaignError: {
    text: "This ‘Let's\u00a0Encode!’ link is incomplete: it names no campaign, so there is nowhere to report back to. Please return to ‘Let's\u00a0Encode!’ and open the task again.",
  },
  letsEncodeMissingParameterError: { text: "The ‘Let's\u00a0Encode!’ hand-off was missing a required parameter:" },
  letsEncodeFileError: { text: 'The handed-over file could not be opened on GitHub.' },
  letsEncodeCloneError: { text: 'Your task could not be loaded from GitHub.' },
  letsEncodeRemoteChangedError: {
    text: 'The file was changed on GitHub while you were working, so your work could not be saved.',
  },
  commitLog: { text: 'Commit log' },
  githubDate: { text: 'Date' },
  githubAuthor: { text: 'Author' },
  githubMessage: { text: 'Message' },
  none: { text: 'None' },
  commitFileNameText: { text: 'File name' },
  cloneError: { text: 'Error cloning repository. ' },
  repoTooLargeError: { text: 'The repository is too large to clone: ' },
  repoSizeWarning: {
    text: 'To open the requested file from GitHub, mei-friend will need to clone this rather large repository. Are you sure you wish to proceed? Size of data to be downloaded: ',
  },
  repoSizeWarningCancel: {
    text: 'Cancel',
  },
  repoSizeWarningProceed: {
    text: 'Proceed',
  },
  forkRepository: { text: 'Fork repository' },
  forkError: { text: 'Sorry, could not fork repository' },
  forkBranchMissingError: {
    text: 'Sorry, your existing fork does not contain the requested branch, and it could not be created there. Please update or delete your fork and try again. Branch',
  },
  loadingFile: { text: 'Loading file' },
  loadFileError: { text: 'Sorry, could not read file from repository' },
  loadingFromGithub: { text: 'Loading from Github' },
  logOut: { text: 'Log out' },
  githubLogout: { text: 'Log out' },
  selectRepository: { text: 'Select repository' },
  selectBranch: { text: 'Select branch' },
  commitMessageInput: { placeholder: 'Updated using mei-friend online' },
  reportIssueWithEncoding: { value: 'Report issue with encoding' },
  clickToOpenInMeiFriend: { text: 'Click to open in mei-friend' },
  repoAccessError: { text: 'Sorry, cannot access repositories for supplied user or organisation' },
  allComposers: { text: 'All composers' }, // fork-repository.js

  // Utils renumber measures
  renumberMeasuresModalText: { text: 'Renumber measures' },

  // Code checker @accid.ges
  accidGesCodeCheckerTitle: {
    text: 'Checking @accid.ges attributes (against key signature, measure-wise accids, and ties).',
  },
  metConCodeCheckerTitle: {
    text: 'Checking meter conformance (at least one layer per staff has beat number given in meter signature).',
  },
  codeCheckerFix: { text: 'Fix' },
  codeCheckerFixAll: { text: 'Fix all' },
  codeCheckerIgnore: { text: 'Ignore' },
  codeCheckerIgnoreAll: { text: 'Ignore all' },
  codeCheckerStop: { text: 'Stop' },
  codeCheckerStopped: { text: 'Check stopped.' },
  codeCheckerCheckingCode: { text: 'Checking code...' },
  codeCheckerNoAccidMessagesFound: { text: 'All accid.ges attributes seem correct.' },
  codeCheckerMeterConformanceMessage: { text: 'All measures conform to their time signatures.' },
  codeCheckerMeasure: { text: 'Measure' },
  codeCheckerStaff: { text: 'Staff' },
  codeCheckerNote: { text: 'Note' },
  codeCheckerHasBoth: { text: 'has both' },
  codeCheckerHasMultiple: { text: 'has multiple' },
  codeCheckerKeepOne: { text: 'Keep one' },
  codeCheckerAnd: { text: 'and' },
  codeCheckerHasADurationOf: { text: 'has a duration of' },
  codeCheckerInsteadOf: { text: 'instead of' },
  codeCheckerRemove: { text: 'Remove' },
  codeCheckerFixTo: { text: 'Fix to' },
  codeCheckerAdd: { text: 'Add' },
  codeCheckerWithContradictingContent: { text: 'with contradicting content' },
  codeCheckerWithAgreeingContent: { text: 'with agreeing content' },
  codeCheckerTiedNote: { text: 'Tied note' },
  codeCheckerNotSamePitchAs: { text: 'not same pitch as' },
  codeCheckerNotSameOctaveAs: { text: 'not same octave as' },
  codeCheckerNotSameAsStartingNote: { text: 'not same as in starting note' },
  codeCheckerExtra: { text: 'extra' }, // superfluous
  codeCheckerHasExtra: { text: 'has extra' }, // has superfluous
  codeCheckerLacksAn: { text: 'lacks an' },
  codeCheckerBecauseAlreadyDefined: { text: 'because it has been defined earlier in the measure' },

  // Code checker: linked elements
  linkedElementsCodeCheckerTitle: {
    text: 'Checking linked elements (references via startid, endid, plist, and other linking attributes).',
  },
  codeCheckerNoLinkedElementsIssues: { text: 'All linked element references found in the encoding.' },
  codeCheckerLinkedElementNotFound: { text: '— target not found in encoding' },
  codeCheckerLinkingAttrEmpty: { text: '— linking attribute has no value' },
  codeCheckerPlistMultipleBlanks: { text: '— contains multiple or surrounding spaces between items' },

  // Lyrics entry in the notation
  lyricsEntryNoNote: { text: 'Select a note, a chord, or a syllable to enter lyrics.' },
  lyricsEntryMarkup: { text: 'This syllable contains markup; please edit it in the encoding.' },
  lyricsEntrySeveralSyllables: {
    text: 'This note carries several syllables in one verse; please edit them in the encoding.',
  },
  lyricsEntryEndOfLine: { text: 'The last note has been reached; {n} pasted syllables are left over.' },
  lyricsEntryNotWritten: { text: 'The syllable could not be written to the encoding.' },
  lyricsEntryNotShown: { text: 'Lyrics entry ended, because its note could not be shown in the notation.' },
  lyricsEntryPull: { text: 'Pull: click or drag to move this syllable and those after it to an earlier note' },
  lyricsEntryPush: { text: 'Push: click or drag to move this syllable and those after it to a later note' },
  lyricsEntryNoPull: { text: 'Lyrics can only be pulled to a note without a syllable directly before them.' },
  lyricsEntryNoPush: {
    text: 'Lyrics can only be pushed where a note without a syllable follows before the next rest.',
  },
  lyricsEntryNothingToMove: { text: 'There is no syllable here to push or pull.' },

  // Warning for missing ids
  missingIdsWarningAlert: {
    text: 'mei-friend is unable to scroll to the selected elements in the encoding. Please add ids to the encoding.',
  },
};
