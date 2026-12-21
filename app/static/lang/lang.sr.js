/**
 * Language file for Bosnian-Croatian-Serbian (cyrillic script).
 */

import * as att from '../lib/attribute-classes.js';
import { heart } from '../css/icons.js';
import { getChangelogUrl, getDocsUrl } from '../lib/utils.js';

export const lang = {
  // Splash screen
  aboutMeiFriend: { text: 'О меи-френд ' },
  showSplashScreen: {
    text: 'Прикажи почетни екран при подизању',
    description: 'Прикажи меи-френд почетни екран при подизању апликације',
  },
  splashUpdateIndicator: {
    html: `
      Следећи текст је ажуриран од последњег пута када сте признали почетни екран. За детаље, молимо вас да <a href="${getChangelogUrl()}" target="_blank">консултујете дневник промена</a>.`,
  },
  splashLastUpdated: { text: 'Текст последњи пут ажуриран: ' },
  splashBody: {
    html: `
    <p>
      mei-friend је уређивач за <a href="https://music-encoding.org" target="_blank">музичке кодове</a>, хостован на
      <a href="https://mdw.ac.at" target="_blank">mdw &ndash; Универзитету музике и извођачких уметности у Бечу</a>. 
      Молимо вас да консултујете нашу <a href="${getDocsUrl()}" target="_blank">обимну документацију</a> за 
      додатне информације.
    </p>
    <p>
      Иако је mei-friend апликација заснована на прегледачу, ваши лични подаци (укључујући кодирање које уређујете и подешавања апликације) се чувају у <a href="https://developer.mozilla.org/en-US/docs/Web/API/Window/localStorage" target="_blank">локалној меморији</a> вашег прегледача и нису сачувани на нашим серверима. Ради заштите ваших GitHub приступних података, ваша GitHub сесија пријаве (укључујући ваш приступни токен) чува се на mei-friend серверу, а не у вашем прегледачу; ваш прегледач садржи само непрозирни идентификатор сесије.
    </p>
    <p>
      Подаци се преносе на GitHub само када то изричито затражите (нпр. када се пријавите на GitHub, учитате своје кодирање из или комитујете у GitHub репозиторијум, или када затражите да се за вас покрене GitHub Action радни ток). Слично томе, подаци се преносе вашем изабраном Solid провајдеру само када то изричито затражите (нпр. када се пријавите на Solid, или учитате или сачувате stand-off напомене). Ради сигурности ваших приступних података, све интеракције са GitHub-ом усмеравају се кроз прокси сервер хостован од стране mdw – Универзитета музике и извођачких уметности у Бечу, који овим захтевима прилаже ваше приступне податке из ваше сесије пријаве. Овај сервер делује као посредник између вашег прегледача и GitHub-а, и не чува садржај који се преноси кроз њега; као и код сваког веб сервера, метаподаци захтева (попут назива репозиторијума и датотека којима приступате) могу се појавити у његовим техничким логовима.
    </p>
    <p>
      Користимо <a href="https://matomo.org/" target="_blank">Matomo</a>
      за прикупљање анонимних статистика о коришћењу. То укључује вашу скраћену IP адресу (омогућава геолокацију на
      нивоу државе, али не и далешњу идентификацију), ваш прегледач и оперативни систем, одакле сте дошли
      (тј. веб страница с које сте дошли), време и трајање ваше посете и странице које сте посетили. Ове
      информације се чувају на инстанци Matomo која се извршава на серверима mdw &ndash; Универзитета музике и
      извођачких уметности у Бечу и не деле се са трећим лицима.
    </p>
    <p>
      Toolkit Verovio се учитава са <a href="https://verovio.org" target="_blank">https://verovio.org</a>, хостован од
      стране <a href="https://rism.digital/" target="_blank">RISM Digital Switzerland</a>. 
      Ово омогућава mei-friend да буде у току са најновијом верзијом toolkit-a и
      да пружи избор свих подржаних верзија преко панела са поставкама. 
      Када користите mei-friend, ваша IP адреса је видљива RISM Digital-у.
    </p>
    <p>
      На крају, MIDI репродукција се приказује користећи SGM_plus звучни фонт који пружа Google Magenta, и обавља
      преко googleapis.com. Ваша IP адреса је стога видљива Google-у када се иницира MIDI репродукција. Ако
      не желите да се ово дешава, молимо вас да се суздржите од коришћења функције MIDI репродукције.
    </p>
    <p>
      mei-friend је развијен од стране
      <a href="https://iwk.mdw.ac.at/werner-goebl" target="_blank">Вернера Гебла</a> и
      <a href="https://iwk.mdw.ac.at/david-weigl" target="_blank">Давида М. Веигла</a> на Катедри за Музичку
      Акустику &ndash; Бечки Стил на mdw &ndash; Универзитету музике и извођачких уметности у Бечу, и
      лиценциран је под
        <a href="https://spdx.org/licenses/AGPL-3.0-or-later.html" target="_blank"
            >GNU Affero General Public License v3.0</a
        >. Молимо вас да погледате нашу
        <a href="${getDocsUrl('about/')}" target="_blank">страницу за признатост</a> за додатне
        информације о сарадницима и open-source компонентама које су поново коришћене у нашем пројекту. Захваљујемо
        се нашим колегама на њиховим доприносима и вођству.
        </p>
        <p>
        Развој mei-friend Веб апликације финансира
        <a href="https://fwf.ac.at" target="_blank">Аустријски фонд за науку (FWF)</a> у оквиру пројеката
        <a href="https://iwk.mdw.ac.at/signature-sound-vienna/" target="_blank"
            >P 34664-G (Signature Sound Vienna)</a
        >,
        <a href="https://e-laute.info" target="_blank">I 6019 (E-LAUTE)</a> и <a href="https://lets-encode.mdw.ac.at" target="_blank">PAT 2277625 (Let's\u00a0Encode!)</a>.
        </p>`,
  },
  splashGotItButtonText: { text: 'Разумем!' },
  splashVersionText: { text: 'Верзија' },
  splashAlwaysShow: {
    text: 'Увек приказуј овај почетни екран',
    description: 'Увек приказуј овај почетни екран при подизању апликације',
  },
  splashAlwaysShowLabel: {
    text: 'Увек приказуј овај почетни екран',
    description: 'Увек приказуј овај почетни екран при подизању апликације',
  },

  // Главна трака са менијем
  githubLoginLink: { text: 'Login' },

  month: {
    jan: 'Јануар',
    feb: 'Фебруар',
    mar: 'Март',
    apr: 'Април',
    may: 'Мај',
    jun: 'Јун',
    jul: 'Јул',
    aug: 'Август',
    sep: 'Септембар',
    oct: 'Октобар',
    nov: 'Новембар',
    dec: 'Децембар',
  },
  // FILE MENU ITEM
  fileMenuTitle: { text: 'Датотека' },
  openMeiText: { text: 'Отвори датотеку' },
  openUrlText: { text: 'Отвори УРЛ' },
  openExample: {
    text: 'Јавни репертоар',
    description: 'Отвори листу јавних репертоара',
  },
  importMusicXml: { text: 'Увези МузиксМЛ' },
  importHumdrum: { text: 'Увези Хумдрум' },
  importPae: { text: 'Увези ПАЕ, АБЦ' },
  saveMeiText: { text: 'Сачувај МЕИ' },
  saveMeiBasicText: { text: 'Сачувај као МЕИ основни' },
  saveMusicXml: { text: 'Сачувај као МузиксМЛ' },
  musicXmlExportFailed: { text: 'Извоз у МузиксМЛ није успео' },
  saveSvg: { text: 'Сачувај СВГ' },
  saveMidi: { text: 'Сачувај МИДИ' },
  printPreviewText: { text: 'Прегледај ПДФ' },
  generateUrlText: { text: 'Генериши меи-фриенд УРЛ' },

  // EDIT/CODE MENU ITEM
  editMenuTitle: { text: 'Код' },
  undoMenuText: { text: 'Поништи' },
  redoMenuText: { text: 'Понови' },
  startSearchText: { text: 'Претражи' },
  findNextText: { text: 'Пронађи следеће' },
  findPreviousText: { text: 'Пронађи претходно' },
  replaceMenuText: { text: 'Замени' },

  // search panel of the editor
  searchPanelFind: { text: 'Пронађи' },
  searchPanelReplace: { text: 'Замени' },
  searchPanelMatchCase: { text: 'Разликуј велика и мала слова' },
  searchPanelWholeWord: { text: 'Само целе речи' },
  searchPanelRegex: { text: 'Користи регуларни израз' },
  searchPanelPrevious: { text: 'Претходни резултат (Shift+Enter)' },
  searchPanelNext: { text: 'Следећи резултат (Enter)' },
  searchPanelClose: { text: 'Затвори (Escape)' },
  searchPanelToggleReplace: { text: 'Прикажи или сакриј замену' },
  searchPanelReplaceOne: { text: 'Замени' },
  searchPanelReplaceAll: { text: 'Замени све' },
  searchPanelNoResults: { text: 'Нема резултата' },
  searchPanelOf: { text: 'од' },
  searchPanelInvalidRegex: { text: 'Неважећи израз' },

  // compare view of the editor (differences to the last commit)
  compareWithLastCommitText: { text: 'Uporedi sa poslednjim commitom' },
  githubCompareButton: { value: 'Prikaži izmene' },
  compareViewLastCommit: { text: 'Poslednji commit' },
  compareViewCurrent: { text: 'Trenutno kodiranje' },
  compareViewChanges: { text: 'Izmene' },
  compareViewNoChanges: { text: 'Nema izmena' },
  compareViewPrevious: { text: 'Prethodna izmena' },
  compareViewNext: { text: 'Sledeća izmena' },
  compareViewIgnoreWhitespace: { text: 'Zanemari izmene razmaka i tabulatora (npr. uvlačenje)' },
  compareViewMaximize: { text: 'Maksimiziraj ili vrati prikaz poređenja' },
  compareViewClose: { text: 'Zatvori (Escape)' },
  compareViewRevert: { text: 'Vrati ovu izmenu na stanje poslednjeg commita' },
  compareViewCollapsed: { text: 'Identičan tekst je sažet. Kliknite za proširenje.' },
  compareViewNotAvailable: { text: 'Ova datoteka nema verziju u poslednjem commitu za poređenje.' },
  compareViewShowChanges: { text: 'Prikaži izmene od poslednjeg commita' },
  compareViewUnchanged: { text: 'Nije dostupno: kodiranje nema izmena od poslednjeg commita.' },
  compareViewNotFromGithub: { text: 'Nije dostupno: samo za kodiranja otvorena sa GitHuba.' },

  indentSelectionText: { text: 'Увуци избор' },
  reformatEncodingText: {
    text: 'Преформатирај путем XML парсера',
    description:
      'Преформатира цело кодирање путем XML парсера: атрибути сортирани (прво xml:id, затим абецедно), нормализована XML серијализација (нпр. двоструки наводници, празни елементи као самозатварајуће ознаке, референце знакова као знакови), сви редови увучени.',
  },
  reformatEncodingDone: { text: 'Кодирање преформатирано путем XML парсера ({lines} редова).' },
  reformatEncodingParseError: { text: 'Преформатирање није могуће: кодирање није добро формиран XML.' },
  surroundWithTagsText: { text: 'Ограничи ознакама' },
  surroundWithLastTagText: { text: 'Ограничи са ' },
  jumpToLineText: { text: 'Иди на линију' },
  toMatchingTagText: { text: 'Иди на одговарајућу ознаку' },
  manualValidateText: { text: 'Валидирај' },

  // VIEW MENU ITEM
  viewMenuTitle: { text: 'Приказ' },
  notationTop: { text: 'Нотација горе' },
  notationBottom: { text: 'Нотација доле' },
  notationLeft: { text: 'Нотација лево' },
  notationRight: { text: 'Нотација десно' },
  showSettingsMenuText: { text: 'Панел са подешавањима' },
  showAnnotationMenuText: { text: 'Панел са напоменама' },
  showFacsimileMenuText: { text: 'Панел са факсимилом' },
  showPlaybackControlsText: { text: 'Контроле репродукције' },
  showMeiToolboxMenuText: { text: 'MEI алатница' },
  facsimileTop: { text: 'Факсимил горе' },
  facsimileBottom: { text: 'Факсимил доле' },
  facsimileLeft: { text: 'Факсимил лево' },
  facsimileRight: { text: 'Факсимил десно' },
  meiToolboxTop: { text: 'MEI алатница горе' },
  meiToolboxBottom: { text: 'MEI алатница доле' },
  meiToolboxLeft: { text: 'MEI алатница лево' },
  meiToolboxRight: { text: 'MEI алатница десно' },

  // MANIPULATE MENU ITEM
  manipulateMenuTitle: { text: 'Манипулација' },
  invertPlacementText: { text: 'Инвертуј постављање' },
  betweenPlacementText: { text: 'Између постављања' },
  addVerticalGroupText: { text: 'Додај вертикалну групу' },
  deleteText: { text: 'Обриши елемент' },
  pitchChromUpText: { text: 'Висински помак хроматски горе' },
  pitchChromDownText: { text: 'Висински помак хроматски доле' },
  pitchUpDiatText: { text: 'Висински помак дијатонски горе' },
  pitchDownDiatText: { text: 'Висински помак дијатонски доле' },
  pitchOctaveUpText: { text: 'Висински помак 1 октаву горе' },
  pitchOctaveDownText: { text: 'Висински помак 1 октаву доле' },
  staffUpText: { text: 'Елемент 1 нотни систем горе' },
  staffDownText: { text: 'Елемент 1 нотни систем доле' },
  increaseDurText: { text: 'Повећај трајање' },
  decreaseDurText: { text: 'Смањи трајање' },
  toggleDotsText: { text: 'Укључи/искључи тачку' }, // TODO: translate
  increaseHorizontalOffsetText: { text: 'Повећај хоризонтални помак' },
  decreaseHorizontalOffsetText: { text: 'Смањи хоризонтални помак' },
  increaseVerticalOffsetText: { text: 'Повећај вертикални помак' },
  decreaseVerticalOffsetText: { text: 'Смањи вертикални помак' },
  cleanAccidText: { text: 'Провери @accid.ges' },
  meterConformanceText: { text: 'Провери @metcon' },
  checkLinkedElementsText: { text: 'Провери повезане елементе' },
  renumberMeasuresTestText: { text: ' Ренумерирај мере (тест)' },
  renumberMeasuresExecText: { text: ' Ренумерирај мере (изврши)' },
  convertAttributesToElementsText: {
    text: 'Претвори атрибуте у елементе',
    description:
      'Претвара атрибуте који се могу изразити и као елементи у те елементе, нпр. @accid, @artic, @syl, @fermata, @tie, @slur, @gliss на нотама и акордима, или атрибуте кључа, предзнака и такта на staffDef и scoreDef.',
  },
  convertAttributesToElementsSummary: { text: 'Атрибути претворени у {list}.' },
  convertAttributesToElementsNone: { text: 'Нису пронађени атрибути који се могу претворити у елементе.' },
  convertAttributesToElementsProblems: { text: '{count} атрибута није могуће претворити.' },
  // CHECKER PANEL
  meiToolboxTabCheck: {
    text: 'Провера',
    description:
      'Проверава у кодирању гестуалне предзнаке (@accid.ges), трајања тактова (@metcon) и везе између елемената (@startid, @endid, @plist, …). Наводи сваки пронађени проблем, са исправком где је то могуће.',
  },
  meiToolboxTabConvert: {
    text: 'Претварање',
    description:
      'Претвара изабране атрибуте у еквивалентне елементе (нпр. @accid у <accid>) или елементе назад у атрибуте, ако се притом не губи никаква информација.',
  },
  meiToolboxTabRenumber: {
    text: 'Ренумерисање',
    description:
      'Узастопно ренумерише тактове (@n), са подесивим суфиксима за тактове који настављају претходни и за тактове у завршецима (волтама).',
  },
  meiToolboxCheckButton: { text: 'Провери' },
  meiToolboxTestButton: { text: 'Тестирај', description: 'Прикажи шта би било промењено, без мењања кодирања' },
  meiToolboxRenumberButton: { text: 'Ренумериши' },
  meiToolboxAttrToElButton: { text: 'Атрибути → елементи' },
  meiToolboxElToAttrButton: { text: 'Елементи → атрибути', description: 'Претвара елементе у атрибуте када се не губи никаква информација; остали елементи се задржавају и наводе.' },
  meiToolboxAll: { text: 'све' },
  meiToolboxNone: { text: 'ништа' },
  meiToolboxFilter: { text: 'Филтрирај резултате' },
  meiToolboxRunAgain: { text: 'Покрени поново' },
  meiToolboxHideOptions: { text: 'Сакриј опције' },
  meiToolboxOutdated: { text: '(кодирање је у међувремену промењено, резултати су можда застарели)' },
  meiToolboxNoResults: { text: 'Још нема резултата. Изаберите опције и покрените.' },
  meiToolboxGroupsSelected: { text: '{n} од {total} група атрибута' },
  meiToolboxCheckAccidGes: { text: 'Предзнаци (@accid.ges)' },
  meiToolboxCheckMetcon: { text: 'Трајања тактова (@metcon)' },
  meiToolboxCheckLinked: { text: 'Повезани елементи (@startid, @endid, @plist, …)' },
  meiToolboxClose: { text: 'Затвори MEI алатницу' },
  meiToolboxMoreTabs: { text: 'Још картица' },
  meiToolboxTabValidate: {
    text: 'Валидирај',
    description:
      'Валидира кодирање у два корака: према његовој шеми (RelaxNG), која одређује дозвољене елементе и атрибуте, и према Schematron правилима уграђеним у шему, која постављају додатне услове (на пример, да легато лук мора имати крај). Поруке се означавају у уређивачу; кликните на поруку да бисте отишли на њен ред. Икона статуса валидације у углу уређивача приказује резултат и отвара ову картицу.',
  },
  meiToolboxValidateButton: {
    text: 'Валидирај',
    description:
      'Валидира кодирање сада, према опцијама испод. Није потребно док је аутоматска валидација укључена.',
  },
  meiToolboxValidateLine: { text: 'Ред' },
  meiToolboxValidateNothing: { text: 'Валидација искључена' },
  meiToolboxValidateAutomatic: { text: 'аутоматски' },
  meiToolboxValidateOnDemand: { text: 'на захтев' },
  meiToolboxTabIds: {
    text: 'Ид-ови',
    description:
      'Додаје xml:id елементима који га немају, даје сваком елементу нови или их уклања, осим оних на које се упућује. Референце унутар кодирања се ажурирају.',
  },
  meiToolboxTabFacsimile: {
    text: 'Факсимил',
    description:
      'Повезује кодирање са сликама страница: преузима факсимил из друге датотеке или додаје недостајуће surfaces, по један за сваки прелом странице.',
  },
  meiToolboxTabReformat: {
    text: 'Преобликуј',
    description:
      'Исписује цело кодирање изнова, путем Веровиа или XML парсера, и одређује редослед атрибута који mei-friend користи при поновном уписивању елемената.',
  },
  meiToolboxTabTranspose: {
    text: 'Транспонуј',
    description:
      'Транспонује нотни текст у други тоналитет или за интервал. Транспонује се само нотни текст; кодирање остаје какво јесте.',
  },
  meiToolboxIdsAdd: { text: 'Додај xml:id (елементима без њега)' },
  meiToolboxIdsChange: {
    text: 'Промени xml:id (нови за сваки елемент)',
    description: 'Додељује нови xml:id сваком елементу. Референце унутар овог кодирања се ажурирају, али везе из других датотека, анотација, алата за факсимил или URL-ова које показују на старе xml:id-ове више неће радити.',
  },
  meiToolboxIdsRemove: { text: 'Уклони xml:id (осим оних на које се упућује)' },
  meiToolboxIdsButton: { text: 'Примени' },
  meiToolboxIdsAdded: { text: '{n} додато' },
  meiToolboxIdsChanged: { text: '{n} промењено' },
  meiToolboxIdsRemoved: { text: '{n} уклоњено' },
  meiToolboxIdsKept: { text: '{n} задржано' },
  meiToolboxIdsReferences: { text: '{n} референци ажурирано' },
  meiToolboxIdsKeptReason: { text: 'на њега се упућује унутар кодирања' },
  meiToolboxIdsNothing: { text: 'Нема шта да се уради: ниједан xml:id није додат, промењен ни уклоњен.' },
  meiToolboxIdsCancelled: { text: 'Отказано, кодирање је непромењено.' },
  meiToolboxFacsimileInfo: {
    text: 'Повежите кодирање са сликама страница: увезите факсимил из друге датотеке или додајте површине које још недостају, по једну за сваки прелом странице.',
  },
  meiToolboxFacsimileIngest: { text: 'Увези факсимил…' },
  meiToolboxFacsimileAddMissing: {
    text: 'Додај површине које недостају',
    description: 'Додаје оно што недостаје: факсимил ако га нема, површину са резервисаним graphic елементом за сваку страницу која је још нема, и pb@facs који на њу упућује. Странице се повезују са већ постојећим површинама, које остају непромењене.',
  },
  meiToolboxFacsimileAdded: { text: 'Додато површина: {n}' },
  meiToolboxFacsimileLinked: { text: 'Страница повезаних са већ постојећом површином: {n}' },
  meiToolboxFacsimileCreated: { text: 'Факсимил додат.' },
  meiToolboxFacsimileUpToDate: { text: 'Свака страница већ има своју површину; ништа није додато.' },
  meiToolboxFacsimileZones: { text: '{n} зона' },
  meiToolboxFacsimileSummary: { text: '{surfaces} површина, {zones} зона' },
  meiToolboxFacsimileNone: { text: 'Ово кодирање нема факсимил.' },
  meiToolboxReformatVerovio: {
    text: 'Преко Verovija',
    description: 'Пушта Verovio да изнова испише кодирање из сопственог приказа.',
  },
  meiToolboxReformatVerovioNote: {
    text: 'Verovio исписује кодирање из сопственог приказа, у сопственом обликовању и редоследу атрибута.',
  },
  meiToolboxReformatXml: {
    text: 'Преко XML парсера',
    description: 'Преобликује кодирање кроз XML парсер: садржај остаје исти, мењају се само обликовање и редослед атрибута. Исто као Кôд → Преобликуј преко XML парсера.',
  },
  meiToolboxReformatUnchanged: { text: 'Кодирање је непромењено.' },
  meiToolboxReformatDone: { text: '{lines} редова' },
  meiToolboxAttributeOrder: {
    text: 'Редослед атрибута',
    description: 'Редослед којим се атрибути исписују кад год mei-friend упише елемент назад.',
    labels: ['како је кодирано', 'абецедно', 'прво xml:id, затим абецедно', 'прилагођено…'],
  },
  meiToolboxAttributeOrderPattern: {
    text: 'Образац редоследа',
    description: 'Имена атрибута раздвојена размацима или зарезима, редоследом који желите, нпр. „xml:id n label *”. Име које се завршава са * одговара свим атрибутима с тим префиксом (clef.*). Једна * означава све неименоване атрибуте, абецедно; без ње задржавају свој редослед на крају. Декларације именских простора увек долазе прве.',
  },

  // MEI TOOLBOX: Transpose tab
  meiToolboxTransposeInfo: {
    text: 'Транспонује само нотни текст; кодирање остаје какво јесте, осим напомене испод. Да бисте транспоновали и кодирање, транспонујте овде, а затим га испишите изнова помоћу „Преко Verovija“ у картици Преобликуј.',
  },
  meiToolboxTransposeReset: {
    text: 'Поништи',
    description: 'Уклања транспозицију, тако да се нотни текст поново приказује у кодираној висини.',
  },
  meiToolboxTransposeDone: { text: 'Нотни текст је транспонован ({what}).' },
  meiToolboxTransposeRemoved: { text: 'Транспозиција је уклоњена.' },
  meiToolboxTransposeNone: { text: 'Нема шта да се уради: ниједна транспозиција није примењена.' },
  meiToolboxTransposeAddDirective: {
    text: 'Додај напомену о транспозицији',
    description:
      'Уписује у pgHead партитуре ред који наводи тоналитет у који се транспонује и тоналитет кодирања. Уклања се при поништавању транспозиције.',
  },
  meiToolboxTransposeDirectiveText: { text: 'Транспоновано у {new}\nоригинал: {original}' },
  meiToolboxTransposeDirectiveUnknown: { text: 'Транспоновано: {what}' },
  meiToolboxTransposeDirectiveAdded: { text: 'Напомена о транспозицији уписана је у pgHead.' },
  meiToolboxTransposeDirectiveRemoved: { text: 'Напомена о транспозицији уклоњена је из pgHead.' },
  // MEI toolbox: Lyrics tab
  meiToolboxTabLyrics: {
    text: 'Певани текст',
    description:
      'Певани текст једне строфе једног нотног система као обичан текст. Текстуално поље приказује певани текст од почетне ноте надаље; ту га уређујте, уписујте или налепите, а „Примени“ га уписује на ноте.',
  },
  meiToolboxLyricsInfo: {
    text: 'Један слог по ноти, на пример: In ei-nem Bäch-lein hel-le, da schoss in fro--her__ Eil. Цртица спаја слогове једне речи, доња црта иза речи додаје продужну линију; свака даља цртица или доња црта задржава слог још једну ноту, са размацима између њих или без њих. Звездица оставља ноту без слога. Слогови у витичастим заградама садрже ознаке или елизију и остају какви јесу.',
  },
  meiToolboxLyricsPlaceholder: { text: 'In ei-nem Bäch-lein hel-le,\nda schoss in fro--her__ Eil\ndie lau-ni-sche Fo-rel-le\nvor-ü-ber__ wie ein Pfeil.' },
  meiToolboxLyricsSetStart: {
    text: 'Почни од изабране ноте',
    description:
      'Узима ноту, акорд или слог изабран у нотацији као место на којем текст почиње и приказује певани текст одатле до краја нотног система. Ако је изабрано више нота једног нотног система, текст важи за распон од прве до последње од њих.',
  },
  meiToolboxLyricsNoStart: {
    text: 'Још нема почетне ноте: изаберите ноту у нотацији, затим кликните на „Почни од изабране ноте“.',
  },
  meiToolboxLyricsStartLost: { text: 'Почетна нота {id} више није у кодирању; молимо поставите је поново.' },
  meiToolboxLyricsEndLost: {
    text: 'Нота којом се распон завршава више није у овом нотном систему; молимо поново поставите почетну ноту.',
  },
  meiToolboxLyricsMeasure: { text: 'т. {n}' },
  meiToolboxLyricsScopeStaff: { text: 'Нотни систем {n}' },
  meiToolboxLyricsScopeLayer: { text: 'слој {n}' },
  meiToolboxLyricsScopeVerse: { text: 'строфа {n}' },
  meiToolboxLyricsScopeFrom: { text: 'од {note}' },
  meiToolboxLyricsScopeTo: { text: 'до {note}' },
  meiToolboxLyricsScopeToEnd: { text: 'до краја нотног система' },
  meiToolboxLyricsVerse: {
    text: 'Строфа',
    description: 'Број строфе која се приказује и уписује.',
  },
  meiToolboxLyricsPerSlur: {
    text: 'Један слог по легато луку',
    description:
      'Ноте под легато луком заједно добијају један слог, па мелизму означеном легато луком нису потребне доње црте. Промена ове опције изнова распоређује текст под ноте: ако слогови тиме дођу на друге ноте, „Примени“ их уписује; „Поново учитај из кодирања“ приказује певани текст онако како га опција чита. Слогови које кодирање има на нотама под легато луком приказују се у тексту; када је опција укључена, „Примени“ премешта певани текст на један слог по легато луку.',
  },
  meiToolboxLyricsCountText: { text: 'Текст – слогова: {syllables}, нота: {notes}' },
  meiToolboxLyricsCountNotes: { text: 'кодирање – нота које могу да приме слог: {notes}' },
  meiToolboxLyricsInSync: { text: 'усклађено са кодирањем' },
  meiToolboxLyricsNotApplied: { text: 'непримењене измене: {n}' },
  meiToolboxLyricsNotAppliedOne: { text: '1 непримењена измена' },
  meiToolboxLyricsNotWritten: { text: 'још није у кодирању: поставите почетну ноту, затим примените' },
  meiToolboxLyricsTabDirty: { text: 'Текст у овој картици има измене које нису примењене на кодирање.' },
  meiToolboxLyricsApplyButton: {
    text: 'Примени',
    description:
      'Уписује текст на ноте, од почетне ноте надаље, као један корак који се може поништити. Текст је све што постоји у свом распону: ноте које оставља без слога губе свој.',
  },
  meiToolboxLyricsReload: {
    text: 'Поново учитај из кодирања',
    description: 'Одбацује измене у текстуалном пољу и приказује певани текст какав је у кодирању.',
  },
  meiToolboxLyricsHyphenate: {
    text: 'Растави на слогове',
    description:
      'Ставља цртице између слогова речи, према правилима растављања речи изабраног језика: у изабраном тексту или у целом тексту. Речи које већ имају цртицу остају какве јесу, па други пролаз чува ваше исправке. Мења се само текст; „Примени“ га уписује на ноте. Проверите резултат: правила су направљена за штампани текст и понекад пропусте понеки слог.',
  },
  meiToolboxLyricsLanguage: {
    labels: ['Језик…', 'Препознај језик', 'Енглески', 'Француски', 'Немачки', 'Италијански', 'Латински'],
  },
  meiToolboxLyricsLanguageInfo: {
    text: 'Језик по чијим се правилима растављају речи. Поставља се из xml:lang тамо где га кодирање наводи уз певани текст; иначе је то последњи изабрани језик. „Препознај језик“ препознаје језик по кратким речима текста и за то му треба ред или два; ако не нађе ниједан, или нађе погрешан, изаберите језик сами.',
  },
  meiToolboxLyricsLanguageDetected: { text: 'Препознато: {language}' },
  meiToolboxLyricsHyphenated: { text: 'растављене речи: {n}' },
  meiToolboxLyricsHyphenatedOne: { text: '1 растављена реч' },
  meiToolboxLyricsHyphenatedNone: { text: 'ниједна реч није растављена' },
  meiToolboxLyricsHyphenatedKept: { text: 'већ растављене: {n}' },
  meiToolboxLyricsHyphenateFailed: { text: 'Правила растављања речи за језик „{language}“ нису се могла учитати.' },
  meiToolboxLyricsApplied: { text: 'примењено' },
  meiToolboxLyricsUnderneath: {
    text: 'Певани текст у кодирању променио се откако је текстуално поље уређено; „Примени“ би га заменило како је наведено на списку.',
  },
  meiToolboxLyricsReadProtected: {
    text: 'Слогови у витичастим заградама: {n}. Садрже ознаке или елизију, овде се не могу уређивати и морају остати на својим нотама.',
  },
  meiToolboxLyricsNothing: {
    text: 'Певани текст изнад тренутно одговара оном у кодирању. Ако га измените, ефекти на кодирање биће наведени овде.',
  },
  meiToolboxLyricsMore: { text: '… и још {n}' },
  meiToolboxLyricsSummary: { text: 'Слогови ({syllables})' },
  meiToolboxLyricsUnchanged: { text: '{n} непромењено' },
  meiToolboxLyricsAdded: { text: '{n} додато' },
  meiToolboxLyricsChanged: { text: '{n} промењено' },
  meiToolboxLyricsRemoved: { text: '{n} уклоњено' },
  meiToolboxLyricsExtenders: { text: 'продужне линије: {added} додато, {dropped} уклоњено' },
  meiToolboxLyricsProblemsTest: { text: 'проблеми: {n} – „Примени“ не би ништа уписало' },
  meiToolboxLyricsProblems: { text: 'проблеми: {n} – ништа није уписано' },
  meiToolboxLyricsLeftOver: { text: 'слогови без ноте: {n}' },
  meiToolboxLyricsDropped: { text: 'слогови изостављени због недостатка нота: {n}' },
  meiToolboxLyricsSurplus: { text: 'Слогови без ноте, који би били изостављени ({n}): {text}' },
  meiToolboxLyricsSurplusDropped: { text: 'Слогови изостављени због недостатка нота ({n}): {text}' },
  meiToolboxLyricsProtected: {
    text: 'носи слог {syllable}, који се овде не може уређивати; текст га мора задржати, у витичастим заградама, на овој ноти.',
  },
  meiToolboxLyricsMisplaced: {
    text: '{syllable} није оно што ова нота носи; слог у витичастим заградама овде се не може мењати ни премештати.',
  },
  meiToolboxLyricsNoId: { text: 'нема xml:id, па упис није могућ; прво додајте xml:id-ове у картици Ид-ови.' },
  meiToolboxLyricsUnderSlur: {
    text: 'Ноте под легато луком које носе слог: {n}. Када је укључено „Један слог по легато луку“, „Примени“ изнова распоређује певани текст, по један слог по легато луку; искључите опцију да остане где јесте.',
  },
  meiToolboxLyricsUnderSlurNote: { text: 'под легато луком' },
  meiToolboxLyricsSlurSwitchedOff: {
    text: '„Један слог по легато луку“ искључено је за ово кодирање јер оно има слогове на нотама под легато луковима ({n}). Укључите опцију да се певани текст распореди изнова, по један слог по легато луку.',
  },
  meiToolboxLyricsSlursNotRead: {
    text: 'Легато лукови без почетне и завршне ноте (@startid, @endid), који нису прочитани као мелизми: {n}.',
  },

  codeCheckerFixShown: { text: 'Поправи {n} приказаних' },
  codeCheckerIgnoreShown: { text: 'Занемари {n} приказаних' },
  convertGroupAccid: { text: 'Писани предзнаци (@accid)' },
  convertGroupAccidGes: { text: 'Звучни предзнаци (@accid.ges)' },
  convertGroupArtic: { text: 'Артикулације (@artic, @artic.ges)' },
  convertGroupSyl: { text: 'Текст (@syl)' },
  convertGroupFermata: { text: 'Короне (@fermata)' },
  convertGroupTie: { text: 'Лукови (@tie)' },
  convertGroupSlur: { text: 'Легато лукови (@slur)' },
  convertGroupGliss: { text: 'Глисанда (@gliss)' },
  convertGroupDefinitions: { text: 'Кључ, предзнаци, метар, мензура (staffDef, scoreDef)' },
  convertGroupLabels: { text: 'Симболи група и ознаке (staffGrp, staffDef)' },
  convertAttributesToElementsTestSummary: { text: 'Атрибути би били претворени у {list}.' },
  convertElementsToAttributesSummary: { text: 'Елементи претворени у атрибуте: {list}.' },
  convertElementsToAttributesTestSummary: { text: 'Елементи би били претворени у атрибуте: {list}.' },
  convertElementsToAttributesProblems: { text: '{count} елемената није могуће претворити.' },
  convertElementsToAttributesNone: { text: 'Нису пронађени елементи који се могу претворити у атрибуте.' },
  elementsToAttributesConfirmation: { text: '<b>Елементи → атрибути</b>\n\nПажња: ова операција може прекинути спољне везе.\n\n{count} елемената који се претварају има xml:id, који се уклања заједно са елементом. Елементи на које се упућује унутар ове датотеке се не претварају.\n\nВезе из других датотека, анотације сачуване изван ове датотеке, алати за факсимиле или URL-ови који упућују на ове xml:id-ове више неће радити.' },
  elementsToAttributesProceed: { text: 'Претвори' },
  elementsToAttributesCancel: { text: 'Откажи' },
  convertScopeAll: { text: 'Опсег: цело кодирање (означите текст у едитору да ограничите претварање)' },
  convertScopeSelection: { text: 'Опсег: избор, редови {from}–{to}' },
  convertSelectionSuffix: { text: 'избор' },
  renumberMeasuresStartNumber: {
    text: 'Почетни број',
    description:
      'Број првог потпуног такта; сви следећи тактови нумеришу се од њега. Непотпун први такт (@metcon="false", нпр. предтакт) добија број мање, па уз почетни број 1 добија 0 (осим ако је укључено ‘Настави преко непотпуних тактова’).',
  },
  renumberMeasuresRestartAtMdiv: {
    text: 'Почни испочетка код сваког mdiv',
    description:
      'Нумерација почиње испочетка од почетног броја код сваког mdiv (става), уместо да се наставља кроз цело кодирање.',
  },
  renumberMeasuresUnchanged: { text: 'непромењено' },
  renumberMeasuresSummary: { text: '{total} тактова, {changed} ренумерисано.' },
  renumberMeasuresSummaryTest: { text: '{total} тактова, {changed} би било ренумерисано.' },
  renumberMeasuresNoMeasures: { text: 'Нису пронађени тактови.' },
  addIdsText: { text: 'Додај ИД-ове МЕИ' },
  removeIdsText: { text: 'Уклони ИД-ове из МЕИ' },
  changeIdsText: {
    text: 'Промени ИД-ове у МЕИ (прекида спољне везе)',
    description:
      'Додељује нови xml:id сваком елементу (или изабраним елементима). Референце унутар ове датотеке се ажурирају, али везе из других датотека, анотација, алата за факсимиле или URL-ова које упућују на старе xml:id-ове више неће радити.',
  },
  changeIdsConfirmation: {
    text: '<b>Промени ИД-ове у МЕИ</b>\n\nПажња: ова операција прекида спољне везе.\n\nБиће промењено {changed} xml:id-ова и додато {added} нових xml:id-ова; биће ажурирано {references} референци унутар ове датотеке.\n\nВезе из других датотека, анотација, алата за факсимиле или URL-ова које упућују на старе xml:id-ове више неће радити.',
  },
  changeIdsProceed: { text: 'Промени ИД-ове' },
  changeIdsCancel: { text: 'Откажи' },
  reRenderMeiVerovio: { text: ' Поново рендеруј путем Веровио' },
  addFacsimile: { text: 'Додај елемент факсимила' },
  ingestFacsimileText: { text: 'Унеси факсимил' },
  ingestFacsimileTitle: { text: 'Унос факсимила' },
  ingestFacsimileProgress: { text: '{file}: обрађено {done} од {total} зона.' },
  ingestFacsimileDoneTitle: { text: 'Факсимил унесен' },
  ingestFacsimileStoppedTitle: { text: 'Унос факсимила прекинут' },
  ingestFacsimileSummary: {
    text: 'Факсимил из {file} са {surfaces} површина (surface) и {zones} зона уметнут пре body; атрибути @facs додати у {added} елемената.',
  },
  ingestFacsimileStopped: {
    text: 'Прекинуто након {done} од {total} зона. Досадашње измене могу се поништити у једном кораку.',
  },
  ingestFacsimileProblems: { text: 'Појавило се {count} проблема:' },
  ingestFacsimileNotFound: { text: '{type} са n="{n}" није пронађен.' },
  ingestFacsimileNotUnique: { text: '{type} са n="{n}" није јединствен.' },
  ingestFacsimileNoId: { text: '{type} са n="{n}" нема xml:id, @facs није додат.' },
  ingestFacsimileNotInEditor: { text: '{type} са n="{n}" није пронађен у едитору, @facs није додат.' },
  ingestFacsimileNoFacsimile: { text: 'Унос факсимила није успео: у {file} није пронађен елемент facsimile.' },
  ingestFacsimileNoBody: { text: 'Унос факсимила није успео: у кодирању није пронађен елемент body.' },
  ingestFacsimileNoBodyInEditor: { text: 'Елемент body није пронађен у едитору, елемент facsimile није уметнут.' },

  // INSERT MENU ITEM
  insertMenuTitle: { text: 'Уметни' },
  addNoteText: { text: 'Add note' }, // TODO: translate
  convertNoteToRestText: { text: 'Ноте <=> паузе' }, // TODO: translate
  toggleChordText: { text: 'Ноте <=> акорд' }, // TODO: translate
  addDoubleSharpText: { html: 'Дупла оштрица &#119082;' },
  addSharpText: { html: 'Оштрица &#9839;' },
  addNaturalText: { html: 'Природна ознака &#9838;' },
  addFlatText: { html: 'Мека ознака &#9837;' },
  addDoubleFlatText: { html: 'Двострука мека ознака &#119083;' },
  addTempoText: { text: 'Темпо' },
  addDirectiveText: { text: 'Директива' },
  addDynamicsText: { text: 'Динамика' },
  addLyricsText: { text: 'Певани текст' },
  addSlurText: { text: 'Легато лук' },
  addTieText: { text: 'Лук' },
  addCrescendoHairpinText: { text: 'Кресцендо' },
  addDiminuendoHairpinText: { text: 'Диминуендо' },
  addBeamText: { text: 'Ребро' },
  addBeamSpanText: { text: 'Ребро преко тактова' },
  addArpeggioText: { text: 'Арпеђо' },
  addFermataText: { text: 'Корона' },
  addGlissandoText: { text: 'Глисандо' },
  addPedalDownText: { text: 'Педала доле' },
  addPedalUpText: { text: 'Педала горе' },
  addTrillText: { text: 'Трилер' },
  addTurnText: { text: 'Групето' },
  addTurnLowerText: { text: 'Обрнути групето' },
  addMordentText: { text: 'Мордент' },
  addMordentUpperText: { text: 'Мордент према горе' },
  addOctave8AboveText: { text: 'Октава (8va изнад)' },
  addOctave15AboveText: { text: 'Октава (15va изнад)' },
  addOctave8BelowText: { text: 'Октава (8va испод)' },
  addOctave15BelowText: { text: 'Октава (15va испод)' },
  addGClefChangeBeforeText: { text: 'Промена G кључа пре' },
  addGClefChangeAfterText: { text: 'Промена G кључа после' },
  addFClefChangeBeforeText: { text: 'Промена F кључа пре' },
  addFClefChangeAfterText: { text: 'Промена F кључа после' },
  addCClefChangeBeforeText: { text: 'Промена C кључа пре' },
  addCClefChangeAfterText: { text: 'Промена C кључа после' },
  toggleStaccText: { text: 'Стацкато' },
  toggleAccentText: { text: 'Акцент' },
  toggleTenutoText: { text: 'Тенуто' },
  toggleMarcatoText: { text: 'Маркато' },
  toggleStaccissText: { text: 'Стацатисимо' },
  toggleSpiccText: { text: 'Спикато' },

  // HELP MENU ITEM
  helpMenuTitle: { text: 'Помоћ' },
  goToHelpPageText: { text: 'mei-friend странице за помоћ' },
  goToCheatSheet: { text: 'mei-friend пречице' },
  showChangelog: { text: 'mei-friend дневник промена' },
  goToGuidelines: { text: 'MEI Упутства' },
  consultGuidelinesForElementText: { text: 'Упутства за тренутни елемент' },
  provideFeedback: { text: 'Дајте повратне информације' },
  resetDefault: { text: 'Врати на задато' },

  // panel icons
  showMidiPlaybackControlBarButton: { description: 'Прикажи MIDI контролну траку за репродукцију' },
  showFacsimileButton: { description: 'Прикажи Facsimile панел' },
  showAnnotationsButton: { description: 'Прикажи панел са напоменама' },
  showSettingsButton: { description: 'Прикажи панел са подешавањима' },

  // Footer texts
  leftFooter: {
    html:
      'Hosted by <a href="https://iwk.mdw.ac.at" target="_blank">IWK</a> ' +
      'at <a href="https://mdw.ac.at" target="_blank">mdw</a>, with ' +
      heart +
      ' from Vienna. ' +
      '<a href="https://iwk.mdw.ac.at/impressum" target="_blank">Импресум</a>.',
  },
  loadingVerovio: { text: 'Учитавање Verovio' },
  verovioLoaded: { text: 'учитан' },
  convertedToPdf: { text: 'претворен у PDF' },
  statusBarCompute: { text: 'Израчун' },
  notationStaleXmlInvalid: { text: 'Приказ заустављен – чека се исправан XML' },
  notationErrorBadgeLabel: { text: 'Verovio грешка:' },
  notationErrorBadgeLabelPlural: { text: 'Verovio грешке:' },
  notationWarningBadgeLabel: { text: 'Verovio упозорење:' },
  notationWarningBadgeLabelPlural: { text: 'Verovio упозорења:' },
  notationBadgeClickToExpand: { text: 'кликните за проширивање' },
  notationBadgeClickToContract: { text: 'кликните за сажимање' },
  middleFooterPage: { text: 'страница' },
  middleFooterOf: { text: 'од' },
  middleFooterLoaded: { text: 'учитано' },

  // Control menu
  verovioIcon: {
    description: `Активност mei-friend радника:
    казалјка на сату означава активност Verovija,
    контра-казалјка на сату брзину активности радника`,
  },
  decreaseScaleButton: { description: 'Смањи нотну лествицу' },
  verovioZoom: { description: 'Промени величину нотације' },
  increaseScaleButton: { description: 'Повећај нотну лествицу' },
  pagination1: { html: 'Страница&nbsp;' },
  pagination3: { html: '&nbsp;од' },
  sectionSelect: { description: 'Навигирајте до тренутног елемента' },
  firstPageButton: { description: 'Иди на прву страницу' },
  previousPageButton: { description: 'Иди на претходну страницу' },
  paginationLabel: { description: 'Навигација страницом: кликните да бисте ручно унели број странице за приказивање' },
  nextPageButton: { description: 'Иди на следећу страницу' },
  lastPageButton: { description: 'Иди на последњу страницу' },
  flipCheckbox: { description: 'Аутоматски пребаците страницу на тренутни положај кодирања' },
  flipButton: { description: 'Ручно пребаците страницу на тренутни положај кодирања' },
  breaksSelect: { description: 'Дефинирајте понашање прекида система/странице нотације' },
  breaksSelectNone: { text: 'Ниједан' },
  breaksSelectAuto: { text: 'Аутоматски' },
  breaksSelectMeasure: { text: 'Такт' },
  breaksSelectLine: { text: 'Систем' },
  breaksSelectEncoded: { text: 'Систем и страница' },
  breaksSelectSmart: { text: 'Паметно' },
  choiceSelect: { description: 'Изаберите који се садржај елемената choice приказује' },
  choiceDefault: { text: '(подразумевани избор)' },
  noChoice: { text: '(нема доступног избора)' },
  updateControlsLabel: {
    text: 'Ажурирај',
    description: 'Понашање ажурирања контроле нотације након промена у кодирању',
  },
  liveUpdateCheckbox: { description: 'Аутоматски ажурирај нотацију након промена у кодирању' },
  codeManualUpdateButton: { description: 'Ручно ажурирај нотацију' },
  engravingFontSelect: { description: 'Одабир гравирани фонт' },
  textFontSelect: { description: 'Одабир фонта за текст' },
  backwardsButton: { description: 'Навигација у лево у нотацији' },
  forwardsButton: { description: 'Навигација у десно у нотацији' },
  upwardsButton: { description: 'Навигација према горе у нотацији' },
  downwardsButton: { description: 'Навигација према доле у нотацији' },
  speedLabel: {
    text: 'Брзи режим',
    description:
      'У брзом режиму, само тренутна страница се шаље Veroviu како би се смањило време рендирања код великих датотека',
  },
  // PDF/print preview panel
  pdfSaveButton: { text: 'Сачувај PDF', description: 'Сачувај као PDF' },
  pdfCloseButton: { description: 'Затвори приказ за штампу' },
  pagesLegendLabel: { text: 'Распон страница', singlePage: 'страница', multiplePages: 'Странице' },
  selectAllPagesLabel: { text: 'Све' },
  selectCurrentPageLabel: { text: 'Тренутна страница' },
  selectFromLabel: { text: 'од:' },
  selectToLabel: { text: 'до:' },
  selectPageRangeLabel: { text: 'Распон страница:' },
  pdfPreviewSpeedModeWarning: {
    text:
      'Сачуван је само тренутни PDF, јер је активиран брзи режим. ' +
      'Искључите брзи режим да бисте изабрали из свих страница.',
  },
  pdfPreviewNormalModeTitle: { text: 'Изаберите распон страница за сачувати у PDF формату.' },

  // Facsimile panel
  facsimileIcon: { description: 'Панел факсимила' },
  facsimileDecreaseZoomButton: { description: 'Смањи слику нотације' },
  facsimileZoom: { description: 'Прилагоди величину слике нотације' },
  facsimileIncreaseZoomButton: { description: 'Повећај слику нотације' },
  facsimileFullPageLabel: { text: 'Цела страница', description: 'Прикажи целу страницу факсимилне слике' },
  facsimileFullPageCheckbox: { description: 'Прикажи целу страницу факсимилне слике' },
  facsimileShowZonesLabel: { text: 'Прикажи зоне', description: 'Прикажи зоне факсимила' },
  facsimileShowZonesCheckbox: { description: 'Прикажи зоне факсимила' },
  facsimileEditZonesCheckbox: { description: 'Уреди зоне факсимила' },
  facsimileEditZonesLabel: { text: 'Уреди зоне', description: 'Уреди зоне факсимила' },
  facsimileCloseButton: { description: 'Затвори панел факсимила' },
  facsimileDefaultWarning: { text: 'Нема садржаја факсимила за приказ.' },
  facsimileNoSurfaceWarning: {
    text: 'Није пронађен елемент површи за ову страницу.\n(Могуће да недостаје почетни елемент pb.)',
  },
  facsimileNoZonesFullPageWarning: { text: 'Факсимил без зона видљив је само у режиму целе странице.' },
  facsimileImgeNotLoadedWarning: { text: 'Слика се не може учитати' },
  // Drag'n'drop
  dragOverlayText: { text: 'Превуците свој улазни фајл овде.' },

  // Public repertoire
  openUrlHeading: { text: 'Отворите енкодирање на вебу путем УРЛ-а' },
  openUrlInstructions: {
    text:
      'Молимо вас да изаберете из јавног репертоара или унесете УРЛ ' +
      'енкодирања музике на вебу испод. Напомена: Сервер домаћин мора ' +
      'да подржава дељење ресурса путем различитих извора (CORS).',
  },
  publicRepertoireSummary: { text: 'Јавни репертоар' },
  sampleEncodingsComposerLabel: { text: 'Композитор:' },
  sampleEncodingsEncodingLabel: { text: 'Енкодирање:' },
  sampleEncodingsOptionLabel: { text: 'Изаберите енкодирање...' },
  openUrlButton: { text: 'Отворите УРЛ' },
  openUrlCancel: { text: 'Откажи' },
  proposePublicRepertoire: {
    html:
      'Добродошли су предлози за ' +
      '<a href="https://github.com/mei-friend/mei-friend/issues/new?template=public_repertoire.md" target="_blank" >' +
      'додатке јавном репертоару' +
      '</a>.',
  },
  openUrlChooseEncodingText: { text: 'Изаберите енкодирање...' },
  openUrlChooseComposerText: { text: 'Изаберите композитора...' },
  openUrlOpenEncodingByUrlText: { text: 'Отворите енкодирање на вебу путем УРЛ-а' },

  // GitHub actions modal
  githubActionsHeadingText: { text: 'Захтев за GitHub акцијски радни ток:' },
  githubActionStatusMsgWaiting: { text: 'Молимо вас да будете стрпљиви док GitHub обрађује ваш ток...' },
  githubActionStatusMsgFailure: { text: 'Ток се није могао извршити - GitHub статус' },
  githubActionsRunCompletedMsg: { text: 'Извршавање тока рада завршено:' },
  githubActionsRunFailedMsg: { text: 'Није могуће завршити извршавање тока рада:' },
  githubActionsGitHubStatusLink: { text: 'GitHub статус' },
  githubActionsRunButton: { text: 'Покрени радни ток' },
  githubActionsSupplyWorkpackageDefinition: { text: 'Доставите дефиницију радног пакета' },
  githubActionsRequiresWorkpackageDefinition: {
    text: 'Ова GitHub Action захтева дефиницију радног пакета. Молимо доставите једну (URL JSON објекта дефиниције) у mei-friend подешавањима.',
  },
  githubActionsRunButtonReload: { text: 'Учитај MEI фајл поново' },
  githubActionsCancelButton: { text: 'Откажи' },
  githubActionsInputSetterFilepath: { text: 'Копирај тренутну путању фајла у унос' },
  githubActionsInputSetterSelection: { text: 'Копирај тренутну MEI селекцију у унос' },
  githubActionsNoSummaryProvided: { text: 'Није достављен сажетак. Погледајте горњи GitHub статус линк за детаље.' },
  githubActionsWaitingOpenLink: { text: 'Пратите статус тока рада на GitHub-у' },
  githubActionsDisabledTooltip: {
    text: 'Отворите кодирање из овог репозиторијума да бисте покренули GitHub Actions токове рада.',
  },
  githubActionsDisabledDirtyTooltip: {
    text: 'Комитујте локалне измене да бисте покренули GitHub Actions токове рада.',
  },
  githubActionsWorkpackageConfigInvalidResponse: {
    text: 'Наведена JSON конфигурациона датотека није у складу са очекиваном схемом. Молимо проверите документацију за детаље.',
  },
  titleGithubActions: {
    text: 'Користи GitHub Actions',
    description: 'Радите са GitHub Actions када су доступне у репозиторијуму',
  },
  enableGithubActions: {
    text: 'Прикажи доступне GitHub Actions',
    description: 'Прикажи доступне GitHub Actions при навигацији унутар репозиторијума у GitHub менију',
  },
  supplyWorkpackageGithubActionsConfiguration: {
    text: 'Дефиниција радног пакета',
    description: 'Користите датотеку дефиниције радног пакета за GitHub Actions',
  },

  // Fork modals
  forkRepoGithubText: { text: 'Направи копију GitHub репозиторијума' },
  forkRepoGithubExplanation: {
    text: 'Линк који сте пратили ' + 'ће направити GitHub копију следећег репозиторијума за уређивање у mei-friend:',
  },
  forkRepoGithubConfirm: { text: 'Да ли је ово у реду?' },
  forkRepositoryInstructions: {
    text:
      'Молимо вас да изаберете из јавног репертоара или унесете ' +
      'име корисника или организације на GitHub-у и име репозиторијума на GitHub-у испод. ' +
      'Ваша копија репозиторијума постаће доступна из менија за GitHub.',
  },
  forkRepositoryGithubText: { text: 'Направи копију GitHub репозиторијума' },
  forkRepertoireSummary: { text: 'Јавни репертоар' },
  forkRepertoireComposerLabel: { text: 'Композитор:' },
  forkRepertoireOrganizationLabel: { text: 'Организација:' },
  forkRepertoireOrganizationOption: { text: 'Изаберите GitHub организацију...' },
  forkRepertoireRepositoryLabel: { text: 'Репозиторијум:' },
  forkRepertoireRepositoryOption: { text: 'Изаберите енкодирање...' },
  forkRepositoryInputName: { placeholder: 'Корисник на GitHub-у или организација' },
  forkRepositoryInputRepoOption: { text: 'Изаберите репозиторијум' },
  forkRepositoryToSelectorText: { text: 'Копирај у: ' },
  forkRepositoryButton: { text: 'Направи копију репозиторијума' },
  forkRepositoryCancel: { text: 'Откажи' },
  forkProposePublicRepertoire: {
    html:
      'Добродошли су предлози за ' +
      '<a target="_blank" href="https://github.com/mei-friend/mei-friend/issues/new?template=public_repertoire.md">' +
      'додатке јавном репертоару' +
      '</a>.',
  },

  // CodeMirror editor
  selectTagNameForEnclosure: { text: 'Окружи тагом' },
  selectTagNameForEnclosureOkButton: { value: 'У реду' },
  selectTagNameForEnclosureCancelButton: { value: 'Откажи' },

  // Restore Solid session overlay
  solidExplanation: {
    description:
      'Solid је децентрализована платформа за друштвени линковани подаци. Пријавите се на Solid како бисте креирали анотације користећи линковане податке (RDF).',
  },
  solidProvider: { description: 'Молимо вас да изаберете Solid идентитет провајдера (IdP) или наведете свој.' },
  solidLoginBtn: { text: 'Пријавите се' },
  solidOverlayCancel: { html: 'Повратак Solid сесије - притисните <span>esc</span> или кликните овде за отказивање' },
  solidWelcomeMsg: { text: 'Добродошли, ' },
  solidLogout: { text: 'Одјава' },
  solidLoggedOutWarning: {
    html: `Одјавили сте се из mei-friend-ове Solid интеграције, али ваш прегледач је и даље пријављен на Solid!
        <a id="solidIdPLogoutLink" target="_blank">Кликните овде да се одјавите са Солида</a>.`,
  },

  // Annotation panel
  annotationCloseButtonText: { text: 'Затвори панел са напоменама' },
  hideAnnotationPanelButton: { description: 'Затвори панел са напоменама' },
  closeAnnotationPanelButton: { description: 'Затвори панел са напоменама' },
  markupToolsButton: { description: 'Алати за означавање' },
  annotationToolsButton: { description: 'Алатке за напомене' },
  annotationListButton: { description: 'Листа напомена' },
  writeAnnotStandoffText: { text: 'Web напомена' },
  annotationToolDomainSelectorLegend: { text: 'Изаберите складиште анотација' },
  annotationToolTargetTypeSelectorLegend: {
    text: 'Врста циља',
    description: 'Изаберите врсту циља анотације',
  },
  annotationToolTargetTypeElements: {
    description: 'Анотирај изабране MEI елементе помоћу @plist.',
  },
  annotationToolTargetTypeElementsLabel: {
    text: 'Набрајање елемената',
    description: 'Анотирај изабране MEI елементе помоћу @plist.',
  },
  annotationToolTargetTypeRange: {
    description: 'Анотирај распон изабраних MEI елемената помоћу @startid и @endid',
  },
  annotationToolTargetTypeRangeLabel: {
    text: 'Распон елемената',
    description: 'Анотирај распон изабраних MEI елемената помоћу @startid и @endid',
  },
  annotationToolTargetTypeInterval: {
    description: 'Анотирај временски интервал који одговара изабраним MEI елементима помоћу @tstamp и @tstamp2',
  },
  annotationToolTargetTypeIntervalLabel: {
    text: 'Метрички распон',
    description: 'Анотирај временски интервал који одговара изабраним MEI елементима помоћу @tstamp и @tstamp2',
  },
  insertInlineAnnotationLegend: { text: 'Уметни анотацију' },
  insertStandoffAnnotationLegend: { text: 'Уметни издвојену (stand-off) анотацију' },
  annotationToolsIdentifyTitle: { text: 'Идентификација' },
  annotationToolsIdentifySpan: { text: 'Идентификација музичког објекта' },
  annotationToolsHighlightTitle: { text: 'Истакни' },
  annotationToolsHighlightSpan: { text: 'Истакни' },
  annotationToolsDescribeTitle: { text: 'Опис' },
  annotationToolsDescribeSpan: { text: 'Опис' },
  annotationToolsLinkTitle: { text: 'Веза' },
  annotationToolsLinkSpan: { text: 'Веза' },
  listAnnotations: { text: 'Нема доступних напомена.' },
  addWebAnnotation: { text: 'Учитај Web напомене' },
  loadWebAnnotationMessage: { text: 'Унесите URL Web напомене или контејнера Web напомена' },
  loadWebAnnotationMessage1: { text: 'Није могуће учитати наведени URL' },
  loadWebAnnotationMessage2: { text: 'покушајте поново' },
  noAnnotationsToDisplay: { text: 'Нема напомена за приказ' },
  flipPageToAnnotationText: { description: 'Пређите на ову напомену' },
  describeMarkup: { description: 'Опиши ову ознаку' },
  deleteMarkup: { description: 'Обриши ову ознаку' },
  deleteMarkupConfirmation: { text: 'Да ли сте сигурни да желите да обришете ову ознаку?' },
  deleteAnnotation: { description: 'Обришите ову напомену' },
  deleteAnnotationConfirmation: { text: 'Да ли сте сигурни да желите да обришете ову напомену?' },
  makeStandOffAnnotation: {
    description: 'Станд-оф статус (RDF)',
    descriptionSolid: 'Упиши у Солид као RDF',
    descriptionToLocal: 'Отвори станд-оф (RDF) напомену у новом табу',
  },
  makeInlineAnnotation: {
    description: 'Кликните за ин-лине напомену',
    descriptionCopy: 'Копирајте xml:id у клипборд',
  },
  pageAbbreviation: { text: 'стр.' },
  elementsPlural: { text: 'елементи' },
  askForLinkUrl: { text: 'Унесите URL за повезивање' },
  drawLinkUrl: { text: 'Отвори у новом табу' },
  askForDescription: { text: 'Унесите текстуални опис за примену' },
  maxNumberOfAnnotationAlert: {
    text1: 'Број елемената напомене прелази конфигурабилни "Максимални број напомена"',
    text2: 'Нове напомене се још увек могу генерисати и приказивати ако је постављено "Прикажи напомене".',
  },
  annotationsOutsideScoreWarning: {
    text: 'Нажалост, тренутно није могуће уписивање напомена изван &lt;score&gt;',
  },
  rangedAnnotationInvalidSelection: {
    text1: 'Анотација се не може записати јер бар један елемент у избору нема xml:id.',
    text2: 'Доделите идентификаторе преко „Манипулиши“ -> „Додај ID-јеве у MEI“ и покушајте поново.',
  },
  annotationWithoutIdWarning: {
    text1: 'Није могуће уписивање напомене јер MEI референтна тачка нема xml:id.',
    text2:
      'Молимо вас да доделите идентификаторе тако што ћете изабрати "Манипулација" -> "Поновно рендеровање MEI (са ID-овима)" и покушати поново.',
  },

  // MIDI
  midiSpeedmodeIndicator: {
    text: 'Режим брзине',
    description:
      'Активан је режим брзине; репродукција MIDI-ја је могућа само за тренутну страницу. Да бисте репродуковали цео запис, уклоните ознаку из овог поља.',
  },
  midiExpansionSelectorTitle: {
    text: 'Изаберите елемент експанзије за MIDI репродукцију',
  },
  midiExpansionSelectorDisabledTitle: {
    text: 'Онемогућено у режиму брзине (рендерује се само тренутна страница).',
  },
  noExpansionOption: {
    text: 'Без експанзије',
  },
  closeMidiPlaybackControlBarButton: { description: 'Сакриј траку за контролу репродукције MIDI-ја' },
  // mei-friend SETTINGS MENU
  meiFriendSettingsHeader: {
    text: 'mei-friend Поставке',
    description: 'mei-friend Поставке',
  },
  mfReset: {
    text: 'Подразумеване',
    description: 'Врати на mei-friend подразумеване поставке',
  },
  filterSettings: {
    placeholder: 'Филтрирај поставке',
    description: 'Унесите овде текст за филтрирање поставки',
  },
  closeSettingsButton: {
    description: 'Затвори панел поставки',
  },
  hideSettingsButton: {
    description: 'Затвори панел поставки',
  },
  titleGeneral: {
    text: 'Опште',
    description: 'Опште mei-friend поставке',
  },
  selectToolkitVersion: {
    text: 'Верзија Verovio алатки',
    description:
      'Изаберите верзију Verovio алатки ' +
      '(* Прелазак на старије верзије пре 3.11.0 ' +
      'може захтевати освежавање због проблема са меморијом.)',
  },
  toggleSpeedMode: {
    text: 'Режим брзине',
    description:
      'Прекидач за Verovio режим брзине. ' +
      'У режиму брзине, само тренутна страница ' +
      'се шаље Verovio-у како би се смањило време за рендеровање ' +
      'са великим датотекама',
  },
  selectIdStyle: {
    text: 'Стил генерисаних xml:id-ова',
    description:
      'Стил нових генерисаних xml:id-ова (постојећи xml:id-ови се не мењају)' +
      'нпр., Verovio оригинал: "note-0000001318117900", ' +
      'Verovio база 36: "nophl5o", ' +
      'mei-friend стил: "note-ophl5o"',
  },
  addApplicationNote: {
    text: 'Додај изјаву о апликацији',
    description:
      'Додајте изјаву о апликацији у опис кодирања у MEI заглављу, која идентификује име апликације, верзију, датум првог и последњег уређивања',
  },
  selectLanguage: {
    text: 'Језик',
    description: 'Изаберите језик интерфејса mei-friend-a.',
  },

  // Drag select
  dragSelection: {
    text: 'Изаберите превлачењем',
    description: 'Изаберите елементе у нотацији помоћу превлачења мишем',
  },
  dragSelectNotes: {
    text: 'Изаберите ноте',
    description: 'Изаберите ноте',
  },
  dragSelectRests: {
    text: 'Изаберите паузе',
    description: 'Изаберите паузе и повторе (rest, mRest, beatRpt, halfmRpt, mRpt)',
  },
  dragSelectControlElements: {
    text: 'Изаберите елементе позиције',
    description: 'Изаберите елементе позиције (тј. са @placement атрибутом: ' + att.attPlacement.join(', ') + ')',
  },
  dragSelectSlurs: {
    text: 'Изаберите лукове',
    description: 'Изаберите лукове (тј. елементе са @curvature атрибутом: ' + att.attCurvature.join(', ') + ')',
  },
  dragSelectMeasures: {
    text: 'Изаберите тактове',
    description: 'Изаберите тактове',
  },

  // Control menu
  controlMenuSettings: {
    text: 'Трака контроле нотације',
    description: 'Дефинише ставке које ће бити приказане у менију контроле изнад нотације',
  },
  controlMenuFlipToPageControls: {
    text: 'Прикажи контроле за прелазак на страну',
    description: 'Прикажи контроле за прелазак на страну у менију контроле нотације',
  },
  controlMenuUpdateNotation: {
    text: 'Прикажи контроле ажурирања нотације',
    description: 'Прикажи контроле ажурирања нотације у менију контроле нотације',
  },
  controlMenuFontSelector: {
    text: 'Прикажи бирач фонта нотације',
    description: 'Прикажи бирач фонта (SMuFL) у менију контроле нотације',
  },
  controlMenuNavigateArrows: {
    text: 'Прикажи стрелице навигације',
    description: 'Прикажи стрелице навигације нотације у менију контроле нотације',
  },
  controlMenuSpeedmodeCheckbox: {
    text: 'Прикажи кућицу за режим брзине',
    description: 'Прикажи кућицу за режим брзине нотације у менију контроле нотације',
  },
  notationControlMenuOverflowIcon: {
    description: 'Прикажи додатна контролна дугмад',
  },

  facsimileControlMenuOverflowIcon: {
    description: 'Прикажи додатна контролна дугмад',
  },

  // MIDI Playback
  titleMidiPlayback: {
    text: 'MIDI репродукција',
    description: 'Поставке MIDI репродукције',
  },
  showMidiPlaybackContextualBubble: {
    text: 'Прикажи пречицу за репродукцију',
    description:
      'Узрокује приказ пречице (мехурић у долатњем левом углу; ' +
      'кликните да одмах почнете репродукцију) када је трака контроле MIDI репродукције затворена',
  },
  showMidiPlaybackControlBar: {
    text: 'Прикажи траку контроле MIDI репродукције',
    description: 'Прикажи траку контроле MIDI репродукције',
  },
  scrollFollowMidiPlayback: {
    text: 'Прати MIDI репродукцију превлачењем',
    description: 'Померај панел нотације како би следио MIDI репродукцију на тренутној страници',
  },
  pageFollowMidiPlayback: {
    text: 'Прати MIDI репродукцију по странама',
    description: 'Аутоматски прелази на стране како би следио MIDI репродукцију',
  },
  highlightCurrentlySoundingNotes: {
    text: 'Истакните тренутно звучне ноте',
    description: 'Визуелно истакните тренутно звучне ноте у панелу нотације током MIDI репродукције ',
  },
  selectMidiExpansion: {
    text: 'Репродукција проширења',
    description: 'Изаберите елемент проширења који ће се користити за MIDI репродукцију',
  },

  // Transposition
  transposeInterval: {
    text: 'Транспонујте по интервалу',
    description:
      'Транспонујте кодирање по хроматском интервалу помоћу најчешћих интервала (Веровио подржава основни систем бројева 40)',
    labels: [
      'Савршен унизон',
      'Повећани унизон',
      'Уманјени други',
      'Мален други',
      'Велики други',
      'Повећани други',
      'Уманјени трећи',
      'Мален трећи',
      'Велики трећи',
      'Повећани трећи',
      'Уманјени четврти',
      'Савршен четврти',
      'Повећани четврти',
      'Уманјени пети',
      'Савршен пети',
      'Повећани пети',
      'Уманјени шести',
      'Мален шести',
      'Велики шести',
      'Повећани шести',
      'Уманјени седми',
      'Мален седми',
      'Велики седми',
      'Повећани седми',
      'Уманјени осмина',
      'Савршена осмина',
    ],
  },
  transposeKey: {
    text: 'Транспонуј у тоналитет',
    description: 'Транспонуј у тоналитет',
    labels: [
      'C# дур / A# мол',
      'F# дур / D# мол',
      'B дур / G# мол',
      'E дур / C# мол',
      'A дур / F# мол',
      'D дур / B мол',
      'G дур / E мол',
      'C дур / A мол',
      'F дур / D мол',
      'Bb дур / G мол',
      'Eb дур / C мол',
      'Ab дур / F мол',
      'Db дур / Bb мол',
      'Gb дур / Eb мол',
      'Cb дур / Ab мол',
    ],
  },
  transposeDirection: {
    text: 'Смер транспоновања',
    description: 'Смер транспоновања (горе/доле)',
    labels: ['Горе', 'Доле', 'Најближи'],
  },
  transposeButton: {
    text: 'Транспонујте',
    description: 'Примењује транспозицију на нотни текст; кодирање остаје непромењено.',
  },

  // Ренумерација такта
  renumberMeasureContinueAcrossIncompleteMeasures: {
    text: 'Настави преко непотпуних тактова',
    description: 'Настави бројање тактова преко непотпуних тактова (@metcon="false")',
  },
  renumberMeasuresUseSuffixAtMeasures: {
    text: 'Суфикс код непотпуних тактова',
    description: 'Користи бројни суфикс код непотпуних тактова (нпр. 23-cont)',
    labels: ['ништа', '-cont'],
  },
  renumberMeasuresContinueAcrossEndings: {
    text: 'Настави преко крајева',
    description: 'Настави бројање тактова преко крајева',
  },
  renumberMeasuresUseSuffixAtEndings: {
    text: 'Суфикс код крајева',
    description: 'Користи бројни суфикс код крајева (нпр. 23-a)',
  },

  // Напомене
  titleAnnotations: {
    text: 'Напомене',
    description: 'Поставке за напомене',
  },
  showAnnotations: {
    text: 'Прикажи напомене',
    description: 'Прикажи напомене у нотацији',
  },
  showAnnotationPanel: {
    text: 'Прикажи панел за напомене',
    description: 'Прикажи панел за напомене',
  },
  annotationDisplayLimit: {
    text: 'Максималан број напомена',
    description: 'Максималан број напомена за приказивање (велики бројеви могу усчитати mei-friend)',
  },

  // Факсимил
  titleFacsimilePanel: {
    text: 'Факсимил панел',
    description: 'Прикажи слике изворног издања, ако су доступне',
  },
  showFacsimilePanel: {
    text: 'Прикажи факсимил панел',
    description: 'Прикажи слике ноте из изворног издања које су приложене у елементу факсимила',
  },
  selectFacsimilePanelOrientation: {
    text: 'Положај факсимил панела',
    description: 'Одабери положај факсимил панела у односу на нотацију',
    labels: ['лево', 'десно', 'горе', 'доле'],
  },
  facsimileZoomInput: {
    text: 'Увећање факсимил слике (%)',
    description: 'Ниво увећања факсимил слике (у процентима)',
  },
  showFacsimileFullPage: {
    text: 'Прикажи целу страницу',
    description: 'Прикажи факсимил слику на целој страници',
  },
  showFacsimileZones: {
    text: 'Прикажи оквире за факсимил',
    description: 'Прикажи оквире за области факсимила',
  },
  editFacsimileZones: {
    text: 'Уреди области факсимила',
    description: 'Уреди области факсимила (повезаће оквире са областима факсимила)',
  },
  showFacsimileTitles: {
    text: 'Show facsimile titles', // TODO: translate
    description: 'Show facsimile titles above source images', // TODO: translate
  },
  titleMeiToolbox: { text: 'MEI алатница', description: 'Провере и измене кодирања, у панелу поред уређивача' },
  showMeiToolbox: {
    text: 'Прикажи MEI алатницу',
    description: 'Прикажи MEI алатницу са картицама Провери, Претвори, Пренумериши, Ид-ови, Факсимил и Поново исцртај',
  },
  selectMeiToolboxOrientation: {
    text: 'Положај MEI алатнице',
    description: 'Одаберите положај MEI алатнице у односу на уређивач',
    labels: ['лево', 'десно', 'горе', 'доле'],
  },

  // Елементи допуне
  titleSupplied: {
    text: 'Управљање уредничким садржајем',
    description: 'Контрола управљања <supplied> елементима',
  },
  showMarkup: {
    text: 'Прикажи елементе уредничких ознака',
    description: 'Истакни све елементе садржане у елементима уредничких ознака',
  },
  markupToPDF: {
    text: 'Прикажи ознаке у PDF-у',
    description: 'Прикажи уредничке ознаке при извозу у PDF',
  },
  alternativeVersionContent: {
    text: 'Садржај алтернативних кодирања',
    description:
      'Изаберите подразумевани садржај алтернативних кодирања: новонастала алтернативна кодирања су празна или копије изворног читања',
    labels: ['празно', 'копија'],
  },
  suppliedColor: {
    text: 'Изабери боју за <supplied> елементе',
    description: 'Изабери боју за истицање <supplied> елемената',
  },
  unclearColor: {
    text: 'Изабери боју за <unclear> елементе',
    description: 'Изабери боју за истицање <unclear> елемената',
  },
  sicColor: {
    text: 'Изабери боју за <sic> елементе',
    description: 'Изабери боју за истицање <sic> елемената',
  },
  corrColor: {
    text: 'Изабери боју за <corr> елементе',
    description: 'Изабери боју за истицање <corr> елемената',
  },
  origColor: {
    text: 'Изабери боју за <orig> елементе',
    description: 'Изабери боју за истицање <orig> елемената',
  },
  regColor: {
    text: 'Изабери боју за <reg> елементе',
    description: 'Изабери боју за истицање <reg> елемената',
  },
  addColor: {
    text: 'Изабери боју за <add> елементе',
    description: 'Изабери боју за истицање <add> елемената',
  },
  delColor: {
    text: 'Изабери боју за <del> елементе',
    description: 'Изабери боју за истицање <del> елемената',
  },
  respSelect: {
    text: 'Изабери одговорност за <supplied> елементе',
    description: 'Изабери одговорност ID-а',
  },
  selectionSelect: {
    text: 'Подразумевани избор за ознаке',
    description: 'Изаберите да ли нове ознаке обухватају изабране елементе, артикулације или предзнаке',
    labels: ['Изабрани елементи', 'Артикулација', 'Предзнаци'],
    valuesDescriptions: [
      'Додај ознаку изабраним елементима.',
      'Додај ознаку артикулацијама унутар избора.',
      'Додај ознаку предзнацима унутар избора.',
    ],
  },
  alternativeEncodingsGrp: {
    text: 'Додај алтернативно кодирање',
    description: 'Уметни елементе ознака који садрже више верзија.',
  },
  addChoiceText: {
    text: '<choice>',
    description: 'Групише више алтернативних кодирања за исто место у тексту. ',
  },
  choiceSicCorr: {
    description: 'Стави избор у <sic> и додај <corr>.',
  },
  choiceCorrSic: {
    description: 'Стави избор у <corr> и додај <sic>.',
  },
  choiceOrigReg: {
    description: 'Стави избор у <orig> и додај <reg>.',
  },
  choiceRegOrig: {
    description: 'Стави избор у <reg> и додај <orig>.',
  },
  choiceContentTarget: {
    description: 'Прво изаберите садржај за овај елемент преласком мишем преко <choice>.',
  },
  addSubstText: {
    text: '<subst>',
    description:
      '(замена) – Групише транскрипцијске елементе када се њихова комбинација треба сматрати једним захватом у тексту.',
  },
  substAddDel: {
    description: 'Стави избор у <add> и додај <del>.',
  },
  substDelAdd: {
    description: 'Стави избор у <del> и додај <add>.',
  },
  substContentTarget: {
    description: 'Прво изаберите садржај за овај елемент преласком мишем преко <subst>.',
  },
  editInterventionsGrp: {
    text: 'Додај уредничку интервенцију',
    description: 'Уметни елементе ознака којима се кодирају уреднички захвати.',
  },
  addSuppliedText: {
    text: '<supplied>',
    description: 'Садржи материјал који је транскриптор или уредник из било ког разлога додао.',
  },
  addUnclearText: {
    text: '<unclear>',
    description:
      'Садржи материјал који се не може са сигурношћу транскрибовати јер је у извору нечитак или неразговетан.',
  },
  addSicText: { text: '<sic>', description: 'Садржи очигледно нетачан или непрецизан материјал.' },
  addCorrText: {
    text: '<corr>',
    description: '(корекција) – Садржи исправан облик наизглед погрешног места.',
  },
  addOrigText: {
    text: '<orig>',
    description:
      '(оригинал) – Садржи материјал означен као веран оригиналу, уместо да је нормализован или исправљен.',
  },
  addRegText: {
    text: '<reg>',
    description: '(регуларизација) – Садржи материјал који је у неком смислу регуларизован или нормализован.',
  },
  descMarkupGrp: {
    text: 'Додај описну ознаку',
    description: 'Елементи ознака којима се кодирају захвати у изворном материјалу.',
  },
  addAddText: { text: '<add>', description: '(додатак) – Означава додатак тексту.' },
  addDelText: {
    text: '<del>',
    description:
      '(брисање) – Садржи податке које је аутор, преписивач, анотатор или коректор у изворном тексту избрисао, означио као избрисане или на други начин назначио као сувишне или неверодостојне.',
  },
  missingParentIdWarning: {
    text: 'Радња је могућа само ако надређени елемент има xml:id. Прво додајте xml:id-јеве у документ.',
  },
  handleMissingParentIdAbort: {
    text: 'Откажи',
  },
  handleMissingParentIdProceed: {
    text: 'Додај ID-јеве у MEI',
  },

  // ПОСТАВКЕ УРЕЂИВАЧА / ПОСТАВКЕ КОДМИРА
  editorSettingsHeader: {
    text: 'Поставке уређивача',
  },
  cmReset: {
    text: 'Подразумевано',
    description: 'Врати се на mei-friend подразумеване поставке',
  },
  titleAppearance: {
    text: 'Изглед уређивача',
    description: 'Контролише изглед уређивача',
  },
  zoomFont: {
    text: 'Величина фонта (%)',
    description: 'Промени величину фонта уређивача (у процентима)',
  },
  theme: {
    text: 'Тема',
    description: 'Изабери тему уређивача',
  },
  matchTheme: {
    text: 'Нотација одговара теми',
    description: 'Упари нотацију са темом боја уређивача',
  },
  tabSize: {
    text: 'Величина табулатора',
    description: 'Број празних места за сваки ниво увлачења',
  },
  lineWrapping: {
    text: 'Преламање линија',
    description: 'Да ли се линије преламају на крају панела или не',
  },
  lineNumbers: {
    text: 'Бројеви линија',
    description: 'Прикажи бројеве линија',
  },
  firstLineNumber: {
    text: 'Први број линије',
    description: 'Постави први број линије',
  },
  foldGutter: {
    text: 'Склапање кода',
    description: 'Омогући склапање кода путем рубова за склапање',
  },
  titleEditorOptions: {
    text: 'Понашање уређивача',
    description: 'Контролише понашање уређивача',
  },
  autoValidate: {
    text: 'Аутоматска валидација',
    description:
      'Аутоматски валидирај кодирање након сваке измене. Када је искључено, валидирај дугметом Валидирај у MEI алатници или кликом на икону статуса валидације.',
  },
  schemaValidate: {
    text: 'Валидација шеме',
    description:
      'Валидирај кодирање према његовој RelaxNG шеми: елементи, атрибути и вредности, како их одређује шема наведена у кодирању (xml-model) или његова верзија MEI-ја',
  },
  schematronValidate: {
    text: 'Schematron валидација',
    description:
      'Након валидације шеме валидирај и према Schematron правилима уграђеним у шему. Почиње када уређивач мирује две секунде и почиње изнова након сваке измене; споро за велика кодирања. Подразумевано укључено за шеме MEI 4.0.1, 5.0 и 5.1; за друге шеме траје неколико секунди дуже.',
  },
  validatorEngine: {
    text: 'Валидатор шеме',
    description:
      'Библиотека којом се кодирање проверава према његовој RelaxNG шеми: ' +
      'libxml2 (WebAssembly верзија коју пружа Verovio) или ' +
      'salve (JavaScript), који даје једну поруку по грешци и именује елемент и атрибут на који се односи',
  },
  autoCloseBrackets: {
    text: 'Аутоматско затварање заграда',
    description: 'Аутоматски затварај заграде приликом уноса',
  },
  autoCloseTags: {
    text: 'Аутоматско затварање ознака',
    description: 'Аутоматски затварај ознаке приликом уноса',
    type: 'bool',
  },
  matchTags: {
    text: 'Упаривање ознака',
    description: 'Истиче упарене ознаке око курсора уређивача',
  },
  showLinkedElements: {
    text: 'Прикажи повезане елементе',
    description: 'Истакни елементе на које се одабрани елемент позива (нпр. startid/endid/plist) у уређивачу и нотацији',
  },
  showTrailingSpace: {
    text: 'Истичи празна места на крају',
    description: 'Истиче непотребна празна места на крају линија',
  },
  keyMap: {
    text: 'Мапа тастера',
    description: 'Изабери мапу тастера',
  },

  // Поставке Веровиа
  verovioSettingsHeader: {
    text: 'Поставке Веровиа',
  },
  vrvReset: {
    text: 'Подразумевано',
    description: 'Поништи Веровио на меи-фриенд подразумеване поставке',
  },
  safariAutoValidateWarning: {
    text:
      'У Safariју mei-friend мора да проверава у самом прозору прегледача, ' +
      'јер се тамо провера не извршава у workeru. Уз укључену аутоматску проверу ' +
      'интерфејс се стога накратко зауставља после сваке измене, и то дуже ' +
      'што је кодирање веће. Искључите је да бисте проверавали по потреби, ' +
      'кликом на икону стања провере.',
  },

  // Alert поруке у main.js
  githubLoggedOutWarning: {
    text: `Излоговали сте се из меи-фриенд GitHub интеграције, али ваш прегледник је и даље пријављен на GitHub!
    <a href="https://github.com/logout" target="_blank">Кликните овде да се излогујете са GitHub-а</a>.`,
  },
  generateUrlError: {
    text: 'Није могуће генерисати URL за локални фајл ',
  },
  generateUrlSuccess: {
    text: 'URL успешно копиран у привремену меморију',
  },
  generateUrlNotCopied: {
    text: 'URL није копиран у привремену меморију, молимо покушајте поново!',
  },
  errorCode: { text: 'Код грешке' },
  submitBugReport: { text: 'Пошаљи извештај о грешци' },
  loadingSchema: { text: 'Учитавање шеме' },
  schemaLoaded: { text: 'Шема учитана' },
  noSchemaFound: { text: 'Нема информација о шеми у MEI.' },
  schemaNotFound: { text: 'Шема није пронађена' },
  errorLoadingSchema: { text: 'Грешка при учитавању шеме' },
  notValidated: { text: 'Није валидирано. Притисните овде да бисте валидирали.' },
  validatingAgainst: { text: 'Валидација против' },
  validatedAgainst: { text: 'Валидирано против' },
  validationMessages: { text: 'поруке о валидацији' },
  schemaValidation: { text: 'Валидација шеме' },
  schematronValidation: { text: 'Schematron валидација' },
  schematronValidationRunning: { text: 'у току…' },
  validationSwitchedOff: { text: 'искључено' },
  schematronValidationNoRules: { text: 'нема Schematron правила у шеми' },
  validationComplete: { text: 'Валидација завршена' },
  validationFailed: { text: 'Валидација није успела' },
  noErrors: { text: 'нема грешака' },
  errorsFound: { text: 'пронађене су грешке' }, // пронађено 5 грешака

  // GitHub-menu.js
  githubRepository: { text: 'Репозиторијум' },
  githubBranch: { text: 'Грана' },
  githubFilepath: { text: 'Путања' },
  githubCommit: { text: 'Комит' },
  githubCommitButton: { classes: { commitAsNewFile: { value: 'Комитуј као нови фајл' } }, value: 'Комитуј' },
  // Let's Encode! campaign mode (see lib/lets-encode.js)
  splashLetsEncode: {
    html:
      "<p>Дошли сте са <strong>Let's\u00a0Encode!</strong> да бисте радили на задатку кодирања. mei-friend је један од едитора које „Let's\u00a0Encode!“ нуди за овај рад. Користите <strong>Сачувај</strong> у менију <strong>Управљање задатком</strong> (горе лево) да успут чувате свој напредак, а <strong>Заврши задатак</strong> када завршите, да бисте дали свој допринос кампањи.</p>",
  },
  letsEncodeCompleteTaskButton: { text: 'Заврши задатак' },
  letsEncodeMenuLabel: { text: 'Управљање задатком' },
  letsEncodeLoggedInAs: { text: 'Пријављени сте као' },
  letsEncodeSaveButton: { text: 'Сачувај' },
  letsEncodeSaving: { text: 'Ваш рад се чува…' },
  letsEncodeSaveFailed: { text: 'Ваш рад није могао да буде сачуван.' },
  letsEncodeDismiss: { value: 'Затвори' },
  letsEncodeLastSave: { text: 'Последње чување:' },
  letsEncodeLastAutosave: { text: 'Аутоматски сачувано:' },
  letsEncodeSavedAt: { text: 'Сачувано' },
  letsEncodeExpiresAt: { text: 'Истиче' },
  letsEncodeTimeRemaining: { text: 'преостало за завршетак задатка' },
  letsEncodeHoursShort: { text: 'ч' },
  letsEncodeMinutesShort: { text: 'мин' },
  letsEncodeDaysShort: { text: 'д' },
  letsEncodeAgo: { text: 'пре {n}' },
  letsEncodeJustNow: { text: 'управо сада' },
  letsEncodeTimeExpired: { text: 'Време за завршетак овог задатка је истекло' },
  letsEncodeAutosaveMinutes: {
    title: 'Интервал аутоматског чувања (минути)',
    description:
      'Колико често се ваш рад аутоматски чува док уређујете, у минутима. Чува се само ако сте направили измене; 0 искључује аутоматско чување.',
  },
  titleLetsEncode: { title: 'Let\'s\u00a0Encode!', description: "Поставке „Let's\u00a0Encode!“ задатка на ком радите" },
  letsEncodeAbandonTaskButton: { text: 'Одустани од задатка' },
  letsEncodeKeepWorking: { value: 'Настави са радом' },
  letsEncodeCompleteAnyway: { value: 'Ипак заврши задатак' },
  letsEncodeAbandonConfirm: { value: 'Одустани од задатка' },
  letsEncodeNoChangesPrompt: {
    text:
      'Нисте мењали ово кодирање. И то се рачуна: завршавањем задатка бележи се да измене нису биле потребне. Можете и да наставите са радом.',
  },
  letsEncodeConfirmCompletePrompt: {
    text:
      "Желите ли да завршите овај задатак? Ваш рад ће бити сачуван и прослеђен платформи „Let's\u00a0Encode!“, а задатак ће бити затворен.",
  },
  letsEncodeValidating: { text: 'Ваше кодирање се проверава…' },
  letsEncodeInvalidPrompt: {
    text: 'Ваше кодирање још није исправан MEI, а задатак се може завршити тек када буде. Извештај о провери наводи проблеме и где се налазе. У међувремену можете наставити да чувате свој рад.',
  },
  letsEncodeCannotValidatePrompt: {
    text: 'Ваше кодирање тренутно не може да се провери, а задатак се може завршити тек када буде препознато као исправан MEI. Сачувајте свој рад и покушајте касније.',
  },
  letsEncodeAbandonPrompt: {
    text:
      "Одустати од овог задатка? Ваш рад на њему биће изгубљен, укључујући и оно што сте већ сачували, а платформа „Let's\u00a0Encode!“ биће обавештена да нисте завршили задатак.",
  },
  letsEncodeLoading: { text: "Учитавање вашег задатка са платформе „Let's\u00a0Encode!“…" },
  letsEncodeLogoLinkTitle: {
    text: "Отворите своју „Let's\u00a0Encode!“ кампању у новој картици (ваш задатак остаје отворен овде)",
  },
  letsEncodeDragOverlayText: { text: "Друге датотеке се не могу отворити током задатка „Let's\u00a0Encode!“." },
  letsEncodeCommitting: { text: 'Завршавање вашег задатка…' },
  letsEncodeCompleted: { text: "Задатак је завршен — враћамо вас на „Let's\u00a0Encode!“…" },
  letsEncodeCommitFailed: { text: 'Ваш задатак није могао да буде завршен.' },
  letsEncodeRetryButton: { value: 'Покушај поново' },
  letsEncodeAbandonButton: { value: "Повратак на „Let's\u00a0Encode!“" },
  letsEncodeNoCampaignError: {
    text:
      "Овај „Let's\u00a0Encode!“ линк је непотпун: не наводи ниједну кампању, па нема где да се пријави резултат. Молимо вратите се на „Let's\u00a0Encode!“ и поново отворите задатак.",
  },
  letsEncodeMissingParameterError: { text: "При предаји са платформе „Let's\u00a0Encode!“ недостајао је обавезан параметар:" },
  letsEncodeFileError: { text: 'Предати фајл није могао да буде отворен на GitHub-у.' },
  letsEncodeCloneError: { text: 'Ваш задатак није могао да буде учитан са GitHub-а.' },
  letsEncodeRemoteChangedError: {
    text: 'Фајл је измењен на GitHub-у док сте радили, па ваш рад није могао да буде сачуван.',
  },
  commitLog: { text: 'Запис комита' },
  githubDate: { text: 'Датум' },
  githubAuthor: { text: 'Аутор' },
  githubMessage: { text: 'Порука' },
  none: { text: 'Ништа' },
  commitFileNameText: { text: 'Име фајла' },
  cloneError: { text: 'Грешка при клонирању репозиторијума. ' },
  repoTooLargeError: { text: 'Репозиторијум је превелик за клонирање: ' },
  repoSizeWarning: {
    text: 'Да би отворио тражену датотеку са GitHub-а, mei-friend мора да клонира овај прилично велик репозиторијум. Да ли заиста желите да наставите? Количина података за преузимање: ',
  },
  repoSizeWarningCancel: {
    text: 'Откажи',
  },
  repoSizeWarningProceed: {
    text: 'Настави',
  },
  forkRepository: { text: 'Форкуј репозиторијум' },
  forkError: { text: 'Извињавамо се, није могуће форковање репозиторијума' },
  forkBranchMissingError: {
    text: 'Извињавамо се, ваш постојећи форк не садржи тражену грану и није је било могуће тамо креирати. Молимо ажурирајте или избришите свој форк и покушајте поново. Грана',
  },
  loadingFile: { text: 'Учитавање фајла' },
  loadFileError: { text: 'Извињавамо се, није могуће прочитати фајл из репозиторијума' },
  loadingFromGithub: { text: 'Учитавање са GitHub-а' },
  logOut: { text: 'Одјави се' },
  githubLogout: { text: 'Одјави се' },
  selectRepository: { text: 'Изаберите репозиторијум' },
  selectBranch: { text: 'Изаберите грану' },
  commitMessageInput: { placeholder: 'Ажурирано коришћењем mei-friend онлине' },
  reportIssueWithEncoding: { value: 'Пријави проблем са кодирањем' },
  clickToOpenInMeiFriend: { text: 'Кликните да отворите у mei-friend' },
  repoAccessError: { text: 'Извињавамо се, немогућ приступ репозиторијумима за датог корисника или организацију' },
  allComposers: { text: 'Сви композитори' }, // fork-repository.js

  // Utils renumber measures
  renumberMeasuresModalText: { text: 'Пребројавање тактова' },

  // Code checker @accid.ges
  accidGesCodeCheckerTitle: {
    text: 'Провера @accid.ges атрибута (против тонова, акциденталних тонова по тактовима и веза).',
  },
  metConCodeCheckerTitle: {
    text: 'Провера усклађености са тактом (бар један слој по систему има број доба наведен у тактовној ознаци).',
  },
  codeCheckerFix: { text: 'Исправи' },
  codeCheckerFixAll: { text: 'Исправи све' },
  codeCheckerIgnore: { text: 'Занемари' },
  codeCheckerIgnoreAll: { text: 'Занемари све' },
  codeCheckerStop: { text: 'Заустави' },
  codeCheckerStopped: { text: 'Провера заустављена.' },
  codeCheckerCheckingCode: { text: 'Проверавање кода...' },
  codeCheckerNoAccidMessagesFound: { text: 'Сви @accid.ges атрибути изгледају исправно.' },
  codeCheckerMeterConformanceMessage: { text: 'Сви тактови одговарају својим тактовним ознакама.' },
  codeCheckerMeasure: { text: 'Такт' },
  codeCheckerStaff: { text: 'Нотни систем' },
  codeCheckerNote: { text: 'Напомена' },
  codeCheckerHasBoth: { text: 'има и' },
  codeCheckerHasMultiple: { text: 'има више' },
  codeCheckerKeepOne: { text: 'Задржи један' },
  codeCheckerAnd: { text: 'и' },
  codeCheckerHasADurationOf: { text: 'има трајање' },
  codeCheckerInsteadOf: { text: 'уместо' },
  codeCheckerRemove: { text: 'Уклони' },
  codeCheckerFixTo: { text: 'Исправи на' },
  codeCheckerAdd: { text: 'Додај' },
  codeCheckerWithContradictingContent: { text: 'са контрадикторним садржајем' },
  codeCheckerWithAgreeingContent: { text: 'са подударним садржајем' },
  codeCheckerTiedNote: { text: 'Повезана нота' },
  codeCheckerNotSamePitchAs: { text: 'није истог тона као' },
  codeCheckerNotSameOctaveAs: { text: 'није исте октаве као' },
  codeCheckerNotSameAsStartingNote: { text: 'није исто као у почетној ноти' },
  codeCheckerExtra: { text: 'сувишно' }, // суперфлуозно
  codeCheckerHasExtra: { text: 'има сувишно' }, // има суперфлуозно
  codeCheckerLacksAn: { text: 'недостаје' },
  codeCheckerBecauseAlreadyDefined: { text: 'зато што је већ дефинисано раније у такту' },
  linkedElementsCodeCheckerTitle: {
    text: 'Провера повезаних елемената (референце преко startid, endid, plist и других атрибута повезивања).',
  },
  codeCheckerNoLinkedElementsIssues: {
    text: 'Све референце на повезане елементе пронађене су у кодирању.',
  },
  codeCheckerLinkedElementNotFound: { text: '— циљ није пронађен у кодирању' },
  codeCheckerLinkingAttrEmpty: { text: '— атрибут повезивања нема вредност' },
  codeCheckerPlistMultipleBlanks: { text: '— садржи вишеструке или сувишне размаке између ставки' },

  // Lyrics entry in the notation
  lyricsEntryNoNote: { text: 'Изаберите ноту, акорд или слог да бисте унели певани текст.' },
  lyricsEntryMarkup: { text: 'Овај слог садржи ознаке; молимо уредите га у кодирању.' },
  lyricsEntrySeveralSyllables: {
    text: 'Ова нота носи више слогова у једној строфи; молимо уредите их у кодирању.',
  },
  lyricsEntryEndOfLine: { text: 'Достигнута је последња нота; преостало налепљених слогова: {n}.' },
  lyricsEntryNotWritten: { text: 'Слог није могао да буде уписан у кодирање.' },
  lyricsEntryNotShown: { text: 'Унос певаног текста је завршен јер његова нота није могла да се прикаже у нотацији.' },
  lyricsEntryPull: { text: 'Повуци: кликните или превуците да бисте овај слог и оне иза њега преместили на ранију ноту' },
  lyricsEntryPush: { text: 'Гурни: кликните или превуците да бисте овај слог и оне иза њега преместили на каснију ноту' },
  lyricsEntryNoPull: { text: 'Певани текст може се повући само на ноту без слога непосредно испред њега.' },
  lyricsEntryNoPush: {
    text: 'Певани текст може се гурнути само тамо где пре следеће паузе следи нота без слога.',
  },
  lyricsEntryNothingToMove: { text: 'Овде нема слога који би се могао гурнути или повући.' },

  // Упозорење за недостајућим идентификаторима
  missingIdsWarningAlert: {
    text: 'mei-friend не може да се помери до изабраних елемената у кодирању. Молимо додајте идентификаторе у кодирање.',
  },
};
