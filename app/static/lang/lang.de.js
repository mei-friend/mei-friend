/**
 * Language file for German Deutsch
 */

import * as att from '../lib/attribute-classes.js';
import { heart } from '../css/icons.js';
import { getChangelogUrl, getDocsUrl } from '../lib/utils.js';

export const lang = {
  // Splash screen
  aboutMeiFriend: { text: 'Über mei-friend' },
  showSplashScreen: {
    text: 'Splash-Screen beim Laden anzeigen',
    description: 'Beim laden von mei-friend den Splash-Screen anzeigen',
  },
  splashUpdateIndicator: {
    html: `
      Der folgende Text wurde seit dem letzten Mal, als Sie den Splash-Screen bestätigt haben, aktualisiert. Weitere Informationen entnehmen Sie bitte <a href="${getChangelogUrl()}" target="_blank">dem Änderungsprotokoll</a>.`,
  },
  splashLastUpdated: { text: 'Text zuletzt aktualisiert am: ' },
  splashBody: {
    html: `
    <p>
      mei-friend ist ein Online-Editor für <a href="https://music-encoding.org" target="_blank">Musik-Kodierungen</a>, gehostet an der
      <a href="https://mdw.ac.at" target="_blank">mdw &ndash; Universität für Musik und darstellende Kunst Wien</a>. 
      Bitte besuchen Sie für weitere Informationen unsere
      <a href="${getDocsUrl()}" target="_blank">umfangreiche Dokumentationswebseite</a>.
    </p>
    <p>
      Obwohl mei-friend eine browserbasierte Anwendung ist, werden Ihre persönlichen Daten (einschließlich der Kodierung, die Sie bearbeiten, und Ihrer Anwendungseinstellungen) im <a href="https://developer.mozilla.org/en-US/docs/Web/API/Window/localStorage" target="_blank">lokalen Speicher</a> Ihres Browsers und nicht auf unseren Servern gespeichert. Zum Schutz Ihrer GitHub-Zugangsdaten wird Ihre GitHub-Anmeldesitzung (einschließlich Ihres Zugriffstokens) auf dem mei-friend-Server und nicht in Ihrem Browser aufbewahrt; Ihr Browser speichert lediglich eine nicht interpretierbare Sitzungskennung.
    </p>
    <p>
      Daten werden nur dann an GitHub übertragen, wenn Sie dies ausdrücklich anfordern (z.B. wenn Sie sich bei GitHub anmelden, Ihre Kodierung aus einem GitHub-Repository laden oder in ein solches committen, oder wenn Sie einen GitHub Action-Workflow für sich ausführen lassen). Ebenso werden Daten nur dann an Ihren gewählten Solid-Anbieter übertragen, wenn Sie dies ausdrücklich anfordern (z.B. wenn Sie sich bei Solid anmelden oder Stand-off-Annotationen laden oder speichern). Zum Schutz Ihrer Zugangsdaten werden sämtliche Interaktionen mit GitHub über einen Proxy-Server der mdw – Universität für Musik und darstellende Kunst Wien geleitet, der Ihre Zugangsdaten aus Ihrer Anmeldesitzung an diese Anfragen anfügt. Dieser Server fungiert als Vermittler zwischen Ihrem Browser und GitHub und speichert die durch ihn übertragenen Inhalte nicht; wie bei jedem Webserver können Anfrage-Metadaten (etwa die Namen der Repositories und Dateien, auf die Sie zugreifen) in seinen technischen Protokollen aufscheinen.
    </p>
    <p>
      Wir verwenden <a href="https://matomo.org/" target="_blank">Matomo</a> zur Erfassung anonymer Nutzungsstatistiken. 
      Dazu gehören Ihre gekürzte IP-Adresse, die Geolokalisierung auf Länderebene, aber keine weitere Identifizierung 
      ermöglicht, Ihr Browser und Ihr Betriebssystem, die verweisende Website, 
      die Uhrzeit und Dauer Ihres Besuchs und die von Ihnen besuchten Seiten. Diese Informationen werden auf der 
      Matomo-Instanz gespeichert, die auf den Servern der mdw &ndash; Universität für Musik und darstellende Kunst 
      Wien läuft, und werden nicht an Dritte weitergegeben.
    </p>
    <p>
      Lautentabulaturen werden mit <a href="https://bitbucket.org/bayleaf/luteconv/" target="_blank">luteconv</a> 
      von Paul Overell nach MEI konvertiert, 
      über den <a href="https://codeberg.org/mdwRepository/luteconv-webui" target="_blank">luteconv-webui-Dienst</a>, 
      der von Stefan Szepe entwickelt und von der
      <a href="https://luteconv.mdw.ac.at" target="_blank">mdw</a> zur Verfügung gestellt wird. 
      Dieser Dienst erstellt webzugängliche Kopien Ihrer Kodierungen als Teil des Konvertierungsprozesses, 
      diese sind jedoch nur über einen einzigartigen (gehashten) Link zugänglich und werden nach kurzer Zeit wieder gelöscht.
    </p>
    <p>
      Das Verovio-Toolkit wird von <a href="https://verovio.org" target="_blank">https://verovio.org</a> geladen 
      und von  <a href="https://rism.digital/" target="_blank">RISM Digital Switzerland</a> gehostet. 
      Dadurch bleibt mei-friend immer auf dem neuesten Stand mit der aktuellen Toolkit-Version 
      und bietet die Auswahl aller unterstützten Versionen über das Settingsfenster. 
      Bei der Verwendung von mei-friend ist daher Ihre IP-Adresse für RISM Digital sichtbar.
    </p>
    <p>
      Schließlich wird die MIDI-Wiedergabe mit dem SGM_plus-Soundfont von Google Magenta abgespielt, 
      der über googleapis.com bereitgestellt wird. Ihre IP-Adresse wird beim Aktivieren der MIDI-Wiedergabefunktion 
      daher für Google sichtbar. Wenn Sie dies nicht wünschen, verzichten Sie bitte auf die Verwendung der 
      MIDI-Wiedergabefunktion.
    </p>
    <p>
      mei-friend wurde entwickelt von
      <a href="https://iwk.mdw.ac.at/werner-goebl" target="_blank">Werner Goebl</a> und
      <a href="https://iwk.mdw.ac.at/david-weigl" target="_blank">David M. Weigl</a> am Institut für musikalische Akustik &ndash; 
      Wiener Klangstil an der mdw &ndash; Universität für Musik und darstellende Kunst Wien und steht unter der
      <a href="https://spdx.org/licenses/AGPL-3.0-or-later.html" target="_blank"
        >GNU Affero General Public License v3.0</a
      >. Bitte konsultieren Sie unsere
      <a href="${getDocsUrl('about/')}" target="_blank">Seite mit Danksagungen</a> für weitere
      Informationen zu Mitwirkenden und den im Rahmen unseres Projekts wiederverwendeten Open-Source-Komponenten. 
      Wir danken all unseren Kolleg:innen für ihre Beiträge und Unterstützung.
    </p>
    <p>
      Die Entwicklung der mei-friend-Webanwendung wird finanziert vom
      <a href="https://fwf.ac.at" target="_blank">Österreichischen Wissenschaftsfonds (FWF)</a> im Rahmen der Projekte
      <a href="https://iwk.mdw.ac.at/signature-sound-vienna/" target="_blank"
        >P 34664-G (Signature Sound Vienna)</a
      >,
      <a href="https://e-laute.info" target="_blank">I 6019 (E-LAUTE)</a> und <a href="https://lets-encode.mdw.ac.at" target="_blank">PAT 2277625 (Let's\u00a0Encode!)</a>.
    </p>`,
  },
  splashGotItButtonText: { text: 'Verstanden!' },
  splashVersionText: { text: 'Version' },
  splashAlwaysShow: {
    text: 'Diese Meldung immer anzeigen',
    description: 'Beim Öffnen von mei-friend diese Meldung anzeigen',
  },
  splashAlwaysShowLabel: {
    text: 'Diese Meldung immer anzeigen',
    description: 'Beim Öffnen von mei-friend diese Meldung anzeigen',
  },

  // Main menu bar
  githubLoginLink: { text: 'Anmelden' },

  month: {
    jan: 'Januar',
    feb: 'Februar',
    mar: 'März',
    apr: 'April',
    may: 'Mai',
    jun: 'Juni',
    jul: 'Juli',
    aug: 'August',
    sep: 'September',
    oct: 'Oktober',
    nov: 'November',
    dec: 'Dezember',
  },

  // FILE MENU ITEM
  fileMenuTitle: { text: 'Datei' },
  openMeiText: { text: 'Datei öffnen' },
  openUrlText: { text: 'URL öffnen' },
  openExample: { text: 'Öffentliches Repertoire', description: 'Liste von öffentlich lizensiertem Repertoire' },
  importMusicXml: { text: 'MusicXML importieren' },
  importHumdrum: { text: 'Humdrum importieren' },
  importPae: { text: 'PAE, ABC importieren' },
  saveMeiText: { text: 'MEI speichern' },
  saveMeiBasicText: { text: 'Als MEI Basic speichern' },
  saveMusicXml: { text: 'Als MusicXML speichern' },
  musicXmlExportFailed: { text: 'MusicXML-Export fehlgeschlagen' },
  saveSvg: { text: 'SVG speichern' },
  saveMidi: { text: 'MIDI speichern' },
  printPreviewText: { text: 'PDF-Vorschau' },
  generateUrlText: { text: 'mei-friend URL erzeugen' },

  // EDIT/CODE MENU ITEM
  editMenuTitle: { text: 'Code' },
  undoMenuText: { text: 'Rückgängig' },
  redoMenuText: { text: 'Wiederherstellen' },
  startSearchText: { text: 'Suchen' },
  findNextText: { text: 'Weitersuchen' },
  findPreviousText: { text: 'Vorheriges suchen' },
  replaceMenuText: { text: 'Ersetzen' },

  // search panel of the editor
  searchPanelFind: { text: 'Suchen' },
  searchPanelReplace: { text: 'Ersetzen' },
  searchPanelMatchCase: { text: 'Groß-/Kleinschreibung beachten' },
  searchPanelWholeWord: { text: 'Nur ganzes Wort' },
  searchPanelRegex: { text: 'Regulären Ausdruck verwenden' },
  searchPanelPrevious: { text: 'Vorheriges Ergebnis (Umschalt+Eingabe)' },
  searchPanelNext: { text: 'Nächstes Ergebnis (Eingabe)' },
  searchPanelClose: { text: 'Schließen (Escape)' },
  searchPanelToggleReplace: { text: 'Ersetzen ein- oder ausblenden' },
  searchPanelReplaceOne: { text: 'Ersetzen' },
  searchPanelReplaceAll: { text: 'Alle ersetzen' },
  searchPanelNoResults: { text: 'Keine Ergebnisse' },
  searchPanelOf: { text: 'von' },
  searchPanelInvalidRegex: { text: 'Ungültiger Ausdruck' },

  // compare view of the editor (differences to the last commit)
  compareWithLastCommitText: { text: 'Mit letztem Commit vergleichen' },
  githubCompareButton: { value: 'Änderungen anzeigen' },
  compareViewLastCommit: { text: 'Letzter Commit' },
  compareViewCurrent: { text: 'Aktuelle Kodierung' },
  compareViewChanges: { text: 'Änderungen' },
  compareViewNoChanges: { text: 'Keine Änderungen' },
  compareViewPrevious: { text: 'Vorherige Änderung' },
  compareViewNext: { text: 'Nächste Änderung' },
  compareViewIgnoreWhitespace: { text: 'Änderungen von Leerzeichen und Tabulatoren ignorieren (z. B. Einrückung)' },
  compareViewMaximize: { text: 'Vergleichsansicht maximieren oder wiederherstellen' },
  compareViewClose: { text: 'Schließen (Escape)' },
  compareViewRevert: { text: 'Diese Änderung auf den letzten Commit zurücksetzen' },
  compareViewCollapsed: { text: 'Identischer Text eingeklappt. Zum Ausklappen klicken.' },
  compareViewNotAvailable: { text: 'Für diese Datei gibt es im letzten Commit keine Version zum Vergleichen.' },
  compareViewShowChanges: { text: 'Änderungen seit dem letzten Commit anzeigen' },
  compareViewUnchanged: { text: 'Nicht verfügbar: Die Kodierung hat seit dem letzten Commit keine Änderungen.' },
  compareViewNotFromGithub: { text: 'Nicht verfügbar: nur für Kodierungen, die von GitHub geöffnet wurden.' },

  indentSelectionText: { text: 'Auswahl einrücken' },
  reformatEncodingText: {
    text: 'Über XML-Parser neu formatieren',
    description:
      'Formatiert die gesamte Kodierung über den XML-Parser neu: Attribute sortiert (xml:id zuerst, dann alphabetisch), normalisierte XML-Serialisierung (z. B. doppelte Anführungszeichen, leere Elemente als selbstschließende Tags, Zeichenreferenzen als Zeichen), alle Zeilen eingerückt.',
  },
  reformatEncodingDone: { text: 'Kodierung über den XML-Parser neu formatiert ({lines} Zeilen).' },
  reformatEncodingParseError: { text: 'Neuformatierung nicht möglich: Die Kodierung ist kein wohlgeformtes XML.' },
  surroundWithTagsText: { text: 'Mit Tags umschließen' },
  surroundWithLastTagText: { text: 'Umschließen mit ' },
  jumpToLineText: { text: 'Zu Zeile gehen' },
  toMatchingTagText: { text: 'Zum passenden Tag gehen' },
  manualValidateText: { text: 'Validieren' },

  // VIEW MENU ITEM
  viewMenuTitle: { text: 'Ansicht' },
  notationTop: { text: 'Notation oben' },
  notationBottom: { text: 'Notation unten' },
  notationLeft: { text: 'Notation links' },
  notationRight: { text: 'Notation rechts' },
  showSettingsMenuText: { text: 'Einstellungen' },
  showAnnotationMenuText: { text: 'Annotationen' },
  showFacsimileMenuText: { text: 'Faksimile' },
  showPlaybackControlsText: { text: 'Wiedergabe' },
  showMeiToolboxMenuText: { text: 'MEI-Werkzeugkasten' },
  facsimileTop: { text: 'Faksimile oben' },
  facsimileBottom: { text: 'Faksimile unten' },
  facsimileLeft: { text: 'Faksimile links' },
  facsimileRight: { text: 'Faksimile rechts' },
  meiToolboxTop: { text: 'MEI-Werkzeugkasten oben' },
  meiToolboxBottom: { text: 'MEI-Werkzeugkasten unten' },
  meiToolboxLeft: { text: 'MEI-Werkzeugkasten links' },
  meiToolboxRight: { text: 'MEI-Werkzeugkasten rechts' },

  // MANIPULATE MENU ITEM
  manipulateMenuTitle: { text: 'Verändern' },
  invertPlacementText: { text: 'Platzierung invertieren' },
  betweenPlacementText: { text: 'Platzierung dazwischen' },
  addVerticalGroupText: { text: 'Vertikale Gruppe hinzufügen' },
  deleteText: { text: 'Element löschen' },
  pitchChromUpText: { text: 'Tonhöhe chromatisch höher' },
  pitchChromDownText: { text: 'Tonhöhe chromatisch niedriger' },
  pitchUpDiatText: { text: 'Tonhöhe diatonisch höher' },
  pitchDownDiatText: { text: 'Tonhöhe diatonisch niedriger' },
  pitchOctaveUpText: { text: 'Tonhöhe eine Oktave höher' },
  pitchOctaveDownText: { text: 'Tonhöhe eine Oktave niedriger' },
  staffUpText: { text: 'Element eine Notenzeile höher' },
  staffDownText: { text: 'Element eine Notenzeile niedriger' },
  increaseDurText: { text: 'Notendauer erhöhen' },
  decreaseDurText: { text: 'Notendauer verringern' },
  toggleDotsText: { text: 'Punktierung an/abschalten' },
  increaseHorizontalOffsetText: { text: 'Horizontalen Versatz erhöhen' },
  decreaseHorizontalOffsetText: { text: 'Horizontalen Versatz verringern' },
  increaseVerticalOffsetText: { text: 'Vertikalen Versatz erhöhen' },
  decreaseVerticalOffsetText: { text: 'Vertikalen Versatz verringern' },
  cleanAccidText: { text: '@accid.ges überprüfen' },
  meterConformanceText: { text: '@metcon überprüfen' },
  checkLinkedElementsText: { text: 'Verknüpfte Elemente überprüfen' },
  renumberMeasuresTestText: { text: ' Takte neu nummerieren (test)' },
  renumberMeasuresExecText: { text: ' Takte neu nummerieren (exec)' },
  convertAttributesToElementsText: {
    text: 'Attribute in Elemente umwandeln',
    description:
      'Wandelt Attribute, die auch als Elemente ausgedrückt werden können, in diese Elemente um, z. B. @accid, @artic, @syl, @fermata, @tie, @slur, @gliss an Noten und Akkorden oder Schlüssel-, Tonart- und Taktattribute an staffDef und scoreDef.',
  },
  convertAttributesToElementsSummary: { text: 'Attribute umgewandelt in {list}.' },
  convertAttributesToElementsNone: { text: 'Keine Attribute gefunden, die in Elemente umgewandelt werden können.' },
  convertAttributesToElementsProblems: { text: '{count} Attribute konnten nicht umgewandelt werden.' },
  // CHECKER PANEL
  meiToolboxTabValidate: {
    text: 'Validieren',
    description:
      'Validiert die Kodierung in zwei Schritten: gegen ihr Schema (RelaxNG), das die erlaubten Elemente und Attribute festlegt, und gegen die im Schema eingebetteten Schematron-Regeln, die weitere Bedingungen stellen (etwa, dass ein Bogen ein Ende braucht). Meldungen werden im Editor markiert; ein Klick auf eine Meldung führt zu ihrer Zeile. Das Validierungssymbol in der Ecke des Editors zeigt das Ergebnis und öffnet diesen Reiter.',
  },
  meiToolboxValidateButton: {
    text: 'Validieren',
    description:
      'Validiert die Kodierung jetzt, wie unten eingestellt. Nicht nötig, solange die automatische Validierung eingeschaltet ist.',
  },
  meiToolboxValidateLine: { text: 'Zeile' },
  meiToolboxValidateNothing: { text: 'Validierung ausgeschaltet' },
  meiToolboxValidateAutomatic: { text: 'automatisch' },
  meiToolboxValidateOnDemand: { text: 'auf Anforderung' },
  meiToolboxTabCheck: {
    text: 'Prüfen',
    description:
      'Prüft in der Kodierung klingende Vorzeichen (@accid.ges), Taktdauern (@metcon) und Verknüpfungen zwischen Elementen (@startid, @endid, @plist, …). Listet jedes gefundene Problem auf, wo möglich mit Korrektur.',
  },
  meiToolboxTabConvert: {
    text: 'Umwandeln',
    description:
      'Wandelt ausgewählte Attribute in gleichwertige Elemente um (etwa @accid in <accid>) oder Elemente zurück in Attribute, sofern dabei keine Information verloren geht.',
  },
  meiToolboxTabRenumber: {
    text: 'Neu nummerieren',
    description:
      'Nummeriert die Takte (@n) fortlaufend neu, mit einstellbaren Suffixen für fortgesetzte Takte und für Takte in Wiederholungsenden.',
  },
  meiToolboxCheckButton: { text: 'Prüfen' },
  meiToolboxTestButton: { text: 'Testen', description: 'Auflisten, was geändert würde, ohne die Kodierung zu ändern' },
  meiToolboxRenumberButton: { text: 'Neu nummerieren' },
  meiToolboxAttrToElButton: { text: 'Attribute → Elemente' },
  meiToolboxElToAttrButton: { text: 'Elemente → Attribute', description: 'Wandelt Elemente in Attribute um, sofern dabei keine Information verloren geht; andere Elemente bleiben erhalten und werden aufgelistet.' },
  meiToolboxAll: { text: 'alle' },
  meiToolboxNone: { text: 'keine' },
  meiToolboxFilter: { text: 'Ergebnisse filtern' },
  meiToolboxRunAgain: { text: 'Erneut ausführen' },
  meiToolboxHideOptions: { text: 'Optionen ausblenden' },
  meiToolboxOutdated: { text: '(Kodierung seither geändert, Ergebnisse möglicherweise veraltet)' },
  meiToolboxNoResults: { text: 'Noch keine Ergebnisse. Optionen wählen und ausführen.' },
  meiToolboxGroupsSelected: { text: '{n} von {total} Attributgruppen' },
  meiToolboxCheckAccidGes: { text: 'Vorzeichen (@accid.ges)' },
  meiToolboxCheckMetcon: { text: 'Taktdauern (@metcon)' },
  meiToolboxCheckLinked: { text: 'Verknüpfte Elemente (@startid, @endid, @plist, …)' },
  meiToolboxClose: { text: 'MEI-Werkzeugkasten schließen' },
  meiToolboxMoreTabs: { text: 'Weitere Reiter' },
  meiToolboxTabIds: {
    text: 'Ids',
    description:
      'Fügt Elementen ohne xml:id eine hinzu, vergibt neue an alle Elemente oder entfernt sie, außer jenen, auf die verwiesen wird. Verweise innerhalb der Kodierung werden angepasst.',
  },
  meiToolboxTabFacsimile: {
    text: 'Faksimile',
    description:
      'Verbindet die Kodierung mit Seitenbildern: übernimmt ein Faksimile aus einer anderen Datei oder legt die fehlenden surfaces an, eine je Seitenumbruch.',
  },
  meiToolboxTabReformat: {
    text: 'Neu formatieren',
    description:
      'Schreibt die gesamte Kodierung neu, über Verovio oder den XML-Parser, und legt die Attributreihenfolge fest, die mei-friend beim Zurückschreiben von Elementen verwendet.',
  },
  meiToolboxTabTranspose: {
    text: 'Transponieren',
    description:
      'Transponiert die Notation in eine andere Tonart oder um ein Intervall. Nur die Notation wird transponiert; die Kodierung bleibt, wie sie ist.',
  },
  meiToolboxIdsAdd: { text: 'xml:ids hinzufügen (zu Elementen ohne)' },
  meiToolboxIdsChange: {
    text: 'xml:ids ändern (neue für jedes Element)',
    description: 'Weist jedem Element eine neue xml:id zu. Verweise innerhalb dieser Kodierung werden aktualisiert, aber Links aus anderen Dateien, Annotationen, Faksimile-Werkzeugen oder URLs, die auf die alten xml:ids zeigen, funktionieren nicht mehr.',
  },
  meiToolboxIdsRemove: { text: 'xml:ids entfernen (außer referenzierte)' },
  meiToolboxIdsButton: { text: 'Anwenden' },
  meiToolboxIdsAdded: { text: '{n} hinzugefügt' },
  meiToolboxIdsChanged: { text: '{n} geändert' },
  meiToolboxIdsRemoved: { text: '{n} entfernt' },
  meiToolboxIdsKept: { text: '{n} behalten' },
  meiToolboxIdsReferences: { text: '{n} Verweise aktualisiert' },
  meiToolboxIdsKeptReason: { text: 'wird innerhalb der Kodierung referenziert' },
  meiToolboxIdsNothing: { text: 'Nichts zu tun: Es wurden keine xml:ids hinzugefügt, geändert oder entfernt.' },
  meiToolboxIdsCancelled: { text: 'Abgebrochen, die Kodierung ist unverändert.' },
  meiToolboxFacsimileInfo: {
    text: 'Die Kodierung mit Seitenbildern verbinden: ein Faksimile aus einer anderen Datei übernehmen oder die noch fehlenden surfaces anlegen, eine je Seitenumbruch.',
  },
  meiToolboxFacsimileIngest: { text: 'Faksimile übernehmen…' },
  meiToolboxFacsimileAddMissing: {
    text: 'Fehlende surfaces anlegen',
    description: 'Fügt hinzu, was fehlt: ein Faksimile, wenn es keines gibt, eine surface mit Platzhalter-graphic für jede Seite, die noch keine hat, und pb@facs, das darauf zeigt. Seiten werden den schon vorhandenen surfaces zugeordnet, die unverändert bleiben.',
  },
  meiToolboxFacsimileAdded: { text: 'Hinzugefügte surfaces: {n}' },
  meiToolboxFacsimileLinked: { text: 'Mit einer schon vorhandenen surface verknüpfte Seiten: {n}' },
  meiToolboxFacsimileCreated: { text: 'Faksimile angelegt.' },
  meiToolboxFacsimileUpToDate: { text: 'Jede Seite hat bereits ihre surface; nichts hinzugefügt.' },
  meiToolboxFacsimileZones: { text: '{n} Zonen' },
  meiToolboxFacsimileSummary: { text: '{surfaces} surfaces, {zones} Zonen' },
  meiToolboxFacsimileNone: { text: 'Diese Kodierung hat kein Faksimile.' },
  meiToolboxReformatVerovio: {
    text: 'Über Verovio',
    description: 'Lässt Verovio die Kodierung aus seiner eigenen Repräsentation neu schreiben.',
  },
  meiToolboxReformatVerovioNote: {
    text: 'Verovio schreibt die Kodierung aus seiner eigenen Repräsentation, in eigener Formatierung und Attributreihenfolge.',
  },
  meiToolboxReformatXml: {
    text: 'Über XML-Parser',
    description: 'Formatiert die Kodierung über den XML-Parser neu: Der Inhalt bleibt erhalten, nur Formatierung und Attributreihenfolge ändern sich. Dasselbe wie Code → Über XML-Parser neu formatieren.',
  },
  meiToolboxReformatUnchanged: { text: 'Die Kodierung ist unverändert.' },
  meiToolboxReformatDone: { text: '{lines} Zeilen' },
  meiToolboxAttributeOrder: {
    text: 'Attributreihenfolge',
    description: 'Die Reihenfolge, in der Attribute geschrieben werden, wann immer mei-friend ein Element zurückschreibt.',
    labels: ['wie kodiert', 'alphabetisch', 'xml:id zuerst, dann alphabetisch', 'eigene…'],
  },
  meiToolboxAttributeOrderPattern: {
    text: 'Reihenfolgemuster',
    description: 'Attributnamen, getrennt durch Leerzeichen oder Kommata, in der gewünschten Reihenfolge, z. B. „xml:id n label *“. Ein Name mit * am Ende passt auf alle Attribute mit diesem Präfix (clef.*). Ein einzelner * steht für alle nicht genannten Attribute in alphabetischer Reihenfolge; ohne ihn behalten sie am Ende ihre Reihenfolge. Namensraum-Deklarationen stehen immer zuerst.',
  },

  // MEI TOOLBOX: Transpose tab
  meiToolboxTransposeInfo: {
    text: 'Transponiert nur die Notation; die Kodierung bleibt, wie sie ist, abgesehen von der Angabe unten. Um auch die Kodierung zu transponieren, hier transponieren und sie dann mit „Über Verovio“ im Reiter „Neu formatieren“ neu schreiben lassen.',
  },
  meiToolboxTransposeReset: {
    text: 'Zurücksetzen',
    description: 'Nimmt die Transposition zurück, sodass die Notation wieder in der kodierten Tonhöhe erscheint.',
  },
  meiToolboxTransposeDone: { text: 'Die Notation ist transponiert ({what}).' },
  meiToolboxTransposeRemoved: { text: 'Die Transposition wurde zurückgenommen.' },
  meiToolboxTransposeNone: { text: 'Nichts zu tun: Es ist keine Transposition angewandt.' },
  meiToolboxTransposeAddDirective: {
    text: 'Transpositionsangabe hinzufügen',
    description:
      'Schreibt eine Zeile in den pgHead der Partitur, die die Tonart der Transposition und die Tonart der Kodierung nennt. Beim Zurücksetzen der Transposition wird sie wieder entfernt.',
  },
  meiToolboxTransposeDirectiveText: { text: 'Transponiert nach {new}\nOriginal: {original}' },
  meiToolboxTransposeDirectiveUnknown: { text: 'Transponiert: {what}' },
  meiToolboxTransposeDirectiveAdded: { text: 'Die Transpositionsangabe wurde in den pgHead geschrieben.' },
  meiToolboxTransposeDirectiveRemoved: { text: 'Die Transpositionsangabe wurde aus dem pgHead entfernt.' },
  // MEI toolbox: Lyrics tab
  meiToolboxTabLyrics: {
    text: 'Liedtext',
    description:
      'Der Liedtext einer Strophe einer Notenzeile als einfacher Text. Das Textfeld zeigt den Liedtext ab der Startnote; dort lässt er sich bearbeiten, eintippen oder einfügen, und „Anwenden“ schreibt ihn an die Noten.',
  },
  meiToolboxLyricsInfo: {
    text: 'Eine Silbe je Note, zum Beispiel: In ei-nem Bäch-lein hel-le, da schoss in fro--her__ Eil. Ein Bindestrich verbindet die Silben eines Wortes, ein Unterstrich setzt nach einem Wort einen Verlängerungsstrich; jeder weitere Bindestrich oder Unterstrich hält die Silbe über eine weitere Note, mit oder ohne Leerzeichen dazwischen. Ein Sternchen lässt eine Note ohne Silbe. Silben in geschweiften Klammern enthalten Markup oder eine Elision und bleiben, wie sie sind.',
  },
  meiToolboxLyricsPlaceholder: { text: 'In ei-nem Bäch-lein hel-le,\nda schoss in fro--her__ Eil\ndie lau-ni-sche Fo-rel-le\nvor-ü-ber__ wie ein Pfeil.' },
  meiToolboxLyricsSetStart: {
    text: 'Bei ausgewählter Note beginnen',
    description:
      'Nimmt die Note, den Akkord oder die Silbe, die in der Notation ausgewählt ist, als die Stelle, an der der Text beginnt, und zeigt den Liedtext von dort bis zum Ende der Notenzeile. Sind mehrere Noten einer Notenzeile ausgewählt, steht der Text für den Abschnitt von der ersten bis zur letzten von ihnen.',
  },
  meiToolboxLyricsNoStart: {
    text: 'Noch keine Startnote: eine Note in der Notation auswählen, dann auf „Bei ausgewählter Note beginnen“ klicken.',
  },
  meiToolboxLyricsStartLost: { text: 'Die Startnote {id} ist nicht mehr in der Kodierung; bitte neu festlegen.' },
  meiToolboxLyricsEndLost: {
    text: 'Die Note, mit der der Abschnitt endet, steht nicht mehr in dieser Notenzeile; bitte die Startnote neu festlegen.',
  },
  meiToolboxLyricsMeasure: { text: 'T. {n}' },
  meiToolboxLyricsScopeStaff: { text: 'Notenzeile {n}' },
  meiToolboxLyricsScopeLayer: { text: 'Layer {n}' },
  meiToolboxLyricsScopeVerse: { text: 'Strophe {n}' },
  meiToolboxLyricsScopeFrom: { text: 'ab {note}' },
  meiToolboxLyricsScopeTo: { text: 'bis {note}' },
  meiToolboxLyricsScopeToEnd: { text: 'bis zum Ende der Notenzeile' },
  meiToolboxLyricsVerse: {
    text: 'Strophe',
    description: 'Die Nummer der Strophe, die angezeigt und geschrieben wird.',
  },
  meiToolboxLyricsPerSlur: {
    text: 'Eine Silbe je Bindebogen',
    description:
      'Noten unter einem Bindebogen erhalten gemeinsam eine Silbe, sodass ein durch einen Bindebogen bezeichnetes Melisma keine Unterstriche braucht. Beim Umschalten wird der Text den Noten neu unterlegt: Kommen dadurch Silben auf andere Noten, schreibt „Anwenden“ sie; „Aus Kodierung neu laden“ zeigt den Liedtext so, wie die Option ihn liest. Silben, die in der Kodierung an Noten unter einem Bindebogen stehen, werden im Text angezeigt; bei eingeschalteter Option verlegt „Anwenden“ den Liedtext auf eine Silbe je Bindebogen.',
  },
  meiToolboxLyricsCountText: { text: 'Text: {syllables} Silben auf {notes} Noten' },
  meiToolboxLyricsCountNotes: { text: 'Kodierung: {notes} Noten, die eine Silbe tragen können' },
  meiToolboxLyricsInSync: { text: 'stimmt mit der Kodierung überein' },
  meiToolboxLyricsNotApplied: { text: '{n} Änderungen nicht angewandt' },
  meiToolboxLyricsNotAppliedOne: { text: '1 Änderung nicht angewandt' },
  meiToolboxLyricsNotWritten: { text: 'noch nicht in der Kodierung: eine Startnote festlegen, dann anwenden' },
  meiToolboxLyricsTabDirty: {
    text: 'Der Text in diesem Reiter enthält Änderungen, die nicht auf die Kodierung angewandt sind.',
  },
  meiToolboxLyricsApplyButton: {
    text: 'Anwenden',
    description:
      'Schreibt den Text an die Noten, ab der Startnote, als einen Schritt, der sich rückgängig machen lässt. In seinem Abschnitt gilt allein der Text: Noten, die er ohne Silbe lässt, verlieren ihre.',
  },
  meiToolboxLyricsReload: {
    text: 'Aus Kodierung neu laden',
    description: 'Verwirft die Änderungen im Textfeld und zeigt den Liedtext so, wie er in der Kodierung steht.',
  },
  meiToolboxLyricsHyphenate: {
    text: 'Silben trennen',
    description:
      'Setzt Bindestriche zwischen die Silben der Wörter, nach den Trennregeln der gewählten Sprache: im ausgewählten Text, sonst im ganzen. Wörter, die schon einen Bindestrich haben, bleiben, wie sie sind; ein zweiter Durchgang lässt eigene Korrekturen also stehen. Nur der Text ändert sich; „Anwenden“ schreibt ihn an die Noten. Das Ergebnis bitte prüfen: Die Regeln sind für gedruckten Text gemacht und übersehen hin und wieder eine Silbe.',
  },
  meiToolboxLyricsLanguage: {
    labels: ['Sprache…', 'Sprache erkennen', 'Englisch', 'Französisch', 'Deutsch', 'Italienisch', 'Latein'],
  },
  meiToolboxLyricsLanguageInfo: {
    text: 'Die Sprache, nach deren Trennregeln die Wörter geteilt werden. Sie wird aus xml:lang gesetzt, wo die Kodierung es am Liedtext angibt; sonst ist es die zuletzt gewählte Sprache. „Sprache erkennen“ erkennt die Sprache an den kleinen Wörtern des Textes und braucht dafür ein, zwei Zeilen; findet es keine oder die falsche, die Sprache selbst wählen.',
  },
  meiToolboxLyricsLanguageDetected: { text: 'Erkannt: {language}' },
  meiToolboxLyricsHyphenated: { text: '{n} Wörter getrennt' },
  meiToolboxLyricsHyphenatedOne: { text: '1 Wort getrennt' },
  meiToolboxLyricsHyphenatedNone: { text: 'kein Wort getrennt' },
  meiToolboxLyricsHyphenatedKept: { text: 'bereits getrennt: {n}' },
  meiToolboxLyricsHyphenateFailed: { text: 'Die Trennregeln für {language} konnten nicht geladen werden.' },
  meiToolboxLyricsApplied: { text: 'angewandt' },
  meiToolboxLyricsUnderneath: {
    text: 'Der Liedtext in der Kodierung hat sich geändert, seit das Textfeld bearbeitet wurde; „Anwenden“ würde ihn wie aufgelistet überschreiben.',
  },
  meiToolboxLyricsReadProtected: {
    text: 'Silben in geschweiften Klammern: {n}. Sie enthalten Markup oder eine Elision, lassen sich hier nicht bearbeiten und müssen an ihren Noten bleiben.',
  },
  meiToolboxLyricsNothing: {
    text: 'Der Liedtext oben stimmt derzeit mit dem in der Kodierung überein. Wird er geändert, werden die Auswirkungen auf die Kodierung hier aufgelistet.',
  },
  meiToolboxLyricsMore: { text: '… und {n} weitere' },
  meiToolboxLyricsSummary: { text: '{syllables} Silben' },
  meiToolboxLyricsUnchanged: { text: '{n} unverändert' },
  meiToolboxLyricsAdded: { text: '{n} neu' },
  meiToolboxLyricsChanged: { text: '{n} geändert' },
  meiToolboxLyricsRemoved: { text: '{n} entfernt' },
  meiToolboxLyricsExtenders: { text: 'Verlängerungsstriche: {added} hinzugefügt, {dropped} entfallen' },
  meiToolboxLyricsProblemsTest: { text: 'Probleme ({n}): „Anwenden“ würde nichts schreiben' },
  meiToolboxLyricsProblems: { text: 'Probleme ({n}): Es wurde nichts geschrieben' },
  meiToolboxLyricsLeftOver: { text: 'Silben ohne Note: {n}' },
  meiToolboxLyricsDropped: { text: 'Mangels Noten entfallene Silben: {n}' },
  meiToolboxLyricsSurplus: { text: 'Silben ohne Note, die entfallen würden ({n}): {text}' },
  meiToolboxLyricsSurplusDropped: { text: 'Mangels Noten entfallene Silben ({n}): {text}' },
  meiToolboxLyricsProtected: {
    text: 'trägt {syllable}, was sich hier nicht bearbeiten lässt; der Text muss es in geschweiften Klammern an dieser Note belassen.',
  },
  meiToolboxLyricsMisplaced: {
    text: '{syllable} ist nicht, was diese Note trägt; eine Silbe in geschweiften Klammern lässt sich hier weder ändern noch verschieben.',
  },
  meiToolboxLyricsNoId: {
    text: 'hat keine xml:id und kann nicht beschrieben werden; zuerst im Reiter „Ids“ xml:ids hinzufügen.',
  },
  meiToolboxLyricsUnderSlur: {
    text: 'Noten unter einem Bindebogen, die eine Silbe tragen: {n}. Ist „Eine Silbe je Bindebogen“ eingeschaltet, unterlegt „Anwenden“ den Liedtext neu, eine Silbe je Bindebogen; die Option ausschalten, um die Silben zu lassen, wo sie sind.',
  },
  meiToolboxLyricsUnderSlurNote: { text: 'unter einem Bindebogen' },
  meiToolboxLyricsSlurSwitchedOff: {
    text: '„Eine Silbe je Bindebogen“ ist für diese Kodierung ausgeschaltet, da sie Silben an Noten unter Bindebögen hat ({n}). Die Option einschalten, um den Liedtext neu zu unterlegen, eine Silbe je Bindebogen.',
  },
  meiToolboxLyricsSlursNotRead: {
    text: 'Bindebögen ohne Start- und Endnote (@startid, @endid), die nicht als Melismen gelesen wurden: {n}.',
  },

  codeCheckerFixShown: { text: '{n} angezeigte beheben' },
  codeCheckerIgnoreShown: { text: '{n} angezeigte ignorieren' },
  convertGroupAccid: { text: 'Notierte Vorzeichen (@accid)' },
  convertGroupAccidGes: { text: 'Klingende Vorzeichen (@accid.ges)' },
  convertGroupArtic: { text: 'Artikulationen (@artic, @artic.ges)' },
  convertGroupSyl: { text: 'Liedtext (@syl)' },
  convertGroupFermata: { text: 'Fermaten (@fermata)' },
  convertGroupTie: { text: 'Haltebögen (@tie)' },
  convertGroupSlur: { text: 'Bindebögen (@slur)' },
  convertGroupGliss: { text: 'Glissandi (@gliss)' },
  convertGroupDefinitions: { text: 'Schlüssel, Tonart, Taktart, Mensur (staffDef, scoreDef)' },
  convertGroupLabels: { text: 'Gruppensymbole und Bezeichnungen (staffGrp, staffDef)' },
  convertAttributesToElementsTestSummary: { text: 'Attribute würden umgewandelt in {list}.' },
  convertElementsToAttributesSummary: { text: 'Elemente in Attribute umgewandelt: {list}.' },
  convertElementsToAttributesTestSummary: { text: 'Elemente würden in Attribute umgewandelt: {list}.' },
  convertElementsToAttributesProblems: { text: '{count} Elemente konnten nicht umgewandelt werden.' },
  convertElementsToAttributesNone: { text: 'Keine Elemente gefunden, die in Attribute umgewandelt werden können.' },
  elementsToAttributesConfirmation: { text: '<b>Elemente → Attribute</b>\n\nAchtung: Dieser Vorgang kann externe Links ungültig machen.\n\n{count} der umzuwandelnden Elemente haben eine xml:id, die zusammen mit dem Element entfernt wird. Elemente, auf die innerhalb dieser Datei verwiesen wird, werden nicht umgewandelt.\n\nLinks aus anderen Dateien, außerhalb dieser Datei gespeicherte Annotationen, Faksimile-Werkzeuge oder URLs, die auf diese xml:ids verweisen, funktionieren danach nicht mehr.' },
  elementsToAttributesProceed: { text: 'Umwandeln' },
  elementsToAttributesCancel: { text: 'Abbrechen' },
  convertScopeAll: { text: 'Bereich: gesamte Kodierung (Text im Editor markieren, um die Umwandlung einzuschränken)' },
  convertScopeSelection: { text: 'Bereich: Auswahl, Zeilen {from}–{to}' },
  convertSelectionSuffix: { text: 'Auswahl' },
  renumberMeasuresStartNumber: {
    text: 'Startnummer',
    description:
      'Nummer des ersten vollständigen Takts; alle folgenden Takte werden von ihr aus nummeriert. Ein unvollständiger erster Takt (@metcon="false", etwa ein Auftakt) erhält eine Nummer weniger, bei Startnummer 1 also 0 (außer ‘Weiter bei unvollständigen Takten’ ist aktiviert).',
  },
  renumberMeasuresRestartAtMdiv: {
    text: 'Bei jedem mdiv neu beginnen',
    description:
      'Beginnt die Nummerierung bei jedem mdiv (Satz) neu mit der Startnummer, statt über die gesamte Kodierung weiterzuzählen.',
  },
  renumberMeasuresUnchanged: { text: 'unverändert' },
  renumberMeasuresSummary: { text: '{total} Takte, {changed} neu nummeriert.' },
  renumberMeasuresSummaryTest: { text: '{total} Takte, {changed} würden neu nummeriert.' },
  renumberMeasuresNoMeasures: { text: 'Keine Takte gefunden.' },
  addIdsText: { text: 'Ids zu MEI hinzufügen' },
  removeIdsText: { text: 'Ids von MEI entfernen' },
  changeIdsText: {
    text: 'Ids in MEI ändern (macht externe Links ungültig)',
    description:
      'Weist jedem Element (oder den ausgewählten Elementen) eine neue xml:id zu. Links innerhalb dieser Datei werden aktualisiert, aber Links aus anderen Dateien, Annotationen, Faksimile-Werkzeugen oder URLs auf die alten xml:ids funktionieren danach nicht mehr.',
  },
  changeIdsConfirmation: {
    text: '<b>Ids in MEI ändern</b>\n\nAchtung: Dieser Vorgang macht externe Links ungültig.\n\n{changed} xml:ids werden geändert und {added} neue xml:ids hinzugefügt; {references} Links innerhalb dieser Datei werden aktualisiert.\n\nLinks aus anderen Dateien, Annotationen, Faksimile-Werkzeugen oder URLs auf die alten xml:ids funktionieren danach nicht mehr.',
  },
  changeIdsProceed: { text: 'Ids ändern' },
  changeIdsCancel: { text: 'Abbrechen' },
  reRenderMeiVerovio: { text: 'Mit Verovio neu rendern' },
  addFacsimile: { text: 'Faksimile-Element hinzufügen' },
  ingestFacsimileText: { text: 'Faksimile-Information einlesen' },
  ingestFacsimileTitle: { text: 'Faksimile-Information wird eingelesen' },
  ingestFacsimileProgress: { text: '{file}: {done} von {total} Zonen verarbeitet.' },
  ingestFacsimileDoneTitle: { text: 'Faksimile-Information eingelesen' },
  ingestFacsimileStoppedTitle: { text: 'Einlesen der Faksimile-Information abgebrochen' },
  ingestFacsimileSummary: {
    text: 'Faksimile aus {file} mit {surfaces} Seiten (surface) und {zones} Zonen vor body eingefügt; @facs-Attribute zu {added} Elementen hinzugefügt.',
  },
  ingestFacsimileStopped: {
    text: 'Abgebrochen nach {done} von {total} Zonen. Die bisherigen Änderungen können in einem Schritt rückgängig gemacht werden.',
  },
  ingestFacsimileProblems: { text: '{count} Probleme sind aufgetreten:' },
  ingestFacsimileNotFound: { text: '{type} mit n="{n}" nicht gefunden.' },
  ingestFacsimileNotUnique: { text: '{type} mit n="{n}" nicht eindeutig.' },
  ingestFacsimileNoId: { text: '{type} mit n="{n}" hat keine xml:id, @facs nicht hinzugefügt.' },
  ingestFacsimileNotInEditor: { text: '{type} mit n="{n}" im Editor nicht gefunden, @facs nicht hinzugefügt.' },
  ingestFacsimileNoFacsimile: { text: 'Einlesen fehlgeschlagen: kein facsimile-Element in {file} gefunden.' },
  ingestFacsimileNoBody: { text: 'Einlesen fehlgeschlagen: kein body-Element in der Kodierung gefunden.' },
  ingestFacsimileNoBodyInEditor: { text: 'Kein body-Element im Editor gefunden, facsimile-Element nicht eingefügt.' },

  // INSERT MENU ITEM
  insertMenuTitle: { text: 'Einfügen' },
  addNoteText: { text: 'Note duplizieren' },
  convertNoteToRestText: { text: 'Note(n) <=> Pause(n)' },
  toggleChordText: { text: 'Note(n) <=> Akkord' },
  addDoubleSharpText: { html: 'Doppelkreuz &#119082;' },
  addSharpText: { html: 'Kreuz &#9839;' },
  addNaturalText: { html: 'Auflösungszeichen &#9838;' },
  addFlatText: { html: 'Einfaches b &#9837;' },
  addDoubleFlatText: { html: 'Doppel-b &#119083;' },
  addTempoText: { text: 'Tempo' },
  addDirectiveText: { text: 'Spielanweisung' },
  addDynamicsText: { text: 'Dynamik' },
  addLyricsText: { text: 'Liedtext' },
  addSlurText: { text: 'Bindebogen' },
  addTieText: { text: 'Haltebogen' },
  addCrescendoHairpinText: { text: 'Crescendo-Gabel' },
  addDiminuendoHairpinText: { text: 'Diminuendo-Gabel' },
  addBeamText: { text: 'Balken' },
  addBeamSpanText: { text: 'Balkenspanner' },
  addArpeggioText: { text: 'Arpeggio' },
  addFermataText: { text: 'Fermate' },
  addGlissandoText: { text: 'Glissando' },
  addPedalDownText: { text: 'Pedal drücken' },
  addPedalUpText: { text: 'Pedal loslassen' },
  addTrillText: { text: 'Triller' },
  addTurnText: { text: 'Doppelschlag' },
  addTurnLowerText: { text: 'Doppelschlag nach unten' },
  addMordentText: { text: 'Mordent' },
  addMordentUpperText: { text: 'Pralltriller' },
  addOctave8AboveText: { text: 'Oktave (8va nach oben)' },
  addOctave15AboveText: { text: 'Oktave (15va nach oben)' },
  addOctave8BelowText: { text: 'Oktave (8va nach unten)' },
  addOctave15BelowText: { text: 'Oktave (15va nach unten)' },
  addGClefChangeBeforeText: { text: 'Violinschlüssel davor' },
  addGClefChangeAfterText: { text: 'Violinschlüssel danach' },
  addFClefChangeBeforeText: { text: 'Bassschlüssel davor' },
  addFClefChangeAfterText: { text: 'Bassschlüssel danach' },
  addCClefChangeBeforeText: { text: 'C-Schlüssel davor' },
  addCClefChangeAfterText: { text: 'C-Schlüssel danach' },
  toggleStaccText: { text: 'Staccato' },
  toggleAccentText: { text: 'Akzent' },
  toggleTenutoText: { text: 'Tenuto' },
  toggleMarcatoText: { text: 'Marcato' },
  toggleStaccissText: { text: 'Staccatissimo' },
  toggleSpiccText: { text: 'Spiccato' },

  // HELP MENU ITEM
  helpMenuTitle: { text: 'Hilfe' },
  goToHelpPageText: { text: 'mei-friend Hilfeseiten' },
  goToCheatSheet: { text: 'mei-friend Spickzettel' },
  showChangelog: { text: 'mei-friend Änderungsliste (changelog)' },
  goToGuidelines: { text: 'MEI Guidelines' },
  consultGuidelinesForElementText: { text: 'Guideline-Eintrag für aktuelles Element' },
  provideFeedback: { text: 'Feedback geben' },
  resetDefault: { text: 'Auf Standardwerte zurücksetzen' },

  // panel icons
  showMidiPlaybackControlBarButton: { description: 'MIDI-Wiedergabe-Steuerleiste ein-/ausblenden' },
  showFacsimileButton: { description: 'Faksimile-Steuerleiste ein-/ausblenden' },
  showAnnotationsButton: { description: 'Annotations-Steuerleiste ein-/ausblenden' },
  showSettingsButton: { description: 'Einstellungs-Steuerleiste einblenden' },

  // Footer texts
  leftFooter: {
    html:
      'Gehosted von <a href="https://iwk.mdw.ac.at" target="_blank">IWK</a> ' +
      '@ <a href="https://mdw.ac.at" target="_blank">mdw</a>, mit ' +
      heart +
      ' aus Wien. ' +
      '<a href="https://iwk.mdw.ac.at/impressum" target="_blank">Impressum</a>.',
  },
  loadingVerovio: { text: 'Lade Verovio' },
  verovioLoaded: { text: 'geladen' },
  convertedToPdf: { text: 'Konvertiere PDF' },
  statusBarCompute: { text: 'Berechne' },
  notationStaleXmlInvalid: { text: 'Darstellung angehalten – warte auf gültiges XML' },
  notationErrorBadgeLabel: { text: 'Verovio-Fehler:' },
  notationErrorBadgeLabelPlural: { text: 'Verovio-Fehler:' },
  notationWarningBadgeLabel: { text: 'Verovio-Warnung:' },
  notationWarningBadgeLabelPlural: { text: 'Verovio-Warnungen:' },
  notationBadgeClickToExpand: { text: 'zum Ausklappen klicken' },
  notationBadgeClickToContract: { text: 'zum Einklappen klicken' },
  middleFooterPage: { text: 'Seite' },
  middleFooterOf: { text: 'von' },
  middleFooterLoaded: { text: 'geladen' },

  // control menu
  verovioIcon: {
    description: `mei-friend Worker-Aktivitäten:
    Drehung im Uhrzeigersinn bedeutet Verovio-Aktivität,,
    Drehung gegen den Uhrzeigersinn bedeutet Speed-Mode-Aktivität,`,
  },
  decreaseScaleButton: { description: 'Notation vergrößern' },
  verovioZoom: { description: 'Skalierung der Notation verändern' },
  increaseScaleButton: { description: 'Notation verkleinern' },
  pagination1: { html: 'Seite&nbsp;' },
  pagination3: { html: '&nbsp;von' },
  sectionSelect: { description: 'Durch die Section/Endings-Struktur navigieren' },
  firstPageButton: { description: 'Zur ersten Seite springen' },
  previousPageButton: { description: 'Zur vorherigen Seite blättern' },
  paginationLabel: { description: 'Seitennavigation: Klicken, um die anzuzeigende Seitennummer manuell einzugeben.' },
  nextPageButton: { description: 'Zur nächsten Seite blättern' },
  lastPageButton: { description: 'Zur letzten Seite springen' },
  flipCheckbox: { description: 'Automatisches Umblättern der Notation zur Position des Editor-Kursors' },
  flipButton: { description: 'Manuelles Umblättern der Notation zur Position des Editor-Kursors' },
  breaksSelect: { description: 'System-/Seitenumbruch-Einstellungen' },
  breaksSelectNone: { text: 'Kein' },
  breaksSelectAuto: { text: 'Automatisch' },
  breaksSelectMeasure: { text: 'Takt' },
  breaksSelectLine: { text: 'System' },
  breaksSelectEncoded: { text: 'System und Seite' },
  breaksSelectSmart: { text: 'Smart' },
  choiceSelect: { description: 'Wählen Sie den angezeigten Inhalt für Choice-Elemente' },
  choiceDefault: { text: '(Standardauswahl)' },
  noChoice: { text: '(keine Auswahl verfügbar)' },
  updateControlsLabel: {
    text: 'Aktualisieren',
    description: 'Aktualisierungsverhalten der Notation nach Änderungen in der Kodierung',
  },
  liveUpdateCheckbox: { description: 'Automatische Aktualisierung der Notation nach Änderungen in der Kodierung' },
  codeManualUpdateButton: { description: 'Manuelle Aktualisierung der Notation' },
  engravingFontSelect: { description: 'Musikfont auswählen' },
  textFontSelect: { description: 'Textfont auswählen' },
  backwardsButton: { description: 'In der Notation nach links navigieren' },
  forwardsButton: { description: 'In der Notation nach rechts navigieren' },
  upwardsButton: { description: 'In der Notation nach oben navigieren' },
  downwardsButton: { description: 'In der Notation nach unten navigieren' },
  speedLabel: {
    text: 'Speed Mode',
    description:
      'Im Speed-Modus wird nur die aktuelle Seite an Verovio gesendet, um die Rendering-Zeit bei großen Dateien zu reduzieren.',
  },

  // Print preview PDF
  pdfSaveButton: { text: 'PDF speichern', description: 'Als PDF speichern' },
  pdfCloseButton: { description: 'PDF-Vorschau schließen' },
  pagesLegendLabel: { text: 'Seitenbereich', singlePage: 'Seite', multiplePages: 'Seiten' },
  selectAllPagesLabel: { text: 'Alle' },
  selectCurrentPageLabel: { text: 'Aktuelle Seite' },
  selectFromLabel: { text: 'von:' },
  selectToLabel: { text: 'bis:' },
  selectPageRangeLabel: { text: 'Seitenbereich:' },
  pdfPreviewSpeedModeWarning: {
    text:
      'Nur die aktuelle Seite wird als PDF gerendert, da der Speed-Modus aktiviert ist. ' +
      'Deaktivieren Sie den Speed-Modus, um aus allen Seiten auszuwählen.',
  },
  pdfPreviewNormalModeTitle: { text: 'Seitenbereich auswählen, der im PDF gespeichert werden soll.' },

  // Facsimile panel
  facsimileIcon: { description: 'Faksimile-Panel' },
  facsimileDecreaseZoomButton: { description: 'Notationsbild verkleinern' },
  facsimileZoom: { description: 'Größe des Notationsbildes einstellen' },
  facsimileIncreaseZoomButton: { description: 'Notationsbild vergrößern' },
  facsimileFullPageLabel: { text: 'Ganze Seite', description: 'Ganze Seite des Faksimilebildes anzeigen' },
  facsimileFullPageCheckbox: { description: 'Ganze Seite des Faksimilebildes anzeigen' },
  facsimileShowZonesLabel: { text: 'Zonenfelder anzeigen', description: 'Zonenfelder im Faksimilebild anzeigen' },
  facsimileShowZonesCheckbox: { description: 'Zonenfelder im Faksimilebild anzeigen' },
  facsimileEditZonesLabel: { text: 'Zonenfelder bearbeiten', description: 'Zonenfelder bearbeiten' },
  facsimileEditZonesCheckbox: { description: 'Zonenfelder bearbeiten' },
  facsimileCloseButton: { description: 'Faksimile-Panel schließen' },
  facsimileDefaultWarning: { text: 'Kein Faksimile-Inhalt zum Anzeigen.' },
  facsimileNoSurfaceWarning: {
    text: 'Kein Surface-Element für diese Seite gefunden.\n(Ein anfängliches pb-Element könnte fehlen.)',
  },
  facsimileNoZonesFullPageWarning: { text: 'Faksimile ohne Zonenfelder nur im Ganzseitenmodus sichtbar.' },
  facsimileImgeNotLoadedWarning: { text: 'Konnte Bild nicht laden' },

  // drag'n'drop
  dragOverlayText: { text: 'Input-Datei hierher ziehen.' },

  // public repertoire
  openUrlHeading: { text: 'Web-gehostete Kodierung per URL öffnen' },
  openUrlInstructions: {
    text:
      'Bitte wählen Sie aus dem öffentlichen Repertoire oder geben Sie die URL von ' +
      'einer im Web gehosteten Musikkodierung ein, siehe unten. Hinweis: Der Host-Server muss ' +
      'Cross-origin Resource Sharing (CORS) unterstützen.',
  },
  publicRepertoireSummary: { text: 'Öffentliches Repertoire' },
  sampleEncodingsComposerLabel: { text: 'Komponist:' },
  sampleEncodingsEncodingLabel: { text: 'Kodierung:' },
  sampleEncodingsOptionLabel: { text: 'Kodierung wählen...' },
  openUrlButton: { text: 'URL Öffnen' },
  openUrlCancel: { text: 'Abbrechen' },
  proposePublicRepertoire: {
    html:
      'Wir begrüßen Vorschläge für ' +
      '<a href="https://github.com/mei-friend/mei-friend/issues/new?template=public_repertoire.md" target="_blank" >' +
      'Ergänzungen des öffentlichen Repertoires' +
      '</a>.',
  },
  openUrlChooseEncodingText: { text: 'Kodierung auswählen...' },
  openUrlChooseComposerText: { text: 'Komponist auswählen...' },
  openUrlOpenEncodingByUrlText: { text: 'Im Web gehostete Kodierung per URL öffnen' },

  // GitHub actions modal
  githubActionsHeadingText: { text: 'GitHub-Action-Workflow anfordern:' },
  githubActionStatusMsgWaiting: { text: 'Bitte haben Sie Geduld, während GitHub Ihren Workflow verarbeitet...' },
  githubActionStatusMsgFailure: { text: 'Workflow konnte nicht ausgeführt werden - GitHub-Status' },
  githubActionsRunCompletedMsg: { text: 'Workflow-Ausführung abgeschlossen:' },
  githubActionsRunFailedMsg: { text: 'Workflow-Ausführung konnte nicht abgeschlossen werden:' },
  githubActionsGitHubStatusLink: { text: 'GitHub-Status' },
  githubActionsRunButton: { text: 'Workflow ausführen' },
  githubActionsSupplyWorkpackageDefinition: { text: 'Arbeitspaketdefinition bereitstellen' },
  githubActionsRequiresWorkpackageDefinition: {
    text: 'Diese GitHub Action erfordert eine Arbeitspaketdefinition. Bitte stellen Sie eine bereit (URL eines JSON-Definitionsobjekts) in den mei-friend-Einstellungen.',
  },
  githubActionsRunButtonReload: { text: 'MEI-Datei neu laden' },
  githubActionsCancelButton: { text: 'Abbrechen' },
  githubActionsInputSetterFilepath: { text: 'Aktuellen Dateipfad in Eingabe kopieren' },
  githubActionsInputSetterSelection: { text: 'Aktuelle MEI-Auswahl in Eingabe kopieren' },
  githubActionsNoSummaryProvided: {
    text: 'Keine Zusammenfassung verfügbar. Weitere Informationen finden Sie beim dem GitHub-Status-Link.',
  },
  githubActionsWaitingOpenLink: { text: 'Workflow-Status auf GitHub verfolgen' },
  githubActionsDisabledTooltip: {
    text: 'Öffnen Sie eine Kodierung aus diesem Repository, um GitHub-Actions-Workflows auszuführen.',
  },
  githubActionsDisabledDirtyTooltip: {
    text: 'Committen Sie Ihre lokalen Änderungen, um GitHub Actions-Workflows auszuführen.',
  },
  githubActionsWorkpackageConfigInvalidResponse: {
    text: 'Die angegebene JSON-Konfigurationsdatei entspricht nicht dem erwarteten Schema. Bitte konsultieren Sie die Dokumentation für Details.',
  },
  titleGithubActions: {
    text: 'GitHub Actions verwenden',
    description: 'Mit GitHub Actions arbeiten, wenn in einem Repository verfügbar',
  },
  enableGithubActions: {
    text: 'Verfügbare GitHub Actions anzeigen',
    description: 'Verfügbare GitHub Actions auflisten beim Navigieren im Repository im GitHub-Menü',
  },
  supplyWorkpackageGithubActionsConfiguration: {
    text: 'Arbeitspaketdefinition',
    description: 'Eine GitHub-Actions-Arbeitspaketdefinitionsdatei verwenden',
  },

  // fork modals
  forkRepoGithubText: { text: 'Github Repositorium Forken' },
  forkRepoGithubExplanation: {
    text:
      'Der Link, dem Sie gefolgt sind, ' +
      'erzeugt einen GitHub-Branch des folgenden Repositoriums zur Bearbeitung in mei-friend:',
  },
  forkRepoGithubConfirm: { text: 'Ist das OK?' },
  forkRepositoryInstructions: {
    text:
      'Bitte wählen Sie aus dem öffentlichen Repertoire oder geben Sie den ' +
      'Namen des Github-Benutzers oder der Github-Organisation und den Repository-Namen ' +
      'eines von Github gehosteten Repositorys ein. ' +
      'Ihr geforktes Repository wird im Github-Menü verfügbar sein.',
  },
  forkRepositoryGithubText: { text: 'Github Repositorium Forken' },
  forkRepertoireSummary: { text: 'Öffentliches Repertoire' },
  forkRepertoireComposerLabel: { text: 'Komponist:' },
  forkRepertoireOrganizationLabel: { text: 'Organisation:' },
  forkRepertoireOrganizationOption: { text: 'GitHub Organisation wählen...' },
  forkRepertoireRepositoryLabel: { text: 'Repo:' },
  forkRepertoireRepositoryOption: { text: 'Kodierung wählen...' },
  forkRepositoryInputName: { placeholder: 'Github Benutzer oder Organisation' },
  forkRepositoryInputRepoOption: { text: 'Repo wählen' },
  forkRepositoryToSelectorText: { text: 'Forken zu: ' },
  forkRepositoryButton: { text: 'Repo forken' },
  forkRepositoryCancel: { text: 'Abbrechen' },
  forkProposePublicRepertoire: {
    html:
      'Wir begrüßen Vorschläge für ' +
      '<a target="_blank" href="https://github.com/mei-friend/mei-friend/issues/new?template=public_repertoire.md">' +
      'Ergänzungen des öffentlichen Repertoires' +
      '</a>.',
  },

  // CodeMirror editor
  selectTagNameForEnclosure: { text: 'Mit Element umgeben' },
  selectTagNameForEnclosureOkButton: { value: 'OK' },
  selectTagNameForEnclosureCancelButton: { value: 'Abbrechen' },

  // restore Solid session overlay
  solidExplanation: {
    description:
      'Solid ist eine dezentrale Plattform für soziale verknüpfte Daten. Melden Sie sich bei Solid an, um Stand-off-Anmerkungen unter Verwendung von verknüpften Daten (RDF) zu erstellen.',
  },
  solidProvider: {
    description: 'Bitte wählen Sie einen Solid-Identitätsanbieter (IdP) aus oder geben Sie Ihren eigenen an.',
  },
  solidLoginBtn: { text: 'Anmelden' },

  solidOverlayCancel: {
    html: 'Solid-Sitzung wird wiederhergestellt - drücken Sie <span>Esc</span> oder klicken Sie hier, um abzubrechen.',
  },
  solidWelcomeMsg: { text: 'Willkommen, ' },
  solidLogout: { text: 'Abmelden' },
  solidLoggedOutWarning: {
    html: `Du hast dich von der Solid-Integration von mei-friend abgemeldet, aber dein Browser ist immer noch bei Solid angemeldet!
      <a id="solidIdPLogoutLink" target="_blank">Klicke hier, um dich bei Solid abzumelden</a>.`,
  },

  // annotation panel
  annotationCloseButtonText: { text: 'Panel für Annotationen schließen' },
  hideAnnotationPanelButton: { description: 'Panel für Annotationen schließen' },
  closeAnnotationPanelButton: { description: 'Panel für Annotationen schließen' },
  markupToolsButton: { description: 'Werkzeuge für editorische Auszeichnungen' },
  annotationToolsButton: { description: 'Annotationswerkzeuge' },
  annotationListButton: { description: 'Annotationen auflisten' },
  writeAnnotStandoffText: { text: 'Web Annotationen' },
  annotationToolDomainSelectorLegend: { text: 'Ort für Annotationen auswählen' },
  annotationToolTargetTypeSelectorLegend: { text: 'Art des Ziels', description: 'Art des Annotationsziels wählen' },
  annotationToolTargetTypeElements: {
    description: 'Ausgewählte MEI-Elemente mit @plist annotieren.',
  },
  annotationToolTargetTypeElementsLabel: {
    text: 'Aufzählung von Elementen',
    description: 'Ausgewählte MEI-Elemente mit @plist annotieren.',
  },
  annotationToolTargetTypeRange: {
    description: 'Den Bereich der ausgewählten MEI-Elemente mit @startid und @endid annotieren',
  },
  annotationToolTargetTypeRangeLabel: {
    text: 'Elementbereich',
    description: 'Den Bereich der ausgewählten MEI-Elemente mit @startid und @endid annotieren',
  },
  annotationToolTargetTypeInterval: {
    description:
      'Das Zeitintervall, das den ausgewählten MEI-Elementen entspricht, mit @tstamp und @tstamp2 annotieren',
  },
  annotationToolTargetTypeIntervalLabel: {
    text: 'Metrischer Bereich',
    description:
      'Das Zeitintervall, das den ausgewählten MEI-Elementen entspricht, mit @tstamp und @tstamp2 annotieren',
  },
  insertInlineAnnotationLegend: { text: 'Annotationen einfügen' },
  insertStandoffAnnotationLegend: { text: 'Web Annotation einfügen' },
  annotationToolsIdentifyTitle: { text: 'Identifizieren' },
  annotationToolsIdentifySpan: { text: 'Musikalisches Objekt identifizieren' },
  annotationToolsHighlightTitle: { text: 'Hervorheben' },
  annotationToolsHighlightSpan: { text: 'Hervorheben' },
  annotationToolsDescribeTitle: { text: 'Beschreiben' },
  annotationToolsDescribeSpan: { text: 'Beschreiben' },
  annotationToolsLinkTitle: { text: 'Verlinken' },
  annotationToolsLinkSpan: { text: 'Verlinken' },
  listAnnotations: { text: 'Keine Annotationen gefunden.' },
  addWebAnnotation: { text: 'Web-Annotationen laden' },
  loadWebAnnotationMessage: { text: 'URL der Web-Annotation oder des Web-Annotations-Containers eingeben' },
  loadWebAnnotationMessage1: { text: 'Die angegebene URL konnte nicht geladen werden' },
  loadWebAnnotationMessage2: { text: 'bitte nochmal versuchen' },
  noAnnotationsToDisplay: { text: 'Keine Annotationen zum Anzeigen' },
  flipPageToAnnotationText: { description: 'Zu dieser Annotation blättern' },
  describeMarkup: { description: 'Dieses Markup beschreiben' },
  deleteMarkup: { description: 'Dieses Markup löschen' },
  deleteMarkupConfirmation: { text: 'Möchten Sie dieses Markup wirklich löschen?' },
  deleteAnnotation: { description: 'Diese Annotation löschen' },
  deleteAnnotationConfirmation: { text: 'Diese Annotation wirklich löschen?' },
  makeStandOffAnnotation: {
    description: 'Stand-off-Status (RDF)',
    descriptionSolid: 'Als RDF in Solid schreiben',
    descriptionToLocal: 'Stand-off- (RDF) Annotation in neuem Tab öffnen',
  },
  makeInlineAnnotation: {
    description: 'Auf Inline-Annotation klicken',
    descriptionCopy: '<annot> xml:id in die Zwischenablage kopieren',
  },
  pageAbbreviation: { text: 'S.' },
  elementsPlural: { text: 'Elemente' },
  drawLinkUrl: { text: 'In neuem Tab öffnen' },
  askForLinkUrl: { text: 'Bitte eine URL eingeben, auf die verlinkt werden soll' },
  askForDescription: { text: 'Bitte eine textliche Beschreibung eingeben' },
  maxNumberOfAnnotationAlert: {
    text1: 'Anzahl der Annotationselemente übersteigt konfigurierbare "Maximale Anzahl von Annotationen"',
    text2:
      'Neue Annotationen können weiterhin erstellt werden und werden angezeigt, wenn "Annotationen anzeigen" eingestellt ist.',
  },
  annotationsOutsideScoreWarning: {
    text: 'Leider können derzeit keine Annotationen außerhalb von &lt;score&gt; geschrieben werden',
  },
  rangedAnnotationInvalidSelection: {
    text1: 'Die Annotation kann nicht geschrieben werden, da mindestens einem Element der Auswahl eine xml:id fehlt.',
    text2: 'Bitte vergeben Sie Bezeichner über „Bearbeiten“ -> „IDs zum MEI hinzufügen“ und versuchen Sie es erneut.',
  },
  annotationWithoutIdWarning: {
    text1: 'Annotation kann nicht geschrieben werden, da MEI-Ankerpunkt kein xml:id Attribut hat.',
    text2: 'Bitte xml:ids zuweisen ("Verändern" -> "Ids zu MEI hinzufügen") und erneut versuchen.',
  },
  // MARKUP MENU
  respSelect: {
    text: 'Responsibility auswählen',
    description: 'Responsibility-ID für editorisches Markup auswählen',
  },
  selectionSelect: {
    text: 'Standardselektion für Markup',
    description:
      'Wählen Sie aus, ob neu erstellte Markup die ausgewählten Elemente, Artikulationen oder Vorzeichen umschließen soll',
    labels: ['Ausgewählte Elemente', 'Artikulation', 'Vorzeichen'],
    valuesDescriptions: [
      'Füge Markup zu ausgewählten Elementen hinzu.',
      'Füge Markup zu Artikulationen innerhalb der Auswahl hinzu.',
      'Füge Markup zu Vorzeichen innerhalb der Auswahl hinzu.',
    ],
  },
  alternativeEncodingsGrp: {
    text: 'Alternative Kodierungen',
    description: 'Markup-Elemente, die mehrere Versionen enthalten.',
  },
  addChoiceText: {
    text: '<choice>',
    description: 'Gruppiert mehrere alternative Kodierungen für denselben Punkt in einem Text.',
  },
  choiceSicCorr: {
    description: 'Setze die Auswahl in <sic> und füge <corr> hinzu.',
  },
  choiceCorrSic: {
    description: 'Setze die Auswahl in <corr> und füge <sic> hinzu.',
  },
  choiceOrigReg: {
    description: 'Setze die Auswahl in <orig> und füge <reg> hinzu.',
  },
  choiceRegOrig: {
    description: 'Setze die Auswahl in <reg> und füge <orig> hinzu.',
  },
  choiceContentTarget: {
    description: 'Wähle zuerst den Inhalt für dieses Element aus, indem du über <choice> schwebst.',
  },
  addSubstText: {
    text: '<subst>',
    description:
      '(Substitution) – Gruppiert transkriptionelle Elemente, wenn die Kombination als einzelner Eingriff im Text betrachtet werden soll.',
  },
  substAddDel: {
    description: 'Setze die Auswahl in <add> und füge <del> hinzu.',
  },
  substDelAdd: {
    description: 'Setze die Auswahl in <del> und füge <add> hinzu.',
  },
  substContentTarget: {
    description: 'Wähle zuerst den Inhalt für dieses Element aus, indem du über <subst> schwebst.',
  },
  editInterventionsGrp: {
    text: 'Editorische Eingriffe',
    description: 'Markup-Elemente, die zur Kodierung editorischer Eingriffe verwendet werden.',
  },
  addSuppliedText: {
    text: '<supplied>',
    description: 'Enthält Material, das vom Transkribenten oder Redakteur aus irgendeinem Grund bereitgestellt wurde.',
  },
  addUnclearText: {
    text: '<unclear>',
    description:
      'Enthält Material, das aufgrund von Unleserlichkeit oder Unverständlichkeit in der Quelle nicht mit Sicherheit transkribiert werden kann.',
  },
  addSicText: { text: '<sic>', description: 'Enthält scheinbar falsches oder ungenaues Material.' },
  addCorrText: {
    text: '<corr>',
    description: '(Korrektur) – Enthält die korrekte Form einer offensichtlich fehlerhaften Passage.',
  },
  addOrigText: {
    text: '<orig>',
    description:
      '(original) – Enthält Material, das als dem Original folgend markiert ist, anstatt normalisiert oder korrigiert zu werden.',
  },
  addRegText: {
    text: '<reg>',
    description:
      '(Regularisierung) – Enthält Material, das in irgendeiner Weise regularisiert oder normalisiert wurde.',
  },
  descMarkupGrp: {
    text: 'Deskriptive Markup',
    description: 'Markup-Elemente, die zur Kodierung von Interventionen im Quellenmaterial verwendet werden.',
  },
  addAddText: { text: '<add>', description: '(Hinzufügung) – Markiert eine Hinzufügung zum Text.' },
  addDelText: {
    text: '<del>',
    description:
      '(Löschung) – Enthält Informationen, die gelöscht wurden, als gelöscht markiert wurden oder anderweitig als überflüssig oder irreführend im Kopietext durch einen Autor, Schreiber, Annotator oder Korrektor angegeben wurden.',
  },
  missingParentIdWarning: {
    text: 'Die Aktion ist nur möglich, wenn das übergeordnete Element eine xml:id besitzt. Bitte fügen Sie dem Dokument zuerst xml:ids hinzu.',
  },
  handleMissingParentIdAbort: {
    text: 'Abbrechen',
  },
  handleMissingParentIdProceed: {
    text: 'IDs zum MEI hinzufügen',
  },

  // MIDI
  midiSpeedmodeIndicator: {
    text: 'Speed mode',
    description:
      'Der Speed Mode ist aktiv, es werden nur die MIDI-Daten der aktuellen Seite abgespielt. ' +
      'Um die gesamte Kodierung abzuspielen, bitte dieses Kästchen abwählen.',
  },
  midiExpansionSelectorTitle: {
    text: 'Expansionselement für MIDI-Wiedergabe auswählen',
  },
  midiExpansionSelectorDisabledTitle: {
    text: 'Im Speed Mode deaktiviert (nur die aktuelle Seite wird gerendert).',
  },
  noExpansionOption: {
    text: 'Keine Expansion',
  },
  closeMidiPlaybackControlBarButton: { description: 'MIDI-Wiedergabe-Steuerleiste ausblenden' },
  // mei-friend SETTINGS MENU
  meiFriendSettingsHeader: {
    text: 'Einstellungen',
    description: 'mei-friend-Einstellungen',
  },
  mfReset: {
    text: 'Zurücksetzen',
    description: 'mei-friend Einstellungen auf Standard zurücksetzen',
  },
  filterSettings: {
    placeholder: 'Einstellungen filtern',
    description: 'Hier tippen, um die Einstellungen zu filtern',
  },
  closeSettingsButton: {
    description: 'Einstellungen schließen',
  },
  hideSettingsButton: {
    description: 'Einstellungen schließen',
  },
  titleGeneral: {
    text: 'Allgemein',
    description: 'Allgemeine mei-friend Einstellungen',
  },
  selectToolkitVersion: {
    text: 'Verovio Version',
    description:
      'Wählen Sie die Toolkit Version von Verovio aus.' +
      '(* Versionsnummern älter als 3.11.0 ' +
      'benötigen unter Umständen ein Neuladen des Browserfensters.)',
  },
  toggleSpeedMode: {
    text: 'Speed mode',
    description:
      'Verovio Speed Mode umschalten. ' +
      'Im Speed Mode wird nur die aktuelle Seite ' +
      'an Verovio gesendet, um die Renderingzeit ' +
      'bei großen Dateien zu reduzieren',
  },
  selectIdStyle: {
    text: 'Form der erzeugten xml:ids',
    description:
      'Form der neu erzeugten xml:ids (bestehende xml:ids werden nicht verändert)' +
      'e.g., Verovio original: "note-0000001318117900", ' +
      'Verovio base 36: "nophl5o", ' +
      'mei-friend stil: "note-ophl5o"',
  },
  addApplicationNote: {
    text: 'Application statement einfügen',
    description:
      'Einfügen eines Application Statements in die ' +
      'Kodierungsbeschreibung im MEI-Header mit Angabe ' +
      'von Anwendungsname, Version, sowie Datum der ersten ' +
      'und letzten Bearbeitung,',
  },
  selectLanguage: {
    text: 'Sprache',
    description: 'Wählen Sie die Sprache des mei-friend Interface.',
  },
  // Drag select
  dragSelection: {
    text: 'Elementauswahl mit der Maus',
    description: 'Element durch Klicken und Ziehen mit der Maus auswählen',
  },
  dragSelectNotes: {
    text: 'Noten auswählen',
    description: 'Noten auswählen',
  },
  dragSelectRests: {
    text: 'Pausen auswählen',
    description: 'Pausen und Wiederholungen auswählen (rest, mRest, beatRpt, halfmRpt, mRpt)',
  },
  dragSelectControlElements: {
    text: 'Platzierungs-Elemente auswählen',
    description:
      'Platzierungs-Elemente auswählen (d.h. jene mit einem @placement-Attribut: ' + att.attPlacement.join(', ') + ')',
  },
  dragSelectSlurs: {
    text: 'Bögen auswählen ',
    description: 'Bögen auswählen (d.h. Elemente mit einem @curvature-Attribut: ' + att.attCurvature.join(', ') + ')',
  },
  dragSelectMeasures: {
    text: 'Takte auswählen ',
    description: 'Takte auswählen (measures)',
  },
  // Control menu
  controlMenuSettings: {
    text: 'Notationskontrollleiste',
    description: 'Elemente in der Notationskontrollleiste definieren',
  },
  controlMenuFlipToPageControls: {
    text: 'Automatisch Blättern',
    description: 'Steuerung anzeigen zum automatisches Blättern zur aktuellen Editor-Position ',
  },
  controlMenuUpdateNotation: {
    text: 'Automatische Notationsaktualisierung',
    description: 'Steuerung anzeigen zur automatischen Notationsaktualisierung',
  },
  controlMenuFontSelector: {
    text: 'Auswahl der Notationsschriftart',
    description: 'Auswahl der Notationsschriftart (SMuFL font) in der Notationskontrollleiste anzeigen',
  },
  controlMenuNavigateArrows: {
    text: 'Navigationspfeile anzeigen',
    description: 'Anzeigen der Navigationspfeile in der Notationskontrollleiste',
  },
  controlMenuSpeedmodeCheckbox: {
    text: 'Speed Mode Auswahl anzeigen',
    description: 'Speed Mode Auswahl anzeigen in der Notationskontrollleiste',
  },
  notationControlMenuOverflowIcon: {
    description: 'Zusätzliche Steuerelemente anzeigen',
  },

  facsimileControlMenuOverflowIcon: {
    description: 'Zusätzliche Steuerelemente anzeigen',
  },
  // MIDI Playback
  titleMidiPlayback: {
    text: 'MIDI-Wiedergabe',
    description: 'Einstellungen für MIDI-Wiedergabe',
  },
  showMidiPlaybackContextualBubble: {
    text: 'MIDI-Icon anzeigen',
    description:
      'Ein kleines Lautsprecher-Icon in der Ecke links unten ' +
      'wird angezeigt; durck Mausklick (oder Leertaste) wird die ' +
      'MIDI-Wiedergabeleiste angezeigt und MIDI-die Wiedergabe gestartet.',
  },
  showMidiPlaybackControlBar: {
    text: 'MIDI-Wiedergabeleiste anzeigen',
    description: 'MIDI-Wiedergabeleiste anzeigen',
  },
  scrollFollowMidiPlayback: {
    text: 'MIDI-Wiedergabe mitscrollen',
    description: 'Die angezeigte Notation folgt der MIDI-Wiedergabe (scrollen)',
  },
  pageFollowMidiPlayback: {
    text: 'MIDI-Wiedergabe mitblättern',
    description: 'Die angezeigte Notation blättert, um der MIDI-Wiedergabe zu folgen',
  },
  highlightCurrentlySoundingNotes: {
    text: 'Klingende Noten hervorheben',
    description: 'Aktuell klingende Noten im Notationsfeld visuell hervorheben',
  },
  selectMidiExpansion: {
    text: 'Expansion für Wiedergabe',
    description: 'Wählen Sie das expansion-Element aus, das für die MIDI-Wiedergabe verwendet werden soll',
  },

  // Transposition
  transposeInterval: {
    text: 'Nach Intervallen',
    description:
      'Transponieren der Kodierung nach chromatischen Intervallen ' +
      'durch die gebräuchlichsten Intervalle (Verovio unterstützt das Basis-40-System)',
    labels: [
      'Reine Prim',
      'Übermässige Prim',
      'Verminderte Sekund',
      'Kleine Sekund',
      'Große Sekund',
      'Übermässige Sekund',
      'Verminderte Terz',
      'Kleine Terz',
      'Große Terz',
      'Übermässige Terz',
      'Verminderte Quart',
      'Reine Quart',
      'Übermässige Quart',
      'Verminderte Quint',
      'Reine Quint',
      'Übermässige Quint',
      'Verminderte Sext',
      'Kleine Sext',
      'Große Sext',
      'Übermässige Sext',
      'Verminderte Sept',
      'Kleine Sept',
      'Große Sept',
      'Übermässige Sept',
      'Verminderte Oktav',
      'Reine Oktav',
    ],
  },
  transposeKey: {
    text: 'Transponieren zur Tonart',
    description: 'Transponieren zur Tonart',
    labels: [
      'Cis-Dur / ais-Moll',
      'Fis-Dur / dis-Moll',
      'H-Dur / gis-Moll',
      'E-Dur / cis-Moll',
      'A-Dur / fis-Moll',
      'D-Dur / h-Moll',
      'G-Dur / e-Moll',
      'C-Dur / a-Moll',
      'F-Dur / d-Moll',
      'B-Dur / g-Moll',
      'Es-Dur / c-Moll',
      'As-Dur / f-Moll',
      'Des-Dur / b-Moll',
      'Ges-Dur / es-Moll',
      'Ces-Dur / as-Moll',
    ],
  },
  transposeDirection: {
    text: 'Transpositionsrichtung',
    description: 'Transpositionsrichtung (Hinauf/hinunter)',
    labels: ['Hinauf', 'Hinunter', 'Näheste'],
  },
  transposeButton: {
    text: 'Transponieren',
    description: 'Wendet die Transposition auf die Notation an; die Kodierung bleibt unverändert.',
  },
  // Renumber measures
  renumberMeasureContinueAcrossIncompleteMeasures: {
    text: 'Weiter bei unvollständigen Takten',
    description: 'Taktnummer wird bei unvollständigen Takten erhöht (@metcon="false")',
  },
  renumberMeasuresUseSuffixAtMeasures: {
    text: 'Suffix bei unvollständigen Takten',
    description: 'Suffix bei Taktnummern von unvollständigen Takten verwenden (z.B. 23-cont)',
    labels: ['kein', '-cont'],
  },
  renumberMeasuresContinueAcrossEndings: {
    text: 'Weiter bei Volten',
    description: 'Taktnummern werden bei Volten (endings) erhöht',
  },
  renumberMeasuresUseSuffixAtEndings: {
    text: 'Suffix bei Volten',
    description: 'Suffix zu Taktnummern bei Volten (endings) verwenden (z.B. 23-a)',
  },
  // Annotations
  titleAnnotations: {
    text: 'Annotationen',
    description: 'Einstellungen für Annotationen',
  },
  showAnnotations: {
    text: 'Annotationen anzeigen',
    description: 'Zeige Annotationen in der Notation',
  },
  showAnnotationPanel: {
    text: 'Annotationenbedienfeld anzeigen',
    description: 'Annotationenbedienfeld anzeigen',
  },
  annotationDisplayLimit: {
    text: 'Maximale Anzahl von Annotationen',
    description: 'Maximale Anzahl der anzuzeigenden Annotationen (eine große Anzahl könnte mei-friend verlangsamen)',
  },
  // Facsimile
  titleFacsimilePanel: {
    text: 'Faksimile-Panel',
    description: 'Faksimile-Panel',
  },
  showFacsimilePanel: {
    text: 'Faksimile-Panel anzeigen',
    description: 'Faksimile-Bilder der Quelledition anzeigen, falls vorhanden',
  },
  selectFacsimilePanelOrientation: {
    text: 'Position des Faksimile-Panel',
    description: 'Position des Faksimile-Panel relativ zur Notation auswählen',
    labels: ['Links', 'Rechts', 'Oben', 'Unten'],
  },
  facsimileZoomInput: {
    text: 'Größe der Faksimile-Bilder (%)',
    description: 'Größe der Faksimile-Bilder verändern (in Prozent)',
  },
  showFacsimileFullPage: {
    text: 'Ganze Seite anzeigen',
    description: 'Zeige die gesamten Faksimile-Bilder',
  },
  showFacsimileZones: {
    text: 'Faksimile-Zonenfelder anzeigen',
    description: 'Faksimile-Zonenbegrenzungsfelder anzeigen',
  },
  editFacsimileZones: {
    text: 'Faksimile-Zonenfelder bearbeiten',
    description: 'Faksimile-Zonenfelder bearbeiten',
  },
  showFacsimileTitles: {
    text: 'Faksimile-Titel anzeigen',
    description: 'Faksimile-Titel über den Faksimile-Bildern anzeigen',
  },
  titleMeiToolbox: {
    text: 'MEI-Werkzeugkasten',
    description: 'Prüfungen und Bearbeitungen der Kodierung in einem Panel neben dem Editor',
  },
  showMeiToolbox: {
    text: 'MEI-Werkzeugkasten anzeigen',
    description: 'Den MEI-Werkzeugkasten mit den Reitern Prüfen, Umwandeln, Neu nummerieren, Ids, Faksimile und Neu schreiben anzeigen',
  },
  selectMeiToolboxOrientation: {
    text: 'Position des MEI-Werkzeugkastens',
    description: 'Position des MEI-Werkzeugkastens relativ zum Editor wählen',
    labels: ['links', 'rechts', 'oben', 'unten'],
  },
  // Supplied element
  titleSupplied: {
    text: 'Editorisches Markup',
    description: 'Einstellungen für die Arbeit mit editorischem Markup',
  },
  showMarkup: {
    text: 'Zeige Editorisches Markup',
    description: 'Alle Elemente hervorheben, die mit editorischem Markup umschlossen sind',
  },
  markupToPDF: {
    text: 'Zeige Markup in PDF',
    description: 'Editorisches Markup in PDF exportieren',
  },
  alternativeVersionContent: {
    text: 'Befüllung alternative Kodierungen',
    description:
      'Vorbefüllung für alternative Kodierungen auswählen: neu erstellte alternative Kodierungen sind leer oder Kopien der originalen Lesung',
    labels: ['leer', 'Kopie'],
  },
  suppliedColor: {
    text: 'Farbe für <supplied>',
    description: 'Farbe für <supplied> auswählen',
  },
  unclearColor: {
    text: 'Farbe für <unclear>',
    description: 'Farbe für <unclear> auswählen',
  },
  sicColor: {
    text: 'Farbe für <sic>',
    description: 'Farbe für <sic> auswählen',
  },
  corrColor: {
    text: 'Farbe für <corr>',
    description: 'Farbe für <corr> auswählen',
  },
  origColor: {
    text: 'Farbe für <orig>',
    description: 'Farbe für <orig> auswählen',
  },
  regColor: {
    text: 'Farbe für <reg>',
    description: 'Farbe für <reg> auswählen',
  },
  addColor: {
    text: 'Farbe für <add>',
    description: 'Farbe für <add> auswählen',
  },
  delColor: {
    text: 'Farbe für <del>',
    description: 'Farbe für <del> auswählen',
  },

  //  EDITOR SETTINGS / CODEMIRROR SETTINGS
  editorSettingsHeader: {
    text: 'Editor-Einstellungen',
  },
  cmReset: {
    text: 'Zurücksetzen',
    description: 'Editor-Einstellungen zu Grundeinstellungen zurücksetzen',
  },
  titleAppearance: {
    text: 'Aussehen des Editors',
    description: 'Aussehen des Editors anpassen.',
  },
  zoomFont: {
    text: 'Schriftgröße (%)',
    description: 'Größe der Notenschrift anpassen (in Prozent)',
  },
  theme: {
    text: 'Farbschema',
    description: 'Farbschema (theme) des Editors auswählen',
  },
  matchTheme: {
    text: 'Notation an Farbschema anpassen',
    description: 'Notation an Farbschema anpassen',
  },
  tabSize: {
    text: 'Größe des Einzugs',
    description: 'Anzahl der Leerzeichen pro Einzugsebene',
  },
  lineWrapping: {
    text: 'Zeilenumbruch',
    description: 'Harter Zeilenumbruch am Fenster',
  },
  lineNumbers: {
    text: 'Zeilennummern',
    description: 'Zeilennummern anzeigen',
  },
  firstLineNumber: {
    text: 'Erste Zeilennummer',
    description: 'Erste Zeilennummer festlegen',
  },
  foldGutter: {
    text: 'Code-Faltung',
    description: 'Code-Faltung aktivieren',
  },
  titleEditorOptions: {
    text: 'Verhalten des Editors',
    description: 'Editor-Verhalten einstellen',
  },
  autoValidate: {
    text: 'Automatische Validatierung',
    description:
      'Die Kodierung nach jeder Änderung automatisch validieren. Wenn ausgeschaltet, mit der Schaltfläche Validieren des MEI-Werkzeugkastens oder per Klick auf das Validierungssymbol validieren.',
  },
  schemaValidate: {
    text: 'Schema-Validierung',
    description:
      'Die Kodierung gegen ihr RelaxNG-Schema validieren: Elemente, Attribute und Werte, wie sie das in der Kodierung genannte Schema (xml-model) oder ihre MEI-Version festlegt',
  },
  validatorEngine: {
    text: 'Schema-Validator',
    description:
      'Bibliothek, mit der die Kodierung gegen ihr RelaxNG-Schema validiert wird: ' +
      'libxml2 (von Verovio bereitgestellter WebAssembly-Build) oder ' +
      'salve (JavaScript), das pro Fehler eine Meldung ausgibt und das betroffene Element und Attribut benennt',
  },
  schematronValidate: {
    text: 'Schematron-Validierung',
    description:
      'Nach der Schema-Validierung auch gegen die im Schema eingebetteten Schematron-Regeln validieren. Beginnt, sobald der Editor zwei Sekunden geruht hat, und nach jeder Änderung von Neuem; langsam bei großen Kodierungen. Standardmäßig eingeschaltet für die Schemata von MEI 4.0.1, 5.0 und 5.1; bei anderen Schemata dauert es einige Sekunden länger.',
  },
  autoCloseBrackets: {
    text: 'Klammern schließen',
    description: 'Klammern automatisch schließen',
  },
  autoCloseTags: {
    text: 'XML-Tags schließen',
    description: 'XML-Tags automatisch schließen',
    type: 'bool',
  },
  matchTags: {
    text: 'Passende Tags hervorheben',
    description: 'Passende XML-Tags hervorheben',
  },
  showLinkedElements: {
    text: 'Verknüpfte Elemente anzeigen',
    description: 'Elemente, auf die das ausgewählte Element verweist (z. B. startid/endid/plist), im Editor und in der Notation hervorheben',
  },
  showTrailingSpace: {
    text: 'Nachstehende Leerzeichen',
    description: 'Überflüssige nachstehende Leerzeichen hervorheben',
  },
  keyMap: {
    text: 'Tastenbelegung',
    description: 'Tastaturbelegung auswählen',
  },

  // Verovio settings
  verovioSettingsHeader: {
    text: 'Verovio-Einstellungen',
  },
  vrvReset: {
    text: 'Zurücksetzen',
    description: 'Verovio auf mei-friend Standardwerte zurücksetzen',
  },
  safariAutoValidateWarning: {
    text:
      'In Safari muss mei-friend im Browserfenster selbst validieren, ' +
      'da die Validierung dort nicht in einem Worker läuft. Bei eingeschalteter automatischer ' +
      'Validierung stockt die Oberfläche deshalb nach jeder Änderung kurz, und zwar umso länger, ' +
      'je größer die Kodierung ist. Schalten Sie sie aus, um bei Bedarf zu validieren, ' +
      'indem Sie auf das Validierungssymbol klicken.',
  },

  // main.js alert messages
  githubLoggedOutWarning: {
    text: `Sie haben sich bei mei-friend von Github abgemeldet, aber Ihr Browser ist noch bei GitHub angemeldet!
      <a href="https://github.com/logout" target="_blank">Bitte hier klicken, um sich von GitHub abzumelden</a>.`,
  },
  generateUrlError: {
    text: 'URL für lokale Datei kann nicht erzeugt werden. ',
  },
  generateUrlSuccess: {
    text: 'URL erfolgreich in die Zwischenablage kopiert. ',
  },
  generateUrlNotCopied: {
    text: 'URL nicht in die Zwischenablage kopiert, bitte versuchen Sie es erneut!',
  },
  errorCode: { text: 'Fehlerkode' },
  submitBugReport: { text: 'Fehlerbericht übermitteln' },
  loadingSchema: { text: 'Lade Schema' },
  schemaLoaded: { text: 'Schema geladen' },
  noSchemaFound: { text: 'Keine Schema-Information in MEI gefunden.' },
  schemaNotFound: { text: 'Schema nicht gefunden' },
  errorLoadingSchema: { text: 'Fehler beim Laden des Schemas' },
  notValidated: { text: 'Nicht validiert. Zum Validieren hier klicken.' },
  validatingAgainst: { text: 'Validieren gegen' },
  validatedAgainst: { text: 'Validiert gegen' },
  validationMessages: { text: 'Validierungsmeldungen' },
  schemaValidation: { text: 'Schema-Validierung' },
  schematronValidation: { text: 'Schematron-Validierung' },
  schematronValidationRunning: { text: 'läuft…' },
  validationSwitchedOff: { text: 'ausgeschaltet' },
  schematronValidationNoRules: { text: 'keine Schematron-Regeln im Schema' },
  validationComplete: { text: 'Validierung abgeschlossen' },
  validationFailed: { text: 'Validierung fehlgeschlagen' },
  noErrors: { text: 'keine Fehler' },
  errorsFound: { text: 'Fehler gefunden' }, // 5 errors found

  // github-menu.js
  githubRepository: { text: 'Repo' },
  githubBranch: { text: 'Branch' },
  githubFilepath: { text: 'Pfad' },
  githubCommit: { text: 'Commit' },
  githubCommitButton: { classes: { commitAsNewFile: { value: 'Commit als neue Datei' } }, value: 'Commit' },
  // Let's Encode! campaign mode (see lib/lets-encode.js)
  splashLetsEncode: {
    html: "<p>Sie kommen von <strong>Let's\u00a0Encode!</strong>, um an einer Kodierungsaufgabe zu arbeiten. mei-friend ist einer der Editoren, die „Let's\u00a0Encode!“ für diese Arbeit anbietet. Sichern Sie Ihren Fortschritt zwischendurch mit <strong>Speichern</strong> im Menü <strong>Aufgabenverwaltung</strong> (oben links), und wählen Sie <strong>Aufgabe abschließen</strong>, wenn Sie fertig sind, um Ihr Ergebnis der Kampagne bereitzustellen.</p>",
  },
  letsEncodeCompleteTaskButton: { text: 'Aufgabe abschließen' },
  letsEncodeMenuLabel: { text: 'Aufgabenverwaltung' },
  letsEncodeLoggedInAs: { text: 'Angemeldet als' },
  letsEncodeSaveButton: { text: 'Speichern' },
  letsEncodeSaving: { text: 'Ihre Arbeit wird gespeichert…' },
  letsEncodeSaveFailed: { text: 'Ihre Arbeit konnte nicht gespeichert werden.' },
  letsEncodeDismiss: { value: 'Schließen' },
  letsEncodeLastSave: { text: 'Zuletzt gespeichert:' },
  letsEncodeLastAutosave: { text: 'Automatisch gespeichert:' },
  letsEncodeSavedAt: { text: 'Gespeichert am' },
  letsEncodeExpiresAt: { text: 'Läuft ab am' },
  letsEncodeTimeRemaining: { text: 'verbleiben, um die Aufgabe abzuschließen' },
  letsEncodeHoursShort: { text: 'Std.' },
  letsEncodeMinutesShort: { text: 'Min.' },
  letsEncodeDaysShort: { text: 'Tg.' },
  letsEncodeAgo: { text: 'vor {n}' },
  letsEncodeJustNow: { text: 'gerade eben' },
  letsEncodeTimeExpired: { text: 'Die Zeit für diese Aufgabe ist abgelaufen' },
  letsEncodeAutosaveMinutes: {
    title: 'Intervall für automatisches Speichern (Minuten)',
    description:
      'Wie oft Ihre Arbeit während der Bearbeitung automatisch gespeichert wird, in Minuten. Gespeichert wird nur, wenn Sie etwas geändert haben; 0 schaltet das automatische Speichern aus.',
  },
  titleLetsEncode: { title: 'Let\'s\u00a0Encode!', description: 'Einstellungen für die „Let\'s\u00a0Encode!“-Aufgabe, an der Sie arbeiten' },
  letsEncodeAbandonTaskButton: { text: 'Aufgabe abbrechen' },
  letsEncodeKeepWorking: { value: 'Weiterarbeiten' },
  letsEncodeCompleteAnyway: { value: 'Aufgabe trotzdem abschließen' },
  letsEncodeAbandonConfirm: { value: 'Aufgabe abbrechen' },
  letsEncodeNoChangesPrompt: {
    text: 'Sie haben an dieser Kodierung nichts geändert. Auch das zählt: Wenn Sie die Aufgabe abschließen, wird festgehalten, dass keine Änderungen nötig waren. Sie können aber auch weiterarbeiten.',
  },
  letsEncodeConfirmCompletePrompt: {
    text: 'Möchten Sie diese Aufgabe abschließen? Ihre Arbeit wird gespeichert und an „Let\'s\u00a0Encode!“ übermittelt; die Aufgabe ist damit beendet.',
  },
  letsEncodeValidating: { text: 'Ihre Kodierung wird überprüft…' },
  letsEncodeInvalidPrompt: {
    text: 'Ihre Kodierung ist noch kein gültiges MEI, und eine Aufgabe kann erst abgeschlossen werden, wenn sie es ist. Der Validierungsbericht listet die Probleme und ihre Fundstellen auf. Sie können Ihre Arbeit inzwischen weiter speichern.',
  },
  letsEncodeCannotValidatePrompt: {
    text: 'Ihre Kodierung kann derzeit nicht überprüft werden, und eine Aufgabe kann erst abgeschlossen werden, wenn sie als gültiges MEI erkannt ist. Bitte speichern Sie Ihre Arbeit und versuchen Sie es später erneut.',
  },
  letsEncodeAbandonPrompt: {
    text: 'Diese Aufgabe abbrechen? Ihre Arbeit daran geht verloren, auch was Sie bereits gespeichert haben, und „Let\'s\u00a0Encode!“ wird mitgeteilt, dass Sie die Aufgabe nicht abgeschlossen haben.',
  },
  letsEncodeLoading: { text: 'Ihre Aufgabe wird von „Let\'s\u00a0Encode!“ geladen…' },
  letsEncodeLogoLinkTitle: { text: 'Ihre „Let\'s\u00a0Encode!“-Kampagne in einem neuen Tab öffnen (Ihre Aufgabe bleibt hier geöffnet)' },
  letsEncodeDragOverlayText: { text: "Andere Dateien können während einer „Let's\u00a0Encode!“-Aufgabe nicht geöffnet werden." },
  letsEncodeCommitting: { text: 'Ihre Aufgabe wird abgeschlossen…' },
  letsEncodeCompleted: { text: "Aufgabe abgeschlossen – Sie werden zu „Let's\u00a0Encode!“ zurückgeleitet…" },
  letsEncodeCommitFailed: { text: 'Ihre Aufgabe konnte nicht abgeschlossen werden.' },
  letsEncodeRetryButton: { value: 'Erneut versuchen' },
  letsEncodeAbandonButton: { value: "Zurück zu „Let's\u00a0Encode!“" },
  letsEncodeNoCampaignError: {
    text: "Dieser „Let's\u00a0Encode!“-Link ist unvollständig: Er nennt keine Kampagne, daher kann kein Ergebnis zurückgemeldet werden. Bitte kehren Sie zu „Let's\u00a0Encode!“ zurück und öffnen Sie die Aufgabe erneut.",
  },
  letsEncodeMissingParameterError: { text: "Bei der Übergabe von „Let's\u00a0Encode!“ fehlte ein erforderlicher Parameter:" },
  letsEncodeFileError: { text: 'Die übergebene Datei konnte auf GitHub nicht geöffnet werden.' },
  letsEncodeCloneError: { text: 'Ihre Aufgabe konnte nicht von GitHub geladen werden.' },
  letsEncodeRemoteChangedError: {
    text: 'Die Datei wurde auf GitHub geändert, während Sie gearbeitet haben; Ihre Arbeit konnte daher nicht gespeichert werden.',
  },
  commitLog: { text: 'Commit-Log' },
  githubDate: { text: 'Datum' },
  githubAuthor: { text: 'Author' },
  githubMessage: { text: 'Nachricht' },
  none: { text: 'Kein' },
  commitFileNameText: { text: 'Dateiname' },
  cloneError: { text: 'Fehler beim Klonen des Repositories. ' },
  repoTooLargeError: { text: 'Das Repository ist zu groß zum Klonen: ' },
  repoSizeWarning: {
    text: 'Um die gewünschte Datei von GitHub zu öffnen, muss mei-friend dieses recht große Repository klonen. Möchten Sie wirklich fortfahren? Umfang der herunterzuladenden Daten: ',
  },
  repoSizeWarningCancel: {
    text: 'Abbrechen',
  },
  repoSizeWarningProceed: {
    text: 'Fortfahren',
  },
  forkRepository: { text: 'Repo forken' },
  forkError: { text: 'Konnte Repo leider nicht forken' },
  forkBranchMissingError: {
    text: 'Leider enthält Ihr bestehender Fork den angeforderten Branch nicht, und er konnte dort nicht angelegt werden. Bitte aktualisieren oder löschen Sie Ihren Fork und versuchen Sie es erneut. Branch',
  },
  loadingFile: { text: 'Lade Datei' },
  loadFileError: { text: 'Die Datei konnte leider nicht aus dem Repository gelesen werden' },
  loadingFromGithub: { text: 'Lade von Github' },
  logOut: { text: 'Abmelden' },
  githubLogout: { text: 'Abmelden' },
  selectRepository: { text: 'Repo auswählen' },
  selectBranch: { text: 'Branch auswählen' },
  commitMessageInput: { placeholder: 'Mit mei-friend online aktualisiert' },
  reportIssueWithEncoding: { value: 'Problem mit Kodierung melden' },
  clickToOpenInMeiFriend: { text: 'Klicken, um mit mei-friend zu öffnen' },
  repoAccessError: {
    text: 'Auf die Repositories der angegebenen Benutzer oder Organisationen kann nicht zugegriffen werden.',
  },
  allComposers: { text: 'Alle Komponisten' }, // fork-repository.js (TODO: wohl nicht Komponisten, was sonst?)

  // utils renumber measures
  renumberMeasuresModalText: { text: 'Takte neu nummerieren' },

  // Code checker @accid.ges
  accidGesCodeCheckerTitle: {
    text: 'Alle @accid.ges-Attribute auf Tonart, taktweise Vorzeichen und Bindebögen überprüfen.',
  },
  metConCodeCheckerTitle: {
    text: 'Taktart prüfen (mindestens eine Schicht (layer) pro Notenzeile hat so viele Schläge, wie die Taktangabe vorgibt).',
  },
  codeCheckerFix: { text: 'Korrigieren' },
  codeCheckerFixAll: { text: 'Alle korrigieren' },
  codeCheckerIgnore: { text: 'Ignorieren' },
  codeCheckerIgnoreAll: { text: 'Alle ignorieren' },
  codeCheckerStop: { text: 'Stopp' },
  codeCheckerStopped: { text: 'Überprüfung abgebrochen.' },
  codeCheckerCheckingCode: { text: 'Überprüfe Kodierung...' },
  codeCheckerNoAccidMessagesFound: { text: 'Alle accid.ges-Attribute sind korrekt.' },
  codeCheckerMeterConformanceMessage: { text: 'Alle Takte entsprechen ihrer Taktangabe.' },
  codeCheckerMeasure: { text: 'Takt' },
  codeCheckerStaff: { text: 'Notenzeile' },
  codeCheckerNote: { text: 'Note' },
  codeCheckerHasBoth: { text: 'hat' },
  codeCheckerHasMultiple: { text: 'hat mehrfach' },
  codeCheckerKeepOne: { text: 'Behalte ein' },
  codeCheckerAnd: { text: 'und' },
  codeCheckerHasADurationOf: { text: 'hat eine Länge von' },
  codeCheckerInsteadOf: { text: 'statt' },
  codeCheckerRemove: { text: 'Entferne' },
  codeCheckerFixTo: { text: 'Korrigiere zu' },
  codeCheckerAdd: { text: 'Füge hinzu' },
  codeCheckerWithContradictingContent: { text: 'mit unterschiedlichem Inhalt' },
  codeCheckerWithAgreeingContent: { text: 'mit übereinstimmendem Inhalt' },
  codeCheckerTiedNote: { text: 'Gebundene Note' },
  codeCheckerNotSamePitchAs: { text: 'nicht gleiche Tonhöhe wie' },
  codeCheckerNotSameOctaveAs: { text: 'nicht gleiche Oktave wie' },
  codeCheckerNotSameAsStartingNote: { text: 'abweichend von erster Note in Bindung' },
  codeCheckerExtra: { text: 'extra' }, // superfluous
  codeCheckerHasExtra: { text: 'hat extra' }, // has superfluous
  codeCheckerLacksAn: { text: 'vermisst einen' },
  codeCheckerBecauseAlreadyDefined: { text: 'weil es im gleichen Takt bereits definiert wurde' },
  linkedElementsCodeCheckerTitle: {
    text: 'Überprüfung verknüpfter Elemente (Verweise über startid, endid, plist und andere Verknüpfungsattribute).',
  },
  codeCheckerNoLinkedElementsIssues: {
    text: 'Alle Verweise auf verknüpfte Elemente wurden in der Kodierung gefunden.',
  },
  codeCheckerLinkedElementNotFound: { text: '— Ziel in der Kodierung nicht gefunden' },
  codeCheckerLinkingAttrEmpty: { text: '— Verknüpfungsattribut ohne Wert' },
  codeCheckerPlistMultipleBlanks: { text: '— enthält mehrfache oder umgebende Leerzeichen zwischen den Einträgen' },

  // Lyrics entry in the notation
  lyricsEntryNoNote: { text: 'Eine Note, einen Akkord oder eine Silbe auswählen, um Liedtext einzugeben.' },
  lyricsEntryMarkup: { text: 'Diese Silbe enthält Markup; bitte in der Kodierung bearbeiten.' },
  lyricsEntrySeveralSyllables: {
    text: 'Diese Note trägt mehrere Silben in einer Strophe; bitte in der Kodierung bearbeiten.',
  },
  lyricsEntryEndOfLine: { text: 'Die letzte Note ist erreicht; übrig gebliebene eingefügte Silben: {n}.' },
  lyricsEntryNotWritten: { text: 'Die Silbe konnte nicht in die Kodierung geschrieben werden.' },
  lyricsEntryNotShown: {
    text: 'Die Liedtexteingabe wurde beendet, da ihre Note in der Notation nicht angezeigt werden konnte.',
  },
  lyricsEntryPull: {
    text: 'Ziehen: klicken oder ziehen, um diese Silbe und die folgenden auf eine frühere Note zu verschieben',
  },
  lyricsEntryPush: {
    text: 'Schieben: klicken oder ziehen, um diese Silbe und die folgenden auf eine spätere Note zu verschieben',
  },
  lyricsEntryNoPull: { text: 'Liedtext lässt sich nur auf eine Note ohne Silbe direkt davor ziehen.' },
  lyricsEntryNoPush: {
    text: 'Liedtext lässt sich nur schieben, wenn vor der nächsten Pause eine Note ohne Silbe folgt.',
  },
  lyricsEntryNothingToMove: { text: 'Hier ist keine Silbe zum Schieben oder Ziehen.' },

  // Warning for missing ids
  missingIdsWarningAlert: {
    text: 'mei-friend kann nicht zu den selektierten Elementen in der Kodierung scrollen. Bitte xml:ids zur Kodierung hinzufügen.',
  },
};
