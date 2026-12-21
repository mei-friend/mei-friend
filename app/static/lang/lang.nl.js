/**
 * Language file for Dutch language.
 */

import * as att from '../lib/attribute-classes.js';
import { heart } from '../css/icons.js';
import { getChangelogUrl, getDocsUrl } from '../lib/utils.js';

export const lang = {
  // Splash screen
  aboutMeiFriend: { text: 'Over mei-friend' },
  showSplashScreen: {
    text: 'Toon opstartscherm bij laden',
    description: 'Toon het mei-friend opstartscherm wanneer de applicatie wordt geladen',
  },
  splashUpdateIndicator: {
    html: `
      De volgende tekst is bijgewerkt sinds de laatste keer dat u het opstartscherm heeft erkend. Voor details, raadpleeg de <a href="${getChangelogUrl()}" target="_blank">changelog</a>.`,
  },
  splashLastUpdated: { text: 'Tekst laatst bijgewerkt op: ' },
  splashBody: {
    html: `
      <p>
        mei-friend is een editor voor <a href="https://music-encoding.org" target="_blank">muziekcoderingen</a>, gehost bij de
        <a href="https://mdw.ac.at" target="_blank">mdw – Universiteit voor Muziek en Podiumkunsten Wenen</a>.
        Raadpleeg onze <a href="${getDocsUrl()}" target="_blank">uitgebreide documentatie</a> voor
        meer informatie.
      </p>
      <p>
        Hoewel mei-friend een browsergebaseerde applicatie is, worden uw persoonlijke gegevens (inclusief de codering die u bewerkt en uw applicatie-instellingen) opgeslagen in de <a href="https://developer.mozilla.org/en-US/docs/Web/API/Window/localStorage" target="_blank">lokale opslag</a> van uw browser en niet op onze servers. Om uw GitHub-toegangsgegevens te beschermen, wordt uw GitHub-loginsessie (inclusief uw toegangstoken) bewaard op de mei-friend-server in plaats van in uw browser; uw browser bevat slechts een ondoorzichtige sessie-identificatie.
      </p>
      <p>
        Gegevens worden alleen naar GitHub verzonden wanneer u hier expliciet om vraagt (bijvoorbeeld wanneer u inlogt bij GitHub, uw codering laadt vanuit of commit naar een GitHub-repository, of wanneer u een GitHub Action workflow aanvraagt). Evenzo worden gegevens alleen naar uw gekozen Solid-provider verzonden wanneer u hier expliciet om vraagt (bijvoorbeeld wanneer u inlogt bij Solid, of stand-off annotaties laadt of opslaat). Om uw toegangsgegevens veilig te houden, worden alle interacties met GitHub geleid via een proxyserver gehost door de mdw – Universiteit voor Muziek en Podiumkunsten Wenen, die uw toegangsgegevens vanuit uw loginsessie aan deze verzoeken toevoegt. Deze server fungeert als tussenpersoon tussen uw browser en GitHub, en slaat de inhoud die erdoor wordt verzonden niet op; zoals bij elke webserver kunnen verzoekmetadata (zoals de namen van de repositories en bestanden die u opent) in de technische logbestanden verschijnen.
      </p>
      <p>
        We gebruiken <a href="https://matomo.org/" target="_blank">Matomo</a>
        om anonieme gebruiksstatistieken te verzamelen. Deze omvatten uw afgeknotte IP-adres (waardoor geolocatie op landniveau mogelijk is, maar verdere identificatie niet), uw browser en besturingssysteem, waar u vandaan kwam (d.w.z. de verwijzende website), de tijd en duur van uw bezoek, en de pagina's die u bezocht. Deze informatie wordt opgeslagen op de Matomo-instantie die draait op de servers van de mdw – Universiteit voor Muziek en Podiumkunsten Wenen en wordt niet gedeeld met derden.
      </p>
      <p>
        Luit-tabulaturen worden naar MEI omgezet met behulp van
        <a href="https://bitbucket.org/bayleaf/luteconv/" target="_blank">luteconv</a> ontwikkeld door Paul Overell,
        via de <a href="https://codeberg.org/mdwRepository/luteconv-webui" target="_blank">luteconv-webui service</a>
        ontwikkeld door Stefan Szepe en <a href="https://luteconv.mdw.ac.at" target="_blank">gehost door de mdw</a>.
        Deze service maakt webtoegankelijke kopieën van uw coderingen als onderdeel van het conversieproces, maar deze zijn alleen toegankelijk via een unieke link-hashwaarde en worden periodiek verwijderd.
      </p>
      <p>
        De Verovio-toolkit wordt geladen vanaf <a href="https://verovio.org" target="_blank">https://verovio.org</a>, gehost door
        <a href="https://rism.digital/" target="_blank">RISM Digital Zwitserland</a>.
        Hierdoor kan mei-friend up-to-date blijven met de nieuwste toolkit-versie en
        de keuze bieden van alle ondersteunde versies via het instellingenpaneel.
        Wanneer u mei-friend gebruikt, is uw IP-adres dus zichtbaar voor RISM Digital.
      </p>
      <p>
        Ten slotte wordt MIDI-afspelen gepresenteerd met behulp van de SGM_plus soundfont geleverd door Google Magenta, en geserveerd
        via googleapis.com. Uw IP-adres is daarom zichtbaar voor Google wanneer u MIDI-afspelen start. Als u niet wilt dat dit gebeurt, gebruik dan de MIDI-afspeelfunctie niet.
      </p>
      <p>
        mei-friend is ontwikkeld door
        <a href="https://iwk.mdw.ac.at/werner-goebl" target="_blank">Werner Goebl</a> en
        <a href="https://iwk.mdw.ac.at/david-weigl" target="_blank">David M. Weigl</a> aan de afdeling Muziek
        Akoestiek – Wiener Klangstil aan de mdw – Universiteit voor Muziek en Podiumkunsten Wenen, en
        is gelicentieerd onder de
        <a href="https://spdx.org/licenses/AGPL-3.0-or-later.html" target="_blank"
          >GNU Affero General Public License v3.0</a>.
        Raadpleeg onze
        <a href="${getDocsUrl('about/')}" target="_blank">erkenningspagina</a> voor meer informatie
        over bijdragers en de open-sourcecomponenten die in ons project worden hergebruikt. We danken onze
        collega's voor hun bijdragen en begeleiding.
      </p>
      <p>
        De ontwikkeling van de mei-friend webapplicatie wordt gefinancierd door het
        <a href="https://fwf.ac.at" target="_blank">Austrian Science Fund (FWF)</a> onder projecten
        <a href="https://iwk.mdw.ac.at/signature-sound-vienna/" target="_blank"
          >P 34664-G (Signature Sound Vienna)</a>,
        <a href="https://e-laute.info" target="_blank">I 6019 (E-LAUTE)</a> en <a href="https://lets-encode.mdw.ac.at" target="_blank">PAT 2277625 (Let's\u00a0Encode!)</a>.
      </p>`,
  },
  splashGotItButtonText: { text: 'Begrepen!' },
  splashVersionText: { text: 'Versie' },
  splashAlwaysShow: {
    text: 'Dit opstartscherm altijd tonen',
    description: 'Dit opstartscherm altijd tonen bij het laden van de applicatie',
  },
  splashAlwaysShowLabel: {
    text: 'Dit opstartscherm altijd tonen',
    description: 'Dit opstartscherm altijd tonen bij het laden van de applicatie',
  },

  // Main menu bar
  githubLoginLink: { text: 'Inloggen' },

  month: {
    jan: 'Januari',
    feb: 'Februari',
    mar: 'Maart',
    apr: 'April',
    may: 'Mei',
    jun: 'Juni',
    jul: 'Juli',
    aug: 'Augustus',
    sep: 'September',
    oct: 'Oktober',
    nov: 'November',
    dec: 'December',
  },

  // FILE MENU ITEM
  fileMenuTitle: { text: 'Bestand' },
  openMeiText: { text: 'Bestand openen' },
  openUrlText: { text: 'URL openen' },
  openExample: {
    text: 'Openbare repertoire',
    description: 'Een lijst met publiek domein repertoire openen',
  },
  importMusicXml: { text: 'MusicXML importeren' },
  importHumdrum: { text: 'Humdrum importeren' },
  importPae: { text: 'PAE, ABC importeren' },
  saveMeiText: { text: 'MEI opslaan' },
  saveMeiBasicText: { text: 'Opslaan als MEI Basic' },
  saveMusicXml: { text: 'Opslaan als MusicXML' },
  musicXmlExportFailed: { text: 'MusicXML-export mislukt' },
  saveSvg: { text: 'SVG opslaan' },
  saveMidi: { text: 'MIDI opslaan' },
  printPreviewText: { text: 'PDF voorbeeld' },
  generateUrlText: { text: 'mei-friend URL genereren' },

  // EDIT/CODE MENU ITEM
  editMenuTitle: { text: 'Code' },
  undoMenuText: { text: 'Ongedaan maken' },
  redoMenuText: { text: 'Opnieuw doen' },
  startSearchText: { text: 'Zoeken' },
  findNextText: { text: 'Volgende zoeken' },
  findPreviousText: { text: 'Vorige zoeken' },
  replaceMenuText: { text: 'Vervangen' },

  // search panel of the editor
  searchPanelFind: { text: 'Zoeken' },
  searchPanelReplace: { text: 'Vervangen' },
  searchPanelMatchCase: { text: 'Hoofdlettergevoelig' },
  searchPanelWholeWord: { text: 'Alleen hele woorden' },
  searchPanelRegex: { text: 'Reguliere expressie gebruiken' },
  searchPanelPrevious: { text: 'Vorig resultaat (Shift+Enter)' },
  searchPanelNext: { text: 'Volgend resultaat (Enter)' },
  searchPanelClose: { text: 'Sluiten (Escape)' },
  searchPanelToggleReplace: { text: 'Vervangen tonen of verbergen' },
  searchPanelReplaceOne: { text: 'Vervangen' },
  searchPanelReplaceAll: { text: 'Alles vervangen' },
  searchPanelNoResults: { text: 'Geen resultaten' },
  searchPanelOf: { text: 'van' },
  searchPanelInvalidRegex: { text: 'Ongeldige expressie' },

  // compare view of the editor (differences to the last commit)
  compareWithLastCommitText: { text: 'Vergelijken met laatste commit' },
  githubCompareButton: { value: 'Wijzigingen tonen' },
  compareViewLastCommit: { text: 'Laatste commit' },
  compareViewCurrent: { text: 'Huidige codering' },
  compareViewChanges: { text: 'Wijzigingen' },
  compareViewNoChanges: { text: 'Geen wijzigingen' },
  compareViewPrevious: { text: 'Vorige wijziging' },
  compareViewNext: { text: 'Volgende wijziging' },
  compareViewIgnoreWhitespace: { text: 'Wijzigingen in spaties en tabs negeren (bijv. inspringing)' },
  compareViewMaximize: { text: 'Vergelijkingsweergave maximaliseren of herstellen' },
  compareViewClose: { text: 'Sluiten (Escape)' },
  compareViewRevert: { text: 'Deze wijziging terugzetten naar de laatste commit' },
  compareViewCollapsed: { text: 'Identieke tekst ingeklapt. Klik om uit te klappen.' },
  compareViewNotAvailable: { text: 'Dit bestand heeft geen versie in de laatste commit om mee te vergelijken.' },
  compareViewShowChanges: { text: 'Wijzigingen sinds de laatste commit tonen' },
  compareViewUnchanged: { text: 'Niet beschikbaar: de codering heeft geen wijzigingen sinds de laatste commit.' },
  compareViewNotFromGithub: { text: 'Niet beschikbaar: alleen voor coderingen die vanuit GitHub zijn geopend.' },

  indentSelectionText: { text: 'Selectie inspringen' },
  reformatEncodingText: {
    text: 'Herformatteren via XML-parser',
    description:
      'Herformatteert de volledige codering via de XML-parser: attributen gesorteerd (eerst xml:id, daarna alfabetisch), genormaliseerde XML-serialisatie (bijv. dubbele aanhalingstekens, lege elementen als zelfsluitende tags, tekenreferenties als tekens), alle regels ingesprongen.',
  },
  reformatEncodingDone: { text: 'Codering geherformatteerd via de XML-parser ({lines} regels).' },
  reformatEncodingParseError: { text: 'Herformatteren niet mogelijk: de codering is geen welgevormde XML.' },
  surroundWithTagsText: { text: 'Omringen met tags' },
  surroundWithLastTagText: { text: 'Omringen met' },
  jumpToLineText: { text: 'Ga naar regel' },
  toMatchingTagText: { text: 'Ga naar bijpassende tag' },
  manualValidateText: { text: 'Valideren' },

  // VIEW MENU ITEM
  viewMenuTitle: { text: 'Weergave' },
  notationTop: { text: 'Notatie boven' },
  notationBottom: { text: 'Notatie onder' },
  notationLeft: { text: 'Notatie links' },
  notationRight: { text: 'Notatie rechts' },
  showSettingsMenuText: { text: 'Instellingenpaneel' },
  showAnnotationMenuText: { text: 'Annotatiespaneel' },
  showFacsimileMenuText: { text: 'Facsimilepaneel' },
  showPlaybackControlsText: { text: 'Afspelen bediening' },
  showMeiToolboxMenuText: { text: 'MEI-gereedschapskist' },
  facsimileTop: { text: 'Facsimile boven' },
  facsimileBottom: { text: 'Facsimile onder' },
  facsimileLeft: { text: 'Facsimile links' },
  facsimileRight: { text: 'Facsimile rechts' },
  meiToolboxTop: { text: 'MEI-gereedschapskist boven' },
  meiToolboxBottom: { text: 'MEI-gereedschapskist onder' },
  meiToolboxLeft: { text: 'MEI-gereedschapskist links' },
  meiToolboxRight: { text: 'MEI-gereedschapskist rechts' },

  // MANIPULATE MENU ITEM
  manipulateMenuTitle: { text: 'Manipuleren' },
  invertPlacementText: { text: 'Plaatsing omkeren' },
  betweenPlacementText: { text: 'Tussen plaatsing' },
  addVerticalGroupText: { text: 'Verticale groep toevoegen' },
  deleteText: { text: 'Element verwijderen' },
  pitchChromUpText: { text: 'Chromatisch verhogen' },
  pitchChromDownText: { text: 'Chromatisch verlagen' },
  pitchUpDiatText: { text: 'Diatonisch verhogen' },
  pitchDownDiatText: { text: 'Diatonisch verlagen' },
  pitchOctaveUpText: { text: 'Octaaf verhogen' },
  pitchOctaveDownText: { text: 'Octaaf verlagen' },
  staffUpText: { text: 'Element een notenbalk omhoog' },
  staffDownText: { text: 'Element een notenbalk omlaag' },
  increaseDurText: { text: 'Duur verlengen' },
  decreaseDurText: { text: 'Duur verkorten' },
  toggleDotsText: { text: 'Punteren aan/uit' },
  increaseHorizontalOffsetText: { text: 'Horizontale verschuiving vergroten' },
  decreaseHorizontalOffsetText: { text: 'Horizontale verschuiving verkleinen' },
  increaseVerticalOffsetText: { text: 'Verticale verschuiving vergroten' },
  decreaseVerticalOffsetText: { text: 'Verticale verschuiving verkleinen' },
  cleanAccidText: { text: 'Controleer @accid.ges' },
  meterConformanceText: { text: 'Controleer @metcon' },
  checkLinkedElementsText: { text: 'Gekoppelde elementen controleren' },
  renumberMeasuresTestText: { text: 'Herhaal maten (test)' },
  renumberMeasuresExecText: { text: 'Herhaal maten (uitvoeren)' },
  convertAttributesToElementsText: {
    text: 'Attributen naar elementen omzetten',
    description:
      'Zet attributen die ook als elementen kunnen worden uitgedrukt om naar deze elementen, bijv. @accid, @artic, @syl, @fermata, @tie, @slur, @gliss op noten en akkoorden, of sleutel-, toonsoort- en maatsoortattributen op staffDef en scoreDef.',
  },
  convertAttributesToElementsSummary: { text: 'Attributen omgezet naar {list}.' },
  convertAttributesToElementsNone: { text: 'Geen attributen gevonden die naar elementen kunnen worden omgezet.' },
  convertAttributesToElementsProblems: { text: '{count} attributen konden niet worden omgezet.' },
  // CHECKER PANEL
  meiToolboxTabCheck: {
    text: 'Controleren',
    description:
      'Controleert in de codering klinkende voortekens (@accid.ges), maatduren (@metcon) en koppelingen tussen elementen (@startid, @endid, @plist, …). Toont elk gevonden probleem, waar mogelijk met een correctie.',
  },
  meiToolboxTabConvert: {
    text: 'Omzetten',
    description:
      'Zet geselecteerde attributen om in gelijkwaardige elementen (zoals @accid in <accid>), of elementen terug in attributen wanneer er geen informatie verloren gaat.',
  },
  meiToolboxTabRenumber: {
    text: 'Hernummeren',
    description:
      'Hernummert de maten (@n) doorlopend, met instelbare achtervoegsels voor maten die een vorige maat voortzetten en voor maten in herhalingsslotten (volta’s).',
  },
  meiToolboxCheckButton: { text: 'Controleren' },
  meiToolboxTestButton: { text: 'Testen', description: 'Weergeven wat er zou veranderen, zonder de codering te wijzigen' },
  meiToolboxRenumberButton: { text: 'Hernummeren' },
  meiToolboxAttrToElButton: { text: 'Attributen → elementen' },
  meiToolboxElToAttrButton: { text: 'Elementen → attributen', description: 'Zet elementen om naar attributen wanneer er geen informatie verloren gaat; andere elementen blijven behouden en worden weergegeven.' },
  meiToolboxAll: { text: 'alle' },
  meiToolboxNone: { text: 'geen' },
  meiToolboxFilter: { text: 'Resultaten filteren' },
  meiToolboxRunAgain: { text: 'Opnieuw uitvoeren' },
  meiToolboxHideOptions: { text: 'Opties verbergen' },
  meiToolboxOutdated: { text: '(codering sindsdien gewijzigd, resultaten mogelijk verouderd)' },
  meiToolboxNoResults: { text: 'Nog geen resultaten. Kies de opties en voer uit.' },
  meiToolboxGroupsSelected: { text: '{n} van {total} attribuutgroepen' },
  meiToolboxCheckAccidGes: { text: 'Voortekens (@accid.ges)' },
  meiToolboxCheckMetcon: { text: 'Maatduren (@metcon)' },
  meiToolboxCheckLinked: { text: 'Gekoppelde elementen (@startid, @endid, @plist, …)' },
  meiToolboxClose: { text: 'MEI-gereedschapskist sluiten' },
  meiToolboxMoreTabs: { text: 'Meer tabbladen' },
  meiToolboxTabValidate: {
    text: 'Valideren',
    description:
      'Valideert de codering in twee stappen: tegen haar schema (RelaxNG), dat de toegestane elementen en attributen vastlegt, en tegen de Schematron-regels die in het schema zijn ingebed en verdere voorwaarden stellen (bijvoorbeeld dat een legatoboog een einde nodig heeft). Meldingen worden in de editor gemarkeerd; klik op een melding om naar haar regel te gaan. Het validatiestatuspictogram in de hoek van de editor toont het resultaat en opent dit tabblad.',
  },
  meiToolboxValidateButton: {
    text: 'Valideren',
    description:
      'Valideert de codering nu, zoals de opties hieronder aangeven. Niet nodig zolang automatische validatie is ingeschakeld.',
  },
  meiToolboxValidateLine: { text: 'Regel' },
  meiToolboxValidateNothing: { text: 'Validatie uitgeschakeld' },
  meiToolboxValidateAutomatic: { text: 'automatisch' },
  meiToolboxValidateOnDemand: { text: 'op verzoek' },
  meiToolboxTabIds: {
    text: 'Id\'s',
    description:
      'Voegt xml:id’s toe aan elementen zonder, geeft elk element een nieuwe of verwijdert ze, behalve die waarnaar verwezen wordt. Verwijzingen binnen de codering worden bijgewerkt.',
  },
  meiToolboxTabFacsimile: {
    text: 'Facsimile',
    description:
      'Koppelt de codering aan paginabeelden: neemt een facsimile over uit een ander bestand of voegt de ontbrekende surfaces toe, één per paginaovergang.',
  },
  meiToolboxTabReformat: {
    text: 'Herformatteren',
    description:
      'Schrijft de hele codering opnieuw, via Verovio of de XML-parser, en legt de attribuutvolgorde vast die mei-friend gebruikt bij het terugschrijven van elementen.',
  },
  meiToolboxTabTranspose: {
    text: 'Transponeren',
    description:
      'Transponeert de notatie naar een andere toonsoort of met een interval. Alleen de notatie wordt getransponeerd; de codering blijft zoals ze is.',
  },
  meiToolboxIdsAdd: { text: 'xml:id\'s toevoegen (aan elementen zonder)' },
  meiToolboxIdsChange: {
    text: 'xml:id\'s wijzigen (een nieuwe voor elk element)',
    description: 'Kent elk element een nieuw xml:id toe. Verwijzingen binnen deze codering worden bijgewerkt, maar links vanuit andere bestanden, annotaties, facsimilegereedschappen of URL\'s die naar de oude xml:id\'s verwijzen, werken niet meer.',
  },
  meiToolboxIdsRemove: { text: 'xml:id\'s verwijderen (behalve die waarnaar verwezen wordt)' },
  meiToolboxIdsButton: { text: 'Toepassen' },
  meiToolboxIdsAdded: { text: '{n} toegevoegd' },
  meiToolboxIdsChanged: { text: '{n} gewijzigd' },
  meiToolboxIdsRemoved: { text: '{n} verwijderd' },
  meiToolboxIdsKept: { text: '{n} behouden' },
  meiToolboxIdsReferences: { text: '{n} verwijzingen bijgewerkt' },
  meiToolboxIdsKeptReason: { text: 'waarnaar binnen de codering wordt verwezen' },
  meiToolboxIdsNothing: { text: 'Niets te doen: er zijn geen xml:id\'s toegevoegd, gewijzigd of verwijderd.' },
  meiToolboxIdsCancelled: { text: 'Geannuleerd, de codering is ongewijzigd.' },
  meiToolboxFacsimileInfo: {
    text: 'Verbind de codering met paginabeelden: neem een facsimile uit een ander bestand over, of voeg de surfaces toe die nog ontbreken, één per pagina-einde.',
  },
  meiToolboxFacsimileIngest: { text: 'Facsimile overnemen…' },
  meiToolboxFacsimileAddMissing: {
    text: 'Ontbrekende surfaces toevoegen',
    description: 'Voegt toe wat ontbreekt: een facsimile als er geen is, een surface met een tijdelijke graphic voor elke pagina die er nog geen heeft, en pb@facs dat ernaar verwijst. Pagina’s worden gekoppeld aan de al aanwezige surfaces, die onveranderd blijven.',
  },
  meiToolboxFacsimileAdded: { text: 'Toegevoegde surfaces: {n}' },
  meiToolboxFacsimileLinked: { text: 'Pagina\'s gekoppeld aan een al aanwezige surface: {n}' },
  meiToolboxFacsimileCreated: { text: 'Facsimile toegevoegd.' },
  meiToolboxFacsimileUpToDate: { text: 'Elke pagina heeft al zijn surface; er is niets toegevoegd.' },
  meiToolboxFacsimileZones: { text: '{n} zones' },
  meiToolboxFacsimileSummary: { text: '{surfaces} surfaces, {zones} zones' },
  meiToolboxFacsimileNone: { text: 'Deze codering heeft geen facsimile.' },
  meiToolboxReformatVerovio: {
    text: 'Via Verovio',
    description: 'Laat Verovio de codering opnieuw schrijven vanuit zijn eigen representatie.',
  },
  meiToolboxReformatVerovioNote: {
    text: 'Verovio schrijft de codering vanuit zijn eigen representatie, met zijn eigen opmaak en attribuutvolgorde.',
  },
  meiToolboxReformatXml: {
    text: 'Via de XML-parser',
    description: 'Formatteert de codering opnieuw via de XML-parser: de inhoud blijft behouden, alleen opmaak en attribuutvolgorde veranderen. Hetzelfde als Code → Herformatteren via de XML-parser.',
  },
  meiToolboxReformatUnchanged: { text: 'De codering is ongewijzigd.' },
  meiToolboxReformatDone: { text: '{lines} regels' },
  meiToolboxAttributeOrder: {
    text: 'Attribuutvolgorde',
    description: 'De volgorde waarin attributen worden geschreven telkens als mei-friend een element terugschrijft.',
    labels: ['zoals gecodeerd', 'alfabetisch', 'xml:id eerst, dan alfabetisch', 'aangepast…'],
  },
  meiToolboxAttributeOrderPattern: {
    text: 'Volgordepatroon',
    description: 'Attribuutnamen gescheiden door spaties of komma’s, in de gewenste volgorde, bijv. “xml:id n label *”. Een naam die op * eindigt, komt overeen met alle attributen met dat voorvoegsel (clef.*). Eén enkele * staat voor alle niet-genoemde attributen, alfabetisch; zonder * behouden ze hun volgorde aan het eind. Namespace-declaraties komen altijd eerst.',
  },

  // MEI TOOLBOX: Transpose tab
  meiToolboxTransposeInfo: {
    text: 'Transponeert alleen de notatie; de codering blijft zoals ze is, afgezien van de aanduiding hieronder. Om ook de codering te transponeren, transponeer hier en schrijf ze daarna opnieuw met “Via Verovio” op het tabblad Herformatteren.',
  },
  meiToolboxTransposeReset: {
    text: 'Herstellen',
    description: 'Verwijdert de transpositie, zodat de notatie weer op de gecodeerde toonhoogte verschijnt.',
  },
  meiToolboxTransposeDone: { text: 'De notatie is getransponeerd ({what}).' },
  meiToolboxTransposeRemoved: { text: 'De transpositie is verwijderd.' },
  meiToolboxTransposeNone: { text: 'Niets te doen: er is geen transpositie toegepast.' },
  meiToolboxTransposeAddDirective: {
    text: 'Transpositieaanduiding toevoegen',
    description:
      'Schrijft in de pgHead van de partituur een regel die de toonsoort van de transpositie en die van de codering noemt. Ze wordt verwijderd wanneer de transpositie wordt hersteld.',
  },
  meiToolboxTransposeDirectiveText: { text: 'Getransponeerd naar {new}\nOrigineel: {original}' },
  meiToolboxTransposeDirectiveUnknown: { text: 'Getransponeerd: {what}' },
  meiToolboxTransposeDirectiveAdded: { text: 'De transpositieaanduiding is in de pgHead geschreven.' },
  meiToolboxTransposeDirectiveRemoved: { text: 'De transpositieaanduiding is uit de pgHead verwijderd.' },
  // MEI toolbox: Lyrics tab
  meiToolboxTabLyrics: {
    text: 'Liedtekst',
    description:
      'De liedtekst van één couplet van een notenbalk als platte tekst. Het tekstveld toont de liedtekst vanaf de beginnoot; bewerk, typ of plak de tekst daar, en “Toepassen” schrijft hem naar de noten.',
  },
  meiToolboxLyricsInfo: {
    text: 'Eén lettergreep per noot, bijvoorbeeld: In ei-nem Bäch-lein hel-le, da schoss in fro--her__ Eil. Een koppelteken verbindt de lettergrepen van een woord, een onderstrepingsteken zet een verlengingslijn na een woord; elk verder koppelteken of onderstrepingsteken houdt de lettergreep een noot langer aan, met of zonder spaties ertussen. Een sterretje laat een noot zonder lettergreep. Lettergrepen tussen accolades bevatten markup of een elisie en blijven zoals ze zijn.',
  },
  meiToolboxLyricsPlaceholder: { text: 'In ei-nem Bäch-lein hel-le,\nda schoss in fro--her__ Eil\ndie lau-ni-sche Fo-rel-le\nvor-ü-ber__ wie ein Pfeil.' },
  meiToolboxLyricsSetStart: {
    text: 'Beginnen bij geselecteerde noot',
    description:
      'Neemt de noot, het akkoord of de lettergreep die in de notatie is geselecteerd als de plaats waar de tekst begint, en toont de liedtekst vanaf daar tot het einde van de notenbalk. Zijn er meerdere noten van een notenbalk geselecteerd, dan staat de tekst voor het gedeelte van de eerste tot en met de laatste daarvan.',
  },
  meiToolboxLyricsNoStart: {
    text: 'Nog geen beginnoot: selecteer een noot in de notatie en klik dan op “Beginnen bij geselecteerde noot”.',
  },
  meiToolboxLyricsStartLost: { text: 'De beginnoot {id} staat niet meer in de codering; stel deze opnieuw in.' },
  meiToolboxLyricsEndLost: {
    text: 'De noot waarmee het gedeelte eindigt, staat niet meer op deze notenbalk; stel de beginnoot opnieuw in.',
  },
  meiToolboxLyricsMeasure: { text: 'm. {n}' },
  meiToolboxLyricsScopeStaff: { text: 'Notenbalk {n}' },
  meiToolboxLyricsScopeLayer: { text: 'laag {n}' },
  meiToolboxLyricsScopeVerse: { text: 'couplet {n}' },
  meiToolboxLyricsScopeFrom: { text: 'vanaf {note}' },
  meiToolboxLyricsScopeTo: { text: 'tot en met {note}' },
  meiToolboxLyricsScopeToEnd: { text: 'tot het einde van de notenbalk' },
  meiToolboxLyricsVerse: {
    text: 'Couplet',
    description: 'Het nummer van het couplet dat wordt getoond en geschreven.',
  },
  meiToolboxLyricsPerSlur: {
    text: 'Eén lettergreep per legatoboog',
    description:
      'Noten onder een legatoboog krijgen samen één lettergreep, zodat een melisma dat met een legatoboog is aangegeven geen onderstrepingstekens nodig heeft. Bij het omschakelen wordt de tekst opnieuw onder de noten gelegd: komen lettergrepen daardoor op andere noten, dan schrijft “Toepassen” ze; “Opnieuw laden uit codering” toont de liedtekst zoals de optie hem leest. Lettergrepen die in de codering op noten onder een legatoboog staan, worden in de tekst getoond; met de optie ingeschakeld verplaatst “Toepassen” de liedtekst naar één lettergreep per legatoboog.',
  },
  meiToolboxLyricsCountText: { text: 'Tekst: {syllables} lettergrepen op {notes} noten' },
  meiToolboxLyricsCountNotes: { text: 'codering: {notes} noten die een lettergreep kunnen dragen' },
  meiToolboxLyricsInSync: { text: 'synchroon met de codering' },
  meiToolboxLyricsNotApplied: { text: '{n} wijzigingen niet toegepast' },
  meiToolboxLyricsNotAppliedOne: { text: '1 wijziging niet toegepast' },
  meiToolboxLyricsNotWritten: { text: 'nog niet in de codering: stel een beginnoot in en pas dan toe' },
  meiToolboxLyricsTabDirty: {
    text: 'De tekst op dit tabblad bevat wijzigingen die niet op de codering zijn toegepast.',
  },
  meiToolboxLyricsApplyButton: {
    text: 'Toepassen',
    description:
      'Schrijft de tekst naar de noten, vanaf de beginnoot, als één stap die ongedaan kan worden gemaakt. In zijn gedeelte geldt alleen de tekst: noten die hij zonder lettergreep laat, verliezen de hunne.',
  },
  meiToolboxLyricsReload: {
    text: 'Opnieuw laden uit codering',
    description: 'Verwerpt de wijzigingen in het tekstveld en toont de liedtekst zoals hij in de codering staat.',
  },
  meiToolboxLyricsHyphenate: {
    text: 'Lettergrepen splitsen',
    description:
      'Zet koppeltekens tussen de lettergrepen van de woorden, volgens de afbreekregels van de gekozen taal: in de geselecteerde tekst, of in de hele tekst. Woorden die al een koppelteken hebben, blijven zoals ze zijn, zodat eigen correcties bij een tweede keer behouden blijven. Alleen de tekst verandert; “Toepassen” schrijft hem naar de noten. Controleer het resultaat: de regels zijn gemaakt voor gedrukte tekst en missen af en toe een lettergreep.',
  },
  meiToolboxLyricsLanguage: {
    labels: ['Taal…', 'Taal herkennen', 'Engels', 'Frans', 'Duits', 'Italiaans', 'Latijn'],
  },
  meiToolboxLyricsLanguageInfo: {
    text: 'De taal waarvan de afbreekregels de woorden splitsen. Ze wordt overgenomen uit xml:lang waar de codering dat bij de liedtekst aangeeft; anders is het de laatst gekozen taal. “Taal herkennen” herkent de taal aan de kleine woorden van de tekst en heeft daarvoor een regel of twee nodig; vindt het geen taal, of de verkeerde, kies de taal dan zelf.',
  },
  meiToolboxLyricsLanguageDetected: { text: 'Herkend: {language}' },
  meiToolboxLyricsHyphenated: { text: '{n} woorden gesplitst' },
  meiToolboxLyricsHyphenatedOne: { text: '1 woord gesplitst' },
  meiToolboxLyricsHyphenatedNone: { text: 'geen woord gesplitst' },
  meiToolboxLyricsHyphenatedKept: { text: 'al gesplitst: {n}' },
  meiToolboxLyricsHyphenateFailed: { text: 'De afbreekregels voor {language} konden niet worden geladen.' },
  meiToolboxLyricsApplied: { text: 'toegepast' },
  meiToolboxLyricsUnderneath: {
    text: 'De liedtekst in de codering is gewijzigd sinds het tekstveld is bewerkt; “Toepassen” zou hem overschrijven zoals opgesomd.',
  },
  meiToolboxLyricsReadProtected: {
    text: 'Lettergrepen tussen accolades: {n}. Ze bevatten markup of een elisie, kunnen hier niet worden bewerkt en moeten op hun noten blijven.',
  },
  meiToolboxLyricsNothing: {
    text: 'De liedtekst hierboven komt momenteel overeen met die in de codering. Na een wijziging worden de gevolgen voor de codering hier vermeld.',
  },
  meiToolboxLyricsMore: { text: '… en nog {n}' },
  meiToolboxLyricsSummary: { text: '{syllables} lettergrepen' },
  meiToolboxLyricsUnchanged: { text: '{n} ongewijzigd' },
  meiToolboxLyricsAdded: { text: '{n} nieuw' },
  meiToolboxLyricsChanged: { text: '{n} gewijzigd' },
  meiToolboxLyricsRemoved: { text: '{n} verwijderd' },
  meiToolboxLyricsExtenders: { text: 'verlengingslijnen: {added} toegevoegd, {dropped} vervallen' },
  meiToolboxLyricsProblemsTest: { text: 'Problemen ({n}): “Toepassen” zou niets schrijven' },
  meiToolboxLyricsProblems: { text: 'Problemen ({n}): er is niets geschreven' },
  meiToolboxLyricsLeftOver: { text: 'Lettergrepen zonder noot: {n}' },
  meiToolboxLyricsDropped: { text: 'Bij gebrek aan noten vervallen lettergrepen: {n}' },
  meiToolboxLyricsSurplus: { text: 'Lettergrepen zonder noot, die zouden vervallen ({n}): {text}' },
  meiToolboxLyricsSurplusDropped: { text: 'Bij gebrek aan noten vervallen lettergrepen ({n}): {text}' },
  meiToolboxLyricsProtected: {
    text: 'draagt {syllable}, die hier niet kan worden bewerkt; de tekst moet die tussen accolades op deze noot houden.',
  },
  meiToolboxLyricsMisplaced: {
    text: '{syllable} is niet wat deze noot draagt; een lettergreep tussen accolades kan hier niet worden gewijzigd of verplaatst.',
  },
  meiToolboxLyricsNoId: {
    text: 'heeft geen xml:id en kan niet worden beschreven; voeg eerst xml:id’s toe op het tabblad Id’s.',
  },
  meiToolboxLyricsUnderSlur: {
    text: 'Noten onder een legatoboog die een lettergreep dragen: {n}. Met “Eén lettergreep per legatoboog” ingeschakeld legt “Toepassen” de liedtekst opnieuw onder de noten, één lettergreep per legatoboog; schakel de optie uit om de lettergrepen te laten waar ze zijn.',
  },
  meiToolboxLyricsUnderSlurNote: { text: 'onder een legatoboog' },
  meiToolboxLyricsSlurSwitchedOff: {
    text: '“Eén lettergreep per legatoboog” is voor deze codering uitgeschakeld, omdat ze lettergrepen heeft op noten onder legatobogen ({n}). Schakel de optie in om de liedtekst opnieuw onder de noten te leggen, één lettergreep per legatoboog.',
  },
  meiToolboxLyricsSlursNotRead: {
    text: 'Legatobogen zonder begin- en eindnoot (@startid, @endid), die niet als melisma zijn gelezen: {n}.',
  },

  codeCheckerFixShown: { text: '{n} getoonde herstellen' },
  codeCheckerIgnoreShown: { text: '{n} getoonde negeren' },
  convertGroupAccid: { text: 'Genoteerde voortekens (@accid)' },
  convertGroupAccidGes: { text: 'Klinkende voortekens (@accid.ges)' },
  convertGroupArtic: { text: 'Articulaties (@artic, @artic.ges)' },
  convertGroupSyl: { text: 'Liedtekst (@syl)' },
  convertGroupFermata: { text: 'Fermates (@fermata)' },
  convertGroupTie: { text: 'Overbindingen (@tie)' },
  convertGroupSlur: { text: 'Legatobogen (@slur)' },
  convertGroupGliss: { text: 'Glissandi (@gliss)' },
  convertGroupDefinitions: { text: 'Sleutel, toonsoort, maatsoort, mensuur (staffDef, scoreDef)' },
  convertGroupLabels: { text: 'Groepssymbolen en labels (staffGrp, staffDef)' },
  convertAttributesToElementsTestSummary: { text: 'Attributen zouden worden omgezet naar {list}.' },
  convertElementsToAttributesSummary: { text: 'Elementen omgezet naar attributen: {list}.' },
  convertElementsToAttributesTestSummary: { text: 'Elementen zouden worden omgezet naar attributen: {list}.' },
  convertElementsToAttributesProblems: { text: '{count} elementen konden niet worden omgezet.' },
  convertElementsToAttributesNone: { text: 'Geen elementen gevonden die naar attributen kunnen worden omgezet.' },
  elementsToAttributesConfirmation: { text: '<b>Elementen → attributen</b>\n\nLet op: deze bewerking kan externe links verbreken.\n\n{count} van de om te zetten elementen hebben een xml:id, die samen met het element wordt verwijderd. Elementen waarnaar binnen dit bestand wordt verwezen, worden niet omgezet.\n\nLinks vanuit andere bestanden, annotaties die buiten dit bestand zijn opgeslagen, facsimile-tools of URL\'s die naar deze xml:id\'s verwijzen, werken daarna niet meer.' },
  elementsToAttributesProceed: { text: 'Omzetten' },
  elementsToAttributesCancel: { text: 'Annuleren' },
  convertScopeAll: { text: 'Bereik: volledige codering (selecteer tekst in de editor om de omzetting te beperken)' },
  convertScopeSelection: { text: 'Bereik: selectie, regels {from}–{to}' },
  convertSelectionSuffix: { text: 'selectie' },
  renumberMeasuresStartNumber: {
    text: 'Startnummer',
    description:
      'Nummer van de eerste volledige maat; alle volgende maten worden vanaf dit nummer genummerd. Een onvolledige eerste maat (@metcon="false", bijv. een opmaat) krijgt één nummer minder, dus bij startnummer 1 wordt dat 0 (tenzij ‘Doorgaan bij onvolledige maten’ aan staat).',
  },
  renumberMeasuresRestartAtMdiv: {
    text: 'Bij elke mdiv opnieuw beginnen',
    description:
      'Begint de nummering bij elke mdiv (deel) opnieuw vanaf het startnummer, in plaats van door te tellen over de hele codering.',
  },
  renumberMeasuresUnchanged: { text: 'ongewijzigd' },
  renumberMeasuresSummary: { text: '{total} maten, {changed} hernummerd.' },
  renumberMeasuresSummaryTest: { text: '{total} maten, {changed} zouden worden hernummerd.' },
  renumberMeasuresNoMeasures: { text: 'Geen maten gevonden.' },
  addIdsText: { text: 'Ids toevoegen aan MEI' },
  removeIdsText: { text: 'Ids verwijderen uit MEI' },
  changeIdsText: {
    text: 'Ids in MEI wijzigen (verbreekt externe links)',
    description:
      'Kent aan elk element (of aan de geselecteerde elementen) een nieuwe xml:id toe. Verwijzingen binnen dit bestand worden bijgewerkt, maar links vanuit andere bestanden, annotaties, facsimile-tools of URL’s die naar de oude xml:ids verwijzen, werken daarna niet meer.',
  },
  changeIdsConfirmation: {
    text: '<b>Ids in MEI wijzigen</b>\n\nLet op: deze bewerking verbreekt externe links.\n\n{changed} xml:ids worden gewijzigd en {added} nieuwe xml:ids toegevoegd; {references} verwijzingen binnen dit bestand worden bijgewerkt.\n\nLinks vanuit andere bestanden, annotaties, facsimile-tools of URL’s die naar de oude xml:ids verwijzen, werken daarna niet meer.',
  },
  changeIdsProceed: { text: 'Ids wijzigen' },
  changeIdsCancel: { text: 'Annuleren' },
  reRenderMeiVerovio: { text: 'Opnieuw renderen via Verovio' },
  addFacsimile: { text: 'Facsimile element toevoegen' },
  ingestFacsimileText: { text: 'Facsimile verwerken' },
  ingestFacsimileTitle: { text: 'Facsimile wordt verwerkt' },
  ingestFacsimileProgress: { text: '{file}: {done} van {total} zones verwerkt.' },
  ingestFacsimileDoneTitle: { text: 'Facsimile verwerkt' },
  ingestFacsimileStoppedTitle: { text: 'Verwerken van facsimile gestopt' },
  ingestFacsimileSummary: {
    text: 'Facsimile uit {file} met {surfaces} surfaces en {zones} zones ingevoegd vóór body; @facs-attributen toegevoegd aan {added} elementen.',
  },
  ingestFacsimileStopped: {
    text: 'Gestopt na {done} van {total} zones. De wijzigingen tot nu toe kunnen in één stap ongedaan worden gemaakt.',
  },
  ingestFacsimileProblems: { text: 'Er zijn {count} problemen opgetreden:' },
  ingestFacsimileNotFound: { text: '{type} met n="{n}" niet gevonden.' },
  ingestFacsimileNotUnique: { text: '{type} met n="{n}" niet uniek.' },
  ingestFacsimileNoId: { text: '{type} met n="{n}" heeft geen xml:id, @facs niet toegevoegd.' },
  ingestFacsimileNotInEditor: { text: '{type} met n="{n}" niet gevonden in de editor, @facs niet toegevoegd.' },
  ingestFacsimileNoFacsimile: { text: 'Verwerken van facsimile mislukt: geen facsimile-element gevonden in {file}.' },
  ingestFacsimileNoBody: { text: 'Verwerken van facsimile mislukt: geen body-element gevonden in de codering.' },
  ingestFacsimileNoBodyInEditor: { text: 'Geen body-element gevonden in de editor, facsimile-element niet ingevoegd.' },

  // INSERT MENU ITEM
  insertMenuTitle: { text: 'Invoegen' },
  addNoteText: { text: 'Noot toevoegen' },
  convertNoteToRestText: { text: 'Noot <=> rust' },
  toggleChordText: { text: 'Noot <=> akkoord' },
  addDoubleSharpText: { html: 'Dubbel kruis &#119082;' },
  addSharpText: { html: 'Kruis &#9839;' },
  addNaturalText: { html: 'Herstellingsteken &#9838;' },
  addFlatText: { html: 'Mol &#9837;' },
  addDoubleFlatText: { html: 'Dubbel mol &#119083;' },
  addTempoText: { text: 'Tempo' },
  addDirectiveText: { text: 'Instructie' },
  addDynamicsText: { text: 'Dynamiek' },
  addLyricsText: { text: 'Liedtekst' },
  addSlurText: { text: 'Legatoboog' },
  addTieText: { text: 'Overbinding' },
  addCrescendoHairpinText: { text: 'Crescendo haak' },
  addDiminuendoHairpinText: { text: 'Diminuendo haak' },
  addBeamText: { text: 'Waardestreep' },
  addBeamSpanText: { text: 'Waardestreep (beamSpan)' },
  addArpeggioText: { text: 'Arpeggio' },
  addFermataText: { text: 'Fermate' },
  addGlissandoText: { text: 'Glissando' },
  addPedalDownText: { text: 'Pedaal neer' },
  addPedalUpText: { text: 'Pedaal omhoog' },
  addTrillText: { text: 'Triller' },
  addTurnText: { text: 'Dubbelslag' },
  addTurnLowerText: { text: 'Omgekeerde dubbelslag' },
  addMordentText: { text: 'Mordent' },
  addMordentUpperText: { text: 'Hogere mordent' },
  addOctave8AboveText: { text: 'Octaaf (8va boven)' },
  addOctave15AboveText: { text: 'Octaaf (15va boven)' },
  addOctave8BelowText: { text: 'Octaaf (8va onder)' },
  addOctave15BelowText: { text: 'Octaaf (15va onder)' },
  addGClefChangeBeforeText: { text: 'G sleutel voor' },
  addGClefChangeAfterText: { text: 'G sleutel na' },
  addFClefChangeBeforeText: { text: 'F sleutel voor' },
  addFClefChangeAfterText: { text: 'F sleutel na' },
  addCClefChangeBeforeText: { text: 'C sleutel voor' },
  addCClefChangeAfterText: { text: 'C sleutel na' },
  toggleStaccText: { text: 'Staccato' },
  toggleAccentText: { text: 'Accent' },
  toggleTenutoText: { text: 'Tenuto' },
  toggleMarcatoText: { text: 'Marcato' },
  toggleStaccissText: { text: 'Staccatissimo' },
  toggleSpiccText: { text: 'Spiccato' },

  // HELP MENU ITEM
  helpMenuTitle: { text: 'Hulp' },
  goToHelpPageText: { text: "mei-friend helppagina's" },
  goToCheatSheet: { text: 'mei-friend spiekbriefje' },
  showChangelog: { text: 'mei-friend changelog' },
  goToGuidelines: { text: 'MEI-richtlijnen' },
  consultGuidelinesForElementText: { text: 'Richtlijnen voor huidige element' },
  provideFeedback: { text: 'Feedback geven' },
  resetDefault: { text: 'Herstellen naar standaard' },

  // panel icons
  showMidiPlaybackControlBarButton: { description: 'MIDI-afspeelbedieningsbalk wisselen' },
  showFacsimileButton: { description: 'Facsimilepaneel wisselen' },
  showAnnotationsButton: { description: 'Annotatiespaneel wisselen' },
  showSettingsButton: { description: 'Instellingenpaneel tonen' },

  // Footer texts
  leftFooter: {
    html:
      'Gehost door <a href="https://iwk.mdw.ac.at" target="_blank">IWK</a> ' +
      'bij <a href="https://mdw.ac.at" target="_blank">mdw</a>, met ' +
      heart +
      ' uit Wenen. ' +
      '<a href="https://iwk.mdw.ac.at/impressum" target="_blank">Impressum</a>.',
  },
  loadingVerovio: { text: 'Verovio laden' },
  verovioLoaded: { text: 'geladen' },
  convertedToPdf: { text: 'omgezet naar PDF' },
  statusBarCompute: { text: 'Berekenen' },
  notationStaleXmlInvalid: { text: 'Weergave gepauzeerd – wachten op geldige XML' },
  notationErrorBadgeLabel: { text: 'Verovio-fout:' },
  notationErrorBadgeLabelPlural: { text: 'Verovio-fouten:' },
  notationWarningBadgeLabel: { text: 'Verovio-waarschuwing:' },
  notationWarningBadgeLabelPlural: { text: 'Verovio-waarschuwingen:' },
  notationBadgeClickToExpand: { text: 'klik om uit te klappen' },
  notationBadgeClickToContract: { text: 'klik om in te klappen' },
  middleFooterPage: { text: 'pagina' },
  middleFooterOf: { text: 'van' },
  middleFooterLoaded: { text: 'geladen' },

  // Control menu
  verovioIcon: {
    description: `mei-friend worker activiteit:
    de klok mee rotatie geeft Verovio activiteit aan,
    tegen de klok in rotatie snelheid worker activiteit`,
  },
  decreaseScaleButton: { description: 'Notatie verkleinen' },
  verovioZoom: { description: 'Schaal van de notatie aanpassen' },
  increaseScaleButton: { description: 'Notatie vergroten' },
  pagination1: { html: 'Pagina&nbsp;' },
  pagination3: { html: '&nbsp;van' },
  sectionSelect: { description: 'Navigeer naar gecodeerde sectie/eindstructuur' },
  firstPageButton: { description: 'Naar eerste pagina gaan' },
  previousPageButton: { description: 'Naar vorige pagina gaan' },
  paginationLabel: {
    description: 'Paginanavigatie: klik om handmatig paginanummer in te voeren dat moet worden weergegeven',
  },
  nextPageButton: { description: 'Naar volgende pagina gaan' },
  lastPageButton: { description: 'Naar laatste pagina gaan' },
  flipCheckbox: { description: 'Automatisch naar pagina bladeren naar coderingscursorpositie' },
  flipButton: { description: 'Handmatig naar pagina bladeren naar coderingscursorpositie' },
  breaksSelect: { description: 'Definieer systeem-/paginabreaks gedrag van notatie' },
  breaksSelectNone: { text: 'Geen' },
  breaksSelectAuto: { text: 'Automatisch' },
  breaksSelectMeasure: { text: 'Maat' },
  breaksSelectLine: { text: 'Systeem' },
  breaksSelectEncoded: { text: 'Systeem en pagina' },
  breaksSelectSmart: { text: 'Slim' },
  choiceSelect: { description: 'Kies welke inhoud van choice-elementen wordt weergegeven' },
  choiceDefault: { text: '(standaardkeuze)' },
  noChoice: { text: '(geen keuze beschikbaar)' },
  updateControlsLabel: {
    text: 'Bijwerken',
    description: 'Controleer bijwerkgedrag van notatie na wijzigingen in codering',
  },
  liveUpdateCheckbox: { description: 'Notatie automatisch bijwerken na wijzigingen in codering' },
  codeManualUpdateButton: { description: 'Notatie handmatig bijwerken' },
  engravingFontSelect: { description: 'Selecteer graveerlettertype' },
  textFontSelect: { description: 'Selecteer tekstlettertype' },
  backwardsButton: { description: 'Navigeren naar links in notatie' },
  forwardsButton: { description: 'Navigeren naar rechts in notatie' },
  upwardsButton: { description: 'Navigeren naar boven in notatie' },
  downwardsButton: { description: 'Navigeren naar beneden in notatie' },
  speedLabel: {
    text: 'Snelheidsmodus',
    description:
      'In snelheidsmodus wordt alleen de huidige pagina naar Verovio verzonden om de weergavetijd met grote bestanden te verminderen',
  },

  // PDF/print preview panel
  pdfSaveButton: { text: 'PDF opslaan', description: 'Opslaan als PDF' },
  pdfCloseButton: { description: 'Sluit afdrukvoorbeeld' },
  pagesLegendLabel: { text: 'Paginabereik', singlePage: 'pagina', multiplePages: "Pagina's" },
  selectAllPagesLabel: { text: 'Alles' },
  selectCurrentPageLabel: { text: 'Huidige pagina' },
  selectFromLabel: { text: 'van:' },
  selectToLabel: { text: 'tot:' },
  selectPageRangeLabel: { text: 'Paginabereik:' },
  pdfPreviewSpeedModeWarning: {
    text:
      'Alleen de huidige pagina wordt naar PDF gerenderd, omdat de snelheidsmodus is geactiveerd. ' +
      "Schakel snelheidsmodus uit om uit alle pagina's te selecteren.",
  },
  pdfPreviewNormalModeTitle: { text: 'Selecteer het paginabereik om op te slaan in PDF.' },

  // Facsimile panel
  facsimileIcon: { description: 'Facsimilepaneel' },
  facsimileDecreaseZoomButton: { description: 'Notatieafbeelding verkleinen' },
  facsimileZoom: { description: 'Grootte van de notatieafbeelding aanpassen' },
  facsimileIncreaseZoomButton: { description: 'Notatieafbeelding vergroten' },
  facsimileFullPageLabel: { text: 'Volledige pagina', description: 'Toon volledige pagina van facsimileafbeelding' },
  facsimileFullPageCheckbox: { description: 'Toon volledige pagina van facsimileafbeelding' },
  facsimileShowZonesLabel: { text: 'Toon zoneboxen', description: 'Toon zoneboxen van facsimile' },
  facsimileShowZonesCheckbox: { description: 'Toon zoneboxen van facsimile' },
  facsimileEditZonesCheckbox: { description: 'Bewerk zones van facsimile' },
  facsimileEditZonesLabel: { text: 'Bewerk zones', description: 'Bewerk zones van facsimile' },
  facsimileCloseButton: { description: 'Facsimilepaneel sluiten' },
  facsimileDefaultWarning: { text: 'Geen facsimile-inhoud om weer te geven.' },
  facsimileNoSurfaceWarning: {
    text: 'Geen oppervlakte-element gevonden voor deze pagina.\n(Er ontbreekt mogelijk een initieel pb-element.)',
  },
  facsimileNoZonesFullPageWarning: { text: 'Facsimile zonder zones alleen zichtbaar in volledige paginamodus.' },
  facsimileImgeNotLoadedWarning: { text: 'Kon afbeelding niet laden' },

  // Drag'n'drop
  dragOverlayText: { text: 'Sleep uw invoerbestand hierheen.' },

  // Public repertoire
  openUrlHeading: { text: 'Open web-gehoste codering via URL' },
  openUrlInstructions: {
    text:
      'Kies alstublieft uit het openbare repertoire of voer de URL in van ' +
      'een web-gehoste muziekcodering hieronder. Opmerking: de hostserver moet ' +
      'cross-origin resource sharing (CORS) ondersteunen.',
  },
  publicRepertoireSummary: { text: 'Openbare repertoire' },
  sampleEncodingsComposerLabel: { text: 'Componist:' },
  sampleEncodingsEncodingLabel: { text: 'Codering:' },
  sampleEncodingsOptionLabel: { text: 'Kies een codering...' },
  openUrlButton: { text: 'URL openen' },
  openUrlCancel: { text: 'Annuleren' },
  proposePublicRepertoire: {
    html:
      'We verwelkomen voorstellen voor ' +
      '<a href="https://github.com/mei-friend/mei-friend/issues/new?template=public_repertoire.md" target="_blank">toevoegingen aan het openbare repertoire</a>.',
  },
  openUrlChooseEncodingText: { text: 'Kies een codering...' },
  openUrlChooseComposerText: { text: 'Kies een componist...' },
  openUrlOpenEncodingByUrlText: { text: 'Open web-gehoste codering via URL' },

  // GitHub actions modal
  githubActionsHeadingText: { text: 'Vraag GitHub Action workflow aan:' },
  githubActionStatusMsgWaiting: { text: 'Even geduld terwijl GitHub uw workflow verwerkt...' },
  githubActionStatusMsgFailure: { text: 'Kon workflow niet uitvoeren - GitHub-status' },
  githubActionsRunCompletedMsg: { text: 'Workflow voltooid:' },
  githubActionsRunFailedMsg: { text: 'Workflow kon niet worden voltooid:' },
  githubActionsGitHubStatusLink: { text: 'GitHub-status' },
  githubActionsRunButton: { text: 'Workflow uitvoeren' },
  githubActionsSupplyWorkpackageDefinition: { text: 'Werkpakketdefinitie aanleveren' },
  githubActionsRequiresWorkpackageDefinition: {
    text: 'Deze GitHub Action vereist een werkpakketdefinitie. Geef er een op (URL van een JSON-definitieobject) in de mei-friend-instellingen.',
  },
  githubActionsRunButtonReload: { text: 'MEI-bestand opnieuw laden' },
  githubActionsCancelButton: { text: 'Annuleren' },
  githubActionsInputSetterFilepath: { text: 'Huidig bestandspad naar invoer kopiëren' },
  githubActionsInputSetterSelection: { text: 'Huidige MEI-selectie naar invoer kopiëren' },
  githubActionsNoSummaryProvided: {
    text: 'Geen samenvatting beschikbaar. Raadpleeg de GitHub-statuslink hierboven voor details.',
  },
  githubActionsWaitingOpenLink: { text: 'Workflowstatus volgen op GitHub' },
  githubActionsDisabledTooltip: {
    text: 'Open een codering uit deze repository om GitHub Actions-workflows uit te voeren.',
  },
  githubActionsDisabledDirtyTooltip: {
    text: 'Commit uw lokale wijzigingen om GitHub Actions-workflows uit te voeren.',
  },
  githubActionsWorkpackageConfigInvalidResponse: {
    text: 'Het opgegeven JSON-configuratiebestand voldoet niet aan het verwachte schema. Raadpleeg de documentatie voor details.',
  },
  titleGithubActions: {
    text: 'GitHub Actions gebruiken',
    description: 'Werken met GitHub Actions wanneer beschikbaar in een repository',
  },
  enableGithubActions: {
    text: 'Beschikbare GitHub Actions tonen',
    description: 'Beschikbare GitHub Actions weergeven bij navigeren binnen repository in GitHub-menu',
  },
  supplyWorkpackageGithubActionsConfiguration: {
    text: 'Werkpakketdefinitie',
    description: 'Een GitHub Actions-werkpakketdefinitiebestand gebruiken',
  },

  // Fork modals
  forkRepoGithubText: { text: 'Fork Github-repository' },
  forkRepoGithubExplanation: {
    text:
      'De link die u heeft gevolgd ' +
      'zal een GitHub fork maken van de volgende repository voor bewerking in mei-friend:',
  },
  forkRepoGithubConfirm: { text: 'Is dit OK?' },
  forkRepositoryInstructions: {
    text:
      'Kies alstublieft uit het openbare repertoire of voer de ' +
      'GitHub (gebruiker of organisatie) naam en de repository naam van een GitHub-gehoste repository hieronder in. ' +
      'Uw geforkte repository wordt beschikbaar vanuit het GitHub-menu.',
  },
  forkRepositoryGithubText: { text: 'Fork Github-repository' },
  forkRepertoireSummary: { text: 'Openbare repertoire' },
  forkRepertoireComposerLabel: { text: 'Componist:' },
  forkRepertoireOrganizationLabel: { text: 'Organisatie:' },
  forkRepertoireOrganizationOption: { text: 'Kies een GitHub-organisatie...' },
  forkRepertoireRepositoryLabel: { text: 'Repository:' },
  forkRepertoireRepositoryOption: { text: 'Kies een codering...' },
  forkRepositoryInputName: { placeholder: 'GitHub-gebruiker of organisatie' },
  forkRepositoryInputRepoOption: { text: 'Kies een repository' },
  forkRepositoryToSelectorText: { text: 'Fork naar: ' },
  forkRepositoryButton: { text: 'Fork repository' },
  forkRepositoryCancel: { text: 'Annuleren' },
  forkProposePublicRepertoire: {
    html:
      'We verwelkomen voorstellen voor ' +
      '<a target="_blank" href="https://github.com/mei-friend/mei-friend/issues/new?template=public_repertoire.md">toevoegingen aan het openbare repertoire</a>.',
  },

  // CodeMirror editor
  selectTagNameForEnclosure: { text: 'Omsluiten met tagnaam' },
  selectTagNameForEnclosureOkButton: { value: 'OK' },
  selectTagNameForEnclosureCancelButton: { value: 'Annuleren' },

  // Restore Solid session overlay
  solidExplanation: {
    description:
      'Solid is een gedecentraliseerd platform voor sociale gelinkte data. Log in op Solid om stand-off annotaties te maken met behulp van gelinkte data (RDF).',
  },
  solidProvider: { description: 'Kies een Solid-identiteitsprovider (IdP) of specificeer uw eigen.' },
  solidLoginBtn: { text: 'Inloggen' },
  solidOverlayCancel: { html: 'Solid-sessie herstellen - druk op <span>esc</span> of klik hier om te annuleren' },
  solidWelcomeMsg: { text: 'Welkom, ' },
  solidLogout: { text: 'Uitloggen' },
  solidLoggedOutWarning: {
    html: `U bent uitgelogd van mei-friend's Solid-integratie, maar uw browser is nog steeds ingelogd bij Solid!
      <a id="solidIdPLogoutLink" target="_blank">Klik hier om uit te loggen van Solid</a>.`,
  },

  // Annotation panel
  annotationCloseButtonText: { text: 'Annotatiespaneel sluiten' },
  hideAnnotationPanelButton: { description: 'Annotatiespaneel sluiten' },
  closeAnnotationPanelButton: { description: 'Annotatiespaneel sluiten' },
  markupToolsButton: { description: 'Markup-gereedschappen' },
  annotationToolsButton: { description: 'Annotatiegereedschappen' },
  annotationListButton: { description: 'Annotaties lijst' },
  writeAnnotStandoffText: { text: 'Web Annotatie' },
  annotationToolDomainSelectorLegend: { text: 'Opslag voor annotaties kiezen' },
  annotationToolTargetTypeSelectorLegend: {
    text: 'Type doel',
    description: 'Kies een doeltype voor de annotatie',
  },
  annotationToolTargetTypeElements: {
    description: 'De geselecteerde MEI-elementen annoteren met @plist.',
  },
  annotationToolTargetTypeElementsLabel: {
    text: 'Opsomming van elementen',
    description: 'De geselecteerde MEI-elementen annoteren met @plist.',
  },
  annotationToolTargetTypeRange: {
    description: 'Het bereik van de geselecteerde MEI-elementen annoteren met @startid en @endid',
  },
  annotationToolTargetTypeRangeLabel: {
    text: 'Elementbereik',
    description: 'Het bereik van de geselecteerde MEI-elementen annoteren met @startid en @endid',
  },
  annotationToolTargetTypeInterval: {
    description:
      'Het tijdsinterval dat overeenkomt met de geselecteerde MEI-elementen annoteren met @tstamp en @tstamp2',
  },
  annotationToolTargetTypeIntervalLabel: {
    text: 'Metrisch bereik',
    description:
      'Het tijdsinterval dat overeenkomt met de geselecteerde MEI-elementen annoteren met @tstamp en @tstamp2',
  },
  insertInlineAnnotationLegend: { text: 'Annotatie invoegen' },
  insertStandoffAnnotationLegend: { text: 'Stand-off-annotatie invoegen' },
  annotationToolsIdentifyTitle: { text: 'Identificeren' },
  annotationToolsIdentifySpan: { text: 'Muzikaal Object Identificeren' },
  annotationToolsHighlightTitle: { text: 'Markeren' },
  annotationToolsHighlightSpan: { text: 'Markeren' },
  annotationToolsDescribeTitle: { text: 'Beschrijving' },
  annotationToolsDescribeSpan: { text: 'Beschrijving' },
  annotationToolsLinkTitle: { text: 'Link' },
  annotationToolsLinkSpan: { text: 'Link' },
  listAnnotations: { text: 'Geen annotaties aanwezig.' },
  addWebAnnotation: { text: 'Laad Web Annotatie(s)' },
  loadWebAnnotationMessage: { text: 'Voer URL van Web Annotatie of Web Annotatie Container in' },
  loadWebAnnotationMessage1: { text: 'Kon opgegeven URL niet laden' },
  loadWebAnnotationMessage2: { text: 'probeer het opnieuw' },
  noAnnotationsToDisplay: { text: 'Geen annotaties om weer te geven' },
  flipPageToAnnotationText: { description: 'Blader naar deze annotatie' },
  describeMarkup: { description: 'Deze markup beschrijven' },
  deleteMarkup: { description: 'Deze markup verwijderen' },
  deleteMarkupConfirmation: { text: 'Weet u zeker dat u deze markup wilt verwijderen?' },
  deleteAnnotation: { description: 'Verwijder deze annotatie' },
  deleteAnnotationConfirmation: { text: 'Weet u zeker dat u deze annotatie wilt verwijderen?' },
  makeStandOffAnnotation: {
    description: 'Stand-off status (RDF)',
    descriptionSolid: 'Schrijven naar Solid als RDF',
    descriptionToLocal: 'Open stand-off (RDF) annotatie in nieuw tabblad',
  },
  makeInlineAnnotation: {
    description: 'Klik om inline annotatie te maken',
    descriptionCopy: 'Kopieer <annot> xml:id naar klembord',
  },
  pageAbbreviation: { text: 'p.' },
  elementsPlural: { text: 'elementen' },
  askForLinkUrl: { text: 'Voer een URL in om te linken naar' },
  drawLinkUrl: { text: 'Open in nieuw tabblad' },
  askForDescription: { text: 'Voer een tekstuele beschrijving in om toe te passen' },
  maxNumberOfAnnotationAlert: {
    text1: 'Aantal annotatie-elementen overschrijdt configureerbare "Maximaal aantal annotaties"',
    text2:
      'Nieuwe annotaties kunnen nog steeds worden gegenereerd en worden weergegeven als "Toon annotaties" is ingesteld.',
  },
  annotationsOutsideScoreWarning: {
    text: 'Sorry, kan momenteel geen annotaties buiten &lt;score&gt; plaatsen',
  },
  rangedAnnotationInvalidSelection: {
    text1: 'De annotatie kan niet worden geschreven: ten minste één element in de selectie heeft geen xml:id.',
    text2: 'Ken identifiers toe via "Bewerken" -> "IDs aan MEI toevoegen" en probeer het opnieuw.',
  },
  annotationWithoutIdWarning: {
    text1: 'Kan geen annotatie schrijven omdat MEI ankerpunt geen xml:id heeft.',
    text2:
      'Wijs ID\'s toe door te selecteren "Manipuleren" -> "Opnieuw renderen via Verovio (met ids)" en probeer het opnieuw.',
  },

  // MIDI
  midiSpeedmodeIndicator: {
    text: 'Snelheidsmodus',
    description:
      'Snelheidsmodus is actief; alleen MIDI voor huidige pagina wordt afgespeeld. Om de hele codering af te spelen, schakelt u dit selectievakje uit.',
  },
  midiExpansionSelectorTitle: {
    text: 'Selecteer expansie-element voor MIDI-afspelen',
  },
  midiExpansionSelectorDisabledTitle: {
    text: 'Uitgeschakeld in snelheidsmodus (alleen de huidige pagina wordt weergegeven).',
  },
  noExpansionOption: {
    text: 'Geen expansie',
  },
  closeMidiPlaybackControlBarButton: { description: 'MIDI-afspeelbedieningsbalk verbergen' },
  // mei-friend SETTINGS MENU
  meiFriendSettingsHeader: {
    text: 'mei-friend instellingen',
    description: 'mei-friend instellingen',
  },
  mfReset: {
    text: 'Standaard',
    description: 'Herstellen naar mei-friend standaardinstellingen',
  },
  filterSettings: {
    placeholder: 'Instellingen filteren',
    description: 'Typ hier om instellingen te filteren',
  },
  closeSettingsButton: {
    description: 'Instellingenpaneel sluiten',
  },
  hideSettingsButton: {
    description: 'Instellingenpaneel sluiten',
  },
  titleGeneral: {
    text: 'Algemeen',
    description: 'Algemene mei-friend instellingen',
  },
  selectToolkitVersion: {
    text: 'Verovio versie',
    description:
      'Selecteer Verovio toolkit versie ' +
      '(* Omschakelen naar oudere versies voor 3.11.0 ' +
      'kan een verversing vereisen vanwege geheugenproblemen.)',
  },
  toggleSpeedMode: {
    text: 'Snelheidsmodus',
    description:
      'Verovio snelheidsmodus wisselen. ' +
      'In snelheidsmodus wordt alleen de huidige pagina ' +
      'naar Verovio verzonden om de weergavetijd ' +
      'met grote bestanden te verminderen',
  },
  selectIdStyle: {
    text: 'Stijl van gegenereerde xml:ids',
    description:
      'Stijl van nieuw gegenereerde xml:ids (bestaande xml:ids worden niet gewijzigd)' +
      'bijv. Verovio origineel: "note-0000001318117900", ' +
      'Verovio base 36: "nophl5o", ' +
      'mei-friend stijl: "note-ophl5o"',
  },
  addApplicationNote: {
    text: 'Applicatieverklaring invoegen',
    description:
      'Voeg een applicatieverklaring toe aan de codering ' +
      'beschrijving in de MEI-header, identificerend ' +
      'applicatienaam, versie, datum van eerste ' +
      'en laatste bewerking',
  },
  selectLanguage: {
    text: 'Taal',
    description: 'Selecteer de taal van de mei-friend interface.',
  },

  // Drag select
  dragSelection: {
    text: 'Sleep selecteren',
    description: 'Selecteer elementen in notatie met muissleep',
  },
  dragSelectNotes: {
    text: 'Selecteer noten',
    description: 'Selecteer noten',
  },
  dragSelectRests: {
    text: 'Selecteer rusten',
    description: 'Selecteer rusten en herhalingen (rest, mRest, beatRpt, halfmRpt, mRpt)',
  },
  dragSelectControlElements: {
    text: 'Selecteer plaatsingselementen',
    description:
      'Selecteer plaatsingselementen (d.w.z. met een @placement attribuut: ' + att.attPlacement.join(', ') + ')',
  },
  dragSelectSlurs: {
    text: 'Selecteer bogen',
    description: 'Selecteer bogen (d.w.z. elementen met @curvature attribuut: ' + att.attCurvature.join(', ') + ')',
  },
  dragSelectMeasures: {
    text: 'Selecteer maten',
    description: 'Selecteer maten',
  },

  // Control menu
  controlMenuSettings: {
    text: 'Notatiebedieningsbalk',
    description: 'Definieer items die moeten worden weergegeven in het bedieningsmenu boven de notatie',
  },
  controlMenuFlipToPageControls: {
    text: 'Toon bladerbediening',
    description: 'Toon bladerbediening in het notatiebedieningsmenu',
  },
  controlMenuUpdateNotation: {
    text: 'Toon notatie-update bediening',
    description: 'Toon notatie-update gedrag bediening in het notatiebedieningsmenu',
  },
  controlMenuFontSelector: {
    text: 'Toon notatielettertype selector',
    description: 'Toon notatielettertype (SMuFL) selector in het notatiebedieningsmenu',
  },
  controlMenuNavigateArrows: {
    text: 'Toon navigatiepijlen',
    description: 'Toon notatienavigatiepijlen in het notatiebedieningsmenu',
  },
  controlMenuSpeedmodeCheckbox: {
    text: 'Toon snelheidsmodus selectievakje',
    description: 'Toon snelheidsmodus selectievakje in het notatiebedieningsmenu',
  },
  notationControlMenuOverflowIcon: {
    description: 'Extra bedieningsknoppen tonen',
  },

  facsimileControlMenuOverflowIcon: {
    description: 'Extra bedieningsknoppen tonen',
  },

  // MIDI Playback
  titleMidiPlayback: {
    text: 'MIDI-afspelen',
    description: 'MIDI-afspeelinstellingen',
  },
  showMidiPlaybackContextualBubble: {
    text: 'Toon afspeel snelkoppeling',
    description:
      'Veroorzaakt een snelkoppeling (bubbel in de linkerbenedenhoek; ' +
      'klik om onmiddellijk afspelen te starten) om te verschijnen ' +
      'wanneer de MIDI-afspeelbedieningsbalk is gesloten',
  },
  showMidiPlaybackControlBar: {
    text: 'Toon MIDI-afspeel bedieningsbalk',
    description: 'Toon MIDI-afspeelbedieningsbalk',
  },
  scrollFollowMidiPlayback: {
    text: 'Scroll-volg MIDI-afspelen',
    description: 'Scroll notatiepaneel om MIDI-afspelen op de huidige pagina te volgen',
  },
  pageFollowMidiPlayback: {
    text: 'Pagina-volg MIDI-afspelen',
    description: 'Automatisch bladeren om MIDI-afspelen te volgen',
  },
  highlightCurrentlySoundingNotes: {
    text: 'Markeer momenteel klinkende noten',
    description: 'Visueel markeer momenteel klinkende noten in het notatiepaneel tijdens MIDI-afspelen',
  },
  selectMidiExpansion: {
    text: 'Afspeeluitbreiding',
    description: 'Selecteer uitbreidings element voor MIDI-afspelen',
  },

  // Transposition
  transposeInterval: {
    text: 'Transponeren op interval',
    description:
      'Transponeer codering op chromatisch interval door de meest voorkomende intervallen (Verovio ondersteunt het base-40 systeem)',
    labels: [
      'Perfecte Prime',
      'Vergrote Prime',
      'Verminderde Secunde',
      'Kleine Secunde',
      'Grote Secunde',
      'Vergrote Secunde',
      'Verminderde Terts',
      'Kleine Terts',
      'Grote Terts',
      'Vergrote Terts',
      'Verminderde Kwart',
      'Perfecte Kwart',
      'Vergrote Kwart',
      'Verminderde Kwint',
      'Perfecte Kwint',
      'Vergrote Kwint',
      'Verminderde Sext',
      'Kleine Sext',
      'Grote Sext',
      'Vergrote Sext',
      'Verminderde Septiem',
      'Kleine Septiem',
      'Grote Septiem',
      'Vergrote Septiem',
      'Verminderde Octaaf',
      'Perfecte Octaaf',
    ],
  },
  transposeKey: {
    text: 'Transponeren naar toonsoort',
    description: 'Transponeren naar toonsoort',
    labels: [
      'C# groot / A# klein',
      'F# groot / D# klein',
      'B groot / G# klein',
      'E groot / C# klein',
      'A groot / F# klein',
      'D groot / B klein',
      'G groot / E klein',
      'C groot / A klein',
      'F groot / D klein',
      'Bb groot / G klein',
      'Eb groot / C klein',
      'Ab groot / F klein',
      'Db groot / Bb klein',
      'Gb groot / Eb klein',
      'Cb groot / Ab klein',
    ],
  },
  transposeDirection: {
    text: 'Transponeren richting',
    description: 'Toonhoogte richting van transponeren (omhoog/omlaag)',
    labels: ['Omhoog', 'Omlaag', 'Dichtstbijzijnde'],
  },
  transposeButton: {
    text: 'Transponeren',
    description: 'Past de transpositie toe op de notatie; de codering blijft ongewijzigd.',
  },

  // Renumber measures
  renumberMeasureContinueAcrossIncompleteMeasures: {
    text: 'Doorgaan bij onvolledige maten',
    description: 'Doorgaan met maatnummers bij onvolledige maten (@metcon="false")',
  },
  renumberMeasuresUseSuffixAtMeasures: {
    text: 'Achtervoegsel bij onvolledige maten',
    description: 'Gebruik nummer achtervoegsel bij onvolledige maten (bijv. 23-cont)',
    labels: ['geen', '-cont'],
  },
  renumberMeasuresContinueAcrossEndings: {
    text: 'Doorgaan bij eindes',
    description: 'Doorgaan met maatnummers bij eindes',
  },
  renumberMeasuresUseSuffixAtEndings: {
    text: 'Achtervoegsel bij eindes',
    description: 'Gebruik nummer achtervoegsel bij eindes (bijv. 23-a)',
  },

  // Annotations
  titleAnnotations: {
    text: 'Annotaties',
    description: 'Annotatie instellingen',
  },
  showAnnotations: {
    text: 'Toon annotaties',
    description: 'Toon annotaties in notatie',
  },
  showAnnotationPanel: {
    text: 'Toon annotatiepaneel',
    description: 'Toon annotatiepaneel',
  },
  annotationDisplayLimit: {
    text: 'Maximaal aantal annotaties',
    description: 'Maximaal aantal annotaties om weer te geven (grote aantallen kunnen mei-friend vertragen)',
  },

  // Facsimile
  titleFacsimilePanel: {
    text: 'Facsimilepaneel',
    description: 'Toon de facsimile afbeeldingen van de broneditie, indien beschikbaar',
  },
  showFacsimilePanel: {
    text: 'Toon facsimilepaneel',
    description: 'Toon de partituren van de broneditie die in het facsimile-element zijn opgenomen',
  },
  selectFacsimilePanelOrientation: {
    text: 'Facsimilepaneel positie',
    description: 'Selecteer facsimilepaneel positie ten opzichte van de notatie',
    labels: ['links', 'rechts', 'boven', 'onder'],
  },
  facsimileZoomInput: {
    text: 'Facsimile afbeelding zoom (%)',
    description: 'Zoomniveau van facsimile afbeelding (in procent)',
  },
  showFacsimileFullPage: {
    text: 'Toon volledige pagina',
    description: 'Toon facsimile afbeelding op volledige pagina',
  },
  showFacsimileZones: {
    text: 'Toon facsimile zoneboxen',
    description: 'Toon facsimile zone begrenzingsboxen',
  },
  editFacsimileZones: {
    text: 'Bewerk facsimile zones',
    description: 'Bewerk facsimile zones (zal begrenzingsboxen koppelen aan facsimile zones)',
  },
  showFacsimileTitles: {
    text: 'Toon facsimile titels',
    description: 'Toon facsimile titels boven bronafbeeldingen',
  },
  titleMeiToolbox: {
    text: 'MEI-gereedschapskist',
    description: 'Controles en bewerkingen van de codering, in een paneel naast de editor',
  },
  showMeiToolbox: {
    text: 'MEI-gereedschapskist tonen',
    description: 'Toon de MEI-gereedschapskist met de tabbladen Controleren, Converteren, Hernummeren, Id\'s, Facsimile en Opnieuw opbouwen',
  },
  selectMeiToolboxOrientation: {
    text: 'Positie van de MEI-gereedschapskist',
    description: 'Kies de positie van de MEI-gereedschapskist ten opzichte van de editor',
    labels: ['links', 'rechts', 'boven', 'onder'],
  },

  // Supplied element
  titleSupplied: {
    text: 'Redactionele inhoud beheren',
    description: 'Controleer de behandeling van <supplied> elementen',
  },
  showMarkup: {
    text: 'Redactionele markup-elementen tonen',
    description: 'Alle elementen binnen redactionele markup-elementen markeren',
  },
  markupToPDF: {
    text: 'Markup in PDF tonen',
    description: 'Redactionele markup in de PDF-export tonen',
  },
  alternativeVersionContent: {
    text: 'Inhoud van alternatieve coderingen',
    description:
      'Kies de standaardinhoud van alternatieve coderingen: nieuw aangemaakte alternatieve coderingen zijn leeg of kopieën van de oorspronkelijke lezing',
    labels: ['leeg', 'kopie'],
  },
  suppliedColor: {
    text: 'Selecteer <supplied> markeerkleur',
    description: 'Selecteer <supplied> markeerkleur',
  },
  unclearColor: {
    text: 'Markeerkleur voor <unclear> kiezen',
    description: 'Markeerkleur voor <unclear> kiezen',
  },
  sicColor: {
    text: 'Markeerkleur voor <sic> kiezen',
    description: 'Markeerkleur voor <sic> kiezen',
  },
  corrColor: {
    text: 'Markeerkleur voor <corr> kiezen',
    description: 'Markeerkleur voor <corr> kiezen',
  },
  origColor: {
    text: 'Markeerkleur voor <orig> kiezen',
    description: 'Markeerkleur voor <orig> kiezen',
  },
  regColor: {
    text: 'Markeerkleur voor <reg> kiezen',
    description: 'Markeerkleur voor <reg> kiezen',
  },
  addColor: {
    text: 'Markeerkleur voor <add> kiezen',
    description: 'Markeerkleur voor <add> kiezen',
  },
  delColor: {
    text: 'Markeerkleur voor <del> kiezen',
    description: 'Markeerkleur voor <del> kiezen',
  },
  respSelect: {
    text: 'Selecteer <supplied> verantwoordelijkheid',
    description: 'Selecteer verantwoordelijkheids-id',
  },
  selectionSelect: {
    text: 'Standaardselectie voor markup',
    description:
      'Kies of nieuw aangemaakte markup de geselecteerde elementen, articulaties of accidentalen omsluit',
    labels: ['Geselecteerde elementen', 'Articulatie', 'Accidentalen'],
    valuesDescriptions: [
      'Markup toevoegen aan de geselecteerde elementen.',
      'Markup toevoegen aan articulaties binnen de selectie.',
      'Markup toevoegen aan accidentalen binnen de selectie.',
    ],
  },
  alternativeEncodingsGrp: {
    text: 'Alternatieve codering toevoegen',
    description: 'Markup-elementen invoegen die meerdere versies bevatten.',
  },
  addChoiceText: {
    text: '<choice>',
    description: 'Groepeert een aantal alternatieve coderingen voor dezelfde plaats in een tekst. ',
  },
  choiceSicCorr: {
    description: 'Zet de selectie in <sic> en voeg <corr> toe.',
  },
  choiceCorrSic: {
    description: 'Zet de selectie in <corr> en voeg <sic> toe.',
  },
  choiceOrigReg: {
    description: 'Zet de selectie in <orig> en voeg <reg> toe.',
  },
  choiceRegOrig: {
    description: 'Zet de selectie in <reg> en voeg <orig> toe.',
  },
  choiceContentTarget: {
    description: 'Kies eerst inhoud voor dit element door met de muis over <choice> te gaan.',
  },
  addSubstText: {
    text: '<subst>',
    description:
      '(substitutie) – Groepeert transcriptie-elementen wanneer de combinatie als één ingreep in de tekst moet worden beschouwd.',
  },
  substAddDel: {
    description: 'Zet de selectie in <add> en voeg <del> toe.',
  },
  substDelAdd: {
    description: 'Zet de selectie in <del> en voeg <add> toe.',
  },
  substContentTarget: {
    description: 'Kies eerst inhoud voor dit element door met de muis over <subst> te gaan.',
  },
  editInterventionsGrp: {
    text: 'Redactionele ingreep toevoegen',
    description: 'Markup-elementen invoegen waarmee redactionele ingrepen worden gecodeerd.',
  },
  addSuppliedText: {
    text: '<supplied>',
    description: 'Bevat materiaal dat om welke reden dan ook door de transcribent of redacteur is aangevuld.',
  },
  addUnclearText: {
    text: '<unclear>',
    description:
      'Bevat materiaal dat niet met zekerheid kan worden getranscribeerd omdat het in de bron onleesbaar of onverstaanbaar is.',
  },
  addSicText: { text: '<sic>', description: 'Bevat kennelijk onjuist of onnauwkeurig materiaal.' },
  addCorrText: {
    text: '<corr>',
    description: '(correctie) – Bevat de juiste vorm van een kennelijk foutieve passage.',
  },
  addOrigText: {
    text: '<orig>',
    description:
      '(origineel) – Bevat materiaal dat als volgend op het origineel is gemarkeerd, in plaats van genormaliseerd of gecorrigeerd te zijn.',
  },
  addRegText: {
    text: '<reg>',
    description: '(regularisering) – Bevat materiaal dat in zekere zin is geregulariseerd of genormaliseerd.',
  },
  descMarkupGrp: {
    text: 'Beschrijvende markup toevoegen',
    description: 'Markup-elementen waarmee ingrepen in het bronmateriaal worden gecodeerd.',
  },
  addAddText: { text: '<add>', description: '(toevoeging) – Markeert een toevoeging aan de tekst.' },
  addDelText: {
    text: '<del>',
    description:
      '(deletie) – Bevat informatie die door een auteur, kopiist, annotator of corrector in de brontekst is geschrapt, als geschrapt is gemarkeerd of anderszins als overbodig of onecht is aangeduid.',
  },
  missingParentIdWarning: {
    text: 'De actie is alleen mogelijk als het bovenliggende element een xml:id heeft. Voeg eerst xml:ids aan het document toe.',
  },
  handleMissingParentIdAbort: {
    text: 'Annuleren',
  },
  handleMissingParentIdProceed: {
    text: 'IDs aan MEI toevoegen',
  },

  //  EDITOR SETTINGS / CODEMIRROR SETTINGS
  editorSettingsHeader: {
    text: 'Editor instellingen',
  },
  cmReset: {
    text: 'Standaard',
    description: 'Herstellen naar mei-friend standaardinstellingen',
  },
  titleAppearance: {
    text: 'Editor uiterlijk',
    description: 'Beheert het uiterlijk van de editor',
  },
  zoomFont: {
    text: 'Lettergrootte (%)',
    description: 'Wijzig de lettergrootte van de editor (in procent)',
  },
  theme: {
    text: 'Thema',
    description: 'Selecteer het thema van de editor',
  },
  matchTheme: {
    text: 'Notatie komt overeen met thema',
    description: 'Pas notatie aan op kleurthema van de editor',
  },
  tabSize: {
    text: 'Inspringgrootte',
    description: 'Aantal spaties voor elk inspringniveau',
  },
  lineWrapping: {
    text: 'Regelterugloop',
    description: 'Of regels aan het einde van het paneel worden afgebroken',
  },
  lineNumbers: {
    text: 'Regelnummers',
    description: 'Toon regelnummers',
  },
  firstLineNumber: {
    text: 'Eerste regelnummer',
    description: 'Stel eerste regelnummer in',
  },
  foldGutter: {
    text: 'Code samenvouwen',
    description: 'Schakel codesamenvouwen in door samenvouwgoten',
  },
  titleEditorOptions: {
    text: 'Editor gedrag',
    description: 'Beheert het gedrag van de editor',
  },
  autoValidate: {
    text: 'Automatische validatie',
    description:
      'Valideer de codering automatisch na elke bewerking. Indien uitgeschakeld: valideer met de knop Valideren van de MEI-gereedschapskist of door op het validatiestatuspictogram te klikken.',
  },
  schemaValidate: {
    text: 'Schemavalidatie',
    description:
      'Valideer de codering tegen haar RelaxNG-schema: elementen, attributen en waarden, zoals het in de codering genoemde schema (xml-model) of haar MEI-versie ze vastlegt',
  },
  schematronValidate: {
    text: 'Schematron-validatie',
    description:
      'Valideer na de schemavalidatie ook tegen de Schematron-regels die in het schema zijn ingebed. Start zodra de editor twee seconden in rust is en begint na elke wijziging opnieuw; traag bij grote coderingen. Standaard ingeschakeld voor de schema’s van MEI 4.0.1, 5.0 en 5.1; bij andere schema’s duurt het enkele seconden langer.',
  },
  validatorEngine: {
    text: 'Schemavalidator',
    description:
      'Bibliotheek waarmee de codering tegen haar RelaxNG-schema wordt gevalideerd: ' +
      'libxml2 (WebAssembly-build geleverd door Verovio) of ' +
      'salve (JavaScript), dat per fout één melding geeft en het betrokken element en attribuut noemt',
  },
  autoCloseBrackets: {
    text: 'Automatisch haakjes sluiten',
    description: 'Sluit haakjes automatisch bij invoer',
  },
  autoCloseTags: {
    text: 'Automatisch tags sluiten',
    description: 'Sluit tags automatisch bij invoer',
    type: 'bool',
  },
  matchTags: {
    text: 'Tags matchen',
    description: 'Markeer gematchte tags rond editorcursor',
  },
  showLinkedElements: {
    text: 'Gekoppelde elementen tonen',
    description: 'Elementen waarnaar het geselecteerde element verwijst (bijv. startid/endid/plist) markeren in de editor en de notatie',
  },
  showTrailingSpace: {
    text: 'Markeer overtollige spaties',
    description: 'Markeer overtollige spaties aan het einde van regels',
  },
  keyMap: {
    text: 'Toetsenbordindeling',
    description: 'Selecteer toetsenbordindeling',
  },

  // Verovio settings
  verovioSettingsHeader: {
    text: 'Verovio instellingen',
  },
  vrvReset: {
    text: 'Standaard',
    description: 'Herstellen naar Verovio voor mei-friend standaardinstellingen',
  },
  safariAutoValidateWarning: {
    text:
      'In Safari moet mei-friend in het browservenster zelf valideren, ' +
      'omdat validatie daar niet in een worker draait. Met automatische validatie ' +
      'ingeschakeld hapert de interface daarom na elke wijziging kort, en wel langer ' +
      'naarmate de codering groter is. Schakel haar uit om op verzoek te valideren, ' +
      'door op het validatiepictogram te klikken.',
  },

  // main.js alert messages
  githubLoggedOutWarning: {
    text: `U bent uitgelogd van mei-friend's GitHub-integratie, maar uw browser is nog steeds ingelogd bij GitHub!
      <a href="https://github.com/logout" target="_blank">Klik hier om uit te loggen van GitHub</a>.`,
  },
  generateUrlError: {
    text: 'Kan geen URL genereren voor lokaal bestand',
  },
  generateUrlSuccess: {
    text: 'URL succesvol gekopieerd naar klembord',
  },
  generateUrlNotCopied: {
    text: 'URL niet gekopieerd naar klembord, probeer het opnieuw!',
  },
  errorCode: { text: 'Foutcode' },
  submitBugReport: { text: 'Fout melden' },
  loadingSchema: { text: 'Schema laden' },
  schemaLoaded: { text: 'Schema geladen' },
  noSchemaFound: { text: 'Geen schema-informatie gevonden in MEI.' },
  schemaNotFound: { text: 'Schema niet gevonden' },
  errorLoadingSchema: { text: 'Fout bij het laden van schema' },
  notValidated: { text: 'Niet gevalideerd. Klik hier om te valideren.' },
  validatingAgainst: { text: 'Valideren tegen' },
  validatedAgainst: { text: 'Gevalideerd tegen' },
  validationMessages: { text: 'validatieberichten' },
  schemaValidation: { text: 'Schemavalidatie' },
  schematronValidation: { text: 'Schematron-validatie' },
  schematronValidationRunning: { text: 'bezig…' },
  validationSwitchedOff: { text: 'uitgeschakeld' },
  schematronValidationNoRules: { text: 'geen Schematron-regels in het schema' },
  validationComplete: { text: 'Validatie voltooid' },
  validationFailed: { text: 'Validatie mislukt' },
  noErrors: { text: 'geen fouten' },
  errorsFound: { text: 'gevonden fouten' }, // 5 errors found

  // GitHub-menu.js
  githubRepository: { text: 'Repository' },
  githubBranch: { text: 'Tak' },
  githubFilepath: { text: 'Pad' },
  githubCommit: { text: 'Commit' },
  githubCommitButton: { classes: { commitAsNewFile: { value: 'Commit als nieuw bestand' } }, value: 'Commit' },
  // Let's Encode! campaign mode (see lib/lets-encode.js)
  splashLetsEncode: {
    html:
      "<p>U komt van <strong>Let's\u00a0Encode!</strong> om aan een coderingstaak te werken. mei-friend is een van de editors die ‘Let's\u00a0Encode!’ hiervoor aanbiedt. Gebruik <strong>Opslaan</strong> in het menu <strong>Taakbeheer</strong> (linksboven) om uw voortgang tussendoor te bewaren, en <strong>Taak voltooien</strong> wanneer u klaar bent, om uw werk bij te dragen aan de campagne.</p>",
  },
  letsEncodeCompleteTaskButton: { text: 'Taak voltooien' },
  letsEncodeMenuLabel: { text: 'Taakbeheer' },
  letsEncodeLoggedInAs: { text: 'Ingelogd als' },
  letsEncodeSaveButton: { text: 'Opslaan' },
  letsEncodeSaving: { text: 'Uw werk wordt opgeslagen…' },
  letsEncodeSaveFailed: { text: 'Uw werk kon niet worden opgeslagen.' },
  letsEncodeDismiss: { value: 'Sluiten' },
  letsEncodeLastSave: { text: 'Laatst opgeslagen:' },
  letsEncodeLastAutosave: { text: 'Automatisch opgeslagen:' },
  letsEncodeSavedAt: { text: 'Opgeslagen op' },
  letsEncodeExpiresAt: { text: 'Verloopt op' },
  letsEncodeTimeRemaining: { text: 'resterend om de taak te voltooien' },
  letsEncodeHoursShort: { text: 'u' },
  letsEncodeMinutesShort: { text: 'min' },
  letsEncodeDaysShort: { text: 'd' },
  letsEncodeAgo: { text: '{n} geleden' },
  letsEncodeJustNow: { text: 'zojuist' },
  letsEncodeTimeExpired: { text: 'De tijd om deze taak te voltooien is verstreken' },
  letsEncodeAutosaveMinutes: {
    title: 'Interval voor automatisch opslaan (minuten)',
    description:
      'Hoe vaak uw werk tijdens het bewerken automatisch wordt opgeslagen, in minuten. Er wordt alleen opgeslagen als u iets hebt gewijzigd; 0 schakelt automatisch opslaan uit.',
  },
  titleLetsEncode: { title: 'Let\'s\u00a0Encode!', description: "Instellingen voor de ‘Let's\u00a0Encode!’-taak waaraan u werkt" },
  letsEncodeAbandonTaskButton: { text: 'Taak afbreken' },
  letsEncodeKeepWorking: { value: 'Verder werken' },
  letsEncodeCompleteAnyway: { value: 'Taak toch voltooien' },
  letsEncodeAbandonConfirm: { value: 'Taak afbreken' },
  letsEncodeNoChangesPrompt: {
    text:
      'U hebt deze codering niet gewijzigd. Ook dat telt: door de taak te voltooien wordt vastgelegd dat er geen wijzigingen nodig waren. U kunt ook verder werken.',
  },
  letsEncodeConfirmCompletePrompt: {
    text:
      "Wilt u deze taak voltooien? Uw werk wordt opgeslagen en doorgegeven aan ‘Let's\u00a0Encode!’, en de taak wordt afgesloten.",
  },
  letsEncodeValidating: { text: 'Uw codering wordt gecontroleerd…' },
  letsEncodeInvalidPrompt: {
    text: 'Uw codering is nog geen geldige MEI, en een taak kan pas worden afgerond wanneer dat zo is. Het validatierapport somt de problemen op en waar ze te vinden zijn. U kunt uw werk intussen blijven opslaan.',
  },
  letsEncodeCannotValidatePrompt: {
    text: 'Uw codering kan op dit moment niet worden gecontroleerd, en een taak kan pas worden afgerond wanneer zij als geldige MEI is herkend. Sla uw werk op en probeer het later opnieuw.',
  },
  letsEncodeAbandonPrompt: {
    text:
      "Deze taak afbreken? Uw werk eraan gaat verloren, ook wat u al hebt opgeslagen, en ‘Let's\u00a0Encode!’ krijgt te horen dat u de taak niet hebt voltooid.",
  },
  letsEncodeLoading: { text: "Uw taak wordt opgehaald bij ‘Let's\u00a0Encode!’…" },
  letsEncodeLogoLinkTitle: {
    text: "Uw ‘Let's\u00a0Encode!’-campagne openen in een nieuw tabblad (uw taak blijft hier geopend)",
  },
  letsEncodeDragOverlayText: { text: "Andere bestanden kunnen niet worden geopend tijdens een ‘Let's\u00a0Encode!’-taak." },
  letsEncodeCommitting: { text: 'Uw taak wordt voltooid…' },
  letsEncodeCompleted: { text: "Taak voltooid — u wordt teruggestuurd naar ‘Let's\u00a0Encode!’…" },
  letsEncodeCommitFailed: { text: 'Uw taak kon niet worden voltooid.' },
  letsEncodeRetryButton: { value: 'Opnieuw proberen' },
  letsEncodeAbandonButton: { value: "Terug naar ‘Let's\u00a0Encode!’" },
  letsEncodeNoCampaignError: {
    text:
      "Deze ‘Let's\u00a0Encode!’-link is onvolledig: er wordt geen campagne genoemd, dus het resultaat kan nergens worden gemeld. Ga terug naar ‘Let's\u00a0Encode!’ en open de taak opnieuw.",
  },
  letsEncodeMissingParameterError: { text: "Bij de overdracht vanuit ‘Let's\u00a0Encode!’ ontbrak een verplichte parameter:" },
  letsEncodeFileError: { text: 'Het overgedragen bestand kon niet worden geopend op GitHub.' },
  letsEncodeCloneError: { text: 'Uw taak kon niet worden geladen vanaf GitHub.' },
  letsEncodeRemoteChangedError: {
    text: 'Het bestand is op GitHub gewijzigd terwijl u werkte, waardoor uw werk niet kon worden opgeslagen.',
  },
  commitLog: { text: 'Commitlogboek' },
  githubDate: { text: 'Datum' },
  githubAuthor: { text: 'Auteur' },
  githubMessage: { text: 'Bericht' },
  none: { text: 'Geen' },
  commitFileNameText: { text: 'Bestandsnaam' },
  cloneError: { text: 'Fout bij het klonen van de repository. ' },
  repoTooLargeError: { text: 'De repository is te groot om te klonen: ' },
  repoSizeWarning: {
    text: 'Om het gevraagde bestand van GitHub te openen, moet mei-friend deze tamelijk grote repository klonen. Weet u zeker dat u wilt doorgaan? Hoeveelheid te downloaden gegevens: ',
  },
  repoSizeWarningCancel: {
    text: 'Annuleren',
  },
  repoSizeWarningProceed: {
    text: 'Doorgaan',
  },
  forkRepository: { text: 'Fork repository' },
  forkError: { text: 'Sorry, kon repository niet fork' },
  forkBranchMissingError: {
    text: 'Sorry, uw bestaande fork bevat de gevraagde tak niet, en deze kon daar niet worden aangemaakt. Werk uw fork bij of verwijder deze en probeer het opnieuw. Tak',
  },
  loadingFile: { text: 'Bestand laden' },
  loadFileError: { text: 'Sorry, kan bestand niet lezen uit repository' },
  loadingFromGithub: { text: 'Laden van Github' },
  logOut: { text: 'Uitloggen' },
  githubLogout: { text: 'Uitloggen' },
  selectRepository: { text: 'Selecteer repository' },
  selectBranch: { text: 'Selecteer tak' },
  commitMessageInput: { placeholder: 'Bijgewerkt met mei-friend online' },
  reportIssueWithEncoding: { value: 'Meld een probleem met codering' },
  clickToOpenInMeiFriend: { text: 'Klik om te openen in mei-friend' },
  repoAccessError: { text: 'Sorry, kan geen toegang krijgen tot repositories voor opgegeven gebruiker of organisatie' },
  allComposers: { text: 'Alle componisten' }, // fork-repository.js

  // Utils renumber measures
  renumberMeasuresModalText: { text: 'Maten hernummeren' },

  // Code checker @accid.ges
  accidGesCodeCheckerTitle: {
    text: 'Controleer @accid.ges attributen (tegen toonsoort, maat-accidenten en bindbogen).',
  },
  metConCodeCheckerTitle: {
    text: 'Controle van de maatsoortconformiteit (ten minste één laag per notenbalk heeft het aantal tellen van de maatsoort).',
  },
  codeCheckerFix: { text: 'Repareren' },
  codeCheckerFixAll: { text: 'Alles repareren' },
  codeCheckerIgnore: { text: 'Negeren' },
  codeCheckerIgnoreAll: { text: 'Alles negeren' },
  codeCheckerStop: { text: 'Stoppen' },
  codeCheckerStopped: { text: 'Controle gestopt.' },
  codeCheckerCheckingCode: { text: 'Code controleren...' },
  codeCheckerNoAccidMessagesFound: { text: 'Alle accid.ges attributen lijken correct.' },
  codeCheckerMeterConformanceMessage: { text: 'Alle maten voldoen aan hun maatsoort.' },
  codeCheckerMeasure: { text: 'Maat' },
  codeCheckerStaff: { text: 'Notenbalk' },
  codeCheckerNote: { text: 'Noot' },
  codeCheckerHasBoth: { text: 'heeft beide' },
  codeCheckerHasMultiple: { text: 'heeft meerdere' },
  codeCheckerKeepOne: { text: 'Eén behouden' },
  codeCheckerAnd: { text: 'en' },
  codeCheckerHasADurationOf: { text: 'heeft een duur van' },
  codeCheckerInsteadOf: { text: 'in plaats van' },
  codeCheckerRemove: { text: 'Verwijderen' },
  codeCheckerFixTo: { text: 'Repareren naar' },
  codeCheckerAdd: { text: 'Toevoegen' },
  codeCheckerWithContradictingContent: { text: 'met tegenstrijdige inhoud' },
  codeCheckerWithAgreeingContent: { text: 'met overeenkomende inhoud' },
  codeCheckerTiedNote: { text: 'Gebonden noot' },
  codeCheckerNotSamePitchAs: { text: 'niet dezelfde toonhoogte als' },
  codeCheckerNotSameOctaveAs: { text: 'niet hetzelfde octaaf als' },
  codeCheckerNotSameAsStartingNote: { text: 'niet hetzelfde als begintonen' },
  codeCheckerExtra: { text: 'extra' }, // superfluous
  codeCheckerHasExtra: { text: 'heeft extra' }, // has superfluous
  codeCheckerLacksAn: { text: 'mist een' },
  codeCheckerBecauseAlreadyDefined: { text: 'omdat het eerder in de maat is gedefinieerd' },
  linkedElementsCodeCheckerTitle: {
    text: 'Controle van gekoppelde elementen (verwijzingen via startid, endid, plist en andere koppelingsattributen).',
  },
  codeCheckerNoLinkedElementsIssues: {
    text: 'Alle verwijzingen naar gekoppelde elementen zijn in de codering gevonden.',
  },
  codeCheckerLinkedElementNotFound: { text: '— doel niet in de codering gevonden' },
  codeCheckerLinkingAttrEmpty: { text: '— koppelingsattribuut zonder waarde' },
  codeCheckerPlistMultipleBlanks: { text: '— bevat meerdere of omringende spaties tussen de items' },

  // Lyrics entry in the notation
  lyricsEntryNoNote: { text: 'Selecteer een noot, een akkoord of een lettergreep om liedtekst in te voeren.' },
  lyricsEntryMarkup: { text: 'Deze lettergreep bevat markup; bewerk deze in de codering.' },
  lyricsEntrySeveralSyllables: {
    text: 'Deze noot draagt meerdere lettergrepen in één couplet; bewerk deze in de codering.',
  },
  lyricsEntryEndOfLine: { text: 'De laatste noot is bereikt; overgebleven geplakte lettergrepen: {n}.' },
  lyricsEntryNotWritten: { text: 'De lettergreep kon niet naar de codering worden geschreven.' },
  lyricsEntryNotShown: {
    text: 'De invoer van liedtekst is beëindigd, omdat de bijbehorende noot niet in de notatie kon worden getoond.',
  },
  lyricsEntryPull: {
    text: 'Trekken: klik of sleep om deze lettergreep en de daaropvolgende naar een eerdere noot te verplaatsen',
  },
  lyricsEntryPush: {
    text: 'Duwen: klik of sleep om deze lettergreep en de daaropvolgende naar een latere noot te verplaatsen',
  },
  lyricsEntryNoPull: { text: 'Liedtekst kan alleen worden getrokken naar een noot zonder lettergreep direct ervoor.' },
  lyricsEntryNoPush: {
    text: 'Liedtekst kan alleen worden geduwd waar vóór de volgende rust een noot zonder lettergreep volgt.',
  },
  lyricsEntryNothingToMove: { text: 'Er is hier geen lettergreep om te duwen of te trekken.' },

  // Warning for missing ids
  missingIdsWarningAlert: {
    text: "mei-friend kan niet naar de geselecteerde elementen in de codering scrollen. Voeg id's toe aan de codering.",
  },
};
