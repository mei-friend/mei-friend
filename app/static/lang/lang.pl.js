/**
 * Language file for Polish
 */

import * as att from '../lib/attribute-classes.js';
import { heart } from '../css/icons.js';
import { getChangelogUrl, getDocsUrl } from '../lib/utils.js';

export const lang = {
  // Ekran powitalny
  aboutMeiFriend: { text: 'O mei-friend' },
  showSplashScreen: {
    text: 'Pokaż ekran powitalny przy ładowaniu',
    description: 'Pokaż ekran powitalny mei-friend podczas ładowania aplikacji',
  },
  splashUpdateIndicator: {
    html: `
      Następujący tekst został zaktualizowany od ostatniego razu, gdy potwierdziłeś ekran powitalny. 
      Aby uzyskać szczegółowe informacje, prosimy <a href="${getChangelogUrl()}" target="_blank">zapoznać się z dziennikiem zmian</a>. `,
  },
  splashLastUpdated: { text: 'Tekst ostatnio zaktualizowany: ' },
  splashBody: {
    html: `
      <p>
        mei-friend to edytor dla <a href="https://music-encoding.org" target="_blank">kodowań muzycznych</a>, hostowany na
        <a href="https://mdw.ac.at" target="_blank">Uniwersytecie Muzycznym i Sztuk Widowiskowych w Wiedniu</a>. 
        Prosimy o zapoznanie się z naszą <a href="${getDocsUrl()}" target="_blank">rozszerzoną dokumentacją</a> 
        dla dalszych informacji.
      </p>
      <p>
        Chociaż mei-friend jest aplikacją przeglądarkową, twoje dane osobowe (w tym kodowanie, które edytujesz, oraz ustawienia aplikacji) są przechowywane w <a href="https://developer.mozilla.org/en-US/docs/Web/API/Window/localStorage" target="_blank">lokalnej pamięci</a> twojej przeglądarki i nie są przechowywane na naszych serwerach. Aby chronić twoje dane dostępowe do GitHub, twoja sesja logowania GitHub (w tym token dostępu) jest przechowywana na serwerze mei-friend, a nie w przeglądarce; twoja przeglądarka przechowuje jedynie nieprzejrzysty identyfikator sesji.
      </p>
      <p>
        Dane są przesyłane do GitHub tylko wtedy, gdy wyraźnie tego zażądasz (np. gdy logujesz się do GitHub, ładujesz swoje kodowanie z repozytorium GitHub lub zatwierdzasz zmiany do repozytorium GitHub, lub gdy prosisz o uruchomienie przepływu pracy GitHub Action). Podobnie, dane są przesyłane do wybranego przez ciebie dostawcy Solid tylko wtedy, gdy wyraźnie tego zażądasz (np. gdy logujesz się do Solid, lub ładujesz lub zapisujesz adnotacje stand-off). Aby zapewnić bezpieczeństwo twoich danych dostępowych, wszystkie interakcje z GitHub są kierowane przez serwer proxy hostowany przez mdw – Uniwersytet Muzyczny i Sztuk Widowiskowych w Wiedniu, który dołącza do tych żądań twoje dane dostępowe z twojej sesji logowania. Ten serwer działa jako pośrednik między twoją przeglądarką a GitHub i nie przechowuje treści przesyłanych przez niego; jak w przypadku każdego serwera WWW, metadane żądań (takie jak nazwy repozytoriów i plików, do których uzyskujesz dostęp) mogą pojawić się w jego logach technicznych.
      </p>
      <p>
        Używamy <a href="https://matomo.org/" target="_blank">Matomo</a>
        do zbierania anonimowych statystyk użytkowania. Obejmuje to skrócony adres IP (umożliwiający geolokalizację na poziomie
        kraju, ale bez dalszej identyfikacji), przeglądarkę i system operacyjny, skąd przyszliście (czyli witrynę, z której
        przyszliście), czas i czas trwania wizyty oraz odwiedzone strony. Te informacje są przechowywane na instancji Matomo
        działającej na serwerach Uniwersytetu Muzycznego i Sztuk Widowiskowych w Wiedniu i nie są udostępniane żadnej trzeciej
        stronie.
      </p>
      <p>
        Tabulatury lutniowe są konwertowane do MEI przy użyciu 
        <a href="https://bitbucket.org/bayleaf/luteconv/" target="_blank">luteconv</a> opracowanego przez Paula Overella, 
        za pośrednictwem usługi <a href="https://codeberg.org/mdwRepository/luteconv-webui" target="_blank">luteconv-webui</a> 
        opracowanej przez Stefana Szepe i <a href="https://luteconv.mdw.ac.at" target="_blank">hostowanej przez mdw</a>. 
        Ta usługa tworzy dostępne w sieci kopie twoich kodowań jako część procesu konwersji, 
        ale są one dostępne tylko za pośrednictwem unikalnej wartości hasha linku i są okresowo usuwane.
      </p>
      <p>
        Zestaw narzędzi Verovio jest ładowany z <a href="https://verovio.org" target="_blank">https://verovio.org</a>, 
        hostowany przez <a href="https://rism.digital/" target="_blank">RISM Digital Switzerland</a>. 
        Dzięki temu mei-friend może być zawsze aktualny z najnowszą wersją narzędzi
        i umożliwia wybór wszystkich obsługiwanych wersji za pomocą panelu ustawień. 
        Korzystając z mei-friend, twój adres IP jest widoczny przez RISM Digital.
      </p>
      <p>
        Wreszcie, odtwarzanie MIDI jest prezentowane za pomocą fontu dźwiękowego SGM_plus dostarczanego przez Google Magenta
        i obsługiwanego za pomocą googleapis.com. Twój adres IP jest widoczny dla Google podczas uruchamiania odtwarzania MIDI.
        Jeśli nie chcesz, aby to się zdarzyło, prosimy o powstrzymanie się od korzystania z funkcji odtwarzania MIDI.
      </p>
      <p>
        mei-friend został opracowany przez
        <a href="https://iwk.mdw.ac.at/werner-goebl" target="_blank">Wernera Goebla</a> i
        <a href="https://iwk.mdw.ac.at/david-weigl" target="_blank">Davida M. Weigla</a> w Katedrze Akustyki Muzycznej -
        Wiener Klangstil na Uniwersytecie Muzycznym i Sztuk Widowiskowych w Wiedniu i jest licencjonowany na
        <a href="https://spdx.org/licenses/AGPL-3.0-or-later.html" target="_blank"
          >licencji GNU Affero General Public License v3.0</a
        >. Proszę o konsultację naszej <a href="${getDocsUrl('about/')}" target="_blank">strony podziękowań</a>
        dla dalszych informacji o współtwórcach i komponentach open source używanych w naszym projekcie. Dziękujemy naszym
        kolegom za ich wkład i wsparcie.
      </p>
      <p>
        Rozwój aplikacji internetowej mei-friend jest finansowany przez
        <a href="https://fwf.ac.at" target="_blank">Austriacki Fundusz Nauki (FWF)</a> w ramach projektów
        <a href="https://iwk.mdw.ac.at/signature-sound-vienna/" target="_blank"
          >P 34664-G (Signature Sound Vienna)</a
        >,
        <a href="https://e-laute.info" target="_blank">I 6019 (E-LAUTE)</a> i <a href="https://lets-encode.mdw.ac.at" target="_blank">PAT 2277625 (Let's\u00a0Encode!)</a>.
      </p>
    `,
  },
  splashGotItButtonText: { text: 'Rozumiem!' },
  splashVersionText: { text: 'Wersja' },
  splashAlwaysShow: {
    text: 'Zawsze wyświetl ten ekran powitalny',
    description: 'Zawsze wyświetl ten ekran powitalny podczas ładowania aplikacji',
  },
  splashAlwaysShowLabel: {
    text: 'Zawsze wyświetl ten ekran powitalny',
    description: 'Zawsze wyświetl ten ekran powitalny podczas ładowania aplikacji',
  },

  // Main menu bar
  githubLoginLink: { text: 'Zaloguj się' },

  month: {
    jan: 'Styczeń',
    feb: 'Luty',
    mar: 'Marzec',
    apr: 'Kwiecień',
    may: 'Maj',
    jun: 'Czerwiec',
    jul: 'Lipiec',
    aug: 'Sierpień',
    sep: 'Wrzesień',
    oct: 'Październik',
    nov: 'Listopad',
    dec: 'Grudzień',
  },

  // ELEMENT MENU ITEM
  fileMenuTitle: { text: 'Plik' },
  openMeiText: { text: 'Otwórz plik' },
  openUrlText: { text: 'Otwórz URL' },
  openExample: {
    text: 'Repozytorium publiczne',
    description: 'Otwórz listę repertuaru dostępnego w domenie publicznej',
  },
  importMusicXml: { text: 'Importuj MusicXML' },
  importHumdrum: { text: 'Importuj Humdrum' },
  importPae: { text: 'Importuj PAE, ABC' },
  saveMeiText: { text: 'Zapisz MEI' },
  saveMeiBasicText: { text: 'Zapisz jako MEI Basic' },
  saveMusicXml: { text: 'Zapisz jako MusicXML' },
  musicXmlExportFailed: { text: 'Eksport do MusicXML nie powiódł się' },
  saveSvg: { text: 'Zapisz SVG' },
  saveMidi: { text: 'Zapisz MIDI' },
  printPreviewText: { text: 'Podgląd PDF' },
  generateUrlText: { text: 'Generuj URL mei-friend' },

  // EDIT/CODE MENU ITEM // EDYCJA/KOD ELEMENTU MENU
  editMenuTitle: { text: 'Kod' },
  undoMenuText: { text: 'Cofnij' },
  redoMenuText: { text: 'Ponów' },
  startSearchText: { text: 'Szukaj' },
  findNextText: { text: 'Znajdź następny' },
  findPreviousText: { text: 'Znajdź poprzedni' },
  replaceMenuText: { text: 'Zamień' },

  // search panel of the editor
  searchPanelFind: { text: 'Znajdź' },
  searchPanelReplace: { text: 'Zamień' },
  searchPanelMatchCase: { text: 'Uwzględnij wielkość liter' },
  searchPanelWholeWord: { text: 'Tylko całe wyrazy' },
  searchPanelRegex: { text: 'Użyj wyrażenia regularnego' },
  searchPanelPrevious: { text: 'Poprzedni wynik (Shift+Enter)' },
  searchPanelNext: { text: 'Następny wynik (Enter)' },
  searchPanelClose: { text: 'Zamknij (Esc)' },
  searchPanelToggleReplace: { text: 'Pokaż lub ukryj zamianę' },
  searchPanelReplaceOne: { text: 'Zamień' },
  searchPanelReplaceAll: { text: 'Zamień wszystko' },
  searchPanelNoResults: { text: 'Brak wyników' },
  searchPanelOf: { text: 'z' },
  searchPanelInvalidRegex: { text: 'Nieprawidłowe wyrażenie' },

  // compare view of the editor (differences to the last commit)
  compareWithLastCommitText: { text: 'Porównaj z ostatnim commitem' },
  githubCompareButton: { value: 'Pokaż zmiany' },
  compareViewLastCommit: { text: 'Ostatni commit' },
  compareViewCurrent: { text: 'Bieżące kodowanie' },
  compareViewChanges: { text: 'Zmiany' },
  compareViewNoChanges: { text: 'Brak zmian' },
  compareViewPrevious: { text: 'Poprzednia zmiana' },
  compareViewNext: { text: 'Następna zmiana' },
  compareViewIgnoreWhitespace: { text: 'Ignoruj zmiany spacji i tabulatorów (np. wcięcia)' },
  compareViewMaximize: { text: 'Maksymalizuj lub przywróć widok porównania' },
  compareViewClose: { text: 'Zamknij (Escape)' },
  compareViewRevert: { text: 'Cofnij tę zmianę do stanu z ostatniego commita' },
  compareViewCollapsed: { text: 'Identyczny tekst zwinięty. Kliknij, aby rozwinąć.' },
  compareViewNotAvailable: { text: 'Ten plik nie ma wersji w ostatnim commicie, z którą można go porównać.' },
  compareViewShowChanges: { text: 'Pokaż zmiany od ostatniego commita' },
  compareViewUnchanged: { text: 'Niedostępne: kodowanie nie ma zmian od ostatniego commita.' },
  compareViewNotFromGithub: { text: 'Niedostępne: tylko dla kodowań otwartych z GitHuba.' },

  indentSelectionText: { text: 'Wcięcie zaznaczenia' },
  reformatEncodingText: {
    text: 'Przeformatuj za pomocą parsera XML',
    description:
      'Przeformatowuje całe kodowanie za pomocą parsera XML: atrybuty posortowane (najpierw xml:id, potem alfabetycznie), znormalizowana serializacja XML (np. podwójne cudzysłowy, puste elementy jako znaczniki samozamykające, odwołania znakowe jako znaki), wszystkie wiersze z wcięciami.',
  },
  reformatEncodingDone: { text: 'Kodowanie przeformatowane za pomocą parsera XML ({lines} wierszy).' },
  reformatEncodingParseError: { text: 'Nie można przeformatować: kodowanie nie jest poprawnie sformułowanym XML.' },
  surroundWithTagsText: { text: 'Obejmij znacznikami' },
  surroundWithLastTagText: { text: 'Obejmij ostatnim znacznikiem ' },
  jumpToLineText: { text: 'Skocz do wiersza' },
  toMatchingTagText: { text: 'Idź do pasującego znacznika' },
  manualValidateText: { text: 'Sprawdź poprawność' },

  // VIEW MENU ITEM // WIDOK ELEMENTU MENU
  viewMenuTitle: { text: 'Widok' },
  notationTop: { text: 'Notacja u góry' },
  notationBottom: { text: 'Notacja na dole' },
  notationLeft: { text: 'Notacja po lewej stronie' },
  notationRight: { text: 'Notacja po prawej stronie' },
  showSettingsMenuText: { text: 'Panel ustawień' },
  showAnnotationMenuText: { text: 'Panel adnotacji' },
  showFacsimileMenuText: { text: 'Panel faksymile' },
  showPlaybackControlsText: { text: 'Elementy sterowania odtwarzaniem' },
  showMeiToolboxMenuText: { text: 'Przybornik MEI' },
  facsimileTop: { text: 'Faksymile u góry' },
  facsimileBottom: { text: 'Faksymile na dole' },
  facsimileLeft: { text: 'Faksymile po lewej stronie' },
  facsimileRight: { text: 'Faksymile po prawej stronie' },
  meiToolboxTop: { text: 'Przybornik MEI u góry' },
  meiToolboxBottom: { text: 'Przybornik MEI na dole' },
  meiToolboxLeft: { text: 'Przybornik MEI po lewej' },
  meiToolboxRight: { text: 'Przybornik MEI po prawej' },

  // INSERT MENU ITEM // ELEMENT MENU ITEM
  manipulateMenuTitle: { text: 'Manipuluj' },
  invertPlacementText: { text: 'Odwróć umiejscowienie' },
  betweenPlacementText: { text: 'Pomiędzy umiejscowienie' },
  addVerticalGroupText: { text: 'Dodaj pionową grupę' },
  deleteText: { text: 'Usuń element' },
  pitchChromUpText: { text: 'Podnieś chromatycznie' },
  pitchChromDownText: { text: 'Obniż chromatycznie' },
  pitchUpDiatText: { text: 'Podnieś diatonicznie' },
  pitchDownDiatText: { text: 'Obniż diatonicznie' },
  pitchOctaveUpText: { text: 'Podnieś dźwięk o oktawę' },
  pitchOctaveDownText: { text: 'Obniż dźwięk o oktawę' },
  staffUpText: { text: 'Element 1 pięciolinii w górę' },
  staffDownText: { text: 'Element 1 pięciolinii w dół' },
  increaseDurText: { text: 'Zwiększ długość' },
  decreaseDurText: { text: 'Zmniejsz długość' },
  toggleDotsText: { text: 'Przełączanie kropkowania' },
  increaseHorizontalOffsetText: { text: 'Zwiększ przesunięcie poziome' },
  decreaseHorizontalOffsetText: { text: 'Zmniejsz przesunięcie poziome' },
  increaseVerticalOffsetText: { text: 'Zwiększ przesunięcie pionowe' },
  decreaseVerticalOffsetText: { text: 'Zmniejsz przesunięcie pionowe' },
  cleanAccidText: { text: 'Sprawdzić @accid.ges' },
  meterConformanceText: { text: 'Sprawdzić @metcon' },
  checkLinkedElementsText: { text: 'Sprawdź powiązane elementy' },
  renumberMeasuresTestText: { text: 'Numeruj taktowania (test)' },
  renumberMeasuresExecText: { text: 'Numeruj taktowania (wykonaj)' },
  convertAttributesToElementsText: {
    text: 'Konwertuj atrybuty na elementy',
    description:
      'Konwertuje atrybuty, które można wyrazić również jako elementy, na te elementy, np. @accid, @artic, @syl, @fermata, @tie, @slur, @gliss w nutach i akordach lub atrybuty klucza, tonacji i metrum w staffDef i scoreDef.',
  },
  convertAttributesToElementsSummary: { text: 'Atrybuty przekonwertowane na {list}.' },
  convertAttributesToElementsNone: { text: 'Nie znaleziono atrybutów, które można przekonwertować na elementy.' },
  convertAttributesToElementsProblems: { text: 'Nie udało się przekonwertować {count} atrybutów.' },
  // CHECKER PANEL
  meiToolboxTabCheck: {
    text: 'Sprawdź',
    description:
      'Sprawdza w kodowaniu znaki chromatyczne brzmieniowe (@accid.ges), długości taktów (@metcon) oraz powiązania między elementami (@startid, @endid, @plist, …). Wyświetla każdy znaleziony problem, w miarę możliwości z poprawką.',
  },
  meiToolboxTabConvert: {
    text: 'Konwertuj',
    description:
      'Zamienia wybrane atrybuty na równoważne elementy (np. @accid na <accid>) lub elementy z powrotem na atrybuty, jeśli nie powoduje to utraty informacji.',
  },
  meiToolboxTabRenumber: {
    text: 'Przenumeruj',
    description:
      'Numeruje takty (@n) kolejno od nowa, z konfigurowalnymi przyrostkami dla taktów kontynuujących poprzedni takt oraz dla taktów w woltach.',
  },
  meiToolboxCheckButton: { text: 'Sprawdź' },
  meiToolboxTestButton: { text: 'Testuj', description: 'Wyświetl, co zostałoby zmienione, bez zmiany kodowania' },
  meiToolboxRenumberButton: { text: 'Przenumeruj' },
  meiToolboxAttrToElButton: { text: 'Atrybuty → elementy' },
  meiToolboxElToAttrButton: { text: 'Elementy → atrybuty', description: 'Konwertuje elementy na atrybuty, gdy nie tracona jest żadna informacja; pozostałe elementy są zachowywane i wyświetlane.' },
  meiToolboxAll: { text: 'wszystkie' },
  meiToolboxNone: { text: 'żadne' },
  meiToolboxFilter: { text: 'Filtruj wyniki' },
  meiToolboxRunAgain: { text: 'Uruchom ponownie' },
  meiToolboxHideOptions: { text: 'Ukryj opcje' },
  meiToolboxOutdated: { text: '(kodowanie zmieniło się od tego czasu, wyniki mogą być nieaktualne)' },
  meiToolboxNoResults: { text: 'Brak wyników. Wybierz opcje i uruchom.' },
  meiToolboxGroupsSelected: { text: '{n} z {total} grup atrybutów' },
  meiToolboxCheckAccidGes: { text: 'Znaki chromatyczne (@accid.ges)' },
  meiToolboxCheckMetcon: { text: 'Długości taktów (@metcon)' },
  meiToolboxCheckLinked: { text: 'Powiązane elementy (@startid, @endid, @plist, …)' },
  meiToolboxClose: { text: 'Zamknij przybornik MEI' },
  meiToolboxMoreTabs: { text: 'Więcej kart' },
  meiToolboxTabValidate: {
    text: 'Waliduj',
    description:
      'Waliduje kodowanie w dwóch krokach: względem jego schematu (RelaxNG), który określa dozwolone elementy i atrybuty, oraz względem reguł Schematron osadzonych w schemacie, które stawiają dalsze warunki (na przykład, że łuk legato musi mieć koniec). Komunikaty są zaznaczane w edytorze; kliknij komunikat, aby przejść do jego wiersza. Ikona stanu walidacji w rogu edytora pokazuje wynik i otwiera tę kartę.',
  },
  meiToolboxValidateButton: {
    text: 'Waliduj',
    description:
      'Waliduje kodowanie teraz, zgodnie z opcjami poniżej. Niepotrzebne, gdy automatyczna walidacja jest włączona.',
  },
  meiToolboxValidateLine: { text: 'Wiersz' },
  meiToolboxValidateNothing: { text: 'Walidacja wyłączona' },
  meiToolboxValidateAutomatic: { text: 'automatycznie' },
  meiToolboxValidateOnDemand: { text: 'na żądanie' },
  meiToolboxTabIds: {
    text: 'Id',
    description:
      'Dodaje xml:id elementom, które go nie mają, nadaje każdemu elementowi nowy lub je usuwa, z wyjątkiem tych, do których istnieją odwołania. Odwołania w kodowaniu są aktualizowane.',
  },
  meiToolboxTabFacsimile: {
    text: 'Faksymile',
    description:
      'Łączy kodowanie z obrazami stron: importuje faksymile z innego pliku lub dodaje brakujące surfaces, po jednym na każdy podział strony.',
  },
  meiToolboxTabReformat: {
    text: 'Formatuj',
    description:
      'Zapisuje całe kodowanie od nowa, za pomocą Verovio lub parsera XML, i ustala kolejność atrybutów, której mei-friend używa przy zapisywaniu elementów.',
  },
  meiToolboxTabTranspose: {
    text: 'Transponuj',
    description:
      'Transponuje notację do innej tonacji lub o interwał. Transponowana jest tylko notacja; kodowanie pozostaje bez zmian.',
  },
  meiToolboxIdsAdd: { text: 'Dodaj xml:id (do elementów bez niego)' },
  meiToolboxIdsChange: {
    text: 'Zmień xml:id (nowy dla każdego elementu)',
    description: 'Przypisuje nowy xml:id każdemu elementowi. Odwołania wewnątrz tego kodowania są aktualizowane, ale odnośniki z innych plików, adnotacji, narzędzi faksymile lub adresów URL wskazujące na stare xml:id przestaną działać.',
  },
  meiToolboxIdsRemove: { text: 'Usuń xml:id (poza tymi, do których są odwołania)' },
  meiToolboxIdsButton: { text: 'Zastosuj' },
  meiToolboxIdsAdded: { text: 'dodano {n}' },
  meiToolboxIdsChanged: { text: 'zmieniono {n}' },
  meiToolboxIdsRemoved: { text: 'usunięto {n}' },
  meiToolboxIdsKept: { text: 'zachowano {n}' },
  meiToolboxIdsReferences: { text: 'zaktualizowano {n} odwołań' },
  meiToolboxIdsKeptReason: { text: 'jest celem odwołania w kodowaniu' },
  meiToolboxIdsNothing: { text: 'Nie ma nic do zrobienia: nie dodano, nie zmieniono ani nie usunięto żadnego xml:id.' },
  meiToolboxIdsCancelled: { text: 'Anulowano, kodowanie pozostało bez zmian.' },
  meiToolboxFacsimileInfo: {
    text: 'Powiąż kodowanie z obrazami stron: zaimportuj faksymile z innego pliku albo dodaj brakujące jeszcze powierzchnie, po jednej na każdy podział strony.',
  },
  meiToolboxFacsimileIngest: { text: 'Zaimportuj faksymile…' },
  meiToolboxFacsimileAddMissing: {
    text: 'Dodaj brakujące powierzchnie',
    description: 'Dodaje to, czego brakuje: faksymile, jeśli go nie ma, powierzchnię z zastępczym elementem graphic dla każdej strony, która jeszcze jej nie ma, oraz pb@facs wskazujący na nią. Strony są dopasowywane do już istniejących powierzchni, które pozostają bez zmian.',
  },
  meiToolboxFacsimileAdded: { text: 'Dodane powierzchnie: {n}' },
  meiToolboxFacsimileLinked: { text: 'Strony powiązane z istniejącą już powierzchnią: {n}' },
  meiToolboxFacsimileCreated: { text: 'Dodano faksymile.' },
  meiToolboxFacsimileUpToDate: { text: 'Każda strona ma już swoją powierzchnię; nic nie dodano.' },
  meiToolboxFacsimileZones: { text: 'stref: {n}' },
  meiToolboxFacsimileSummary: { text: 'powierzchni: {surfaces}, stref: {zones}' },
  meiToolboxFacsimileNone: { text: 'To kodowanie nie zawiera faksymile.' },
  meiToolboxReformatVerovio: {
    text: 'Przez Verovio',
    description: 'Pozwala programowi Verovio zapisać kodowanie na nowo z własnej reprezentacji.',
  },
  meiToolboxReformatVerovioNote: {
    text: 'Verovio zapisuje kodowanie z własnej reprezentacji, we własnym formatowaniu i kolejności atrybutów.',
  },
  meiToolboxReformatXml: {
    text: 'Przez parser XML',
    description: 'Formatuje kodowanie na nowo przez parser XML: treść pozostaje bez zmian, zmieniają się tylko formatowanie i kolejność atrybutów. To samo co Kod → Formatuj przez parser XML.',
  },
  meiToolboxReformatUnchanged: { text: 'Kodowanie pozostało bez zmian.' },
  meiToolboxReformatDone: { text: 'wierszy: {lines}' },
  meiToolboxAttributeOrder: {
    text: 'Kolejność atrybutów',
    description: 'Kolejność, w jakiej zapisywane są atrybuty za każdym razem, gdy mei-friend zapisuje element.',
    labels: ['jak w kodowaniu', 'alfabetycznie', 'najpierw xml:id, potem alfabetycznie', 'własna…'],
  },
  meiToolboxAttributeOrderPattern: {
    text: 'Wzorzec kolejności',
    description: 'Nazwy atrybutów rozdzielone spacjami lub przecinkami, w żądanej kolejności, np. „xml:id n label *”. Nazwa zakończona znakiem * pasuje do wszystkich atrybutów z tym przedrostkiem (clef.*). Pojedyncza * oznacza wszystkie niewymienione atrybuty w kolejności alfabetycznej; bez niej zachowują swoją kolejność na końcu. Deklaracje przestrzeni nazw są zawsze pierwsze.',
  },

  // MEI TOOLBOX: Transpose tab
  meiToolboxTransposeInfo: {
    text: 'Transponuje tylko notację; kodowanie pozostaje bez zmian, poza adnotacją poniżej. Aby transponować także kodowanie, transponuj tutaj, a następnie zapisz je na nowo przez „Przez Verovio” w zakładce Formatuj.',
  },
  meiToolboxTransposeReset: {
    text: 'Resetuj',
    description: 'Usuwa transpozycję, tak że notacja znów pojawia się w zakodowanej wysokości.',
  },
  meiToolboxTransposeDone: { text: 'Notacja została transponowana ({what}).' },
  meiToolboxTransposeRemoved: { text: 'Transpozycja została usunięta.' },
  meiToolboxTransposeNone: { text: 'Nie ma nic do zrobienia: żadna transpozycja nie jest zastosowana.' },
  meiToolboxTransposeAddDirective: {
    text: 'Dodaj adnotację o transpozycji',
    description:
      'Wpisuje do pgHead partytury wiersz podający tonację transpozycji oraz tonację kodowania. Przy resetowaniu transpozycji zostaje usunięty.',
  },
  meiToolboxTransposeDirectiveText: { text: 'Transponowano do {new}\nOryginał: {original}' },
  meiToolboxTransposeDirectiveUnknown: { text: 'Transponowano: {what}' },
  meiToolboxTransposeDirectiveAdded: { text: 'Adnotacja o transpozycji została wpisana do pgHead.' },
  meiToolboxTransposeDirectiveRemoved: { text: 'Adnotacja o transpozycji została usunięta z pgHead.' },
  // MEI toolbox: Lyrics tab
  meiToolboxTabLyrics: {
    text: 'Tekst słowny',
    description:
      'Tekst słowny jednej zwrotki na jednej pięciolinii jako zwykły tekst. Pole tekstowe pokazuje tekst słowny od nuty początkowej; edytuj go, wpisz lub wklej tam, a „Zastosuj” zapisze go przy nutach.',
  },
  meiToolboxLyricsInfo: {
    text: 'Jedna sylaba na nutę, na przykład: In ei-nem Bäch-lein hel-le, da schoss in fro--her__ Eil. Łącznik łączy sylaby wyrazu, podkreślnik dodaje linię przedłużającą po wyrazie; każdy kolejny łącznik lub podkreślnik przedłuża sylabę o jeszcze jedną nutę, ze spacjami między nimi lub bez. Gwiazdka pozostawia nutę bez sylaby. Sylaby w nawiasach klamrowych zawierają znaczniki lub elizję i pozostają bez zmian.',
  },
  meiToolboxLyricsPlaceholder: { text: 'In ei-nem Bäch-lein hel-le,\nda schoss in fro--her__ Eil\ndie lau-ni-sche Fo-rel-le\nvor-ü-ber__ wie ein Pfeil.' },
  meiToolboxLyricsSetStart: {
    text: 'Zacznij od zaznaczonej nuty',
    description:
      'Przyjmuje nutę, akord lub sylabę zaznaczoną w notacji jako miejsce, w którym zaczyna się tekst, i pokazuje tekst słowny od tego miejsca do końca pięciolinii. Gdy zaznaczono kilka nut jednej pięciolinii, tekst obejmuje odcinek od pierwszej do ostatniej z nich.',
  },
  meiToolboxLyricsNoStart: {
    text: 'Nie ma jeszcze nuty początkowej: zaznacz nutę w notacji, a następnie kliknij „Zacznij od zaznaczonej nuty”.',
  },
  meiToolboxLyricsStartLost: { text: 'Nuty początkowej {id} nie ma już w kodowaniu; ustaw ją ponownie.' },
  meiToolboxLyricsEndLost: {
    text: 'Nuty, na której kończy się odcinek, nie ma już na tej pięciolinii; ustaw nutę początkową ponownie.',
  },
  meiToolboxLyricsMeasure: { text: 't. {n}' },
  meiToolboxLyricsScopeStaff: { text: 'Pięciolinia {n}' },
  meiToolboxLyricsScopeLayer: { text: 'warstwa {n}' },
  meiToolboxLyricsScopeVerse: { text: 'zwrotka {n}' },
  meiToolboxLyricsScopeFrom: { text: 'od {note}' },
  meiToolboxLyricsScopeTo: { text: 'do {note}' },
  meiToolboxLyricsScopeToEnd: { text: 'do końca pięciolinii' },
  meiToolboxLyricsVerse: {
    text: 'Zwrotka',
    description: 'Numer zwrotki, która jest pokazywana i zapisywana.',
  },
  meiToolboxLyricsPerSlur: {
    text: 'Jedna sylaba na łuk legato',
    description:
      'Nuty pod łukiem legato otrzymują wspólnie jedną sylabę, dzięki czemu melizmat oznaczony łukiem nie wymaga podkreślników. Przełączenie tej opcji rozkłada tekst pod nutami na nowo: jeśli sylaby trafiają przez to na inne nuty, „Zastosuj” je zapisze; „Wczytaj ponownie z kodowania” pokazuje tekst słowny tak, jak odczytuje go ta opcja. Sylaby, które w kodowaniu stoją przy nutach pod łukiem legato, są pokazywane w tekście; przy włączonej opcji „Zastosuj” przenosi tekst słowny do układu z jedną sylabą na łuk.',
  },
  meiToolboxLyricsCountText: { text: 'Tekst – sylab: {syllables}, nut: {notes}' },
  meiToolboxLyricsCountNotes: { text: 'kodowanie – nut, które mogą przyjąć sylabę: {notes}' },
  meiToolboxLyricsInSync: { text: 'zgodny z kodowaniem' },
  meiToolboxLyricsNotApplied: { text: 'niezastosowane zmiany: {n}' },
  meiToolboxLyricsNotAppliedOne: { text: '1 niezastosowana zmiana' },
  meiToolboxLyricsNotWritten: { text: 'jeszcze nie w kodowaniu: ustaw nutę początkową, a potem zastosuj' },
  meiToolboxLyricsTabDirty: { text: 'Tekst na tej karcie zawiera zmiany, których nie zastosowano w kodowaniu.' },
  meiToolboxLyricsApplyButton: {
    text: 'Zastosuj',
    description:
      'Zapisuje tekst przy nutach, począwszy od nuty początkowej, w jednym kroku, który można cofnąć. Tekst jest wszystkim, co znajduje się na jego odcinku: nuty, które pozostawia bez sylaby, tracą swoją.',
  },
  meiToolboxLyricsReload: {
    text: 'Wczytaj ponownie z kodowania',
    description: 'Odrzuca zmiany w polu tekstowym i pokazuje tekst słowny w postaci zapisanej w kodowaniu.',
  },
  meiToolboxLyricsHyphenate: {
    text: 'Podziel na sylaby',
    description:
      'Wstawia łączniki między sylaby wyrazów, według reguł dzielenia wyrazów wybranego języka: w zaznaczonym tekście albo w całym tekście. Wyrazy, które mają już łącznik, pozostają bez zmian, więc ponowne użycie zachowuje wprowadzone poprawki. Zmienia się tylko tekst; „Zastosuj” zapisuje go przy nutach. Sprawdź wynik: reguły powstały z myślą o tekście drukowanym i czasem pomijają sylabę.',
  },
  meiToolboxLyricsLanguage: {
    labels: ['Język…', 'Wykryj język', 'Angielski', 'Francuski', 'Niemiecki', 'Włoski', 'Łaciński'],
  },
  meiToolboxLyricsLanguageInfo: {
    text: 'Język, według którego reguł dzielone są wyrazy. Jest ustawiany na podstawie xml:lang, jeśli kodowanie podaje go przy tekście słownym; w przeciwnym razie jest to język wybrany ostatnio. „Wykryj język” rozpoznaje język po krótkich wyrazach tekstu i potrzebuje do tego jednego lub dwóch wierszy; jeśli nie znajdzie żadnego albo znajdzie niewłaściwy, wybierz język samodzielnie.',
  },
  meiToolboxLyricsLanguageDetected: { text: 'Wykryto: {language}' },
  meiToolboxLyricsHyphenated: { text: 'podzielone wyrazy: {n}' },
  meiToolboxLyricsHyphenatedOne: { text: '1 wyraz podzielony' },
  meiToolboxLyricsHyphenatedNone: { text: 'nie podzielono żadnego wyrazu' },
  meiToolboxLyricsHyphenatedKept: { text: 'już podzielone: {n}' },
  meiToolboxLyricsHyphenateFailed: { text: 'Nie udało się wczytać reguł dzielenia wyrazów dla języka: {language}.' },
  meiToolboxLyricsApplied: { text: 'zastosowano' },
  meiToolboxLyricsUnderneath: {
    text: 'Tekst słowny w kodowaniu zmienił się od czasu edycji pola tekstowego; „Zastosuj” nadpisałoby go zgodnie z listą.',
  },
  meiToolboxLyricsReadProtected: {
    text: 'Sylaby zapisane w nawiasach klamrowych: {n}. Zawierają znaczniki lub elizję, nie można ich tu edytować i muszą pozostać przy swoich nutach.',
  },
  meiToolboxLyricsNothing: {
    text: 'Tekst słowny powyżej jest obecnie zgodny z tekstem w kodowaniu. Jeśli go zmienisz, skutki dla kodowania pojawią się tutaj.',
  },
  meiToolboxLyricsMore: { text: '… i jeszcze {n}' },
  meiToolboxLyricsSummary: { text: 'Sylaby ({syllables})' },
  meiToolboxLyricsUnchanged: { text: 'bez zmian {n}' },
  meiToolboxLyricsAdded: { text: 'dodano {n}' },
  meiToolboxLyricsChanged: { text: 'zmieniono {n}' },
  meiToolboxLyricsRemoved: { text: 'usunięto {n}' },
  meiToolboxLyricsExtenders: { text: 'linie przedłużające: dodano {added}, usunięto {dropped}' },
  meiToolboxLyricsProblemsTest: { text: 'problemy ({n}): „Zastosuj” niczego by nie zapisało' },
  meiToolboxLyricsProblems: { text: 'problemy ({n}): niczego nie zapisano' },
  meiToolboxLyricsLeftOver: { text: 'sylaby bez nuty: {n}' },
  meiToolboxLyricsDropped: { text: 'sylaby pominięte z braku nut: {n}' },
  meiToolboxLyricsSurplus: { text: 'Sylaby bez nuty, które zostałyby pominięte ({n}): {text}' },
  meiToolboxLyricsSurplusDropped: { text: 'Sylaby pominięte z braku nut ({n}): {text}' },
  meiToolboxLyricsProtected: {
    text: 'ma sylabę {syllable}, której nie można tu edytować; tekst musi ją zachować, w nawiasach klamrowych, przy tej nucie.',
  },
  meiToolboxLyricsMisplaced: {
    text: '{syllable} to nie to, co ma ta nuta; sylaby w nawiasach klamrowych nie można tu zmienić ani przenieść.',
  },
  meiToolboxLyricsNoId: {
    text: 'nie ma xml:id, więc nie można tu nic zapisać; najpierw dodaj xml:id na karcie Id.',
  },
  meiToolboxLyricsUnderSlur: {
    text: 'Nuty pod łukiem legato, które mają sylabę: {n}. Gdy opcja „Jedna sylaba na łuk legato” jest włączona, „Zastosuj” rozłoży tekst słowny na nowo, po jednej sylabie na łuk; wyłącz tę opcję, aby pozostawić sylaby tam, gdzie są.',
  },
  meiToolboxLyricsUnderSlurNote: { text: 'pod łukiem legato' },
  meiToolboxLyricsSlurSwitchedOff: {
    text: 'Opcja „Jedna sylaba na łuk legato” jest dla tego kodowania wyłączona, ponieważ zawiera ono sylaby przy nutach pod łukami legato ({n}). Włącz ją, aby rozłożyć tekst słowny na nowo, po jednej sylabie na łuk.',
  },
  meiToolboxLyricsSlursNotRead: {
    text: 'Łuki legato bez nuty początkowej i końcowej (@startid, @endid), których nie odczytano jako melizmatów: {n}.',
  },

  codeCheckerFixShown: { text: 'Popraw {n} wyświetlonych' },
  codeCheckerIgnoreShown: { text: 'Zignoruj {n} wyświetlonych' },
  convertGroupAccid: { text: 'Zapisane znaki chromatyczne (@accid)' },
  convertGroupAccidGes: { text: 'Brzmieniowe znaki chromatyczne (@accid.ges)' },
  convertGroupArtic: { text: 'Artykulacje (@artic, @artic.ges)' },
  convertGroupSyl: { text: 'Tekst (@syl)' },
  convertGroupFermata: { text: 'Fermaty (@fermata)' },
  convertGroupTie: { text: 'Łuki przedłużające (@tie)' },
  convertGroupSlur: { text: 'Łuki legato (@slur)' },
  convertGroupGliss: { text: 'Glissanda (@gliss)' },
  convertGroupDefinitions: { text: 'Klucz, tonacja, metrum, menzura (staffDef, scoreDef)' },
  convertGroupLabels: { text: 'Symbole grup i etykiety (staffGrp, staffDef)' },
  convertAttributesToElementsTestSummary: { text: 'Atrybuty zostałyby przekonwertowane na {list}.' },
  convertElementsToAttributesSummary: { text: 'Elementy przekonwertowane na atrybuty: {list}.' },
  convertElementsToAttributesTestSummary: { text: 'Elementy zostałyby przekonwertowane na atrybuty: {list}.' },
  convertElementsToAttributesProblems: { text: 'Nie udało się przekonwertować {count} elementów.' },
  convertElementsToAttributesNone: { text: 'Nie znaleziono elementów, które można przekonwertować na atrybuty.' },
  elementsToAttributesConfirmation: { text: '<b>Elementy → atrybuty</b>\n\nUwaga: ta operacja może zerwać linki zewnętrzne.\n\n{count} z konwertowanych elementów ma xml:id, który zostanie usunięty razem z elementem. Elementy, do których odwołuje się ten plik, nie są konwertowane.\n\nLinki z innych plików, adnotacje przechowywane poza tym plikiem, narzędzia faksymilowe lub adresy URL wskazujące na te xml:id przestaną działać.' },
  elementsToAttributesProceed: { text: 'Konwertuj' },
  elementsToAttributesCancel: { text: 'Anuluj' },
  convertScopeAll: { text: 'Zakres: całe kodowanie (zaznacz tekst w edytorze, aby ograniczyć konwersję)' },
  convertScopeSelection: { text: 'Zakres: zaznaczenie, wiersze {from}–{to}' },
  convertSelectionSuffix: { text: 'zaznaczenie' },
  renumberMeasuresStartNumber: {
    text: 'Numer początkowy',
    description:
      'Numer pierwszego pełnego taktu; wszystkie kolejne takty są numerowane od niego. Niepełny pierwszy takt (@metcon="false", np. przedtakt) otrzymuje numer o jeden mniejszy, więc przy numerze początkowym 1 otrzymuje 0 (chyba że włączono ‘Kontynuuj przez niedokończone taktowania’).',
  },
  renumberMeasuresRestartAtMdiv: {
    text: 'Zacznij od nowa przy każdym mdiv',
    description:
      'Rozpoczyna numerację od numeru początkowego przy każdym mdiv (części), zamiast liczyć dalej przez całe kodowanie.',
  },
  renumberMeasuresUnchanged: { text: 'bez zmian' },
  renumberMeasuresSummary: { text: '{total} taktów, {changed} przenumerowano.' },
  renumberMeasuresSummaryTest: { text: '{total} taktów, {changed} zostałoby przenumerowanych.' },
  renumberMeasuresNoMeasures: { text: 'Nie znaleziono taktów.' },
  addIdsText: { text: 'Dodaj identyfikatory do MEI' },
  removeIdsText: { text: 'Usuń identyfikatory z MEI' },
  changeIdsText: {
    text: 'Zmień identyfikatory w MEI (zrywa linki zewnętrzne)',
    description:
      'Przypisuje nowy xml:id każdemu elementowi (lub zaznaczonym elementom). Odwołania w tym pliku są aktualizowane, ale linki z innych plików, adnotacji, narzędzi do faksymiliów lub adresów URL wskazujące na stare xml:id przestaną działać.',
  },
  changeIdsConfirmation: {
    text: '<b>Zmień identyfikatory w MEI</b>\n\nUwaga: ta operacja zrywa linki zewnętrzne.\n\nZmienionych zostanie {changed} xml:id, a dodanych {added} nowych xml:id; zaktualizowanych zostanie {references} odwołań w tym pliku.\n\nLinki z innych plików, adnotacji, narzędzi do faksymiliów lub adresów URL wskazujące na stare xml:id przestaną działać.',
  },
  changeIdsProceed: { text: 'Zmień identyfikatory' },
  changeIdsCancel: { text: 'Anuluj' },
  reRenderMeiVerovio: { text: 'Ponownie renderuj za pomocą Verovio' },
  addFacsimile: { text: 'Dodaj element faksymile' },
  ingestFacsimileText: { text: 'Zaimportuj faksymile' },
  ingestFacsimileTitle: { text: 'Importowanie faksymile' },
  ingestFacsimileProgress: { text: '{file}: przetworzono {done} z {total} obszarów.' },
  ingestFacsimileDoneTitle: { text: 'Faksymile zaimportowane' },
  ingestFacsimileStoppedTitle: { text: 'Import faksymile zatrzymany' },
  ingestFacsimileSummary: {
    text: 'Faksymile z {file} z {surfaces} powierzchniami (surface) i {zones} obszarami wstawione przed body; atrybuty @facs dodano do {added} elementów.',
  },
  ingestFacsimileStopped: {
    text: 'Zatrzymano po {done} z {total} obszarów. Dotychczasowe zmiany można cofnąć w jednym kroku.',
  },
  ingestFacsimileProblems: { text: 'Napotkano {count} problemów:' },
  ingestFacsimileNotFound: { text: 'Nie znaleziono {type} z n="{n}".' },
  ingestFacsimileNotUnique: { text: '{type} z n="{n}" nie jest unikalny.' },
  ingestFacsimileNoId: { text: '{type} z n="{n}" nie ma xml:id, @facs nie dodano.' },
  ingestFacsimileNotInEditor: { text: 'Nie znaleziono {type} z n="{n}" w edytorze, @facs nie dodano.' },
  ingestFacsimileNoFacsimile: { text: 'Import faksymile nie powiódł się: nie znaleziono elementu facsimile w {file}.' },
  ingestFacsimileNoBody: { text: 'Import faksymile nie powiódł się: nie znaleziono elementu body w kodowaniu.' },
  ingestFacsimileNoBodyInEditor: {
    text: 'Nie znaleziono elementu body w edytorze, element facsimile nie został wstawiony.',
  },

  // INSERT MENU ITEM // WSTAW ELEMENT MENU
  insertMenuTitle: { text: 'Wstaw' },
  addNoteText: { text: 'Dodaj nutę' },
  convertNoteToRestText: { text: 'Nuta(y) <=> pauza(y)' },
  toggleChordText: { text: 'Nuta(y) <=> akord' },
  addDoubleSharpText: { html: 'Podwójny krzyżyk &#119082;' },
  addSharpText: { html: 'Krzyżyk &#9839;' },
  addNaturalText: { html: 'Kasownik &#9838;' },
  addFlatText: { html: 'Bemol &#9837;' },
  addDoubleFlatText: { html: 'Podwójny bemol &#119083;' },
  addTempoText: { text: 'Tempo' },
  addDirectiveText: { text: 'Dyrektywa' },
  addDynamicsText: { text: 'Dynamika' },
  addLyricsText: { text: 'Tekst słowny' },
  addSlurText: { text: 'Łuk legato' },
  addTieText: { text: 'Łuk przedłużający' },
  addCrescendoHairpinText: { text: 'Crescendo' },
  addDiminuendoHairpinText: { text: 'Diminuendo' },
  addBeamText: { text: 'Belka' },
  addBeamSpanText: { text: 'Rozciągnięcie belki' },
  addArpeggioText: { text: 'Arpeggio' },
  addFermataText: { text: 'Fermata' },
  addGlissandoText: { text: 'Glissando' },
  addPedalDownText: { text: 'Pedal w dół' },
  addPedalUpText: { text: 'Pedal w górę' },
  addTrillText: { text: 'Tryl' },
  addTurnText: { text: 'Obiegnik' },
  addTurnLowerText: { text: 'Obiegnik dolny' },
  addMordentText: { text: 'Mordent' },
  addMordentUpperText: { text: 'Mordent górny' },
  addOctave8AboveText: { text: 'Oktawa (8va) w górę' },
  addOctave15AboveText: { text: 'Oktawa (15va) w górę' },
  addOctave8BelowText: { text: 'Oktawa (8va) w dół' },
  addOctave15BelowText: { text: 'Oktawa (15va) w dół' },
  addGClefChangeBeforeText: { text: 'Zmiana klucza g przed' },
  addGClefChangeAfterText: { text: 'Zmiana klucza g po' },
  addFClefChangeBeforeText: { text: 'Zmiana klucza f przed' },
  addFClefChangeAfterText: { text: 'Zmiana klucza f po' },
  addCClefChangeBeforeText: { text: 'Zmiana klucza c przed' },
  addCClefChangeAfterText: { text: 'Zmiana klucza c po' },
  toggleStaccText: { text: 'Staccato' },
  toggleAccentText: { text: 'Akcent' },
  toggleTenutoText: { text: 'Tenuto' },
  toggleMarcatoText: { text: 'Marcato' },
  toggleStaccissText: { text: 'Staccatissimo' },
  toggleSpiccText: { text: 'Spiccato' },

  // HELP MENU ITEM // POMOC ELEMENT MENU
  helpMenuTitle: { text: 'Pomoc' },
  goToHelpPageText: { text: 'Strony pomocy mei-friend' },
  goToCheatSheet: { text: 'Ściągawka mei-friend' },
  showChangelog: { text: 'Pokaż dziennik zmian mei-friend' },
  goToGuidelines: { text: 'Pokaż Wytyczne MEI' },
  consultGuidelinesForElementText: { text: 'Sprawdź Wytyczne dla bieżącego elementu' },
  provideFeedback: { text: 'Daj opinię' },
  resetDefault: { text: 'Przywróć ustawienia domyślne' },

  // Panel icons // Ikony panelu
  showMidiPlaybackControlBarButton: { description: 'Przełącz pasek kontroli odtwarzania MIDI' },
  showFacsimileButton: { description: 'Przełącz panel faksymile' },
  showAnnotationsButton: { description: 'Przełącz panel adnotacji' },
  showSettingsButton: { description: 'Pokaż panel ustawień' },

  // Footer texts // Teksty stopki
  leftFooter: {
    html:
      'Hostowany przez <a href="https://iwk.mdw.ac.at" target="_blank">IWK</a> ' +
      'na <a href="https://mdw.ac.at" target="_blank">mdw</a>, z ' +
      heart +
      ' z Wiednia. ' +
      '<a href="https://iwk.mdw.ac.at/impressum" target="_blank">Oświadczenie</a>.',
  },
  loadingVerovio: { text: 'Wczytywanie Verovio' },
  verovioLoaded: { text: 'wczytany' },
  convertedToPdf: { text: 'przekonwertowany na PDF' },
  statusBarCompute: { text: 'Oblicz' },
  notationStaleXmlInvalid: { text: 'Renderowanie wstrzymane — oczekiwanie na poprawny XML' },
  notationErrorBadgeLabel: { text: 'Błąd Verovio:' },
  notationErrorBadgeLabelPlural: { text: 'Błędy Verovio:' },
  notationWarningBadgeLabel: { text: 'Ostrzeżenie Verovio:' },
  notationWarningBadgeLabelPlural: { text: 'Ostrzeżenia Verovio:' },
  notationBadgeClickToExpand: { text: 'kliknij, aby rozwinąć' },
  notationBadgeClickToContract: { text: 'kliknij, aby zwinąć' },
  middleFooterPage: { text: 'strona' },
  middleFooterOf: { text: 'z' },
  middleFooterLoaded: { text: 'wczytane' },

  // Control meno // Menu kontrolne
  verovioIcon: {
    description: `Aktywność pracownika mei-friend:
  obrót zgodny z ruchem wskazówek zegara oznacza aktywność Verovio,
  obrót przeciwnie do ruchu wskazówek zegara oznacza aktywność pracownika`,
  },
  decreaseScaleButton: { description: 'Zmniejsz notację' },
  verovioZoom: { description: 'Skaluj rozmiar notacji' },
  increaseScaleButton: { description: 'Zwiększ notację' },
  pagination1: { html: 'Strona&nbsp;' },
  pagination3: { html: '&nbsp;z' },
  sectionSelect: { description: 'Nawiguj po zakodowanej strukturze sekcji/zakończeń' },
  firstPageButton: { description: 'Przejdź do pierwszej strony' },
  previousPageButton: { description: 'Przejdź do poprzedniej strony' },
  paginationLabel: { description: 'Nawigacja strony: kliknij, aby ręcznie wprowadzić numer strony do wyświetlenia' },
  nextPageButton: { description: 'Przejdź do następnej strony' },
  lastPageButton: { description: 'Przejdź do ostatniej strony' },
  flipCheckbox: { description: 'Automatycznie przewijaj stronę do pozycji kursora kodowania' },
  flipButton: { description: 'Ręcznie przewiń stronę do pozycji kursora kodowania' },
  breaksSelect: { description: 'Określ zachowanie podziałów systemów/stron notacji' },
  breaksSelectNone: { text: 'Brak' },
  breaksSelectAuto: { text: 'Automatycznie' },
  breaksSelectMeasure: { text: 'Takt' },
  breaksSelectLine: { text: 'System' },
  breaksSelectEncoded: { text: 'System i strona' },
  breaksSelectSmart: { text: 'Inteligentnie' },
  choiceSelect: { description: 'Wybierz wyświetlaną zawartość dla elementów wyboru' },
  choiceDefault: { text: '(domyślny wybór)' },
  noChoice: { text: '(brak dostępnych opcji)' },
  updateControlsLabel: {
    text: 'Aktualizuj',
    description: 'Zachowanie aktualizacji sterowania notacją po zmianach w kodowaniu',
  },
  liveUpdateCheckbox: { description: 'Automatycznie aktualizuj notację po zmianach w kodowaniu' },
  codeManualUpdateButton: { description: 'Aktualizuj notację ręcznie' },
  engravingFontSelect: { description: 'Wybierz czcionkę grawerowania' },
  textFontSelect: { description: 'Wybierz czcionkę tekstu' },
  backwardsButton: { description: 'Przejdź do lewej w notacji' },
  forwardsButton: { description: 'Przejdź do prawej w notacji' },
  upwardsButton: { description: 'Przejdź do góry w notacji' },
  downwardsButton: { description: 'Przejdź na dół w notacji' },
  speedLabel: {
    text: 'Tryb szybki',
    description:
      'W trybie szybkim do Verovio wysyłana jest tylko bieżąca strona, aby skrócić czas renderowania w przypadku dużych plików',
  },

  // PDF/print preview panel // Panel PDF/Podgląd wydruku
  pdfSaveButton: { text: 'Zapisz PDF', description: 'Zapisz jako PDF' },
  pdfCloseButton: { description: 'Zamknij widok wydruku' },
  pagesLegendLabel: { text: 'Zakres stron', singlePage: 'strona', multiplePages: 'Strony' },
  selectAllPagesLabel: { text: 'Wszystkie' },
  selectCurrentPageLabel: { text: 'Bieżąca strona' },
  selectFromLabel: { text: 'od:' },
  selectToLabel: { text: 'do:' },
  selectPageRangeLabel: { text: 'Zakres stron:' },
  pdfPreviewSpeedModeWarning: {
    text:
      'Tylko bieżąca strona jest renderowana do PDF, ponieważ aktywowany jest tryb szybki. ' +
      'Wyłącz tryb szybki, aby wybrać ze wszystkich stron.',
  },
  pdfPreviewNormalModeTitle: { text: 'Wybierz zakres stron do zapisania w PDF.' },

  // Facsimile panel // Panel faksymile
  facsimileIcon: { description: 'Panel faksymile' },
  facsimileDecreaseZoomButton: { description: 'Zmniejsz obraz notacji' },
  facsimileZoom: { description: 'Dostosuj rozmiar obrazu notacji' },
  facsimileIncreaseZoomButton: { description: 'Zwiększ obraz notacji' },
  facsimileFullPageLabel: { text: 'Pełna strona', description: 'Wyświetl pełną stronę obrazu faksymile' },
  facsimileFullPageCheckbox: { description: 'Wyświetl pełną stronę obrazu faksymile' },
  facsimileShowZonesLabel: { text: 'Pokaż obszary', description: 'Pokaż obszary faksymile' },
  facsimileShowZonesCheckbox: { description: 'Pokaż obszary faksymile' },
  facsimileEditZonesCheckbox: { description: 'Edytuj obszary faksymile' },
  facsimileEditZonesLabel: { text: 'Edytuj obszary', description: 'Edytuj obszary faksymile' },
  facsimileCloseButton: { description: 'Zamknij panel faksymile' },
  facsimileDefaultWarning: { text: 'Brak zawartości faksymile do wyświetlenia.' },
  facsimileNoSurfaceWarning: {
    text: 'Nie znaleziono elementu powierzchni dla tej strony.\n(Może brakować początkowego elementu pb.)',
  },
  facsimileNoZonesFullPageWarning: { text: 'Faksymile bez obszarów widoczne tylko w trybie pełnoekranowym.' },
  facsimileImgeNotLoadedWarning: { text: 'Nie można wczytać obrazu' },

  // Drag'n'drop // Przeciągnij i upuść
  dragOverlayText: { text: 'Przeciągnij swój plik wejściowy tutaj.' },

  // Public repertoire // Repertuar publiczny
  openUrlHeading: { text: 'Otwórz zakodowanie hostowane w sieci za pomocą adresu URL' },
  openUrlInstructions: {
    text:
      'Proszę wybierz spośród repertuaru publicznego lub wprowadź adres URL ' +
      'kodowania muzycznego hostowanego w sieci poniżej. Uwaga: Serwer hosta musi ' +
      'obsługiwać udostępnianie zasobów pomiędzy różnymi domenami (CORS).',
  },
  publicRepertoireSummary: { text: 'Repertuar publiczny' },
  sampleEncodingsComposerLabel: { text: 'Kompozytor:' },
  sampleEncodingsEncodingLabel: { text: 'Kodowanie:' },
  sampleEncodingsOptionLabel: { text: 'Wybierz kodowanie...' },
  openUrlButton: { text: 'Otwórz URL' },
  openUrlCancel: { text: 'Anuluj' },
  proposePublicRepertoire: {
    html:
      'Zapraszamy do zgłaszania propozycji na ' +
      '<a href="https://github.com/mei-friend/mei-friend/issues/new?template=public_repertoire.md" target="_blank" >' +
      'dodanie do repertuaru publicznego' +
      '</a>.',
  },
  openUrlChooseEncodingText: { text: 'Wybierz kodowanie...' },
  openUrlChooseComposerText: { text: 'Wybierz kompozytora...' },
  openUrlOpenEncodingByUrlText: { text: 'Otwórz zakodowanie hostowane w sieci za pomocą adresu URL' },

  // GitHub actions modal // Okno modalne akcji GitHub

  // GitHub actions modal
  githubActionsHeadingText: { text: 'Zażądaj pracy akcji GitHub:' },
  githubActionStatusMsgWaiting: { text: 'Proszę być cierpliwym, GitHub przetwarza twoje zadanie...' },
  githubActionStatusMsgFailure: { text: 'Nie udało się uruchomić zadania - Status GitHub' },
  githubActionsRunCompletedMsg: { text: 'Wykonanie zadania zakończone:' },
  githubActionsRunFailedMsg: { text: 'Nie udało się ukończyć zadania:' },
  githubActionsGitHubStatusLink: { text: 'Status GitHub' },
  githubActionsRunButton: { text: 'Uruchom zadanie' },
  githubActionsSupplyWorkpackageDefinition: { text: 'Podaj definicję pakietu pracy' },
  githubActionsRequiresWorkpackageDefinition: {
    text: 'Ta akcja GitHub wymaga definicji pakietu pracy. Podaj jedną (URL obiektu JSON definicji) w ustawieniach mei-friend.',
  },
  githubActionsRunButtonReload: { text: 'Przeładuj plik MEI' },
  githubActionsCancelButton: { text: 'Anuluj' },
  githubActionsInputSetterFilepath: { text: 'Kopiuj bieżącą ścieżkę pliku do wejścia' },
  githubActionsInputSetterSelection: { text: 'Kopiuj bieżący wybór MEI do wejścia' },
  githubActionsNoSummaryProvided: {
    text: 'Nie podano podsumowania. Zobacz powyższy link do statusu GitHub, aby uzyskać szczegóły.',
  },
  githubActionsWaitingOpenLink: { text: 'Śledź status workflow na GitHub' },
  githubActionsDisabledTooltip: {
    text: 'Otwórz kodowanie z tego repozytorium, aby uruchomić workflowy GitHub Actions.',
  },
  githubActionsDisabledDirtyTooltip: {
    text: 'Zatwierdź lokalne zmiany, aby uruchomić przepływy pracy GitHub Actions.',
  },
  githubActionsWorkpackageConfigInvalidResponse: {
    text: 'Określony plik konfiguracji JSON nie jest zgodny z oczekiwanym schematem. Zapoznaj się z dokumentacją, aby uzyskać szczegóły.',
  },
  titleGithubActions: {
    text: 'Używaj GitHub Actions',
    description: 'Pracuj z GitHub Actions, gdy są dostępne w repozytorium',
  },
  enableGithubActions: {
    text: 'Pokaż dostępne GitHub Actions',
    description: 'Wyświetl dostępne GitHub Actions podczas nawigacji po repozytorium w menu GitHub',
  },
  supplyWorkpackageGithubActionsConfiguration: {
    text: 'Definicja pakietu pracy',
    description: 'Użyj pliku definicji pakietu pracy dla GitHub Actions',
  },

  // Fork modals // Okna modalne fork
  forkRepoGithubText: { text: 'Forkuj Repozytorium Github' },
  forkRepoGithubExplanation: {
    text: 'Łącze, które śledzisz, ' + 'utworzy GitHub fork następującego repozytorium do edycji w mei-friend:',
  },
  forkRepoGithubConfirm: { text: 'Czy to jest OK?' },
  forkRepositoryInstructions: {
    text:
      'Proszę wybierz spośród repertuaru publicznego lub wprowadź ' +
      'nazwę GitHub (użytkownika lub organizacji) oraz nazwę repozytorium Github-hostowanego poniżej. ' +
      'Twoje forkowane repozytorium stanie się dostępne w menu Github.',
  },
  forkRepositoryGithubText: { text: 'Forkuj Repozytorium Github' },
  forkRepertoireSummary: { text: 'Repertuar publiczny' },
  forkRepertoireComposerLabel: { text: 'Kompozytor:' },
  forkRepertoireOrganizationLabel: { text: 'Organizacja:' },
  forkRepertoireOrganizationOption: { text: 'Wybierz Organizację GitHub...' },
  forkRepertoireRepositoryLabel: { text: 'Repozytorium:' },
  forkRepertoireRepositoryOption: { text: 'Wybierz kodowanie...' },
  forkRepositoryInputName: { placeholder: 'Nazwa użytkownika GitHub lub organizacji' },
  forkRepositoryInputRepoOption: { text: 'Wybierz repozytorium' },
  forkRepositoryToSelectorText: { text: 'Forkuj do: ' },
  forkRepositoryButton: { text: 'Forkuj repozytorium' },
  forkRepositoryCancel: { text: 'Anuluj' },
  forkProposePublicRepertoire: {
    html:
      'Zapraszamy do zgłaszania propozycji na ' +
      '<a target="_blank" href="https://github.com/mei-friend/mei-friend/issues/new?template=public_repertoire.md">' +
      'dodanie do repertuaru publicznego' +
      '</a>.',
  },

  // CodeMirror editor // Edytor CodeMirror
  selectTagNameForEnclosure: { text: 'Obejmij nazwą tagu' },
  selectTagNameForEnclosureOkButton: { value: 'OK' },
  selectTagNameForEnclosureCancelButton: { value: 'Anuluj' },

  // Restore Solid session overlay // Nakładka przywracania sesji Solid
  solidExplanation: {
    description:
      'Solid to zdecentralizowana platforma do obsługi połączonych danych społecznościowych. Zaloguj się do Solid, aby tworzyć adnotacje typu stand-off za pomocą połączonych danych (RDF).',
  },
  solidProvider: { description: 'Proszę wybierz dostawcę tożsamości Solid (IdP) lub podaj własny.' },
  solidLoginBtn: { text: 'Zaloguj się' },
  solidOverlayCancel: {
    html: 'Przywracanie sesji Solid - naciśnij klawisz <span>Esc</span> lub kliknij tutaj, aby anulować',
  },
  solidWelcomeMsg: { text: 'Witaj, ' },
  solidLogout: { text: 'Wyloguj się' },
  solidLoggedOutWarning: {
    html: `Wylogowano z integracji mei-friend z Solid, ale przeglądarka jest nadal zalogowana w Solid!
    <a id="solidIdPLogoutLink" target="_blank">Kliknij tutaj, aby wylogować się z Solid</a>.`,
  },

  // Annotation panel // Panel adnotacji
  annotationCloseButtonText: { text: 'Zamknij panel adnotacji' },
  hideAnnotationPanelButton: { description: 'Zamknij panel adnotacji' },
  closeAnnotationPanelButton: { description: 'Zamknij panel adnotacji' },
  markupToolsButton: { description: 'Narzędzia znaczników' },
  annotationToolsButton: { description: 'Narzędzia adnotacji' },
  annotationListButton: { description: 'Lista adnotacji' },
  writeAnnotStandoffText: { text: 'Adnotacja sieci Web' },
  annotationToolDomainSelectorLegend: { text: 'Wybierz miejsce przechowywania adnotacji' },
  annotationToolTargetTypeSelectorLegend: {
    text: 'Rodzaj celu',
    description: 'Wybierz rodzaj celu adnotacji',
  },
  annotationToolTargetTypeElements: {
    description: 'Adnotuj wybrane elementy MEI za pomocą @plist.',
  },
  annotationToolTargetTypeElementsLabel: {
    text: 'Wyliczenie elementów',
    description: 'Adnotuj wybrane elementy MEI za pomocą @plist.',
  },
  annotationToolTargetTypeRange: {
    description: 'Adnotuj zakres wybranych elementów MEI za pomocą @startid i @endid',
  },
  annotationToolTargetTypeRangeLabel: {
    text: 'Zakres elementów',
    description: 'Adnotuj zakres wybranych elementów MEI za pomocą @startid i @endid',
  },
  annotationToolTargetTypeInterval: {
    description: 'Adnotuj przedział czasowy odpowiadający wybranym elementom MEI za pomocą @tstamp i @tstamp2',
  },
  annotationToolTargetTypeIntervalLabel: {
    text: 'Zakres metryczny',
    description: 'Adnotuj przedział czasowy odpowiadający wybranym elementom MEI za pomocą @tstamp i @tstamp2',
  },
  insertInlineAnnotationLegend: { text: 'Wstaw adnotację' },
  insertStandoffAnnotationLegend: { text: 'Wstaw adnotację zewnętrzną (stand-off)' },
  annotationToolsIdentifyTitle: { text: 'Identyfikuj' },
  annotationToolsIdentifySpan: { text: 'Identyfikuj obiekt muzyczny' },
  annotationToolsHighlightTitle: { text: 'Podświetl' },
  annotationToolsHighlightSpan: { text: 'Podświetl' },
  annotationToolsDescribeTitle: { text: 'Opisz' },
  annotationToolsDescribeSpan: { text: 'Opisz' },
  annotationToolsLinkTitle: { text: 'Link' },
  annotationToolsLinkSpan: { text: 'Link' },
  listAnnotations: { text: 'Brak dostępnych adnotacji.' },
  addWebAnnotation: { text: 'Wczytaj adnotację sieci Web' },
  loadWebAnnotationMessage: { text: 'Wprowadź adres URL adnotacji sieci Web lub kontenera adnotacji sieci Web' },
  loadWebAnnotationMessage1: { text: 'Nie udało się wczytać podanego adresu URL' },
  loadWebAnnotationMessage2: { text: 'spróbuj ponownie' },
  noAnnotationsToDisplay: { text: 'Brak dostępnych adnotacji do wyświetlenia' },
  flipPageToAnnotationText: { description: 'Przełącz stronę do tej adnotacji' },
  describeMarkup: { description: 'Opisz ten znacznik' },
  deleteMarkup: { description: 'Usuń ten znacznik' },
  deleteMarkupConfirmation: { text: 'Czy na pewno chcesz usunąć ten znacznik?' },
  deleteAnnotation: { description: 'Usuń tę adnotację' },
  deleteAnnotationConfirmation: { text: 'Czy na pewno chcesz usunąć tę adnotację?' },
  makeStandOffAnnotation: {
    description: 'Status stand-off (RDF)',
    descriptionSolid: 'Zapisz w Solid jako RDF',
    descriptionToLocal: 'Otwórz adnotację stand-off (RDF) w nowej karcie',
  },
  makeInlineAnnotation: {
    description: 'Kliknij, aby dodać adnotację w linii',
    descriptionCopy: 'Skopiuj xml:id <annot> do schowka',
  },
  pageAbbreviation: { text: 'str.' },
  elementsPlural: { text: 'elementy' },
  askForLinkUrl: { text: 'Wprowadź adres URL do linkowania' },
  drawLinkUrl: { text: 'Otwórz w nowej karcie' },
  askForDescription: { text: 'Wprowadź opis tekstowy do zastosowania' },
  maxNumberOfAnnotationAlert: {
    text1: 'Liczba elementów annot przekracza konfigurowalną "Maksymalną liczbę adnotacji"',
    text2: 'Nowe adnotacje nadal mogą być generowane i będą wyświetlane, jeśli jest ustawione "Pokaż adnotacje".',
  },
  annotationsOutsideScoreWarning: {
    text: 'Przepraszamy, aktualnie nie można zapisywać adnotacji umieszczonych poza elementem &lt;score&gt;',
  },
  rangedAnnotationInvalidSelection: {
    text1: 'Nie można zapisać adnotacji, ponieważ co najmniej jeden element zaznaczenia nie ma xml:id.',
    text2: 'Przypisz identyfikatory przez „Manipuluj” -> „Dodaj ID do MEI” i spróbuj ponownie.',
  },
  annotationWithoutIdWarning: {
    text1: 'Nie można zapisać adnotacji, ponieważ punkt kotwiczenia MEI nie zawiera xml:id.',
    text2:
      'Proszę przypisać identyfikatory, wybierając "Manipulate" -> "Rerenderuj MEI (z identyfikatorami)" i spróbuj ponownie.',
  },
  // MENU ZNACZNIKÓW
  respSelect: {
    text: 'Wybierz odpowiedzialność znacznika',
    description: 'Wybierz identyfikator odpowiedzialności',
  },
  selectionSelect: {
    text: 'Domyślne zaznaczenie dla znaczników',
    description:
      'Wybierz, czy nowo utworzony znacznik powinien otaczać wybrane elementy, artykulacje lub znaki przygodne',
    labels: ['Wybrane elementy', 'Artykulacja', 'Przypadkowy'],
    valuesDescriptions: [
      'Dodaj znacznik do wybranych elementów.',
      'Dodaj znacznik do artykulacji w zaznaczeniu.',
      'Dodaj znacznik do przypadkowych elementów w zaznaczeniu.',
    ],
  },
  alternativeEncodingsGrp: {
    text: 'Alternatywne kodowania',
    description: 'Elementy znaczników zawierające wiele wersji.',
  },
  addChoiceText: {
    text: '<choice>',
    description: 'Grupuje wiele alternatywnych kodowań dla tego samego punktu w tekście.',
  },
  choiceSicCorr: {
    description: 'Umieść wybór w znaczniku <sic> i dodaj <corr>.',
  },
  choiceCorrSic: {
    description: 'Umieść wybór w znaczniku <corr> i dodaj <sic>.',
  },
  choiceOrigReg: {
    description: 'Umieść wybór w znaczniku <orig> i dodaj <reg>.',
  },
  choiceRegOrig: {
    description: 'Umieść wybór w znaczniku <reg> i dodaj <orig>.',
  },
  choiceContentTarget: {
    description: 'Najpierw wybierz zawartość dla tego elementu, najeżdżając na <choice>.',
  },
  addSubstText: {
    text: '<subst>',
    description:
      '(zastąpienie) - Grupuje elementy transkrypcyjne, gdy kombinacja ma być traktowana jako pojedyncza interwencja w tekście.',
  },
  substAddDel: {
    description: 'Umieść wybór w znaczniku <add> i dodaj <del>.',
  },
  substDelAdd: {
    description: 'Umieść wybór w znaczniku <del> i dodaj <add>.',
  },
  substContentTarget: {
    description: 'Najpierw wybierz zawartość dla tego elementu, najeżdżając na <subst>.',
  },
  editInterventionsGrp: {
    text: 'Interwencje redakcyjne',
    description: 'Elementy znaczników używane do kodowania interwencji redakcyjnych.',
  },
  addSuppliedText: {
    text: '<supplied>',
    description: 'Zawiera materiał dostarczony przez transkryptora lub redaktora z dowolnego powodu.',
  },
  addUnclearText: {
    text: '<unclear>',
    description:
      'Zawiera materiał, który nie może być transkrybowany z pewnością, ponieważ jest nieczytelny lub niesłyszalny w źródle.',
  },
  addSicText: {
    text: '<sic>',
    description: 'Zawiera materiał, który jest prawdopodobnie niepoprawny lub niedokładny.',
  },
  addCorrText: {
    text: '<corr>',
    description: '(poprawka) - Zawiera poprawną formę pozornie błędnego fragmentu.',
  },
  addOrigText: {
    text: '<orig>',
    description:
      '(oryginalny) - Zawiera materiał oznaczony jako zgodny z oryginałem, a nie jako znormalizowany lub poprawiony.',
  },
  addRegText: {
    text: '<reg>',
    description: '(normalizacja) - Zawiera materiał, który został znormalizowany lub zharmonizowany w pewnym sensie.',
  },
  descMarkupGrp: {
    text: 'Opisowy znacznik',
    description: 'Elementy znaczników używane do kodowania interwencji w materiał źródłowy.',
  },
  addAddText: { text: '<add>', description: '(dodanie) - Oznacza dodatek do tekstu.' },
  addDelText: {
    text: '<del>',
    description:
      '(usunięcie) - Zawiera informacje usunięte, oznaczone jako usunięte lub w inny sposób wskazane jako zbędne lub fałszywe w tekście źródłowym przez autora, skrybę, adnotatora lub poprawiacza.',
  },
  missingParentIdWarning: {
    text: 'Działanie jest możliwe tylko wtedy, gdy element nadrzędny ma xml:id. Najpierw dodaj xml:id do dokumentu.',
  },
  handleMissingParentIdAbort: {
    text: 'Anuluj',
  },
  handleMissingParentIdProceed: {
    text: 'Dodaj ID do MEI',
  },

  // MIDI // MIDI
  midiSpeedmodeIndicator: {
    text: 'Tryb szybki',
    description:
      'Tryb szybki jest aktywny; odtwarzanie MIDI odbywa się tylko dla bieżącej strony. Aby odtworzyć całe kodowanie, odznacz to pole.',
  },
  midiExpansionSelectorTitle: {
    text: 'Wybierz element rozszerzenia do odtwarzania MIDI',
  },
  midiExpansionSelectorDisabledTitle: {
    text: 'Wyłączone w trybie szybkim (renderowana jest tylko bieżąca strona).',
  },
  noExpansionOption: {
    text: 'Bez rozszerzenia',
  },
  closeMidiPlaybackControlBarButton: { description: 'Ukryj pasek kontrolny odtwarzania MIDI' },
  // mei-friend SETTINGS MENU
  meiFriendSettingsHeader: {
    text: 'Ustawienia mei-friend',
    description: 'Ustawienia mei-friend',
  },
  mfReset: {
    text: 'Domyślne',
    description: 'Przywróć domyślne ustawienia mei-friend',
  },
  filterSettings: {
    placeholder: 'Filtruj ustawienia',
    description: 'Wpisz tutaj, aby filtrować ustawienia',
  },
  closeSettingsButton: {
    description: 'Zamknij panel ustawień',
  },
  hideSettingsButton: {
    description: 'Zamknij panel ustawień',
  },
  titleGeneral: {
    text: 'Ogólne',
    description: 'Ogólne ustawienia mei-friend',
  },
  selectToolkitVersion: {
    text: 'Wersja Verovio',
    description:
      'Wybierz wersję narzędzia Verovio ' +
      '(* Przełączenie się na starsze wersje przed 3.11.0 ' +
      'może wymagać odświeżenia ze względu na problemy z pamięcią.)',
  },
  toggleSpeedMode: {
    text: 'Tryb szybki',
    description:
      'Przełącz tryb szybki Verovio. ' +
      'W trybie szybkim tylko bieżąca strona ' +
      'jest przesyłana do Verovio, aby skrócić czas renderowania ' +
      'dla dużych plików',
  },
  selectIdStyle: {
    text: 'Styl generowanych xml:id',
    description:
      'Styl nowo generowanych xml:id (istniejące xml:id nie zostaną zmienione) ' +
      'np. oryginalny styl Verovio: "note-0000001318117900", ' +
      'styl bazujący na systemie 36: "nophl5o", ' +
      'styl mei-friend: "note-ophl5o"',
  },
  addApplicationNote: {
    text: 'Wstaw oświadczenie aplikacji',
    description:
      'Wstaw oświadczenie aplikacji do opisu kodowania ' +
      'w nagłówku MEI, identyfikujące nazwę aplikacji, wersję, datę pierwszej ' +
      'i ostatniej edycji',
  },
  selectLanguage: {
    text: 'Język',
    description: 'Wybierz język interfejsu mei-friend.',
  },

  // Drag select
  dragSelection: {
    text: 'Przeciągnij wybór',
    description: 'Wybierz elementy w notacji przeciągając myszką',
  },
  dragSelectNotes: {
    text: 'Wybierz nuty',
    description: 'Wybierz nuty',
  },
  dragSelectRests: {
    text: 'Wybierz pauzy',
    description: 'Wybierz pauzy i powtórzenia (rest, mRest, beatRpt, halfmRpt, mRpt)',
  },
  dragSelectControlElements: {
    text: 'Wybierz elementy umieszczenia ',
    description: 'Wybierz elementy umieszczenia (tj. z atrybutem @placement: ' + att.attPlacement.join(', ') + ')',
  },
  dragSelectSlurs: {
    text: 'Wybierz łuki ',
    description: 'Wybierz łuki (tj. elementy z atrybutem @curvature: ' + att.attCurvature.join(', ') + ')',
  },
  dragSelectMeasures: {
    text: 'Wybierz takty ',
    description: 'Wybierz takty',
  },

  // Control menu
  controlMenuSettings: {
    text: 'Pasek sterowania notacją',
    description: 'Zdefiniuj elementy wyświetlane w menu sterowania notacją powyżej notacji',
  },
  controlMenuFlipToPageControls: {
    text: 'Pokaż przyciski przełączania stron',
    description: 'Pokaż przyciski przełączania stron w menu sterowania notacją',
  },
  controlMenuUpdateNotation: {
    text: 'Pokaż elementy aktualizacji notacji',
    description: 'Pokaż elementy sterowania zachowaniem aktualizacji notacji w menu sterowania notacją',
  },
  controlMenuFontSelector: {
    text: 'Pokaż selektor czcionek notacji',
    description: 'Pokaż selektor czcionek notacji (SMuFL) w menu sterowania notacją',
  },
  controlMenuNavigateArrows: {
    text: 'Pokaż strzałki nawigacji',
    description: 'Pokaż strzałki nawigacji w menu sterowania notacją',
  },
  controlMenuSpeedmodeCheckbox: {
    text: 'Pokaż pole wyboru trybu szybkiego',
    description: 'Pokaż pole wyboru trybu szybkiego w menu sterowania notacją',
  },
  notationControlMenuOverflowIcon: {
    description: 'Pokaż dodatkowe przyciski sterowania',
  },

  facsimileControlMenuOverflowIcon: {
    description: 'Pokaż dodatkowe przyciski sterowania',
  },

  // MIDI Playback
  titleMidiPlayback: {
    text: 'Odtwarzanie MIDI',
    description: 'Ustawienia odtwarzania MIDI',
  },
  showMidiPlaybackContextualBubble: {
    text: 'Pokaż skrót odtwarzania',
    description:
      'Powoduje wyświetlenie skrótu (bąbelka w lewym dolnym rogu; ' +
      'kliknij, aby natychmiast rozpocząć odtwarzanie) po zamknięciu paska sterowania odtwarzaniem MIDI',
  },
  showMidiPlaybackControlBar: {
    text: 'Pokaż pasek sterowania odtwarzaniem MIDI',
    description: 'Pokaż pasek sterowania odtwarzaniem MIDI',
  },
  scrollFollowMidiPlayback: {
    text: 'Śledź odtwarzanie MIDI podczas przewijania',
    description: 'Przewijaj panel notacji, aby śledzić odtwarzanie MIDI na bieżącej stronie',
  },
  pageFollowMidiPlayback: {
    text: 'Śledź odtwarzanie MIDI w stronach',
    description: 'Automatycznie przełączaj strony, aby śledzić odtwarzanie MIDI',
  },
  highlightCurrentlySoundingNotes: {
    text: 'Podświetl aktualnie brzmiące nuty',
    description: 'Podświetl wizualnie aktualnie brzmiące nuty w panelu notacji podczas odtwarzania MIDI',
  },
  selectMidiExpansion: {
    text: 'Expansion odtwarzania',
    description: 'Wybierz element expansion, który ma być używany do odtwarzania MIDI',
  },

  // Transposition
  transposeInterval: {
    text: 'Transponuj o interwał',
    description:
      'Transponuj kodowanie o interwał chromatyczny przy użyciu najczęstszych interwałów (Verovio obsługuje system 40-tonowy)',
    labels: [
      'Czysta unisono',
      'Zwiększona unisono',
      'Zmniejszona sekunda',
      'Mała sekunda',
      'Duża sekunda',
      'Zwiększona sekunda',
      'Zmniejszona tercja',
      'Mała tercja',
      'Duża tercja',
      'Zwiększona tercja',
      'Zmniejszona kwarta',
      'Czysta kwarta',
      'Zwiększona kwarta',
      'Zmniejszona kwinta',
      'Czysta kwinta',
      'Zwiększona kwinta',
      'Zmniejszona seksta',
      'Mała seksta',
      'Duża seksta',
      'Zwiększona seksta',
      'Zmniejszona septyma',
      'Mała septyma',
      'Duża septyma',
      'Zwiększona septyma',
      'Zmniejszona oktawa',
      'Czysta oktawa',
    ],
  },
  transposeKey: {
    text: 'Transponuj do tonacji',
    description: 'Transponuj do tonacji',
    labels: [
      'C# dur / A# moll',
      'F# dur / D# moll',
      'B dur / G# moll',
      'E dur / C# moll',
      'A dur / F# moll',
      'D dur / H moll',
      'G dur / E moll',
      'C dur / A moll',
      'F dur / D moll',
      'Bb dur / G moll',
      'Eb dur / C moll',
      'Ab dur / F moll',
      'Db dur / Bb moll',
      'Gb dur / Eb moll',
      'Cb dur / Ab moll',
    ],
  },
  transposeDirection: {
    text: 'Kierunek transpozycji',
    description: 'Kierunek wysokości transpozycji (w górę/w dół)',
    labels: ['W górę', 'W dół', 'Najbliżej'],
  },
  transposeButton: {
    text: 'Transponuj',
    description: 'Stosuje transpozycję do notacji; kodowanie pozostaje niezmienione.',
  },

  // Renumber measures
  renumberMeasureContinueAcrossIncompleteMeasures: {
    text: 'Kontynuuj przez niedokończone taktowania',
    description: 'Kontynuuj numerację taktów przez niedokończone taktowania (@metcon="false")',
  },
  renumberMeasuresUseSuffixAtMeasures: {
    text: 'Przyrostek w niedokończonych taktach',
    description: 'Użyj przyrostka liczby w niedokończonych taktach (np. 23-cont)',
    labels: ['brak', '-cont'],
  },
  renumberMeasuresContinueAcrossEndings: {
    text: 'Kontynuuj przez zakończenia',
    description: 'Kontynuuj numerację taktów przez zakończenia',
  },
  renumberMeasuresUseSuffixAtEndings: {
    text: 'Przyrostek w zakończeniach',
    description: 'Użyj przyrostka liczby w zakończeniach (np. 23-a)',
  },

  // Annotations
  titleAnnotations: {
    text: 'Adnotacje',
    description: 'Ustawienia adnotacji',
  },
  showAnnotations: {
    text: 'Pokaż adnotacje',
    description: 'Pokaż adnotacje na nutach',
  },
  showAnnotationPanel: {
    text: 'Pokaż panel adnotacji',
    description: 'Pokaż panel adnotacji',
  },
  annotationDisplayLimit: {
    text: 'Maksymalna liczba adnotacji',
    description: 'Maksymalna liczba adnotacji do wyświetlenia (duże liczby mogą spowolnić mei-friend)',
  },

  // Facsimile
  titleFacsimilePanel: {
    text: 'Panel z faksymile',
    description: 'Pokaż obrazy faksymile edycji źródłowej, jeśli dostępne',
  },
  showFacsimilePanel: {
    text: 'Pokaż panel z faksymile',
    description: 'Pokaż obrazy partytury edycji źródłowej dostarczone w elemencie faksymile',
  },
  selectFacsimilePanelOrientation: {
    text: 'Pozycja panelu z faksymile',
    description: 'Wybierz pozycję panelu z faksymile w stosunku do nutacji',
    labels: ['lewo', 'prawo', 'góra', 'dół'],
  },
  facsimileZoomInput: {
    text: 'Zoom obrazu faksymile (%)',
    description: 'Poziom przybliżenia obrazu faksymile (w procentach)',
  },
  showFacsimileFullPage: {
    text: 'Pokaż całą stronę',
    description: 'Pokaż obraz faksymile na całej stronie',
  },
  showFacsimileZones: {
    text: 'Pokaż obszary faksymile',
    description: 'Pokaż ramki ograniczające obszary faksymile',
  },
  editFacsimileZones: {
    text: 'Edytuj obszary faksymile',
    description: 'Edytuj obszary faksymile (połączy ramki ograniczające z obszarami faksymile)',
  },
  showFacsimileTitles: {
    text: 'Pokaż tytuły faksymile',
    description: 'Pokaż tytuły faksymile nad obrazami faksymile',
  },
  titleMeiToolbox: { text: 'Przybornik MEI', description: 'Sprawdzenia i modyfikacje kodowania w panelu obok edytora' },
  showMeiToolbox: {
    text: 'Pokaż przybornik MEI',
    description: 'Pokaż przybornik MEI z kartami Sprawdź, Konwertuj, Przenumeruj, Id, Faksymile i Przebuduj',
  },
  selectMeiToolboxOrientation: {
    text: 'Położenie przybornika MEI',
    description: 'Wybierz położenie przybornika MEI względem edytora',
    labels: ['lewo', 'prawo', 'góra', 'dół'],
  },

  // Supplied element // Element dostarczony
  titleSupplied: {
    text: 'Zarządzaj treścią redakcyjną',
    description: 'Kontroluj obsługę znaczników redakcyjnych',
  },
  showMarkup: {
    text: 'Pokaż elementy znacznika redakcyjnego',
    description: 'Podświetl wszystkie elementy zawarte w elementach znacznika redakcyjnego',
  },
  markupToPDF: {
    text: 'Pokaż znaczniki redakcyjne w PDF',
    description: 'Pokaż elementy znacznika redakcyjnego w pliku PDF',
  },
  alternativeVersionContent: {
    text: 'Wybierz domyślną zawartość dla alternatywnych kodowań',
    description: 'Wybierz, czy nowo utworzone alternatywne kodowania są puste czy kopie oryginalnego odczytu',
    labels: ['puste', 'kopia'],
  },
  suppliedColor: {
    text: 'Wybierz kolor podświetlenia <supplied>',
    description: 'Wybierz kolor podświetlenia <supplied>',
  },
  unclearColor: {
    text: 'Wybierz kolor podświetlenia <unclear>',
    description: 'Wybierz kolor podświetlenia <unclear>',
  },
  sicColor: {
    text: 'Wybierz kolor podświetlenia <sic>',
    description: 'Wybierz kolor podświetlenia <sic>',
  },
  corrColor: {
    text: 'Wybierz kolor podświetlenia <corr>',
    description: 'Wybierz kolor podświetlenia <corr>',
  },
  origColor: {
    text: 'Wybierz kolor podświetlenia <orig>',
    description: 'Wybierz kolor podświetlenia <orig>',
  },
  regColor: {
    text: 'Wybierz kolor podświetlenia <reg>',
    description: 'Wybierz kolor podświetlenia <reg>',
  },
  addColor: {
    text: 'Wybierz kolor podświetlenia <add>',
    description: 'Wybierz kolor podświetlenia <add>',
  },
  delColor: {
    text: 'Wybierz kolor podświetlenia <del>',
    description: 'Wybierz kolor podświetlenia <del>',
  },

  // EDITOR SETTINGS / CODEMIRROR SETTINGS
  editorSettingsHeader: {
    text: 'Ustawienia edytora',
  },
  cmReset: {
    text: 'Domyślne',
    description: 'Przywróć ustawienia domyślne mei-friend',
  },
  titleAppearance: {
    text: 'Wygląd edytora',
    description: 'Kontroluj wygląd edytora',
  },
  zoomFont: {
    text: 'Rozmiar czcionki (%)',
    description: 'Zmień rozmiar czcionki edytora (w procentach)',
  },
  theme: {
    text: 'Motyw',
    description: 'Wybierz motyw edytora',
  },
  matchTheme: {
    text: 'Notacja zgodna z motywem',
    description: 'Dopasuj notację do kolorowego motywu edytora',
  },
  tabSize: {
    text: 'Rozmiar wcięcia',
    description: 'Liczba znaków spacji dla każdego poziomu wcięcia',
  },
  lineWrapping: {
    text: 'Zawijanie wierszy',
    description: 'Czy wiersze mają być zawijane na końcu panelu',
  },
  lineNumbers: {
    text: 'Numery wierszy',
    description: 'Pokaż numery wierszy',
  },
  firstLineNumber: {
    text: 'Numer pierwszego wiersza',
    description: 'Ustaw numer pierwszego wiersza',
  },
  foldGutter: {
    text: 'Złożenie kodu',
    description: 'Włącz składanie kodu za pomocą wskaźników złożenia',
  },
  titleEditorOptions: {
    text: 'Zachowanie edytora',
    description: 'Kontroluj zachowanie edytora',
  },
  autoValidate: {
    text: 'Automatyczna walidacja',
    description:
      'Automatycznie waliduj kodowanie po każdej edycji. Gdy wyłączone, waliduj przyciskiem Waliduj w przyborniku MEI lub klikając ikonę stanu walidacji.',
  },
  schemaValidate: {
    text: 'Walidacja schematu',
    description:
      'Waliduj kodowanie względem jego schematu RelaxNG: elementy, atrybuty i wartości, tak jak określa je schemat wskazany w kodowaniu (xml-model) lub jego wersja MEI',
  },
  schematronValidate: {
    text: 'Walidacja Schematron',
    description:
      'Po walidacji schematu waliduj również względem reguł Schematron osadzonych w schemacie. Rozpoczyna się, gdy edytor pozostaje bezczynny przez dwie sekundy, i zaczyna od nowa po każdej zmianie; wolna przy dużych kodowaniach. Domyślnie włączona dla schematów MEI 4.0.1, 5.0 i 5.1; dla innych schematów trwa kilka sekund dłużej.',
  },
  validatorEngine: {
    text: 'Walidator schematu',
    description:
      'Biblioteka używana do walidacji kodowania względem jego schematu RelaxNG: ' +
      'libxml2 (kompilacja WebAssembly dostarczana przez Verovio) lub ' +
      'salve (JavaScript), która podaje jeden komunikat na błąd i wskazuje dany element oraz atrybut',
  },
  autoCloseBrackets: {
    text: 'Automatyczne zamykanie nawiasów',
    description: 'Automatycznie zamykaj nawiasy po wprowadzeniu',
  },
  autoCloseTags: {
    text: 'Automatyczne zamykanie tagów',
    description: 'Automatycznie zamykaj tagi po wprowadzeniu',
    type: 'bool',
  },
  matchTags: {
    text: 'Zaznacz pasujące tagi',
    description: 'Podświetl dopasowane tagi wokół kursora edytora',
  },
  showLinkedElements: {
    text: 'Pokaż powiązane elementy',
    description: 'Podświetl elementy wskazywane przez wybrany element (np. startid/endid/plist) w edytorze i w notacji',
  },
  showTrailingSpace: {
    text: 'Podświetlanie zbędnych spacji',
    description: 'Podświetl zbędne spacje na końcu linii',
  },
  keyMap: {
    text: 'Mapa klawiszy',
    description: 'Wybierz mapę klawiszy',
  },

  // Verovio settings
  verovioSettingsHeader: {
    text: 'Ustawienia Verovio',
  },
  vrvReset: {
    text: 'Domyślne',
    description: 'Przywróć Verovio do domyślnych ustawień mei-friend',
  },
  safariAutoValidateWarning: {
    text:
      'W Safari mei-friend musi walidować w samym oknie przeglądarki, ' +
      'ponieważ walidacja nie działa tam w workerze. Przy włączonej automatycznej ' +
      'walidacji interfejs zatrzymuje się więc na chwilę po każdej zmianie, tym dłużej, ' +
      'im większe jest kodowanie. Wyłącz ją, aby walidować na żądanie, ' +
      'klikając ikonę stanu walidacji.',
  },

  // main.js alert messages
  githubLoggedOutWarning: {
    text: `Wylogowałeś się z integracji GitHub mei-friend, ale twoja przeglądarka wciąż jest zalogowana do GitHub!
      <a href="https://github.com/logout" target="_blank">Kliknij tutaj, aby się wylogować z GitHub</a>.`,
  },
  generateUrlError: {
    text: 'Nie można wygenerować URL dla lokalnego pliku ',
  },
  generateUrlSuccess: {
    text: 'URL został skopiowany do schowka pomyślnie',
  },
  generateUrlNotCopied: {
    text: 'URL nie został skopiowany do schowka, proszę spróbować ponownie!',
  },
  errorCode: { text: 'Kod błędu' },
  submitBugReport: { text: 'Prześlij raport o błędzie' },
  loadingSchema: { text: 'Wczytywanie schematu' },
  schemaLoaded: { text: 'Schemat wczytany' },
  noSchemaFound: { text: 'Nie znaleziono informacji o schemacie w MEI.' },
  schemaNotFound: { text: 'Nie znaleziono schematu' },
  errorLoadingSchema: { text: 'Błąd podczas wczytywania schematu' },
  notValidated: { text: 'Nie zwalidowano. Kliknij tutaj, aby zwalidować.' },
  validatingAgainst: { text: 'Walidacja względem' },
  validatedAgainst: { text: 'Zwalidowano względem' },
  validationMessages: { text: 'wiadomości walidacji' },
  schemaValidation: { text: 'Walidacja schematu' },
  schematronValidation: { text: 'Walidacja Schematron' },
  schematronValidationRunning: { text: 'w toku…' },
  validationSwitchedOff: { text: 'wyłączona' },
  schematronValidationNoRules: { text: 'brak reguł Schematron w schemacie' },
  validationComplete: { text: 'Walidacja zakończona' },
  validationFailed: { text: 'Walidacja nie powiodła się' },
  noErrors: { text: 'brak błędów' },
  errorsFound: { text: 'znaleziono błędy' }, // znaleziono 5 błędów

  // GitHub-menu.js
  githubRepository: { text: 'Repozytorium' },
  githubBranch: { text: 'Gałąź' },
  githubFilepath: { text: 'Ścieżka' },
  githubCommit: { text: 'Zatwierdź' },
  githubCommitButton: { classes: { commitAsNewFile: { value: 'Zatwierdź jako nowy plik' } }, value: 'Zatwierdź' },
  // Let's Encode! campaign mode (see lib/lets-encode.js)
  splashLetsEncode: {
    html:
      "<p>Przychodzisz z <strong>Let's\u00a0Encode!</strong>, aby pracować nad zadaniem kodowania. mei-friend jest jednym z edytorów, które „Let's\u00a0Encode!” oferuje do tej pracy. Używaj przycisku <strong>Zapisz</strong> w menu <strong>Zarządzanie zadaniem</strong> (w lewym górnym rogu), aby na bieżąco zapisywać postępy, a gdy skończysz, wybierz <strong>Zakończ zadanie</strong>, aby wnieść swoją pracę do kampanii.</p>",
  },
  letsEncodeCompleteTaskButton: { text: 'Zakończ zadanie' },
  letsEncodeMenuLabel: { text: 'Zarządzanie zadaniem' },
  letsEncodeLoggedInAs: { text: 'Zalogowano jako' },
  letsEncodeSaveButton: { text: 'Zapisz' },
  letsEncodeSaving: { text: 'Zapisywanie Twojej pracy…' },
  letsEncodeSaveFailed: { text: 'Nie udało się zapisać Twojej pracy.' },
  letsEncodeDismiss: { value: 'Zamknij' },
  letsEncodeLastSave: { text: 'Ostatni zapis:' },
  letsEncodeLastAutosave: { text: 'Zapis automatyczny:' },
  letsEncodeSavedAt: { text: 'Zapisano' },
  letsEncodeExpiresAt: { text: 'Wygasa' },
  letsEncodeTimeRemaining: { text: 'na ukończenie zadania' },
  letsEncodeHoursShort: { text: 'godz.' },
  letsEncodeMinutesShort: { text: 'min' },
  letsEncodeDaysShort: { text: 'd.' },
  letsEncodeAgo: { text: '{n} temu' },
  letsEncodeJustNow: { text: 'przed chwilą' },
  letsEncodeTimeExpired: { text: 'Czas na ukończenie tego zadania minął' },
  letsEncodeAutosaveMinutes: {
    title: 'Częstotliwość automatycznego zapisu (minuty)',
    description:
      'Jak często, w minutach, Twoja praca jest zapisywana automatycznie podczas edycji. Zapis następuje tylko wtedy, gdy wprowadzisz zmiany; 0 wyłącza automatyczny zapis.',
  },
  titleLetsEncode: { title: 'Let\'s\u00a0Encode!', description: "Ustawienia zadania „Let's\u00a0Encode!”, nad którym pracujesz" },
  letsEncodeAbandonTaskButton: { text: 'Porzuć zadanie' },
  letsEncodeKeepWorking: { value: 'Pracuj dalej' },
  letsEncodeCompleteAnyway: { value: 'Mimo to zakończ zadanie' },
  letsEncodeAbandonConfirm: { value: 'Porzuć zadanie' },
  letsEncodeNoChangesPrompt: {
    text:
      'W tym kodowaniu nie wprowadzono żadnych zmian. To też się liczy: zakończenie zadania odnotowuje, że nie wymagało ono zmian. Możesz też pracować dalej.',
  },
  letsEncodeConfirmCompletePrompt: {
    text:
      "Zakończyć to zadanie? Twoja praca zostanie zapisana i przekazana do „Let's\u00a0Encode!”, a zadanie zostanie zamknięte.",
  },
  letsEncodeValidating: { text: 'Trwa sprawdzanie Twojego kodowania…' },
  letsEncodeInvalidPrompt: {
    text: 'Twoje kodowanie nie jest jeszcze poprawnym MEI, a zadanie można ukończyć dopiero wtedy, gdy będzie. Raport walidacji wymienia problemy i miejsca ich występowania. W międzyczasie możesz nadal zapisywać swoją pracę.',
  },
  letsEncodeCannotValidatePrompt: {
    text: 'Twojego kodowania nie można teraz sprawdzić, a zadanie można ukończyć dopiero wtedy, gdy zostanie uznane za poprawne MEI. Zapisz swoją pracę i spróbuj później.',
  },
  letsEncodeAbandonPrompt: {
    text:
      "Porzucić to zadanie? Twoja praca nad nim przepadnie, łącznie z tym, co już zapisano, a „Let's\u00a0Encode!” otrzyma informację, że zadanie nie zostało ukończone.",
  },
  letsEncodeLoading: { text: "Pobieranie zadania z „Let's\u00a0Encode!”…" },
  letsEncodeLogoLinkTitle: {
    text: "Otwórz swoją kampanię „Let's\u00a0Encode!” w nowej karcie (zadanie pozostanie tu otwarte)",
  },
  letsEncodeDragOverlayText: { text: "Podczas zadania „Let's\u00a0Encode!” nie można otwierać innych plików." },
  letsEncodeCommitting: { text: 'Kończenie zadania…' },
  letsEncodeCompleted: { text: "Zadanie ukończone — powrót do „Let's\u00a0Encode!”…" },
  letsEncodeCommitFailed: { text: 'Nie udało się zakończyć zadania.' },
  letsEncodeRetryButton: { value: 'Spróbuj ponownie' },
  letsEncodeAbandonButton: { value: "Wróć do „Let's\u00a0Encode!”" },
  letsEncodeNoCampaignError: {
    text:
      "Ten link „Let's\u00a0Encode!” jest niekompletny: nie wskazuje żadnej kampanii, więc nie ma dokąd zgłosić wyniku. Wróć do „Let's\u00a0Encode!” i otwórz zadanie ponownie.",
  },
  letsEncodeMissingParameterError: { text: "W przekazaniu z „Let's\u00a0Encode!” brakowało wymaganego parametru:" },
  letsEncodeFileError: { text: 'Nie udało się otworzyć przekazanego pliku w GitHubie.' },
  letsEncodeCloneError: { text: 'Nie udało się wczytać zadania z GitHuba.' },
  letsEncodeRemoteChangedError: {
    text: 'Plik został zmieniony w GitHubie podczas Twojej pracy, więc nie udało się jej zapisać.',
  },
  commitLog: { text: 'Dziennik zatwierdzeń' },
  githubDate: { text: 'Data' },
  githubAuthor: { text: 'Autor' },
  githubMessage: { text: 'Wiadomość' },
  none: { text: 'Brak' },
  commitFileNameText: { text: 'Nazwa pliku' },
  cloneError: { text: 'Błąd podczas klonowania repozytorium. ' },
  repoTooLargeError: { text: 'Repozytorium jest zbyt duże, aby je sklonować: ' },
  repoSizeWarning: {
    text: 'Aby otworzyć żądany plik z GitHuba, mei-friend musi sklonować to dość duże repozytorium. Czy na pewno chcesz kontynuować? Ilość danych do pobrania: ',
  },
  repoSizeWarningCancel: {
    text: 'Anuluj',
  },
  repoSizeWarningProceed: {
    text: 'Kontynuuj',
  },
  forkRepository: { text: 'Rozgałęź repozytorium' },
  forkError: { text: 'Przepraszamy, nie można rozgałęzić repozytorium' },
  forkBranchMissingError: {
    text: 'Przepraszamy, Twój istniejący fork nie zawiera żądanej gałęzi i nie udało się jej tam utworzyć. Zaktualizuj lub usuń swój fork i spróbuj ponownie. Gałąź',
  },
  loadingFile: { text: 'Wczytywanie pliku' },
  loadFileError: { text: 'Przepraszamy, nie udało się odczytać pliku z repozytorium' },
  loadingFromGithub: { text: 'Wczytywanie z GitHub' },
  logOut: { text: 'Wyloguj się' },
  githubLogout: { text: 'Wyloguj się' },
  selectRepository: { text: 'Wybierz repozytorium' },
  selectBranch: { text: 'Wybierz gałąź' },
  commitMessageInput: { placeholder: 'Zaktualizowane za pomocą mei-friend online' },
  reportIssueWithEncoding: { value: 'Zgłoś problem z kodowaniem' },
  clickToOpenInMeiFriend: { text: 'Kliknij, aby otworzyć w mei-friend' },
  repoAccessError: {
    text: 'Przepraszamy, nie można uzyskać dostępu do repozytoriów podanego użytkownika lub organizacji',
  },
  allComposers: { text: 'Wszyscy kompozytorzy' }, // fork-repository.js

  // Utils renumber measures
  renumberMeasuresModalText: { text: 'Numeruj takty' },

  // Code checker panel (accid.ges)
  accidGesCodeCheckerTitle: {
    text: 'Sprawdź atrybuty @accid.ges (w stosunku do znaku klucza, akcydenckie na takt oraz wiązania).',
  },
  metConCodeCheckerTitle: {
    text: 'Sprawdzanie zgodności z metrum (co najmniej jedna warstwa na pięciolinii ma liczbę miar podaną w oznaczeniu metrum).',
  },
  codeCheckerFix: { text: 'Popraw' },
  codeCheckerFixAll: { text: 'Popraw wszystko' },
  codeCheckerIgnore: { text: 'Ignoruj' },
  codeCheckerIgnoreAll: { text: 'Zignoruj wszystko' },
  codeCheckerStop: { text: 'Zatrzymaj' },
  codeCheckerStopped: { text: 'Sprawdzanie zatrzymane.' },
  codeCheckerCheckingCode: { text: 'Sprawdzanie kodu...' },
  codeCheckerNoAccidMessagesFound: { text: 'Wszystkie atrybuty accid.ges wydają się poprawne.' },
  codeCheckerMeterConformanceMessage: { text: 'Wszystkie takty są zgodne ze swoim metrum.' },
  codeCheckerMeasure: { text: 'Takt' },
  codeCheckerStaff: { text: 'Pięciolinia' },
  codeCheckerNote: { text: 'Nutę' },
  codeCheckerHasBoth: { text: 'ma oba' },
  codeCheckerHasMultiple: { text: 'ma wiele' },
  codeCheckerKeepOne: { text: 'Zachowaj jeden' },
  codeCheckerAnd: { text: 'i' },
  codeCheckerHasADurationOf: { text: 'ma czas trwania' },
  codeCheckerInsteadOf: { text: 'zamiast' },
  codeCheckerRemove: { text: 'Usuń' },
  codeCheckerFixTo: { text: 'Popraw na' },
  codeCheckerAdd: { text: 'Dodaj' },
  codeCheckerWithContradictingContent: { text: 'z zawartością sprzeczną' },
  codeCheckerWithAgreeingContent: { text: 'o zgodnej treści' },
  codeCheckerTiedNote: { text: 'Połączona nuta' },
  codeCheckerNotSamePitchAs: { text: 'nie tej samej wysokości co' },
  codeCheckerNotSameOctaveAs: { text: 'nie tej samej oktawy co' },
  codeCheckerNotSameAsStartingNote: { text: 'nie ta sama co w nutę początkową' },
  codeCheckerExtra: { text: 'dodatkową' },
  codeCheckerHasExtra: { text: 'ma dodatkowe' },
  codeCheckerLacksAn: { text: 'brakuje' },
  codeCheckerBecauseAlreadyDefined: { text: 'ponieważ zostało to już zdefiniowane wcześniej w takcie' },
  linkedElementsCodeCheckerTitle: {
    text: 'Sprawdzanie powiązanych elementów (odwołania przez startid, endid, plist i inne atrybuty powiązań).',
  },
  codeCheckerNoLinkedElementsIssues: {
    text: 'Wszystkie odwołania do powiązanych elementów odnaleziono w kodowaniu.',
  },
  codeCheckerLinkedElementNotFound: { text: '— nie znaleziono celu w kodowaniu' },
  codeCheckerLinkingAttrEmpty: { text: '— atrybut powiązania nie ma wartości' },
  codeCheckerPlistMultipleBlanks: { text: '— zawiera wielokrotne lub zbędne spacje między pozycjami' },

  // Lyrics entry in the notation
  lyricsEntryNoNote: { text: 'Zaznacz nutę, akord lub sylabę, aby wprowadzić tekst słowny.' },
  lyricsEntryMarkup: { text: 'Ta sylaba zawiera znaczniki; edytuj ją w kodowaniu.' },
  lyricsEntrySeveralSyllables: {
    text: 'Ta nuta ma kilka sylab w jednej zwrotce; edytuj je w kodowaniu.',
  },
  lyricsEntryEndOfLine: { text: 'Osiągnięto ostatnią nutę; pozostałe wklejone sylaby: {n}.' },
  lyricsEntryNotWritten: { text: 'Nie udało się zapisać sylaby w kodowaniu.' },
  lyricsEntryNotShown: {
    text: 'Wprowadzanie tekstu słownego zakończono, ponieważ jego nuty nie można było pokazać w notacji.',
  },
  lyricsEntryPull: {
    text: 'Przyciągnij: kliknij lub przeciągnij, aby przenieść tę sylabę i następne na wcześniejszą nutę',
  },
  lyricsEntryPush: {
    text: 'Odsuń: kliknij lub przeciągnij, aby przenieść tę sylabę i następne na późniejszą nutę',
  },
  lyricsEntryNoPull: {
    text: 'Tekst słowny można przyciągnąć tylko do nuty bez sylaby, która stoi bezpośrednio przed nim.',
  },
  lyricsEntryNoPush: {
    text: 'Tekst słowny można odsunąć tylko tam, gdzie przed najbliższą pauzą następuje nuta bez sylaby.',
  },
  lyricsEntryNothingToMove: { text: 'Nie ma tu sylaby, którą można by odsunąć lub przyciągnąć.' },

  // Warning for missing ids
  missingIdsWarningAlert: {
    text: 'mei-friend nie może przewinąć do wybranych elementów w kodowaniu. Dodaj identyfikatory do kodowania.',
  },
};
