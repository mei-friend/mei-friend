/**
 * Language file for Esperanto.
 */

import * as att from '../lib/attribute-classes.js';
import { heart } from '../css/icons.js';
import { getChangelogUrl, getDocsUrl } from '../lib/utils.js';

export const lang = {
  // Splash screen
  aboutMeiFriend: { text: 'Pri mei-friend ' },
  showSplashScreen: {
    text: 'Montri komenca ekrano ĉe ŝarĝo',
    description: 'Montru la mei-friend komenca ekrano kiam la aplikaĵo estas ŝargita',
  },
  splashUpdateIndicator: {
    html: `
      La sekva teksto estis ĝisdatigita ekde la lasta fojo kiam vi agnoskis la komencan ekranon. Por detaloj, bonvolu <a href="${getChangelogUrl()}" target="_blank">konsulti la ŝanĝoprotokolon</a>.`,
  },
  splashLastUpdated: { text: 'Teksto laste ĝisdatigita je: ' },
  splashBody: {
    html: `
    <p>
      mei-friend estas redaktanto por <a href="https://music-encoding.org" target="_blank">muzikaj kodadoj</a>, gastigita ĉe
      <a href="https://mdw.ac.at" target="_blank">mdw &ndash; Universitato de Muziko kaj Prezentartoj de Vieno</a>. 
      Bonvolu konsulti nian <a href="${getDocsUrl()}" target="_blank">ampleksan dokumentadon</a> por 
      pliaj informoj.
    </p>
    <p>
      Kvankam mei-friend estas retumila aplikaĵo, viaj personaj datumoj (inkluzive de la kodado, kiun vi redaktas, kaj viaj aplikaĵaj agordoj) estas konservitaj en la <a href="https://developer.mozilla.org/en-US/docs/Web/API/Window/localStorage" target="_blank">loka stokado</a> de via retumilo kaj ne estas konservitaj en niaj serviloj. Por protekti viajn GitHub-alirajn akreditaĵojn, via GitHub-ensaluta seanco (inkluzive de via alira ĵetono) estas konservata en la servilo de mei-friend anstataŭ en via retumilo; via retumilo tenas nur netravideblan seancan identigilon.
    </p>
    <p>
      Datumoj estas transdonitaj al GitHub nur kiam vi eksplicite petas ĝin (ekz., kiam vi ensalutas al GitHub, ŝarĝas vian kodadon de aŭ kontribuas al GitHub-deponejo, aŭ kiam vi petas, ke GitHub Action-fluo estu rulita por vi). Simile, datumoj estas transdonitaj al via elektita Solid-provizanto nur kiam vi eksplicite petas ĝin (ekz., kiam vi ensalutas al Solid, aŭ ŝarĝas aŭ konservas standoff-notojn). Por sekurigi viajn alirajn akreditaĵojn, ĉiuj interagoj kun GitHub estas direktataj tra prokura servilo gastigita de mdw – Universitato de Muziko kaj Prezentartoj de Vieno, kiu aldonas viajn akreditaĵojn al tiuj petoj el via ensaluta seanco. Ĉi tiu servilo agas kiel peranto inter via retumilo kaj GitHub, kaj ne konservas la enhavon transdonitan tra ĝi; kiel ĉe iu ajn retservilo, pet-metadatumoj (kiel la nomoj de deponejoj kaj dosieroj, kiujn vi aliras) povas aperi en ĝiaj teknikaj protokoloj.
    </p>
    <p>
      Ni uzas <a href="https://matomo.org/" target="_blank">Matomo</a>
      por kolekti anonimajn uzo-statistikojn. Tio inkluzivas vian mallongan IP-adreson (permesanta geolokigon ĝis landnivelo, sed neniun plian identigon), vian foliumilon kaj operaciumon, de kie vi venis (t.e., la referanta retejo), la tempon kaj daŭron de via vizito, kaj la paĝojn kiujn vi vizitis. Tiu informo estas konservita en la Matomo-okaziga servilo situanta sur serviloj de mdw &ndash; Universitato de Muziko kaj Prezentartoj de Vieno, kaj ne estas dividata kun triaj partioj.
    </p>
    <p>
      Lut-tabulaturoj estas konvertitaj al MEI uzante 
      <a href="https://bitbucket.org/bayleaf/luteconv/" target="_blank">luteconv</a> disvolvita de Paul Overell, 
      per la <a href="https://codeberg.org/mdwRepository/luteconv-webui" target="_blank">luteconv-webui servo</a> 
      disvolvita de Stefan Szepe kaj <a href="https://luteconv.mdw.ac.at" target="_blank">gastigita de la mdw</a>. 
      Ĉi tiu servo kreas rete alireblajn kopiojn de viaj kodadoj kiel parto de la konverta procezo, 
      sed ĉi tiuj estas alireblaj nur per unika ligila haŝvaloro, kaj estas perioda forigita.
    </p>
    <p>
      La Verovio-ilareto estas ŝargita el <a href="https://verovio.org" target="_blank">https://verovio.org</a>, gastigata de
      <a href="https://rism.digital/" target="_blank">RISM Digital Switzerland</a>. 
      Tio ebligas al mei-friend resti aktualigita kun la plej nova ilaretoversio kaj
      provizi elekton de ĉiuj subtenataj versioj tra la agordaro. 
      Kiam uzante mei-friend, do via IP-adreso estas videbla por RISM Digital.
    </p>
    <p>
      Fine, MIDI ludado estas prezentata uzante la SGM_plus sonfonton provizitan de Google Magenta, kaj liverita
      tra googleapis.com. Via IP-adreso estas do videbla por Google kiam vi ekigas MIDI ludadon. Se vi
      ne deziras tion okazi, bonvolu eviti la uzon de la MIDI ludofunkcio.
    </p>
    <p>
      mei-friend estas disvolvita de
      <a href="https://iwk.mdw.ac.at/werner-goebl" target="_blank">Werner Goebl</a> kaj
      <a href="https://iwk.mdw.ac.at/david-weigl" target="_blank">David M. Weigl</a> ĉe la Departemento de Muzika
      Akustiko &ndash; Viena Sonstilo ĉe mdw &ndash; Universitato de Muziko kaj Prezentartoj de Vieno, kaj
      estas permesita sub la
      <a href="https://spdx.org/licenses/AGPL-3.0-or-later.html" target="_blank"
        >GNU Affero General Public License v3.0</a
      >. Bonvolu konsulti nian
      <a href="${getDocsUrl('about/')}" target="_blank">rekonaĵopaĝon</a> por pliaj
      informoj pri kontribuantoj kaj la malfermfontaj komponentoj kiuj estas reuzitaj en nia projekto. Ni dankas
      niajn kunlaborantojn pro iliaj kontribuoj kaj gvidado.
    </p>
    <p>
      La disvolvado de la mei-friend estas financita per la
      <a href="https://fwf.ac.at" target="_blank">Aŭstra Scienco-Fondo (FWF)</a> sub la projektoj
      <a href="https://iwk.mdw.ac.at/signature-sound-vienna/" target="_blank"
        >P 34664-G (Signature Sound Vienna)</a
      >,
      <a href="https://e-laute.info" target="_blank">I 6019 (E-LAUTE)</a> kaj <a href="https://lets-encode.mdw.ac.at" target="_blank">PAT 2277625 (Let's\u00a0Encode!)</a>.
    </p>`,
  },
  splashGotItButtonText: { text: 'Mi komprenas!' },
  splashVersionText: { text: 'Versio' },
  splashAlwaysShow: {
    text: 'Ĉiam montru ĉi tiun komenca ekrano',
    description: 'Ĉiam montru ĉi tiun komenca ekrano ĉe la ŝarĝo de la aplikaĵo',
  },
  splashAlwaysShowLabel: {
    text: 'Ĉiam montru ĉi tiun komenca ekrano',
    description: 'Ĉiam montru ĉi tiun komenca ekrano ĉe la ŝarĝo de la aplikaĵo',
  },

  // Ĉefmenuo
  githubLoginLink: { text: 'Ensaluti' },

  month: {
    jan: 'Januaro',
    feb: 'Februaro',
    mar: 'Marto',
    apr: 'Aprilo',
    may: 'Majo',
    jun: 'Junio',
    jul: 'Julio',
    aug: 'Aŭgusto',
    sep: 'Septembro',
    oct: 'Oktobro',
    nov: 'Novembro',
    dec: 'Decembro',
  },
  // FILE MENU ITEM
  fileMenuTitle: { text: 'Dosierujo' },
  openMeiText: { text: 'Malfermi dosieron' },
  openUrlText: { text: 'Malfermi URL-on' },
  openExample: {
    text: 'Publika repertuaro',
    description: 'Malfermi liston de publika-domena repertuaro',
  },
  importMusicXml: { text: 'Importi MusicXML' },
  importHumdrum: { text: 'Importi Humdrum' },
  importPae: { text: 'Importi PAE, ABC' },
  saveMeiText: { text: 'Konservi MEI' },
  saveMeiBasicText: { text: 'Konservi kiel Basan MEI' },
  saveMusicXml: { text: 'Konservi kiel MusicXML' },
  musicXmlExportFailed: { text: 'Eksporto al MusicXML malsukcesis' },
  saveSvg: { text: 'Konservi SVG' },
  saveMidi: { text: 'Konservi MIDI' },
  printPreviewText: { text: 'Antaŭrigardi PDF' },
  generateUrlText: { text: 'Generi mei-friend URL-on' },

  // EDIT/CODE MENU ITEM
  editMenuTitle: { text: 'Kodo' },
  undoMenuText: { text: 'Malfari' },
  redoMenuText: { text: 'Refari' },
  startSearchText: { text: 'Serĉi' },
  findNextText: { text: 'Trovi venontan' },
  findPreviousText: { text: 'Trovi antaŭan' },
  replaceMenuText: { text: 'Anstataŭi' },

  // search panel of the editor
  searchPanelFind: { text: 'Serĉi' },
  searchPanelReplace: { text: 'Anstataŭigi' },
  searchPanelMatchCase: { text: 'Distingi usklecon' },
  searchPanelWholeWord: { text: 'Nur tutaj vortoj' },
  searchPanelRegex: { text: 'Uzi regulan esprimon' },
  searchPanelPrevious: { text: 'Antaŭa rezulto (Shift+Enter)' },
  searchPanelNext: { text: 'Sekva rezulto (Enter)' },
  searchPanelClose: { text: 'Fermi (Escape)' },
  searchPanelToggleReplace: { text: 'Montri aŭ kaŝi anstataŭigon' },
  searchPanelReplaceOne: { text: 'Anstataŭigi' },
  searchPanelReplaceAll: { text: 'Anstataŭigi ĉiujn' },
  searchPanelNoResults: { text: 'Neniuj rezultoj' },
  searchPanelOf: { text: 'el' },
  searchPanelInvalidRegex: { text: 'Nevalida esprimo' },

  // compare view of the editor (differences to the last commit)
  compareWithLastCommitText: { text: 'Kompari kun la lasta enmeto' },
  githubCompareButton: { value: 'Montri ŝanĝojn' },
  compareViewLastCommit: { text: 'Lasta enmeto' },
  compareViewCurrent: { text: 'Nuna kodigo' },
  compareViewChanges: { text: 'Ŝanĝoj' },
  compareViewNoChanges: { text: 'Neniuj ŝanĝoj' },
  compareViewPrevious: { text: 'Antaŭa ŝanĝo' },
  compareViewNext: { text: 'Sekva ŝanĝo' },
  compareViewIgnoreWhitespace: { text: 'Ignori ŝanĝojn de spacetoj kaj taboj (ekz. deŝovon)' },
  compareViewMaximize: { text: 'Maksimumigi aŭ restarigi la komparan vidon' },
  compareViewClose: { text: 'Fermi (Escape)' },
  compareViewRevert: { text: 'Malfari ĉi tiun ŝanĝon al la lasta enmeto' },
  compareViewCollapsed: { text: 'Identa teksto faldita. Klaku por malfaldi.' },
  compareViewNotAvailable: { text: 'Ĉi tiu dosiero ne havas version en la lasta enmeto por kompari.' },
  compareViewShowChanges: { text: 'Montri ŝanĝojn ekde la lasta enmeto' },
  compareViewUnchanged: { text: 'Ne disponebla: la kodigo ne havas ŝanĝojn ekde la lasta enmeto.' },
  compareViewNotFromGithub: { text: 'Ne disponebla: nur por kodigoj malfermitaj el GitHub.' },

  indentSelectionText: { text: 'Indentigi elekton' },
  reformatEncodingText: {
    text: 'Reformati per XML-analizilo',
    description:
      'Reformatas la tutan kodadon per la XML-analizilo: atributoj ordigitaj (unue xml:id, poste alfabete), normigita XML-seriigo (ekz. duoblaj citiloj, malplenaj elementoj kiel memfermaj etikedoj, signoreferencoj kiel signoj), ĉiuj linioj krommarĝenigitaj.',
  },
  reformatEncodingDone: { text: 'Kodado reformatita per la XML-analizilo ({lines} linioj).' },
  reformatEncodingParseError: { text: 'Ne eblas reformati: la kodado ne estas bone formita XML.' },
  surroundWithTagsText: { text: 'Ĉirkaŭi per etikedoj' },
  surroundWithLastTagText: { text: 'Ĉirkaŭi per ' },
  jumpToLineText: { text: 'Salti al linio' },
  toMatchingTagText: { text: 'Iri al kongrua etikedo' },
  manualValidateText: { text: 'Validigi' },

  // VIEW MENU ITEM
  viewMenuTitle: { text: 'Vido' },
  notationTop: { text: 'Notado supre' },
  notationBottom: { text: 'Notado malsupre' },
  notationLeft: { text: 'Notado maldekstre' },
  notationRight: { text: 'Notado dekstre' },
  showSettingsMenuText: { text: 'Agordoj panelo' },
  showAnnotationMenuText: { text: 'Priskriba panelo' },
  showFacsimileMenuText: { text: 'Faksimila panelo' },
  showPlaybackControlsText: { text: 'Stiraj kontroliloj' },
  showMeiToolboxMenuText: { text: 'MEI-ilarkesto' },
  facsimileTop: { text: 'Faksimila supre' },
  facsimileBottom: { text: 'Faksimila malsupre' },
  facsimileLeft: { text: 'Faksimila maldekstre' },
  facsimileRight: { text: 'Faksimila dekstre' },
  meiToolboxTop: { text: 'MEI-ilarkesto supre' },
  meiToolboxBottom: { text: 'MEI-ilarkesto malsupre' },
  meiToolboxLeft: { text: 'MEI-ilarkesto maldekstre' },
  meiToolboxRight: { text: 'MEI-ilarkesto dekstre' },

  // MANIPULATE MENU ITEM
  manipulateMenuTitle: { text: 'Manipuli' },
  invertPlacementText: { text: 'Inverti lokon' },
  betweenPlacementText: { text: 'Interlokigo' },
  addVerticalGroupText: { text: 'Aldoni vertikalan grupon' },
  deleteText: { text: 'Forigi elementon' },
  pitchChromUpText: { text: 'Kromatike pli supren' },
  pitchChromDownText: { text: 'Kromatike pli malsupren' },
  pitchUpDiatText: { text: 'Diatonike pli supren' },
  pitchDownDiatText: { text: 'Diatonike pli malsupren' },
  pitchOctaveUpText: { text: 'Transpreni 1 oktavon supren' },
  pitchOctaveDownText: { text: 'Transpreni 1 oktavon malsupren' },
  staffUpText: { text: 'Elemento 1 notliniaron supren' },
  staffDownText: { text: 'Elemento 1 notliniaron malsupren' },
  increaseDurText: { text: 'Pligrandigi daŭron' },
  decreaseDurText: { text: 'Malpligrandigi daŭron' },
  toggleDotsText: { text: 'Ŝalti punktadon' },
  increaseHorizontalOffsetText: { text: 'Pligrandigi horizontalan deŝovon' },
  decreaseHorizontalOffsetText: { text: 'Malpligrandigi horizontalan deŝovon' },
  increaseVerticalOffsetText: { text: 'Pligrandigi vertikalan deŝovon' },
  decreaseVerticalOffsetText: { text: 'Malpligrandigi vertikalan deŝovon' },
  cleanAccidText: { text: 'Kontroli @accid.ges' },
  meterConformanceText: { text: 'Kontroli @metcon' },
  checkLinkedElementsText: { text: 'Kontroli ligitajn elementojn' },
  renumberMeasuresTestText: { text: ' Reenumeri taktojn (testo)' },
  renumberMeasuresExecText: { text: ' Reenumeri taktojn (ekzekuti)' },
  convertAttributesToElementsText: {
    text: 'Konverti atributojn al elementoj',
    description:
      'Konvertas atributojn, kiuj ankaŭ esprimeblas kiel elementoj, al tiuj elementoj, ekz. @accid, @artic, @syl, @fermata, @tie, @slur, @gliss ĉe notoj kaj akordoj, aŭ kleflajn, tonalajn kaj taktajn atributojn ĉe staffDef kaj scoreDef.',
  },
  convertAttributesToElementsSummary: { text: 'Atributoj konvertitaj al {list}.' },
  convertAttributesToElementsNone: { text: 'Neniuj atributoj troviĝis, kiuj konverteblas al elementoj.' },
  convertAttributesToElementsProblems: { text: '{count} atributoj ne konverteblis.' },
  // CHECKER PANEL
  meiToolboxTabCheck: {
    text: 'Kontroli',
    description:
      'Kontrolas en la kodado sonantajn akcidencojn (@accid.ges), taktodaŭrojn (@metcon) kaj ligojn inter elementoj (@startid, @endid, @plist, …). Listigas ĉiun trovitan problemon, kun korekto kie eblas.',
  },
  meiToolboxTabConvert: {
    text: 'Konverti',
    description:
      'Konvertas elektitajn atributojn en ekvivalentajn elementojn (ekz. @accid en <accid>), aŭ elementojn reen en atributojn, kiam neniu informo perdiĝas.',
  },
  meiToolboxTabRenumber: {
    text: 'Renumeri',
    description:
      'Renumeras la taktojn (@n) sinsekve, kun agordeblaj sufiksoj por taktoj, kiuj daŭrigas antaŭan takton, kaj por taktoj en finaĵoj.',
  },
  meiToolboxCheckButton: { text: 'Kontroli' },
  meiToolboxTestButton: { text: 'Testi', description: 'Listigi, kio estus ŝanĝita, sen ŝanĝi la kodadon' },
  meiToolboxRenumberButton: { text: 'Renumeri' },
  meiToolboxAttrToElButton: { text: 'Atributoj → elementoj' },
  meiToolboxElToAttrButton: { text: 'Elementoj → atributoj', description: 'Konvertas elementojn al atributoj, kiam neniu informo perdiĝas; aliaj elementoj restas kaj estas listigitaj.' },
  meiToolboxAll: { text: 'ĉiuj' },
  meiToolboxNone: { text: 'neniu' },
  meiToolboxFilter: { text: 'Filtri rezultojn' },
  meiToolboxRunAgain: { text: 'Ruli denove' },
  meiToolboxHideOptions: { text: 'Kaŝi opciojn' },
  meiToolboxOutdated: { text: '(la kodado ŝanĝiĝis intertempe, la rezultoj eble estas malaktualaj)' },
  meiToolboxNoResults: { text: 'Ankoraŭ neniuj rezultoj. Elektu la opciojn kaj rulu.' },
  meiToolboxGroupsSelected: { text: '{n} el {total} atributgrupoj' },
  meiToolboxCheckAccidGes: { text: 'Akcidencoj (@accid.ges)' },
  meiToolboxCheckMetcon: { text: 'Taktodaŭroj (@metcon)' },
  meiToolboxCheckLinked: { text: 'Ligitaj elementoj (@startid, @endid, @plist, …)' },
  meiToolboxClose: { text: 'Fermi la MEI-ilarkeston' },
  meiToolboxMoreTabs: { text: 'Pliaj langetoj' },
  meiToolboxTabValidate: {
    text: 'Validigi',
    description:
      'Validigas la kodadon en du paŝoj: laŭ ĝia skemo (RelaxNG), kiu difinas la permesatajn elementojn kaj atributojn, kaj laŭ la Schematron-reguloj enmetitaj en la skemo, kiuj starigas pliajn kondiĉojn (ekzemple, ke ligarko bezonas finon). Mesaĝoj estas markitaj en la redaktilo; alklaku mesaĝon por iri al ĝia linio. La validiga stato-piktogramo en la angulo de la redaktilo montras la rezulton kaj malfermas ĉi tiun langeton.',
  },
  meiToolboxValidateButton: {
    text: 'Validigi',
    description:
      'Validigas la kodadon nun, laŭ la subaj elektoj. Ne necesas dum aŭtomata validigo estas ŝaltita.',
  },
  meiToolboxValidateLine: { text: 'Linio' },
  meiToolboxValidateNothing: { text: 'Validigo malŝaltita' },
  meiToolboxValidateAutomatic: { text: 'aŭtomate' },
  meiToolboxValidateOnDemand: { text: 'laŭpete' },
  meiToolboxTabIds: {
    text: 'Id-oj',
    description:
      'Aldonas xml:id-ojn al elementoj sen ili, donas novan al ĉiu elemento aŭ forigas ilin, krom tiuj, al kiuj oni referencas. Referencoj ene de la kodado estas ĝisdatigitaj.',
  },
  meiToolboxTabFacsimile: {
    text: 'Faksimilo',
    description:
      'Ligas la kodadon al paĝobildoj: enprenas faksimilon el alia dosiero aŭ aldonas la mankantajn surfaces, po unu por ĉiu paĝosalto.',
  },
  meiToolboxTabReformat: {
    text: 'Reformati',
    description:
      'Reskribas la tutan kodadon, per Verovio aŭ la XML-analizilo, kaj difinas la ordon de atributoj, kiun mei-friend uzas, kiam ĝi reskribas elementojn.',
  },
  meiToolboxTabTranspose: {
    text: 'Transponi',
    description:
      'Transponas la notacion al alia tonalo aŭ je intervalo. Nur la notacio estas transponata; la kodigo restas kia ĝi estas.',
  },
  meiToolboxIdsAdd: { text: 'Aldoni xml:id-ojn (al elementoj sen tia)' },
  meiToolboxIdsChange: {
    text: 'Ŝanĝi xml:id-ojn (novan por ĉiu elemento)',
    description: 'Atribuas novan xml:id al ĉiu elemento. Referencoj ene de ĉi tiu kodigo estas ĝisdatigitaj, sed ligiloj el aliaj dosieroj, prinotoj, faksimilaj iloj aŭ URL-oj, kiuj montras al la malnovaj xml:id-oj, ne plu funkcios.',
  },
  meiToolboxIdsRemove: { text: 'Forigi xml:id-ojn (krom tiuj, al kiuj oni referencas)' },
  meiToolboxIdsButton: { text: 'Apliki' },
  meiToolboxIdsAdded: { text: '{n} aldonitaj' },
  meiToolboxIdsChanged: { text: '{n} ŝanĝitaj' },
  meiToolboxIdsRemoved: { text: '{n} forigitaj' },
  meiToolboxIdsKept: { text: '{n} konservitaj' },
  meiToolboxIdsReferences: { text: '{n} referencoj ĝisdatigitaj' },
  meiToolboxIdsKeptReason: { text: 'referencata ene de la kodigo' },
  meiToolboxIdsNothing: { text: 'Nenio farenda: neniu xml:id estis aldonita, ŝanĝita aŭ forigita.' },
  meiToolboxIdsCancelled: { text: 'Nuligita, la kodigo restas senŝanĝa.' },
  meiToolboxFacsimileInfo: {
    text: 'Ligi la kodigon al paĝbildoj: enigi faksimilon el alia dosiero aŭ aldoni la ankoraŭ mankantajn surfacojn, po unu por ĉiu paĝosalto.',
  },
  meiToolboxFacsimileIngest: { text: 'Enigi faksimilon…' },
  meiToolboxFacsimileAddMissing: {
    text: 'Aldoni mankantajn surfacojn',
    description: 'Aldonas tion, kio mankas: faksimilon, se ne ekzistas, surfacon kun lokokupa graphic por ĉiu paĝo ankoraŭ sen tia, kaj pb@facs montrantan al ĝi. Paĝoj estas kongruigataj kun la jam ekzistantaj surfacoj, kiuj restas senŝanĝaj.',
  },
  meiToolboxFacsimileAdded: { text: 'Aldonitaj surfacoj: {n}' },
  meiToolboxFacsimileLinked: { text: 'Paĝoj ligitaj al jam ekzistanta surfaco: {n}' },
  meiToolboxFacsimileCreated: { text: 'Faksimilo aldonita.' },
  meiToolboxFacsimileUpToDate: { text: 'Ĉiu paĝo jam havas sian surfacon; nenio aldonita.' },
  meiToolboxFacsimileZones: { text: '{n} zonoj' },
  meiToolboxFacsimileSummary: { text: '{surfaces} surfacoj, {zones} zonoj' },
  meiToolboxFacsimileNone: { text: 'Ĉi tiu kodigo ne havas faksimilon.' },
  meiToolboxReformatVerovio: {
    text: 'Per Verovio',
    description: 'Lasas Verovion reskribi la kodigon el sia propra reprezento.',
  },
  meiToolboxReformatVerovioNote: {
    text: 'Verovio skribas la kodigon el sia propra reprezento, en sia propra formato kaj atributordo.',
  },
  meiToolboxReformatXml: {
    text: 'Per la XML-analizilo',
    description: 'Reformatas la kodigon per la XML-analizilo: la enhavo restas, nur la formato kaj la atributordo ŝanĝiĝas. Same kiel Kodo → Reformati per la XML-analizilo.',
  },
  meiToolboxReformatUnchanged: { text: 'La kodigo restas senŝanĝa.' },
  meiToolboxReformatDone: { text: '{lines} linioj' },
  meiToolboxAttributeOrder: {
    text: 'Atributordo',
    description: 'La ordo, en kiu atributoj estas skribataj, kiam ajn mei-friend reskribas elementon.',
    labels: ['kiel kodigite', 'alfabete', 'xml:id unue, poste alfabete', 'propra…'],
  },
  meiToolboxAttributeOrderPattern: {
    text: 'Ordoŝablono',
    description: 'Atributnomoj disigitaj per spacoj aŭ komoj, en la dezirata ordo, ekz. „xml:id n label *“. Nomo finiĝanta per * kongruas kun ĉiuj atributoj kun tiu prefikso (clef.*). Unuopa * reprezentas ĉiujn ne nomitajn atributojn, alfabete; sen ĝi ili konservas sian ordon ĉe la fino. Nomspacaj deklaroj ĉiam venas unue.',
  },

  // MEI TOOLBOX: Transpose tab
  meiToolboxTransposeInfo: {
    text: 'Transponas nur la notacion; la kodigo restas kia ĝi estas, krom la noto sube. Por transponi ankaŭ la kodigon, transponu ĉi tie kaj poste reskribu ĝin per „Per Verovio“ en la langeto Reformati.',
  },
  meiToolboxTransposeReset: {
    text: 'Restarigi',
    description: 'Forigas la transponon, tiel ke la notacio denove aperas en la kodigita alteco.',
  },
  meiToolboxTransposeDone: { text: 'La notacio estas transponita ({what}).' },
  meiToolboxTransposeRemoved: { text: 'La transpono estis forigita.' },
  meiToolboxTransposeNone: { text: 'Nenio farenda: neniu transpono estas aplikata.' },
  meiToolboxTransposeAddDirective: {
    text: 'Aldoni transponan noton',
    description:
      'Skribas en la pgHead de la partituro linion, kiu nomas la tonalon de la transpono kaj la tonalon de la kodigo. Ĝi estas forigita, kiam la transpono estas restarigita.',
  },
  meiToolboxTransposeDirectiveText: { text: 'Transponita al {new}\noriginalo: {original}' },
  meiToolboxTransposeDirectiveUnknown: { text: 'Transponita: {what}' },
  meiToolboxTransposeDirectiveAdded: { text: 'La transpona noto estis skribita en la pgHead.' },
  meiToolboxTransposeDirectiveRemoved: { text: 'La transpona noto estis forigita el la pgHead.' },
  // MEI toolbox: Lyrics tab
  meiToolboxTabLyrics: {
    text: 'Kantoteksto',
    description:
      'La kantoteksto de unu strofo de notliniaro kiel simpla teksto. La tekstkampo montras la kantotekston ekde la komenca noto; redaktu, tajpu aŭ algluu ĝin tie, kaj „Apliki“ skribas ĝin al la notoj.',
  },
  meiToolboxLyricsInfo: {
    text: 'Po unu silabo por noto, ekzemple: In ei-nem Bäch-lein hel-le, da schoss in fro--her__ Eil. Dividstreko kunigas la silabojn de vorto, substreko metas plilongigan strekon post vorto; ĉiu plia dividstreko aŭ substreko tenas la silabon por plia noto, kun aŭ sen spacetoj inter ili. Asterisko lasas noton sen silabo. Silaboj en kunigaj krampoj enhavas markadon aŭ elizion kaj restas kiaj ili estas.',
  },
  meiToolboxLyricsPlaceholder: { text: 'In ei-nem Bäch-lein hel-le,\nda schoss in fro--her__ Eil\ndie lau-ni-sche Fo-rel-le\nvor-ü-ber__ wie ein Pfeil.' },
  meiToolboxLyricsSetStart: {
    text: 'Komenci ĉe la elektita noto',
    description:
      'Prenas la noton, akordon aŭ silabon elektitan en la notacio kiel la lokon, kie la teksto komenciĝas, kaj montras la kantotekston de tie ĝis la fino de la notliniaro. Se pluraj notoj de notliniaro estas elektitaj, la teksto validas por la segmento de la unua ĝis la lasta el ili.',
  },
  meiToolboxLyricsNoStart: {
    text: 'Ankoraŭ neniu komenca noto: elektu noton en la notacio, poste alklaku „Komenci ĉe la elektita noto“.',
  },
  meiToolboxLyricsStartLost: { text: 'La komenca noto {id} ne plu estas en la kodigo; bonvolu difini ĝin denove.' },
  meiToolboxLyricsEndLost: {
    text: 'La noto, per kiu la segmento finiĝas, ne plu estas en ĉi tiu notliniaro; bonvolu difini la komencan noton denove.',
  },
  meiToolboxLyricsMeasure: { text: 't. {n}' },
  meiToolboxLyricsScopeStaff: { text: 'Notliniaro {n}' },
  meiToolboxLyricsScopeLayer: { text: 'tavolo {n}' },
  meiToolboxLyricsScopeVerse: { text: 'strofo {n}' },
  meiToolboxLyricsScopeFrom: { text: 'ekde {note}' },
  meiToolboxLyricsScopeTo: { text: 'ĝis {note}' },
  meiToolboxLyricsScopeToEnd: { text: 'ĝis la fino de la notliniaro' },
  meiToolboxLyricsVerse: {
    text: 'Strofo',
    description: 'La numero de la strofo, kiu estas montrata kaj skribata.',
  },
  meiToolboxLyricsPerSlur: {
    text: 'Unu silabo por ligarko',
    description:
      'Notoj sub ligarko kune ricevas unu silabon, tiel ke melismo markita per ligarko ne bezonas substrekojn. Ŝanĝo de ĉi tiu opcio denove dismetas la tekston sub la notoj: se tio metas silabojn sur aliajn notojn, „Apliki“ skribas ilin; „Reŝargi el la kodigo“ montras la kantotekston tia, kia la opcio legas ĝin. Silaboj, kiujn la kodigo havas ĉe notoj sub ligarko, estas montrataj en la teksto; kun la opcio ŝaltita, „Apliki“ movas la kantotekston al unu silabo por ligarko.',
  },
  meiToolboxLyricsCountText: { text: 'Teksto: {syllables} silaboj sur {notes} notoj' },
  meiToolboxLyricsCountNotes: { text: 'kodigo: {notes} notoj, kiuj povas porti silabon' },
  meiToolboxLyricsInSync: { text: 'sinkrona kun la kodigo' },
  meiToolboxLyricsNotApplied: { text: '{n} ŝanĝoj ne aplikitaj' },
  meiToolboxLyricsNotAppliedOne: { text: '1 ŝanĝo ne aplikita' },
  meiToolboxLyricsNotWritten: { text: 'ankoraŭ ne en la kodigo: difinu komencan noton, poste apliku' },
  meiToolboxLyricsTabDirty: {
    text: 'La teksto en ĉi tiu langeto havas ŝanĝojn, kiuj ne estas aplikitaj al la kodigo.',
  },
  meiToolboxLyricsApplyButton: {
    text: 'Apliki',
    description:
      'Skribas la tekston al la notoj, ekde la komenca noto, kiel unu malfareblan paŝon. La teksto estas ĉio, kio estas en sia segmento: notoj, kiujn ĝi lasas sen silabo, perdas la sian.',
  },
  meiToolboxLyricsReload: {
    text: 'Reŝargi el la kodigo',
    description: 'Forĵetas la ŝanĝojn en la tekstkampo kaj montras la kantotekston tia, kia la kodigo havas ĝin.',
  },
  meiToolboxLyricsHyphenate: {
    text: 'Dividi en silabojn',
    description:
      'Metas dividstrekojn inter la silabojn de la vortoj, laŭ la vortdividaj reguloj de la elektita lingvo: en la elektita teksto, aŭ en la tuta teksto. Vortoj, kiuj jam havas dividstrekon, restas kiaj ili estas, tiel ke dua trairo konservas viajn korektojn. Nur la teksto ŝanĝiĝas; „Apliki“ skribas ĝin al la notoj. Kontrolu la rezulton: la reguloj estas faritaj por presita teksto kaj de tempo al tempo maltrafas silabon.',
  },
  meiToolboxLyricsLanguage: {
    labels: ['Lingvo…', 'Detekti lingvon', 'Angla', 'Franca', 'Germana', 'Itala', 'Latina'],
  },
  meiToolboxLyricsLanguageInfo: {
    text: 'La lingvo, kies vortdividaj reguloj dividas la vortojn. Ĝi estas prenita el xml:lang, kie la kodigo indikas ĝin ĉe la kantoteksto; alie ĝi estas la laste elektita lingvo. „Detekti lingvon“ rekonas la lingvon laŭ la malgrandaj vortoj de la teksto kaj bezonas por tio unu aŭ du liniojn; se ĝi trovas neniun, aŭ malĝustan, elektu la lingvon mem.',
  },
  meiToolboxLyricsLanguageDetected: { text: 'Detektita: {language}' },
  meiToolboxLyricsHyphenated: { text: '{n} vortoj dividitaj' },
  meiToolboxLyricsHyphenatedOne: { text: '1 vorto dividita' },
  meiToolboxLyricsHyphenatedNone: { text: 'neniu vorto dividita' },
  meiToolboxLyricsHyphenatedKept: { text: 'jam dividitaj: {n}' },
  meiToolboxLyricsHyphenateFailed: {
    text: 'La vortdividaj reguloj por la lingvo „{language}“ ne povis esti ŝargitaj.',
  },
  meiToolboxLyricsApplied: { text: 'aplikita' },
  meiToolboxLyricsUnderneath: {
    text: 'La kantoteksto en la kodigo ŝanĝiĝis, post kiam la tekstkampo estis redaktita; „Apliki“ superskribus ĝin kiel listigite.',
  },
  meiToolboxLyricsReadProtected: {
    text: 'Silaboj skribitaj en kunigaj krampoj: {n}. Ili enhavas markadon aŭ elizion, ne redakteblas ĉi tie kaj devas resti ĉe siaj notoj.',
  },
  meiToolboxLyricsNothing: {
    text: 'La kantoteksto ĉi-supre nun kongruas kun tiu en la kodigo. Se vi ŝanĝos ĝin, la efikoj al la kodigo estos listigitaj ĉi tie.',
  },
  meiToolboxLyricsMore: { text: '… kaj {n} pliaj' },
  meiToolboxLyricsSummary: { text: '{syllables} silaboj' },
  meiToolboxLyricsUnchanged: { text: '{n} senŝanĝaj' },
  meiToolboxLyricsAdded: { text: '{n} novaj' },
  meiToolboxLyricsChanged: { text: '{n} ŝanĝitaj' },
  meiToolboxLyricsRemoved: { text: '{n} forigitaj' },
  meiToolboxLyricsExtenders: { text: 'plilongigaj strekoj: {added} aldonitaj, {dropped} forigitaj' },
  meiToolboxLyricsProblemsTest: { text: 'problemoj ({n}): „Apliki“ skribus nenion' },
  meiToolboxLyricsProblems: { text: 'problemoj ({n}): nenio estis skribita' },
  meiToolboxLyricsLeftOver: { text: 'silaboj sen noto: {n}' },
  meiToolboxLyricsDropped: { text: 'silaboj forlasitaj pro manko de notoj: {n}' },
  meiToolboxLyricsSurplus: { text: 'Silaboj sen noto, kiuj estus forlasitaj ({n}): {text}' },
  meiToolboxLyricsSurplusDropped: { text: 'Silaboj forlasitaj pro manko de notoj ({n}): {text}' },
  meiToolboxLyricsProtected: {
    text: 'portas {syllable}, kiu ne redakteblas ĉi tie; la teksto devas konservi ĝin, en kunigaj krampoj, ĉe ĉi tiu noto.',
  },
  meiToolboxLyricsMisplaced: {
    text: '{syllable} ne estas tio, kion ĉi tiu noto portas; silabo en kunigaj krampoj ne ŝanĝeblas nek moveblas ĉi tie.',
  },
  meiToolboxLyricsNoId: {
    text: 'ne havas xml:id kaj ne estas skribebla; unue aldonu xml:id-ojn en la langeto Id-oj.',
  },
  meiToolboxLyricsUnderSlur: {
    text: 'Notoj sub ligarko, kiuj portas silabon: {n}. Kun „Unu silabo por ligarko“ ŝaltita, „Apliki“ denove dismetas la kantotekston, po unu silabo por ligarko; malŝaltu la opcion por lasi ilin, kie ili estas.',
  },
  meiToolboxLyricsUnderSlurNote: { text: 'sub ligarko' },
  meiToolboxLyricsSlurSwitchedOff: {
    text: '„Unu silabo por ligarko“ estas malŝaltita por ĉi tiu kodigo, ĉar ĝi havas silabojn ĉe notoj sub ligarkoj ({n}). Ŝaltu ĝin por denove dismeti la kantotekston, po unu silabo por ligarko.',
  },
  meiToolboxLyricsSlursNotRead: {
    text: 'Ligarkoj sen komenca kaj fina noto (@startid, @endid), ne legitaj kiel melismoj: {n}.',
  },

  codeCheckerFixShown: { text: 'Korekti {n} montritajn' },
  codeCheckerIgnoreShown: { text: 'Ignori {n} montritajn' },
  convertGroupAccid: { text: 'Skribitaj akcidencoj (@accid)' },
  convertGroupAccidGes: { text: 'Sonantaj akcidencoj (@accid.ges)' },
  convertGroupArtic: { text: 'Artikulacioj (@artic, @artic.ges)' },
  convertGroupSyl: { text: 'Kantoteksto (@syl)' },
  convertGroupFermata: { text: 'Fermatoj (@fermata)' },
  convertGroupTie: { text: 'Ligaturoj (@tie)' },
  convertGroupSlur: { text: 'Ligarkoj (@slur)' },
  convertGroupGliss: { text: 'Glisandoj (@gliss)' },
  convertGroupDefinitions: { text: 'Klefo, tonalo, taktindiko, mensuro (staffDef, scoreDef)' },
  convertGroupLabels: { text: 'Grupsimboloj kaj etikedoj (staffGrp, staffDef)' },
  convertAttributesToElementsTestSummary: { text: 'Atributoj estus konvertitaj al {list}.' },
  convertElementsToAttributesSummary: { text: 'Elementoj konvertitaj al atributoj: {list}.' },
  convertElementsToAttributesTestSummary: { text: 'Elementoj estus konvertitaj al atributoj: {list}.' },
  convertElementsToAttributesProblems: { text: '{count} elementoj ne konverteblis.' },
  convertElementsToAttributesNone: { text: 'Neniuj elementoj troviĝis, kiuj konverteblas al atributoj.' },
  elementsToAttributesConfirmation: { text: '<b>Elementoj → atributoj</b>\n\nAtentu: ĉi tiu operacio povas rompi eksterajn ligilojn.\n\n{count} el la konvertotaj elementoj havas xml:id, kiu estas forigita kune kun la elemento. Elementoj referencitaj ene de ĉi tiu dosiero ne estas konvertitaj.\n\nLigiloj el aliaj dosieroj, prinotoj konservitaj ekster ĉi tiu dosiero, faksimilaj iloj aŭ URL-oj, kiuj montras al ĉi tiuj xml:id-oj, ne plu funkcios.' },
  elementsToAttributesProceed: { text: 'Konverti' },
  elementsToAttributesCancel: { text: 'Nuligi' },
  convertScopeAll: { text: 'Amplekso: tuta kodado (elektu tekston en la redaktilo por limigi la konverton)' },
  convertScopeSelection: { text: 'Amplekso: elekto, linioj {from}–{to}' },
  convertSelectionSuffix: { text: 'elekto' },
  renumberMeasuresStartNumber: {
    text: 'Komenca numero',
    description:
      'Numero de la unua kompleta takto; ĉiuj sekvaj taktoj estas numerataj ekde ĝi. Nekompleta unua takto (@metcon="false", ekz. antaŭtakto) ricevas numeron je unu malpli, do kun komenca numero 1 ĝi ricevas 0 (krom se ‘Daŭrigi trans nekompletajn taktojn’ estas ŝaltita).',
  },
  renumberMeasuresRestartAtMdiv: {
    text: 'Rekomenci ĉe ĉiu mdiv',
    description:
      'Rekomencas la numeradon de la komenca numero ĉe ĉiu mdiv (movimento), anstataŭ daŭre kalkuli tra la tuta kodado.',
  },
  renumberMeasuresUnchanged: { text: 'neŝanĝita' },
  renumberMeasuresSummary: { text: '{total} taktoj, {changed} renumeritaj.' },
  renumberMeasuresSummaryTest: { text: '{total} taktoj, {changed} estus renumeritaj.' },
  renumberMeasuresNoMeasures: { text: 'Neniuj taktoj trovitaj.' },
  addIdsText: { text: 'Aldoni id-ojn al MEI' },
  removeIdsText: { text: 'Forigi id-ojn el MEI' },
  changeIdsText: {
    text: 'Ŝanĝi id-ojn en MEI (rompas eksterajn ligilojn)',
    description:
      'Atribuas novan xml:id al ĉiu elemento (aŭ al la elektitaj elementoj). Referencoj ene de ĉi tiu dosiero estas ĝisdatigitaj, sed ligiloj el aliaj dosieroj, prinotoj, faksimilaj iloj aŭ URL-oj, kiuj montras al la malnovaj xml:id-oj, ne plu funkcios.',
  },
  changeIdsConfirmation: {
    text: '<b>Ŝanĝi id-ojn en MEI</b>\n\nAtentu: ĉi tiu operacio rompas eksterajn ligilojn.\n\n{changed} xml:id-oj estos ŝanĝitaj kaj {added} novaj xml:id-oj aldonitaj; {references} referencoj ene de ĉi tiu dosiero estos ĝisdatigitaj.\n\nLigiloj el aliaj dosieroj, prinotoj, faksimilaj iloj aŭ URL-oj, kiuj montras al la malnovaj xml:id-oj, ne plu funkcios.',
  },
  changeIdsProceed: { text: 'Ŝanĝi id-ojn' },
  changeIdsCancel: { text: 'Nuligi' },
  reRenderMeiVerovio: { text: ' Reeldoni per Verovio' },
  addFacsimile: { text: 'Aldoni facsimilan elementon' },
  ingestFacsimileText: { text: 'Enigi faksimilon' },
  ingestFacsimileTitle: { text: 'Enkonsumado de faksimilo' },
  ingestFacsimileProgress: { text: '{file}: {done} el {total} zonoj traktitaj.' },
  ingestFacsimileDoneTitle: { text: 'Faksimilo enkonsumita' },
  ingestFacsimileStoppedTitle: { text: 'Enkonsumado de faksimilo haltigita' },
  ingestFacsimileSummary: {
    text: 'Faksimilo el {file} kun {surfaces} surfacoj (surface) kaj {zones} zonoj enmetita antaŭ body; atributoj @facs aldonitaj al {added} elementoj.',
  },
  ingestFacsimileStopped: {
    text: 'Haltigita post {done} el {total} zonoj. La ĝisnunaj ŝanĝoj estas malfareblaj per unu paŝo.',
  },
  ingestFacsimileProblems: { text: '{count} problemoj okazis:' },
  ingestFacsimileNotFound: { text: '{type} kun n="{n}" ne trovita.' },
  ingestFacsimileNotUnique: { text: '{type} kun n="{n}" ne unika.' },
  ingestFacsimileNoId: { text: '{type} kun n="{n}" ne havas xml:id, @facs ne aldonita.' },
  ingestFacsimileNotInEditor: { text: '{type} kun n="{n}" ne trovita en la redaktilo, @facs ne aldonita.' },
  ingestFacsimileNoFacsimile: {
    text: 'Enkonsumado de faksimilo malsukcesis: neniu elemento facsimile trovita en {file}.',
  },
  ingestFacsimileNoBody: { text: 'Enkonsumado de faksimilo malsukcesis: neniu elemento body trovita en la kodigo.' },
  ingestFacsimileNoBodyInEditor: {
    text: 'Neniu elemento body trovita en la redaktilo, elemento facsimile ne enmetita.',
  },

  // INSERT MENU ITEM
  insertMenuTitle: { text: 'Enmeti' },
  addNoteText: { text: 'Aldoni noton' },
  convertNoteToRestText: { text: 'Noto(j) <=> paŭzo(j)' },
  toggleChordText: { text: 'Noto(j) <=> akordo' },
  addDoubleSharpText: { html: 'Duobla diezo &#119082;' },
  addSharpText: { html: 'Diezo &#9839;' },
  addNaturalText: { html: 'Natura &#9838;' },
  addFlatText: { html: 'Bema &#9837;' },
  addDoubleFlatText: { html: 'Duba bema &#119083;' },
  addTempoText: { text: 'Tempo' },
  addDirectiveText: { text: 'Direktivo' },
  addDynamicsText: { text: 'Dinamiko' },
  addLyricsText: { text: 'Kantoteksto' },
  addSlurText: { text: 'Ligarko' },
  addTieText: { text: 'Ligaturo' },
  addCrescendoHairpinText: { text: 'Kresĉendo-signo' },
  addDiminuendoHairpinText: { text: 'Diminuendo-signo' },
  addBeamText: { text: 'Rebro' },
  addBeamSpanText: { text: 'Rebro trans taktoj' },
  addArpeggioText: { text: 'Arpeĝo' },
  addFermataText: { text: 'Fermato' },
  addGlissandoText: { text: 'Glitsono' },
  addPedalDownText: { text: 'Pedalo malsupren' },
  addPedalUpText: { text: 'Pedalo supren' },
  addTrillText: { text: 'Trilo' },
  addTurnText: { text: 'Turniĝo' },
  addTurnLowerText: { text: 'Suba turniĝo' },
  addMordentText: { text: 'Mordento' },
  addMordentUpperText: { text: 'Supra mordento' },
  addOctave8AboveText: { text: 'Oktavo (8va supre)' },
  addOctave15AboveText: { text: 'Oktavo (15va supre)' },
  addOctave8BelowText: { text: 'Oktavo (8va malsupre)' },
  addOctave15BelowText: { text: 'Oktavo (15va malsupre)' },
  addGClefChangeBeforeText: { text: 'G-klefo antaŭe' },
  addGClefChangeAfterText: { text: 'G-klefo poste' },
  addFClefChangeBeforeText: { text: 'F-klefo antaŭe' },
  addFClefChangeAfterText: { text: 'F-klefo poste' },
  addCClefChangeBeforeText: { text: 'C-klefo antaŭe' },
  addCClefChangeAfterText: { text: 'C-klefo poste' },
  toggleStaccText: { text: 'Stakato' },
  toggleAccentText: { text: 'Akĉento' },
  toggleTenutoText: { text: 'Tenuto' },
  toggleMarcatoText: { text: 'Markato' },
  toggleStaccissText: { text: 'Stakatisimo' },
  toggleSpiccText: { text: 'Spicato' },

  // HELP MENU ITEM
  helpMenuTitle: { text: 'Helpo' },
  goToHelpPageText: { text: 'mei-friend helpaj paĝoj' },
  goToCheatSheet: { text: 'mei-friend furora folio' },
  showChangelog: { text: 'mei-friend ŝanĝoprotokolo' },
  goToGuidelines: { text: 'MEI Orientlinioj' },
  consultGuidelinesForElementText: { text: 'Orientlinioj por nuna elemento' },
  provideFeedback: { text: 'Proponi reenigojn' },
  resetDefault: { text: 'Rekomenci al defaŭlta' },

  // panel icons
  showMidiPlaybackControlBarButton: { description: 'Ŝalti MIDI Stirkontrolan Barilon' },
  showFacsimileButton: { description: 'Ŝalti Faksimila Panelo' },
  showAnnotationsButton: { description: 'Ŝalti Priskriban Panelon' },
  showSettingsButton: { description: 'Montri Agordojn Panelon' },

  // Footer texts
  leftFooter: {
    html:
      'Gastigita de <a href="https://iwk.mdw.ac.at" target="_blank">IWK</a> ' +
      'ĉe <a href="https://mdw.ac.at" target="_blank">mdw</a>, kun ' +
      heart +
      ' el Vieno. ' +
      '<a href="https://iwk.mdw.ac.at/impressum" target="_blank">Imprinto</a>.',
  },
  loadingVerovio: { text: 'Ŝarĝante Verovio' },
  verovioLoaded: { text: 'ŝargita' },
  convertedToPdf: { text: 'konvertita al PDF' },
  statusBarCompute: { text: 'Kalkuli' },
  notationStaleXmlInvalid: { text: 'Bildigo paŭzita – atendante validan XML' },
  notationErrorBadgeLabel: { text: 'Verovio-eraro:' },
  notationErrorBadgeLabelPlural: { text: 'Verovio-eraroj:' },
  notationWarningBadgeLabel: { text: 'Verovio-averto:' },
  notationWarningBadgeLabelPlural: { text: 'Verovio-avertoj:' },
  notationBadgeClickToExpand: { text: 'klaku por malfaldi' },
  notationBadgeClickToContract: { text: 'klaku por faldi' },
  middleFooterPage: { text: 'paĝo' },
  middleFooterOf: { text: 'de' },
  middleFooterLoaded: { text: 'ŝargita' },

  // Control menu
  verovioIcon: {
    description: `mei-friend laboraktiveco:
    horloĝa rotacio montras Verovia aktiveco,
    kontraŭhorloĝa rotacismo rapideco de laboranto`,
  },
  decreaseScaleButton: { description: 'Malkreski notadon' },
  verovioZoom: { description: 'Skaligi grandon de notado' },
  increaseScaleButton: { description: 'Pligrandigi notadon' },
  pagination1: { html: 'Paĝo&nbsp;' },
  pagination3: { html: '&nbsp;de' },
  sectionSelect: { description: 'Navigi al koditsekcio/fina strukturo' },
  firstPageButton: { description: 'Iri al unua paĝo' },
  previousPageButton: { description: 'Iri al antaŭa paĝo' },
  paginationLabel: { description: 'Navigado de paĝo: klaku por enigi mem-manan paĝon por montri' },
  nextPageButton: { description: 'Iri al sekva paĝo' },
  lastPageButton: { description: 'Iri al lasta paĝo' },
  flipCheckbox: { description: 'Aŭtomate flugi al kodokursora pozicio' },
  flipButton: { description: 'Mane flugi al kodokursora pozicio' },
  breaksSelect: { description: 'Difini sistemo/paĝa-pauza konduto de notado' },
  breaksSelectNone: { text: 'Nenio' },
  breaksSelectAuto: { text: 'Aŭtomata' },
  breaksSelectMeasure: { text: 'Takto' },
  breaksSelectLine: { text: 'Sistemo' },
  breaksSelectEncoded: { text: 'Sistemo kaj paĝo' },
  breaksSelectSmart: { text: 'Saĝa' },
  choiceSelect: { description: 'Choose displayed content for choice elements' },
  choiceDefault: { text: '(default choice)' },
  noChoice: { text: '(nenia elekto disponebla)' },
  updateControlsLabel: { text: 'Ĝisdatigo', description: 'KontrolĜisdatigo konduto de notado post ŝanĝoj en kodado' },
  liveUpdateCheckbox: { description: 'Aŭtomate ĝisdatigi notadon post ŝanĝoj en kodado' },
  codeManualUpdateButton: { description: 'Mane ĝisdatigi notadon' },
  engravingFontSelect: { description: 'Elekti gravejfonton' },
  textFontSelect: { description: 'Elekti tekstan tiparon' },
  backwardsButton: { description: 'Navigi maldekstren en notado' },
  forwardsButton: { description: 'Navigi dekstren en notado' },
  upwardsButton: { description: 'Navigi supren en notado' },
  downwardsButton: { description: 'Navigi malsupren en notado' },
  speedLabel: {
    text: 'Rapidigado',
    description:
      'En rapidigada reĝimo, nur la nuna paĝo estas sendita al Verovio por malpliiĝi la rendertempo kun grandaj dosieroj',
  },

  // PDF/print preview panel
  pdfSaveButton: { text: 'Konservi PDF-on', description: 'Konservi kiel PDF-on' },
  pdfCloseButton: { description: 'Fermi vidon por presado' },
  pagesLegendLabel: { text: 'Paĝoramo', singlePage: 'paĝo', multiplePages: 'Paĝoj' },
  selectAllPagesLabel: { text: 'Ĉiuj' },
  selectCurrentPageLabel: { text: 'Nuna paĝo' },
  selectFromLabel: { text: 'de' },
  selectToLabel: { text: 'al' },
  selectPageRangeLabel: { text: 'Paĝoramo:' },
  pdfPreviewSpeedModeWarning: {
    text:
      'Nur la nuna paĝo estas rendigita al PDF, ĉar estas aktivigita rapidigada reĝimo. ' +
      'Forvitu rapidigada reĝimo por elekti de ĉiuj paĝoj.',
  },
  pdfPreviewNormalModeTitle: { text: 'Elektu paĝoramon por konservi en PDF.' },

  // Facsimile panel
  facsimileIcon: { description: 'Faksimila panelo' },
  facsimileDecreaseZoomButton: { description: 'Malkreski notadon bildon' },
  facsimileZoom: { description: 'Agordi grandon de notadobildo' },
  facsimileIncreaseZoomButton: { description: 'Pligrandigi notadon bildon' },
  facsimileFullPageLabel: { text: 'Plena paĝo', description: 'Montri tutan faksimilan bildon de paĝo' },
  facsimileFullPageCheckbox: { description: 'Montri tutan faksimilan bildon de paĝo' },
  facsimileShowZonesLabel: { text: 'Montri zonajn kadrojn', description: 'Montri zonajn kadrojn de faksimilo' },
  facsimileShowZonesCheckbox: { description: 'Montri zonajn kadrojn de faksimilo' },
  facsimileEditZonesCheckbox: { description: 'Redakti zonojn de faksimilo' },
  facsimileEditZonesLabel: { text: 'Redakti zonojn', description: 'Redakti zonojn de faksimilo' },
  facsimileCloseButton: { description: 'Fermi faksimilan panelon' },
  facsimileDefaultWarning: { text: 'Neniu faksimila enhavo por montri.' },
  facsimileNoSurfaceWarning: {
    text: 'Neniu surfaca elemento trovita por ĉi tiu paĝo.\n(Eble mankas komenca pb elemento.)',
  },
  facsimileNoZonesFullPageWarning: { text: 'Faksimilo sen zonoj nur videbla en plenpaĝa reĝimo.' },
  facsimileImgeNotLoadedWarning: { text: 'Bildo ne ŝargiĝis' },

  // Drag'n'drop
  dragOverlayText: { text: 'Alglitu vian eniran dosieron ĉi tien.' },

  // Public repertoire
  openUrlHeading: { text: 'Malfermi rete alŝutitan kodon per URL' },
  openUrlInstructions: {
    text:
      'Bonvolu elekti el la publika repertuaro aŭ enigi la URL de ' +
      'rete alŝutita muzika kodo sube. Noto: La gastiga servilo devas ' +
      'subteni CORS (cross-origin resource sharing - kunhavigo de fontoj inter diversaj originoj).',
  },
  publicRepertoireSummary: { text: 'Publika repertuaro' },
  sampleEncodingsComposerLabel: { text: 'Komponisto:' },
  sampleEncodingsEncodingLabel: { text: 'Kodo:' },
  sampleEncodingsOptionLabel: { text: 'Elektu kodon...' },
  openUrlButton: { text: 'Malfermi URL' },
  openUrlCancel: { text: 'Malfari' },
  proposePublicRepertoire: {
    html:
      'Ni bonvenigas proponojn por ' +
      '<a href="https://github.com/mei-friend/mei-friend/issues/new?template=public_repertoire.md" target="_blank" >' +
      'aldonoj al la publika repertuaro' +
      '</a>.',
  },
  openUrlChooseEncodingText: { text: 'Elektu kodon...' },
  openUrlChooseComposerText: { text: 'Elektu komponiston...' },
  openUrlOpenEncodingByUrlText: { text: 'Malfermi rete alŝutitan kodon per URL' },

  // GitHub actions modal
  githubActionsHeadingText: { text: 'Peti GitHub ago-fluon:' },
  githubActionStatusMsgWaiting: { text: 'Bonvolu esti pacienca dum GitHub pritraktas vian fluon...' },
  githubActionStatusMsgFailure: { text: 'Ne povis ruli la fluon - GitHub-stato' },
  githubActionsRunCompletedMsg: { text: 'Plenumado de laborfluo finita:' },
  githubActionsRunFailedMsg: { text: 'Ne eblis fini plenumadon de laborfluo:' },
  githubActionsGitHubStatusLink: { text: 'GitHub-stato' },
  githubActionsRunButton: { text: 'Ruli fluon' },
  githubActionsSupplyWorkpackageDefinition: { text: 'Provizu laborkapsulan difinon' },
  githubActionsRequiresWorkpackageDefinition: {
    text: 'Ĉi tiu GitHub Action postulas laborkapsulan difinon. Bonvolu provizi unu (URL de difino-JSON-objekto) en la mei-friend-agordoj.',
  },
  githubActionsRunButtonReload: { text: 'Reŝargi MEI-dosieron' },
  githubActionsCancelButton: { text: 'Malfari' },
  githubActionsInputSetterFilepath: { text: 'Kopii nunan dosieran vojon al enigo' },
  githubActionsInputSetterSelection: { text: 'Kopii nunan MEI-elekton al enigo' },
  githubActionsNoSummaryProvided: {
    text: 'Neniu resumo provizita. Bonvolu vidi la supre GitHub-statan ligilon por detaloj.',
  },
  githubActionsWaitingOpenLink: { text: 'Sekvi la staton de la laborfluo en GitHub' },
  githubActionsDisabledTooltip: {
    text: 'Malfermu kodigon el ĉi tiu deponejo por ruli GitHub Actions-laborfluojn.',
  },
  githubActionsDisabledDirtyTooltip: {
    text: 'Enmetu viajn lokajn ŝanĝojn por ruli GitHub Actions-laborfluojn.',
  },
  githubActionsWorkpackageConfigInvalidResponse: {
    text: 'La specifita JSON-agorda dosiero ne konformas al la atendita skemo. Bonvolu konsulti la dokumentadon por detaloj.',
  },
  titleGithubActions: {
    text: 'Uzi GitHub Actions',
    description: 'Labori kun GitHub Actions kiam disponeblaj en deponejo',
  },
  enableGithubActions: {
    text: 'Montri disponeblajn GitHub Actions',
    description: 'Listigi disponeblajn GitHub Actions dum navigado en deponejo en GitHub-menuo',
  },
  supplyWorkpackageGithubActionsConfiguration: {
    text: 'Laborkapsula difino',
    description: 'Uzi GitHub Actions laborkapsulan difinan dosieron',
  },

  // Fork modals
  forkRepoGithubText: { text: 'Branĉi GitHub deponejon' },
  forkRepoGithubExplanation: {
    text: 'La ligilo, kiun vi sekvis, ' + 'kreos branĉon de la sekva deponejo por redaktado en mei-friend:',
  },
  forkRepoGithubConfirm: { text: 'Ĉu tio estas en ordo?' },
  forkRepositoryInstructions: {
    text:
      'Bonvolu elekti el la publika repertuaro aŭ enigi la ' +
      'nomon de GitHub-uzanto aŭ organizo kaj la nomon de la deponejo sur GitHub sube. ' +
      'Via branĉo estos havebla en la menuo GitHub.',
  },
  forkRepositoryGithubText: { text: 'Branĉi GitHub deponejon' },
  forkRepertoireSummary: { text: 'Publika repertuaro' },
  forkRepertoireComposerLabel: { text: 'Komponisto:' },
  forkRepertoireOrganizationLabel: { text: 'Organizo:' },
  forkRepertoireOrganizationOption: { text: 'Elektu GitHub-organizon...' },
  forkRepertoireRepositoryLabel: { text: 'Deponejo:' },
  forkRepertoireRepositoryOption: { text: 'Elektu kodon...' },
  forkRepositoryInputName: { placeholder: 'GitHub-uzanto aŭ organizo' },
  forkRepositoryInputRepoOption: { text: 'Elektu deponejon' },
  forkRepositoryToSelectorText: { text: 'Branĉi al: ' },
  forkRepositoryButton: { text: 'Branĉi deponejon' },
  forkRepositoryCancel: { text: 'Malfari' },
  forkProposePublicRepertoire: {
    html:
      'Ni bonvenigas proponojn por ' +
      '<a target="_blank" href="https://github.com/mei-friend/mei-friend/issues/new?template=public_repertoire.md">' +
      'aldonoj al la publika repertuaro' +
      '</a>.',
  },

  // CodeMirror editor
  selectTagNameForEnclosure: { text: 'Elekti etikedon por ĉirkaŭaĵo' },
  selectTagNameForEnclosureOkButton: { value: 'En ordo' },
  selectTagNameForEnclosureCancelButton: { value: 'Malfari' },

  // Restore Solid session overlay
  solidExplanation: {
    description:
      'Solid estas decentralizita platformo por socia ligita datumaro. Ensaluti en Solid por krei starajn antaŭeco-analizojn uzante ligita datumaro (RDF).',
  },
  solidProvider: { description: 'Bonvolu elekti Solid identa provizanton (IdP) aŭ precizigi vian propran.' },
  solidLoginBtn: { text: 'Ensaluti' },
  solidOverlayCancel: {
    html: 'Restarigi Solid-sesonon - premu la <span>esc</span> klavon aŭ klaku ĉi tie por malfari',
  },
  solidWelcomeMsg: { text: 'Bonvenon, ' },
  solidLogout: { text: 'Elsaluti' },
  solidLoggedOutWarning: {
    html: `Vi elsalutis el mei-friend's Solid-integrado, sed via retumilo ankoraŭ estas ensalutita en Solid!
      <a id="solidIdPLogoutLink" target="_blank">Klaku ĉi tie por elsaluti el Solid</a>.`,
  },

  // Annotation panel
  annotationCloseButtonText: { text: 'Fermi la Panelon de Notoj' },
  hideAnnotationPanelButton: { description: 'Fermi la Panelon de Notoj' },
  closeAnnotationPanelButton: { description: 'Fermi la Panelon de Notoj' },
  markupToolsButton: { description: 'Iloj de markiloj' },
  annotationToolsButton: { description: 'Iloj de Notoj' },
  annotationListButton: { description: 'Listigi Notojn' },
  writeAnnotStandoffText: { text: 'Reteja Noto' },
  annotationToolDomainSelectorLegend: { text: 'Elekti konservejon de notoj' },
  annotationToolTargetTypeSelectorLegend: {
    text: 'Speco de celo',
    description: 'Elekti specon de celo de la noto',
  },
  annotationToolTargetTypeElements: {
    description: 'Noti la elektitajn MEI-elementojn per @plist.',
  },
  annotationToolTargetTypeElementsLabel: {
    text: 'Listigo de elementoj',
    description: 'Noti la elektitajn MEI-elementojn per @plist.',
  },
  annotationToolTargetTypeRange: {
    description: 'Noti la amplekson de la elektitaj MEI-elementoj per @startid kaj @endid',
  },
  annotationToolTargetTypeRangeLabel: {
    text: 'Amplekso de elementoj',
    description: 'Noti la amplekson de la elektitaj MEI-elementoj per @startid kaj @endid',
  },
  annotationToolTargetTypeInterval: {
    description: 'Noti la tempintervalon respondan al la elektitaj MEI-elementoj per @tstamp kaj @tstamp2',
  },
  annotationToolTargetTypeIntervalLabel: {
    text: 'Metrika amplekso',
    description: 'Noti la tempintervalon respondan al la elektitaj MEI-elementoj per @tstamp kaj @tstamp2',
  },
  insertInlineAnnotationLegend: { text: 'Enmeti noton' },
  insertStandoffAnnotationLegend: { text: 'Enmeti apartan (stand-off) noton' },
  annotationToolsIdentifyTitle: { text: 'Identigi' },
  annotationToolsIdentifySpan: { text: 'Identigi Muzikan Objekton' },
  annotationToolsHighlightTitle: { text: 'Emfazi' },
  annotationToolsHighlightSpan: { text: 'Emfazi' },
  annotationToolsDescribeTitle: { text: 'Priskribi' },
  annotationToolsDescribeSpan: { text: 'Priskribi' },
  annotationToolsLinkTitle: { text: 'Ligi' },
  annotationToolsLinkSpan: { text: 'Ligi' },
  listAnnotations: { text: 'Neniu notoj disponeblas.' },
  addWebAnnotation: { text: 'Ŝargi Retejan Noto(n)' },
  loadWebAnnotationMessage: { text: 'Entajpu la URL de Reteja Noto aŭ Enhavo de Retejaj Notoj' },
  loadWebAnnotationMessage1: { text: 'Ne eblis ŝargi la provizitan URL-on' },
  loadWebAnnotationMessage2: { text: 'bonvolu reprovi' },
  noAnnotationsToDisplay: { text: 'Neniu notoj por montri' },
  flipPageToAnnotationText: { description: 'Turni paĝon al ĉi tiu noto' },
  describeMarkup: { description: 'Priskribu ĉi tiun markadon' },
  deleteMarkup: { description: 'Forigu ĉi tiun markadon' },
  deleteMarkupConfirmation: { text: 'Ĉu vi certas, ke vi volas forigi ĉi tiun markadon?' },
  deleteAnnotation: { description: 'Forigi ĉi tiun noton' },
  deleteAnnotationConfirmation: { text: 'Ĉu vi certas ke vi volas forigi ĉi tiun noton?' },
  makeStandOffAnnotation: {
    description: 'Stenda-RDF Statuso',
    descriptionSolid: 'Konservi en Solid kiel RDF',
    descriptionToLocal: 'Malfermi stenda-RDF noton en nova langeto',
  },
  makeInlineAnnotation: {
    description: 'Klaku por enlinia noto',
    descriptionCopy: 'Kopii xml:id al la poŝtelefono',
  },
  pageAbbreviation: { text: 'p.' },
  elementsPlural: { text: 'elementoj' },
  askForLinkUrl: { text: 'Bonvolu enmeti URL-adreson por ligi' },
  drawLinkUrl: { text: 'Malfermi en nova langeto' },
  askForDescription: { text: 'Bonvolu enmeti tekstan priskribon por apliki' },
  maxNumberOfAnnotationAlert: {
    text1: 'La nombro de anot-elementoj superas agordeblan "Maksimuman nombron de notoj"',
    text2: 'Novaj notoj ankoraŭ povas esti kreitaj kaj montrataj se "Montri notojn" estas ŝaltita.',
  },
  annotationsOutsideScoreWarning: {
    text: 'Bedaŭrinde, estas neeble enmeti notojn ekster &lt;score&gt;',
  },
  rangedAnnotationInvalidSelection: {
    text1: 'La noto ne skribeblas, ĉar almenaŭ unu elemento en la elekto ne havas xml:id.',
    text2: 'Bonvolu doni identigilojn per „Manipuli“ -> „Aldoni ID-ojn al MEI“ kaj reprovu.',
  },
  annotationWithoutIdWarning: {
    text1: 'Ne eblas enmeti noton ĉar la MEI ankorpunkto ne havas xml:id.',
    text2: 'Bonvolu aljuđi identigilojn elektante "Mankanĝi" -> "Re-rendi MEI (kun id-etoj)" kaj provi denove.',
  },
  // Markup tools
  respSelect: {
    text: 'Elekti markad-respondecon',
    description: 'Elekti identigilon de respondeco',
  },
  selectionSelect: {
    text: 'Defaŭlta elekto por markado',
    description: 'Elektu ĉu nova kreita markado devus ĉirkaŭi la elektitajn elementojn, artikulaciojn aŭ akcidentojn',
    labels: ['Elektitaj elementoj', 'Artikulado', 'Okaza'],
    valuesDescriptions: [
      'Aldonu markigon al elektitaj elementoj.',
      'Aldonu markigon al artikuladoj en la elektado.',
      'Aldonu markigon al okazaĵoj en la elektado.',
    ],
  },
  alternativeEncodingsGrp: {
    text: 'Alternativaj kodoj',
    description: 'Markigoj kiuj enhavas multoblajn versiojn.',
  },
  addChoiceText: {
    text: '<choice>',
    description: 'Grupigas nombron da alternativaj kodoj por la sama punkto en teksto.',
  },
  choiceSicCorr: {
    description: 'Metu elekton en <sic> kaj aldonu <corr>.',
  },
  choiceCorrSic: {
    description: 'Metu elekton en <corr> kaj aldonu <sic>.',
  },
  choiceOrigReg: {
    description: 'Metu elekton en <orig> kaj aldonu <reg>.',
  },
  choiceRegOrig: {
    description: 'Metu elekton en <reg> kaj aldonu <orig>.',
  },
  choiceContentTarget: {
    description: 'Unue elektu enhavon por tiu elemento pasante la muson super <elekto>.',
  },
  addSubstText: {
    text: '<subst>',
    description:
      '(anstataŭigo) – Grupigas transskriptajn elementojn kiam la kombino devas esti rigardata kiel unuopa interveno en la teksto.',
  },
  substAddDel: {
    description: 'Metu elekton en <add> kaj aldonu <del>.',
  },
  substDelAdd: {
    description: 'Metu elekton en <del> kaj aldonu <add>.',
  },
  substContentTarget: {
    description: 'Unue elektu enhavon por tiu elemento pasante la muson super <anstataŭigo>.',
  },
  editInterventionsGrp: {
    text: 'Redakciaj intervenoj',
    description: 'Markigoj uzataj por enkodi redakciajn intervenojn.',
  },
  addSuppliedText: {
    text: '<supplied>',
    description: 'Enhavas materialon provizitan de la transskribanto aŭ redaktoro pro iu kialo.',
  },
  addUnclearText: {
    text: '<unclear>',
    description:
      'Enhavas materialon kiun oni ne povas transskribi kun certeco ĉar ĝi estas nelegebla aŭ neaŭdebla en la fonto.',
  },
  addSicText: { text: '<sic>', description: 'Enhavas ŝajne malĝustan aŭ eraran materialon.' },
  addCorrText: {
    text: '<corr>',
    description: '(korekto) – Enhavas la ĝustan formon de ŝajne erara pasiĝo.',
  },
  addOrigText: {
    text: '<orig>',
    description:
      '(originalo) – Enhavas materialon kiu estas markita kiel sekva la originalon, anstataŭ esti normaligita aŭ korektita.',
  },
  addRegText: {
    text: '<reg>',
    description: '(reguligo) – Enhavas materialon kiu estas reguligita aŭ normaligita iam ajn.',
  },
  descMarkupGrp: {
    text: 'Priskriba Markigo',
    description: 'Markigoj uzataj por enkodi intervenojn en la fontmateriaĵo.',
  },
  addAddText: { text: '<add>', description: '(aldono) – Markas aldono al la teksto.' },
  addDelText: {
    text: '<del>',
    description:
      '(forigo) – Enhavas informon forigitan, markitan kiel forigita, aŭ alie indikitan kiel superflua aŭ fuŝa en la kopia teksto de aŭtoro, skribanto, notanto, aŭ korektisto.',
  },
  missingParentIdWarning: {
    text: 'La ago eblas nur se la patra elemento havas xml:id. Bonvolu unue aldoni xml:id-ojn al la dokumento.',
  },
  handleMissingParentIdAbort: {
    text: 'Nuligi',
  },
  handleMissingParentIdProceed: {
    text: 'Aldoni ID-ojn al MEI',
  },

  // MIDI
  midiSpeedmodeIndicator: {
    text: 'Rapida Reĝimo',
    description:
      'La rapida reĝimo estas aktiva; nur ludante MIDI-on por la nuntempa paĝo. Por ludi la tutan kodon, malmarku ĉi tiun keston.',
  },
  midiExpansionSelectorTitle: {
    text: 'Elektu vastiĝan elementon por MIDI-reproduktado',
  },
  midiExpansionSelectorDisabledTitle: {
    text: 'Malŝaltita en rapida reĝimo (nur la nuna paĝo estas bildigita).',
  },
  noExpansionOption: {
    text: 'Neniu vastiĝo',
  },
  closeMidiPlaybackControlBarButton: { description: 'Kaŝi la MIDI Ludado-Kontrolobaron' },
  // mei-friend SETTINGS MENU
  meiFriendSettingsHeader: {
    text: 'mei-friend Agordoj',
    description: 'mei-friend Agordoj',
  },
  mfReset: {
    text: 'Restaŭri',
    description: 'Restaŭri al mei-friend defaŭlt-agordoj',
  },
  filterSettings: {
    placeholder: 'Filtru agordojn',
    description: 'Tajpu ĉi tie por filtri agordojn',
  },
  closeSettingsButton: {
    description: 'Fermi la Agordojn Panelon',
  },
  hideSettingsButton: {
    description: 'Kaŝi la Agordojn Panelon',
  },
  titleGeneral: {
    text: 'Ĝenerala',
    description: 'Ĝenerala mei-friend agordoj',
  },
  selectToolkitVersion: {
    text: 'Verovio Version',
    description:
      'Elektu Verovio-ilon version ' +
      '(* Ŝanĝante al pli malnovaj versioj antaŭ 3.11.0 ' +
      'eble necesos reŝarĝi pro memorio-problemoj.)',
  },
  toggleSpeedMode: {
    text: 'Rapida Reĝimo',
    description:
      'Baskulo por ŝalti aŭ malŝalti Verovio Rapidan Reĝimon. ' +
      'En rapida reĝimo, nur la nuntempa paĝo ' +
      'estas sendita al Verovio por malpliigi desegnadan tempon kun grandaj dosieroj',
  },
  selectIdStyle: {
    text: 'Stilo de generitaj xml:id-oj',
    description:
      'Stilo de novaj generitaj xml:id-oj (ekzistantaj xml:id-oj ne ŝanĝiĝas)' +
      'ekz., Verovio originala: "note-0000001318117900", ' +
      'Verovio baza 36: "nophl5o", ' +
      'mei-friend stilo: "note-ophl5o"',
  },
  addApplicationNote: {
    text: 'Enmeti Aplikaĵan Nodon',
    description:
      'Enmeti aplikaĵan noton en la MEI kapon por identigi aplikaĵnomon, version, daton de unua kaj lasta redaktado',
  },
  selectLanguage: {
    text: 'Lingvo',
    description: 'Elektu la lingvon de mei-friend interfaco.',
  },
  // Drag Select
  dragSelection: {
    text: 'Elektu per ŝvebado',
    description: 'Elektu elementojn en la muzika notado per musa ŝvebo',
  },
  dragSelectNotes: {
    text: 'Elektu notojn',
    description: 'Elektu notojn',
  },
  dragSelectRests: {
    text: 'Elektu paŭzojn',
    description: 'Elektu paŭzojn kaj ripetojn (rest, mRest, beatRpt, halfmRpt, mRpt)',
  },
  dragSelectControlElements: {
    text: 'Elektu lokigo-elementojn',
    description: 'Elektu lokigo-elementojn (t.e., kun atributo @lokigo: ' + att.attPlacement.join(', ') + ')',
  },
  dragSelectSlurs: {
    text: 'Elektu ligojn',
    description: 'Elektu ligojn (t.e., elementojn kun atributo @curvature: ' + att.attCurvature.join(', ') + ')',
  },
  dragSelectMeasures: {
    text: 'Elektu taktojn',
    description: 'Elektu taktojn',
  },

  // Control Menu
  controlMenuSettings: {
    text: 'Menuo de notacia kontrolado',
    description: 'Definu erojn por montri en la menuo super la muzika notado',
  },
  controlMenuFlipToPageControls: {
    text: 'Montri flipton al paĝaj kontroliloj',
    description: 'Montri flipton al paĝaj kontroliloj en la menuo de notacia kontrolado',
  },
  controlMenuUpdateNotation: {
    text: 'Montri notaciajn ĝisdatigadojn',
    description: 'Montri notaciajn ĝisdatigadojn kaj kondutado de kontroliloj en la menuo de notacia kontrolado',
  },
  controlMenuFontSelector: {
    text: 'Montri tiparon de notado',
    description: 'Montri tiparan (SMuFL) elekton en la menuo de notacia kontrolado',
  },
  controlMenuNavigateArrows: {
    text: 'Montri navigaciajn sagojn',
    description: 'Montri navigaciajn sagojn en la menuo de notacia kontrolado',
  },
  controlMenuSpeedmodeCheckbox: {
    text: 'Montri rapidan modan markobutonon',
    description: 'Montri rapidan modan markobutonon en la menuo de notacia kontrolado',
  },
  notationControlMenuOverflowIcon: {
    description: 'Montri pliajn regajn butonojn',
  },

  facsimileControlMenuOverflowIcon: {
    description: 'Montri pliajn regajn butonojn',
  },

  // MIDI Playback
  titleMidiPlayback: {
    text: 'MIDI ludado',
    description: 'Agordoj por MIDI ludado',
  },
  showMidiPlaybackContextualBubble: {
    text: 'Montri ludadan ŝprucon',
    description:
      'Kaŭzas montrigon de ŝpruco (bublo en maldekstra suba angulo; ' +
      'klaku por tuj ekigi la ludadon) kiam la MIDI ludkontrolilo estas fermita',
  },
  showMidiPlaybackControlBar: {
    text: 'Montri MIDI ludkontrolilon',
    description: 'Montri MIDI ludkontrolilon',
  },
  scrollFollowMidiPlayback: {
    text: 'Ruli sekvante MIDI ludadon',
    description: 'Ruli la panelon de notado por sekvi la MIDI ludadon sur aktuala paĝo',
  },
  pageFollowMidiPlayback: {
    text: 'Paĝo-sekvanta MIDI ludado',
    description: 'Aŭtomate ŝalti paĝojn por sekvi la MIDI ludadon',
  },
  highlightCurrentlySoundingNotes: {
    text: 'Emfazi nuna sonantaĵojn',
    description: 'Vizuele emfazi la nuna sonantaĵojn en la panelo de notado dum MIDI ludado ',
  },
  selectMidiExpansion: {
    text: 'Ludu-expando',
    description: 'Elektu la ludon de ekspansia elemento por MIDI ludado',
  },

  // Transposition
  transposeInterval: {
    text: 'Transponi per intervalo',
    description:
      'Transponi la kodadon per kromatika intervalo uzante plej oftajn intervalojn (Verovio subtenas la bazan sistemon de nombroj 40)',
    labels: [
      'Perfekta unisono',
      'Pligrandigita unisono',
      'Malpligrandigita dua',
      'Malgranda dua',
      'Granda dua',
      'Pligrandigita dua',
      'Malpligrandigita tria',
      'Malgranda tria',
      'Granda tria',
      'Pligrandigita tria',
      'Malpligrandigita kvara',
      'Perfekta kvara',
      'Pligrandigita kvara',
      'Malpligrandigita kvinta',
      'Perfekta kvinta',
      'Pligrandigita kvinta',
      'Malpligrandigita sesa',
      'Malgranda sesa',
      'Granda sesa',
      'Pligrandigita sesa',
      'Malpligrandigita sepa',
      'Malgranda sepa',
      'Granda sepa',
      'Pligrandigita sepa',
      'Malpligrandigita okava',
      'Perfekta okava',
    ],
  },
  transposeKey: {
    text: 'Transponi al tonalo',
    description: 'Transponi al tonalo',
    labels: [
      'C# majora / A# minora',
      'F# majora / D# minora',
      'B majora / G# minora',
      'E majora / C# minora',
      'A majora / F# minora',
      'D majora / B minora',
      'G majora / E minora',
      'C majora / A minora',
      'F majora / D minora',
      'Bb majora / G minora',
      'Eb majora / C minora',
      'Ab majora / F minora',
      'Db majora / Bb minora',
      'Gb majora / Eb minora',
      'Cb majora / Ab minora',
    ],
  },
  transposeDirection: {
    text: 'Direkto de transpozicio',
    description: 'Direkto de transpozicio (supren/malsupren/proksime)',
    labels: ['Supren', 'Malsupren', 'La plej proksima'],
  },
  transposeButton: {
    text: 'Transponi',
    description: 'Aplikas la transponon al la notacio; la kodigo restas neŝanĝita.',
  },

  // Renombri taktojn
  renumberMeasureContinueAcrossIncompleteMeasures: {
    text: 'Daŭrigi trans nekompletajn taktojn',
    description: 'Daŭrigi numeradon de taktoj trans nekompletajn taktojn (@metcon="false")',
  },
  renumberMeasuresUseSuffixAtMeasures: {
    text: 'Sufikso ĉe nekompletaj taktoj',
    description: 'Uzi numeran sufikson ĉe nekompletaj taktoj (ekz., 23-cont)',
    labels: ['neniu', '-cont'],
  },
  renumberMeasuresContinueAcrossEndings: {
    text: 'Daŭrigi trans finojn',
    description: 'Daŭrigi numeradon de taktoj trans finojn',
  },
  renumberMeasuresUseSuffixAtEndings: {
    text: 'Sufikso ĉe finoj',
    description: 'Uzi numeran sufikson ĉe finoj (ekz., 23-a)',
  },

  // Notoj
  titleAnnotations: {
    text: 'Notoj',
    description: 'Agordoj pri muzikaj notoj',
  },
  showAnnotations: {
    text: 'Montri notojn',
    description: 'Montri muzikajn notojn en partituro',
  },
  showAnnotationPanel: {
    text: 'Montri panelon de notoj',
    description: 'Montri panelon de muzikaj notoj',
  },
  annotationDisplayLimit: {
    text: 'Maksimuma nombro de notoj',
    description: 'Maksimuma nombro de muzikaj notoj por montri (grandaj nombroj povas malrapidigi mei-friend)',
  },

  // Facsimilo
  titleFacsimilePanel: {
    text: 'Faksimila panelo',
    description: 'Montri bildojn de la fonteldono, se haveblas',
  },
  showFacsimilePanel: {
    text: 'Montri faksimilan panelon',
    description: 'Montri bildojn de la fonteldono provizitajn en la elemento facsimile',
  },
  selectFacsimilePanelOrientation: {
    text: 'Loko de faksimila panelo',
    description: 'Elekti lokon de faksimila panelo rilate al partituro',
    labels: ['maldekstre', 'dekstre', 'supre', 'sube'],
  },
  facsimileZoomInput: {
    text: 'Zoomo de faksimila bildo (%)',
    description: 'Nivelo de la zoomo de faksimila bildo (en procentoj)',
  },
  showFacsimileFullPage: {
    text: 'Montri tutan paĝon',
    description: 'Montri faksimilan bildon sur la tuta paĝo',
  },
  showFacsimileZones: {
    text: 'Montri zonojn de faksimilo',
    description: 'Montri limzonojn de faksimila bildo',
  },
  editFacsimileZones: {
    text: 'Redakti zonojn de faksimilo',
    description: 'Redakti limzonojn de faksimila bildo (ligos limzonojn al faksimilaj zonoj)',
  },
  showFacsimileTitles: {
    text: 'Montri faksimilajn titolojn',
    description: 'Montri faksimilajn titolojn super la faksimila bildoj',
  },
  titleMeiToolbox: {
    text: 'MEI-ilarkesto',
    description: 'Kontroloj kaj modifoj de la kodigo, en panelo apud la redaktilo',
  },
  showMeiToolbox: {
    text: 'Montri la MEI-ilarkeston',
    description: 'Montri la MEI-ilarkeston kun la langetoj Kontroli, Konverti, Renumeri, Id-oj, Faksimilo kaj Reskribi',
  },
  selectMeiToolboxOrientation: {
    text: 'Pozicio de la MEI-ilarkesto',
    description: 'Elekti la pozicion de la MEI-ilarkesto rilate al la redaktilo',
    labels: ['maldekstre', 'dekstre', 'supre', 'malsupre'],
  },

  // Supplied element
  titleSupplied: {
    text: 'Trakti redaktecan enhavon',
    description: 'Kontroli traktadon de redakteca markado',
  },
  showMarkup: {
    text: 'Montri redaktecajn markilojn',
    description: 'Emfazi ĉiujn elementojn enhavitajn de redaktecaj markiloj',
  },
  markupToPDF: {
    text: 'Montri redaktecajn markilojn en PDF',
    description: 'Montri redaktecajn markilojn en PDF',
  },
  alternativeVersionContent: {
    text: 'Elekti defaŭltan enhavon por alternativaj kodumoj',
    description: 'Elekti ĉu novkreitaj alternativaj kodumoj estas malplenaj aŭ kopioj de la originala legado',
    labels: ['malplena', 'kopia'],
  },
  suppliedColor: {
    text: 'Elekti koloron por <supplied>',
    description: 'Elekti koloron por <supplied>',
  },
  unclearColor: {
    text: 'Elekti koloron por <unclear>',
    description: 'Elekti koloron por <unclear>',
  },
  sicColor: {
    text: 'Elekti koloron por <sic>',
    description: 'Elekti koloron por <sic>',
  },
  corrColor: {
    text: 'Elekti koloron por <corr>',
    description: 'Elekti koloron por <corr>',
  },
  origColor: {
    text: 'Elekti koloron por <orig>',
    description: 'Elekti koloron por <orig>',
  },
  regColor: {
    text: 'Elekti koloron por <reg>',
    description: 'Elekti koloron por <reg>',
  },
  addColor: {
    text: 'Elekti koloron por <add>',
    description: 'Elekti koloron por <add>',
  },
  delColor: {
    text: 'Elekti koloron por <del>',
    description: 'Elekti koloron por <del>',
  },

  // AGORDOJ DE REDAKCIA ARAJ / AGORDOJ DE KODMIRRO
  editorSettingsHeader: {
    text: 'Agordoj de redakcio',
  },
  cmReset: {
    text: 'Rekomenci',
    description: 'Rekomenci al la mei-friend defaŭltoj',
  },
  titleAppearance: {
    text: 'Aspekto de redaktoro',
    description: 'Kontroli la aspekton de la redaktoro',
  },
  zoomFont: {
    text: 'Fontgrandeco (%)',
    description: 'Ŝanĝi la fontgrandeco de la redaktoro (en procentoj)',
  },
  theme: {
    text: 'Stilo',
    description: 'Elekti la stilon de la redaktoro',
  },
  matchTheme: {
    text: 'Partituro kongruas kun la stilo',
    description: 'Kongruigi la partituron kun la stilo de la redaktoro',
  },
  tabSize: {
    text: 'Grando de registruminterespacoj',
    description: 'Nombro de spacaj signoj por ĉiu registruminterespaco',
  },
  lineWrapping: {
    text: 'Linia envolvo',
    description: 'Ĉu linioj envolviĝas ĉe la fino de la panelo aŭ ne',
  },
  lineNumbers: {
    text: 'Liniaj nombroj',
    description: 'Montri liniajn nombrojn',
  },
  firstLineNumber: {
    text: 'Unua linia nombro',
    description: 'Agordi la unuan linian nombron',
  },
  foldGutter: {
    text: 'Faldi kodblokojn',
    description: 'Ebligi kodblokojn per faldigitaj flugiloj',
  },
  titleEditorOptions: {
    text: 'Agordoj de redaktoro',
    description: 'Kontroli la konduton de la redaktoro',
  },
  autoValidate: {
    text: 'Aŭtomata validigo',
    description:
      'Aŭtomate validigi la kodadon post ĉiu redakto. Se malŝaltita, validigu per la butono Validigi de la MEI-ilarkesto aŭ alklakante la validigan stato-piktogramon.',
  },
  schemaValidate: {
    text: 'Skemo-validigo',
    description:
      'Validigi la kodadon laŭ ĝia RelaxNG-skemo: elementoj, atributoj kaj valoroj, kiel ilin difinas la skemo nomita en la kodado (xml-model) aŭ ĝia MEI-versio',
  },
  schematronValidate: {
    text: 'Schematron-validigo',
    description:
      'Post la skemo-validigo validigi ankaŭ laŭ la Schematron-reguloj enmetitaj en la skemo. Komenciĝas tuj kiam la redaktilo ripozis du sekundojn kaj rekomenciĝas post ĉiu ŝanĝo; malrapida por grandaj kodadoj. Defaŭlte ŝaltita por la skemoj de MEI 4.0.1, 5.0 kaj 5.1; por aliaj skemoj ĝi daŭras kelkajn sekundojn pli longe.',
  },
  validatorEngine: {
    text: 'Validigilo de skemo',
    description:
      'Biblioteko uzata por validigi la kodigon laŭ ĝia RelaxNG-skemo: ' +
      'libxml2 (WebAssembly-versio provizita de Verovio) aŭ ' +
      'salve (JavaScript), kiu donas unu mesaĝon por ĉiu eraro, nomante la koncernajn elementon kaj atributon',
  },
  autoCloseBrackets: {
    text: 'Aŭtomate fermi krampojn',
    description: 'Aŭtomate fermi krampojn post entajpado',
  },
  autoCloseTags: {
    text: 'Aŭtomate fermi etikedojn',
    description: 'Aŭtomate fermi etikedojn post entajpado',
    type: 'bool',
  },
  matchTags: {
    text: 'Kongruecaj etikedoj',
    description: 'Emfazi kongruecajn etikedojn ĉirkaŭ la kursoro de la redaktoro',
  },
  showLinkedElements: {
    text: 'Montri ligitajn elementojn',
    description: 'Emfazi elementojn referencitajn de la elektita elemento (ekz. startid/endid/plist) en la redaktilo kaj notacio',
  },
  showTrailingSpace: {
    text: 'Emfazi finspacojn',
    description: 'Emfazi senbezonajn finspacojn ĉe la fino de linioj',
  },
  keyMap: {
    text: 'Klavara mapo',
    description: 'Elekti klavaran mapon',
  },

  // Verovio-agordoj
  verovioSettingsHeader: {
    text: 'Verovio-agordoj',
  },
  vrvReset: {
    text: 'Rekomendiĝoj',
    description: 'Rekomencigi Verovion al la mei-friend rekomendiĝoj',
  },
  safariAutoValidateWarning: {
    text:
      'En Safari, mei-friend devas validigi en la retumila fenestro mem, ' +
      'ĉar tie la validigo ne funkcias en laborulo (worker). Kun ŝaltita aŭtomata ' +
      'validigo la interfaco do mallonge haltas post ĉiu ŝanĝo, kaj des pli longe, ' +
      'ju pli granda estas la kodigo. Malŝaltu ĝin por validigi laŭbezone, ' +
      'klakante la piktogramon de validiga stato.',
  },

  // Alert-mesaĝoj en main.js
  githubLoggedOutWarning: {
    text: `Vi elsalutis el mei-friend's GitHub-integriĝo, sed via retumilo ankoraŭ estas ensalutita en GitHub!
    <a href="https://github.com/logout" target="_blank">Klaku ĉi tie por elsaluti el GitHub</a>.`,
  },
  generateUrlError: {
    text: 'Ne povis generi URL-on por loka dosiero ',
  },
  generateUrlSuccess: {
    text: 'URL sukcese kopiita en poŝmemoron',
  },
  generateUrlNotCopied: {
    text: 'URL ne kopiita en poŝmemoron, bonvolu reprovi!',
  },
  errorCode: { text: 'Erarkodo' },
  submitBugReport: { text: 'Sendu eraraporton' },
  loadingSchema: { text: 'Ŝargante ŝemeron' },
  schemaLoaded: { text: 'Ŝemero ŝargita' },
  noSchemaFound: { text: 'Neniu informo pri ŝemero trovita en MEI.' },
  schemaNotFound: { text: 'Ŝemero ne trovita' },
  errorLoadingSchema: { text: 'Eraro dum ŝargado de ŝemero' },
  notValidated: { text: 'Ne validigita. Premu ĉi tie por validigi.' },
  validatingAgainst: { text: 'Validigante kontraŭ' },
  validatedAgainst: { text: 'Validigita kontraŭ' },
  validationMessages: { text: 'validigaj mesaĝoj' },
  schemaValidation: { text: 'Skemo-validigo' },
  schematronValidation: { text: 'Schematron-validigo' },
  schematronValidationRunning: { text: 'okazas…' },
  validationSwitchedOff: { text: 'malŝaltita' },
  schematronValidationNoRules: { text: 'neniuj Schematron-reguloj en la skemo' },
  validationComplete: { text: 'Validigo kompletigita' },
  validationFailed: { text: 'Validigo malsukcesis' },
  noErrors: { text: 'neniaj eraroj' },
  errorsFound: { text: 'eraroj trovitaj' }, // 5 eraroj trovitaj

  // GitHub-menu.js
  githubRepository: { text: 'Deponejo' },
  githubBranch: { text: 'Branĉo' },
  githubFilepath: { text: 'Vojo' },
  githubCommit: { text: 'Kontribuo' },
  githubCommitButton: { classes: { commitAsNewFile: { value: 'Kontribui kiel nova dosiero' } }, value: 'Kontribui' },
  // Let's Encode! campaign mode (see lib/lets-encode.js)
  splashLetsEncode: {
    html:
      "<p>Vi venas de <strong>Let's\u00a0Encode!</strong> por labori pri kodada tasko. mei-friend estas unu el la redaktiloj, kiujn “Let's\u00a0Encode!” proponas por ĉi tiu laboro. Uzu <strong>Konservi</strong> en la menuo <strong>Taskadministrado</strong> (supre maldekstre) por konservi vian progreson dum la laboro, kaj <strong>Fini la taskon</strong>, kiam vi finis, por kontribui vian laboron al la kampanjo.</p>",
  },
  letsEncodeCompleteTaskButton: { text: 'Fini la taskon' },
  letsEncodeMenuLabel: { text: 'Taskadministrado' },
  letsEncodeLoggedInAs: { text: 'Ensalutinta kiel' },
  letsEncodeSaveButton: { text: 'Konservi' },
  letsEncodeSaving: { text: 'Konservado de via laboro…' },
  letsEncodeSaveFailed: { text: 'Via laboro ne povis esti konservita.' },
  letsEncodeDismiss: { value: 'Fermi' },
  letsEncodeLastSave: { text: 'Laste konservita:' },
  letsEncodeLastAutosave: { text: 'Aŭtomate konservita:' },
  letsEncodeSavedAt: { text: 'Konservita je' },
  letsEncodeExpiresAt: { text: 'Eksvalidiĝas je' },
  letsEncodeTimeRemaining: { text: 'restas por fini la taskon' },
  letsEncodeHoursShort: { text: 'h' },
  letsEncodeMinutesShort: { text: 'min' },
  letsEncodeDaysShort: { text: 't' },
  letsEncodeAgo: { text: 'antaŭ {n}' },
  letsEncodeJustNow: { text: 'ĵus' },
  letsEncodeTimeExpired: { text: 'La tempo por fini ĉi tiun taskon elĉerpiĝis' },
  letsEncodeAutosaveMinutes: {
    title: 'Intervalo de aŭtomata konservado (minutoj)',
    description:
      'Kiom ofte, en minutoj, via laboro estas aŭtomate konservata dum vi redaktas. Konservado okazas nur se vi faris ŝanĝojn; 0 malŝaltas aŭtomatan konservadon.',
  },
  titleLetsEncode: { title: 'Let\'s\u00a0Encode!', description: "Agordoj por la “Let's\u00a0Encode!”-tasko, pri kiu vi laboras" },
  letsEncodeAbandonTaskButton: { text: 'Rezigni la taskon' },
  letsEncodeKeepWorking: { value: 'Daŭrigi la laboron' },
  letsEncodeCompleteAnyway: { value: 'Tamen fini la taskon' },
  letsEncodeAbandonConfirm: { value: 'Rezigni la taskon' },
  letsEncodeNoChangesPrompt: {
    text:
      'Vi ne ŝanĝis ĉi tiun kodon. Ankaŭ tio gravas: fini la taskon registras, ke ĝi bezonis neniujn ŝanĝojn. Aŭ vi povas daŭrigi la laboron.',
  },
  letsEncodeConfirmCompletePrompt: {
    text:
      "Ĉu fini ĉi tiun taskon? Via laboro estos konservita kaj transdonita al “Let's\u00a0Encode!”, kaj la tasko estos fermita.",
  },
  letsEncodeValidating: { text: 'Via kodigo estas kontrolata…' },
  letsEncodeInvalidPrompt: {
    text: 'Via kodigo ankoraŭ ne estas valida MEI, kaj tasko finiĝeblas nur kiam ĝi estas. La validiga raporto listigas la problemojn kaj kie trovi ilin. Dume vi povas plu konservi vian laboron.',
  },
  letsEncodeCannotValidatePrompt: {
    text: 'Via kodigo nun ne kontroleblas, kaj tasko finiĝeblas nur kiam ĝi estas rekonita kiel valida MEI. Bonvolu konservi vian laboron kaj reprovi poste.',
  },
  letsEncodeAbandonPrompt: {
    text:
      "Ĉu rezigni ĉi tiun taskon? Via laboro pri ĝi perdiĝos, inkluzive de tio, kion vi jam konservis, kaj “Let's\u00a0Encode!” estos informita, ke vi ne finis la taskon.",
  },
  letsEncodeLoading: { text: "Ŝargado de via tasko el “Let's\u00a0Encode!”…" },
  letsEncodeLogoLinkTitle: {
    text: "Malfermi vian “Let's\u00a0Encode!”-kampanjon en nova langeto (via tasko restas malfermita ĉi tie)",
  },
  letsEncodeDragOverlayText: { text: "Aliaj dosieroj ne povas esti malfermitaj dum tasko de “Let's\u00a0Encode!”." },
  letsEncodeCommitting: { text: 'Finado de via tasko…' },
  letsEncodeCompleted: { text: "Tasko finita — ni resendas vin al “Let's\u00a0Encode!”…" },
  letsEncodeCommitFailed: { text: 'Via tasko ne povis esti finita.' },
  letsEncodeRetryButton: { value: 'Reprovi' },
  letsEncodeAbandonButton: { value: "Reiri al “Let's\u00a0Encode!”" },
  letsEncodeNoCampaignError: {
    text:
      "Ĉi tiu “Let's\u00a0Encode!”-ligilo estas nekompleta: ĝi nomas neniun kampanjon, do ne eblas raporti la rezulton. Bonvolu reiri al “Let's\u00a0Encode!” kaj malfermi la taskon denove.",
  },
  letsEncodeMissingParameterError: { text: "Al la transdono de “Let's\u00a0Encode!” mankis deviga parametro:" },
  letsEncodeFileError: { text: 'La transdonita dosiero ne povis esti malfermita ĉe GitHub.' },
  letsEncodeCloneError: { text: 'Via tasko ne povis esti ŝargita el GitHub.' },
  letsEncodeRemoteChangedError: {
    text: 'La dosiero estis ŝanĝita ĉe GitHub dum vi laboris, do via laboro ne povis esti konservita.',
  },
  commitLog: { text: 'Kontribuaj protokoloj' },
  githubDate: { text: 'Dato' },
  githubAuthor: { text: 'Aŭtoro' },
  githubMessage: { text: 'Mesaĝo' },
  none: { text: 'Neniu' },
  commitFileNameText: { text: 'Dosiernomo' },
  cloneError: { text: 'Eraro dum klonado de la deponejo. ' },
  repoTooLargeError: { text: 'La deponejo estas tro granda por kloni: ' },
  repoSizeWarning: {
    text: 'Por malfermi la petitan dosieron el GitHub, mei-friend devas kloni ĉi tiun sufiĉe grandan deponejon. Ĉu vi certe volas daŭrigi? Kvanto da elŝutotaj datumoj: ',
  },
  repoSizeWarningCancel: {
    text: 'Nuligi',
  },
  repoSizeWarningProceed: {
    text: 'Daŭrigi',
  },
  forkRepository: { text: 'Forki deponejon' },
  forkError: { text: 'Pardonu, ne povis forki deponejon' },
  forkBranchMissingError: {
    text: 'Pardonu, via ekzistanta forko ne enhavas la petitan branĉon, kaj ĝi ne povis esti kreita tie. Bonvolu ĝisdatigi aŭ forigi vian forkon kaj reprovi. Branĉo',
  },
  loadingFile: { text: 'Ŝargante dosieron' },
  loadFileError: { text: 'Pardonu, ne eblis legi dosieron el la deponejo' },
  loadingFromGithub: { text: 'Ŝargante el GitHub' },
  logOut: { text: 'Elsaluti' },
  githubLogout: { text: 'Elsaluti' },
  selectRepository: { text: 'Elektu deponejon' },
  selectBranch: { text: 'Elektu branĉon' },
  commitMessageInput: { placeholder: 'Ĝisdatigita uzante mei-friend rete' },
  reportIssueWithEncoding: { value: 'Raportu problemon kun kodigado' },
  clickToOpenInMeiFriend: { text: 'Klaku por malfermi en mei-friend' },
  repoAccessError: { text: 'Pardonu, ne povas aliri deponejojn por donita uzanto aŭ organizaĵo' },
  allComposers: { text: 'Ĉiuj komponistoj' }, // fork-repository.js

  // Utilaj mezuraj renumerigi
  renumberMeasuresModalText: { text: 'Renombre taktojn' },

  // Kodo-kontrolilo @accid.ges
  accidGesCodeCheckerTitle: {
    text: 'Kontroli @accid.ges atributojn (kontraŭ ŝlosilsigno, mezur-spezifaj akcidentoj, kaj ligoj).',
  },
  metConCodeCheckerTitle: {
    text: 'Kontroli konformecon al la taktindiko (almenaŭ unu tavolo por ĉiu liniaro havas la nombron da taktoeroj indikitan en la taktindiko).',
  },
  codeCheckerFix: { text: 'Korekti' },
  codeCheckerFixAll: { text: 'Korekti ĉion' },
  codeCheckerIgnore: { text: 'Ignori' },
  codeCheckerIgnoreAll: { text: 'Ignori ĉion' },
  codeCheckerStop: { text: 'Halti' },
  codeCheckerStopped: { text: 'Kontrolo haltigita.' },
  codeCheckerCheckingCode: { text: 'Kontrolante kodo...' },
  codeCheckerNoAccidMessagesFound: { text: 'Ŝajnas, ke ĉiuj @accid.ges atributoj estas ĝustaj.' },
  codeCheckerMeterConformanceMessage: { text: 'Ĉiuj taktoj konformas al siaj taktindikoj.' },
  codeCheckerMeasure: { text: 'takto' },
  codeCheckerStaff: { text: 'Liniaro' },
  codeCheckerNote: { text: 'Noto' },
  codeCheckerHasBoth: { text: 'havas kaj' },
  codeCheckerHasMultiple: { text: 'havas plurajn' },
  codeCheckerKeepOne: { text: 'Konservi unu' },
  codeCheckerAnd: { text: 'kaj' },
  codeCheckerHasADurationOf: { text: 'havas daŭron de' },
  codeCheckerInsteadOf: { text: 'anstataŭ' },
  codeCheckerRemove: { text: 'Forigi' },
  codeCheckerFixTo: { text: 'Korekti al' },
  codeCheckerAdd: { text: 'Aldoni' },
  codeCheckerWithContradictingContent: { text: 'kun kontraŭdiranta enhavo' },
  codeCheckerWithAgreeingContent: { text: 'kun konforma enhavo' },
  codeCheckerTiedNote: { text: 'Ligita noto' },
  codeCheckerNotSamePitchAs: { text: 'ne la sama alteco kiel' },
  codeCheckerNotSameOctaveAs: { text: 'ne la sama oktavo kiel' },
  codeCheckerNotSameAsStartingNote: { text: 'ne la sama kiel la komenca noto' },
  codeCheckerExtra: { text: 'ekstra' }, // superflua
  codeCheckerHasExtra: { text: 'havas ekstran' }, // havas superfluan
  codeCheckerLacksAn: { text: 'mankas unu' },
  codeCheckerBecauseAlreadyDefined: { text: 'ĉar ĝi jam estas difinita antaŭe en la takto' },
  linkedElementsCodeCheckerTitle: {
    text: 'Kontrolo de ligitaj elementoj (referencoj per startid, endid, plist kaj aliaj ligaj atributoj).',
  },
  codeCheckerNoLinkedElementsIssues: {
    text: 'Ĉiuj referencoj al ligitaj elementoj troviĝis en la kodigo.',
  },
  codeCheckerLinkedElementNotFound: { text: '— celo ne trovita en la kodigo' },
  codeCheckerLinkingAttrEmpty: { text: '— liga atributo sen valoro' },
  codeCheckerPlistMultipleBlanks: { text: '— enhavas plurajn aŭ superfluajn spacojn inter la eroj' },

  // Lyrics entry in the notation
  lyricsEntryNoNote: { text: 'Elektu noton, akordon aŭ silabon por enigi kantotekston.' },
  lyricsEntryMarkup: { text: 'Ĉi tiu silabo enhavas markadon; bonvolu redakti ĝin en la kodigo.' },
  lyricsEntrySeveralSyllables: {
    text: 'Ĉi tiu noto portas plurajn silabojn en unu strofo; bonvolu redakti ilin en la kodigo.',
  },
  lyricsEntryEndOfLine: { text: 'La lasta noto estas atingita; restantaj algluitaj silaboj: {n}.' },
  lyricsEntryNotWritten: { text: 'La silabo ne povis esti skribita en la kodigon.' },
  lyricsEntryNotShown: {
    text: 'La enigo de kantoteksto finiĝis, ĉar ĝia noto ne povis esti montrata en la notacio.',
  },
  lyricsEntryPull: { text: 'Tiri: alklaku aŭ trenu por movi ĉi tiun silabon kaj la sekvajn al pli frua noto' },
  lyricsEntryPush: { text: 'Puŝi: alklaku aŭ trenu por movi ĉi tiun silabon kaj la sekvajn al pli malfrua noto' },
  lyricsEntryNoPull: { text: 'Kantoteksto estas tirebla nur al noto sen silabo rekte antaŭ ĝi.' },
  lyricsEntryNoPush: {
    text: 'Kantoteksto estas puŝebla nur tien, kie noto sen silabo sekvas antaŭ la sekva paŭzo.',
  },
  lyricsEntryNothingToMove: { text: 'Ĉi tie estas neniu silabo por puŝi aŭ tiri.' },

  // Averto pri mankantaj ID-oj
  missingIdsWarningAlert: {
    text: 'mei-friend ne povas ruli al la elektitaj elementoj en la kodo. Bonvolu aldoni ID-ojn al la kodo.',
  },
};
