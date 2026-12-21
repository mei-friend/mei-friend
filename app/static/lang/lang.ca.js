/**
 * Language file for Catalan / Katalanisch
 */

import * as att from '../lib/attribute-classes.js';
import { heart } from '../css/icons.js';
import { getChangelogUrl, getDocsUrl } from '../lib/utils.js';

export const lang = {
  // Pantalla d'inici
  aboutMeiFriend: { text: 'Sobre mei-friend' },
  showSplashScreen: {
    text: "Mostra la pantalla d'inici al carregar",
    description: "Mostra la pantalla d'inici de mei-friend quan es carrega l'aplicació",
  },
  splashUpdateIndicator: {
    html: `
      El text següent s'ha actualitzat des de l'última vegada que vas reconèixer la pantalla d'inici. Per a més detalls, si us plau <a href="${getChangelogUrl()}" target="_blank">consulta el registre de canvis</a>.`,
  },
  splashLastUpdated: { text: 'Text actualitzat per última vegada el: ' },
  splashBody: {
    html: `
      <p>
        mei-friend és un editor per a les <a href="https://music-encoding.org" target="_blank">codificacions musicals</a>, allotjat a
        <a href="https://mdw.ac.at" target="_blank">la Universitat de Música i Arts Escèniques de Viena</a>. 
        Consulta la nostra <a href="${getDocsUrl()}" target="_blank">documentació extensa</a> per a
        més informació.
      </p>
      <p>
        Tot i que mei-friend és una aplicació basada en el navegador, les teves dades personals (incloent-hi la codificació que estàs editant i la configuració de l'aplicació) s'emmagatzemen en el <a href="https://developer.mozilla.org/en-US/docs/Web/API/Window/localStorage" target="_blank">emmagatzematge local</a> del teu navegador i no s'emmagatzemen als nostres servidors. Per protegir les teves credencials d'accés a GitHub, la teva sessió d'inici de sessió de GitHub (incloent-hi el teu testimoni d'accés) es manté al servidor de mei-friend en lloc del teu navegador; el teu navegador només conserva un identificador de sessió opac.
      </p>
      <p>
        Les dades es transmeten a GitHub només quan ho sol·licites explícitament (per exemple, quan inicies sessió a GitHub, carregues la teva codificació des d'un repositori de GitHub o hi confirmes canvis, o quan sol·licites que s'executi un flux de treball de GitHub Action per a tu). De la mateixa manera, les dades es transmeten al proveïdor de Solid que hagis triat només quan ho sol·licites explícitament (per exemple, quan inicies sessió a Solid, o carregues o deses anotacions desacoblades). Per mantenir segures les teves credencials d'accés, totes les interaccions amb GitHub s'encaminen a través d'un servidor intermediari allotjat per la mdw – Universitat de Música i Arts Escèniques de Viena, que adjunta les teves credencials a aquestes sol·licituds a partir de la teva sessió d'inici de sessió. Aquest servidor actua com a intermediari entre el teu navegador i GitHub, i no emmagatzema el contingut transmès a través seu; com passa amb qualsevol servidor web, les metadades de les sol·licituds (com ara els noms dels repositoris i fitxers als quals accedeixes) poden aparèixer als seus registres tècnics.
      </p>
      <p>
        Fem servir <a href="https://matomo.org/" target="_blank">Matomo</a>
        per recopilar estadístiques d'ús anònimes. Aquestes inclouen la teva adreça IP truncada (que permet la geolocalització a
        nivell de país però sense identificació addicional), el teu navegador i sistema operatiu, des d'on has obert la pàgina (és a dir, el
        lloc web de referència), l'hora i durada de la teva visita i les pàgines que hi has visitat. Aquesta informació s'emmagatzema 
        a la instància de Matomo que s'executa als servidors de la Universitat de Música i Arts Escèniques de
        Viena i no es comparteix amb cap tercer.
      </p>
      <p>
        Les tablatures de llaüt es converteixen a MEI utilitzant 
        <a href="https://bitbucket.org/bayleaf/luteconv/" target="_blank">luteconv</a> desenvolupat per Paul Overell, 
        a través del servei <a href="https://codeberg.org/mdwRepository/luteconv-webui" target="_blank">luteconv-webui</a> 
        desenvolupat per Stefan Szepe i <a href="https://luteconv.mdw.ac.at" target="_blank">allotjat per la mdw</a>. 
        Aquest servei crea còpies accessibles a la web de les teves codificacions com a part del procés de conversió, 
        però aquestes només són accessibles a través d'un valor únic de hash d'enllaç i són eliminades periòdicament.
      </p>
      <p>
        La caixa d'eines Verovio es carrega des de <a href="https://verovio.org" target="_blank">https://verovio.org</a>, 
        allotjada per <a href="https://rism.digital/" target="_blank">RISM Digital Switzerland</a>. 
        Això permet a mei-friend de mantenir-se actualitzat amb l'última versió de la caixa d'eines
        i oferir la opció de totes les versions compatibles a través del panell de configuració. 
        Quan utilitzeu mei-friend, la vostra adreça IP és visible per RISM Digital.
      </p>
      <p>
        Finalment, la reproducció MIDI es presenta utilitzant la font de so SGM_plus proporcionada per Google Magenta i
        servida a través de googleapis.com. Per tant, la teva adreça IP és visible per a Google quan s'inicia la reproducció
        MIDI. Si no vols que això passi, abstén-te d'utilitzar la funció de reproducció MIDI.
      </p>
      <p>
        mei-friend està desenvolupat per
        <a href="https://iwk.mdw.ac.at/werner-goebl" target="_blank">Werner Goebl</a> i
        <a href="https://iwk.mdw.ac.at/david-weigl" target="_blank">David M. Weigl</a> al Departament d'Acústica Musical -
        Wiener Klangstil de la Universitat de Música i Arts Escèniques de Viena i està llicenciat sota la
        <a href="https://spdx.org/licenses/AGPL-3.0-or-later.html" target="_blank"
          >Llicència Pública General Affero de GNU versió 3.0 (GNU AGPLv3)</a
        >. Consulta la nostra <a href="${getDocsUrl('about/')}" target="_blank">pàgina d'agraïments</a> per a
        obtenir més informació sobre les persones que hi han col·labort i els components de codi obert reutilitzats en el nostre projecte.
        Agraim als nostres companys i companyes per la seva contribució i orientació.
      </p>
      <p>
        El desenvolupament de l'aplicació web de mei-friend està finançat per 
        <a href="https://fwf.ac.at" target="_blank">Austrian Science Fund (FWF)</a> en els projectes
        <a href="https://iwk.mdw.ac.at/signature-sound-vienna/" target="_blank"
          >P 34664-G (Signature Sound Vienna)</a
        >,
        <a href="https://e-laute.info" target="_blank">I 6019 (E-LAUTE)</a> i <a href="https://lets-encode.mdw.ac.at" target="_blank">PAT 2277625 (Let's\u00a0Encode!)</a>.
      </p>
    `,
  },
  splashGotItButtonText: { text: 'Ho he entès!' },
  splashVersionText: { text: 'Versió' },
  splashAlwaysShow: {
    text: "Mostra sempre aquesta pantalla d'inici",
    description: "Mostra sempre aquesta pantalla d'inici al carregar l'aplicació",
  },
  splashAlwaysShowLabel: {
    text: "Mostra sempre aquesta pantalla d'inici",
    description: "Mostra sempre aquesta pantalla d'inici al carregar l'aplicació",
  },

  // Main menu bar
  githubLoginLink: { text: 'Inicia sessió' },

  month: {
    jan: 'Gener',
    feb: 'Febrer',
    mar: 'Març',
    apr: 'Abril',
    may: 'Maig',
    jun: 'Juny',
    jul: 'Juliol',
    aug: 'Agost',
    sep: 'Setembre',
    oct: 'Octubre',
    nov: 'Novembre',
    dec: 'Desembre',
  },

  // FILE MENU ITEM / ELEMENT DEL MENU DE FITXER
  fileMenuTitle: { text: 'Fitxer' },
  openMeiText: { text: 'Obre fitxer' },
  openUrlText: { text: 'Obre URL' },
  openExample: {
    text: 'Repertori públic',
    description: 'Obre una llista de repertori de domini públic',
  },
  importMusicXml: { text: 'Importa MusicXML' },
  importHumdrum: { text: 'Importa Humdrum' },
  importPae: { text: 'Importa PAE, ABC' },
  saveMeiText: { text: 'Desa MEI' },
  saveMeiBasicText: { text: 'Desa com a MEI Basic' },
  saveMusicXml: { text: 'Desa com a MusicXML' },
  musicXmlExportFailed: { text: "L'exportació a MusicXML ha fallat" },
  saveSvg: { text: 'Desa SVG' },
  saveMidi: { text: 'Desa MIDI' },
  printPreviewText: { text: 'Visualitza PDF' },
  generateUrlText: { text: 'Genera URL de mei-friend' },

  // EDIT/CODE MENU ITEM / ELEMENT DEL MENU D'EDICIÓ/CODI
  editMenuTitle: { text: 'Codi' },
  undoMenuText: { text: 'Desfés' },
  redoMenuText: { text: 'Refés' },
  startSearchText: { text: 'Cerca' },
  findNextText: { text: 'Cerca següent' },
  findPreviousText: { text: 'Cerca anterior' },
  replaceMenuText: { text: 'Reemplaça' },

  // search panel of the editor
  searchPanelFind: { text: 'Cerca' },
  searchPanelReplace: { text: 'Reemplaça' },
  searchPanelMatchCase: { text: 'Distingeix majúscules i minúscules' },
  searchPanelWholeWord: { text: 'Només paraules senceres' },
  searchPanelRegex: { text: 'Utilitza una expressió regular' },
  searchPanelPrevious: { text: 'Resultat anterior (Maj+Retorn)' },
  searchPanelNext: { text: 'Resultat següent (Retorn)' },
  searchPanelClose: { text: 'Tanca (Esc)' },
  searchPanelToggleReplace: { text: 'Mostra o amaga el reemplaçament' },
  searchPanelReplaceOne: { text: 'Reemplaça' },
  searchPanelReplaceAll: { text: 'Reemplaça-ho tot' },
  searchPanelNoResults: { text: 'Cap resultat' },
  searchPanelOf: { text: 'de' },
  searchPanelInvalidRegex: { text: 'Expressió no vàlida' },

  // compare view of the editor (differences to the last commit)
  compareWithLastCommitText: { text: 'Compara amb l’últim commit' },
  githubCompareButton: { value: 'Mostra els canvis' },
  compareViewLastCommit: { text: 'Últim commit' },
  compareViewCurrent: { text: 'Codificació actual' },
  compareViewChanges: { text: 'Canvis' },
  compareViewNoChanges: { text: 'Cap canvi' },
  compareViewPrevious: { text: 'Canvi anterior' },
  compareViewNext: { text: 'Canvi següent' },
  compareViewIgnoreWhitespace: { text: 'Ignora els canvis d’espais i tabulacions (p. ex., el sagnat)' },
  compareViewMaximize: { text: 'Maximitza o restaura la vista de comparació' },
  compareViewClose: { text: 'Tanca (Escape)' },
  compareViewRevert: { text: 'Reverteix aquest canvi a l’últim commit' },
  compareViewCollapsed: { text: 'Text idèntic plegat. Feu clic per desplegar-lo.' },
  compareViewNotAvailable: { text: 'Aquest fitxer no té cap versió a l’últim commit amb què comparar.' },
  compareViewShowChanges: { text: 'Mostra els canvis des de l’últim commit' },
  compareViewUnchanged: { text: 'No disponible: la codificació no té canvis des de l’últim commit.' },
  compareViewNotFromGithub: { text: 'No disponible: només per a codificacions obertes des de GitHub.' },

  indentSelectionText: { text: 'Indentar selecció' },
  reformatEncodingText: {
    text: 'Reformata amb l\'analitzador XML',
    description:
      'Reformata tota la codificació amb l\'analitzador XML: atributs ordenats (primer xml:id, després alfabèticament), serialització XML normalitzada (p. ex. cometes dobles, elements buits com a etiquetes autotancades, referències de caràcter com a caràcters), totes les línies sagnades.',
  },
  reformatEncodingDone: { text: 'Codificació reformatada amb l\'analitzador XML ({lines} línies).' },
  reformatEncodingParseError: { text: 'No es pot reformatar: la codificació no és XML ben format.' },
  surroundWithTagsText: { text: 'Envoltar amb tags' },
  surroundWithLastTagText: { text: 'Envoltar amb ' },
  jumpToLineText: { text: 'Salta a la línia' },
  toMatchingTagText: { text: 'Anar al tag coincident' },
  manualValidateText: { text: 'Valida' },

  // VIEW MENU ITEM / ELEMENT DEL MENU DE VISUALITZACIÓ
  viewMenuTitle: { text: 'Visualització' },
  notationTop: { text: 'Notació a dalt' },
  notationBottom: { text: 'Notació a baix' },
  notationLeft: { text: "Notació a l'esquerra" },
  notationRight: { text: 'Notació a la dreta' },
  showSettingsMenuText: { text: 'Panell de configuració' },
  showAnnotationMenuText: { text: "Panell d'anotacions" },
  showFacsimileMenuText: { text: 'Panell de facsímil' },
  showPlaybackControlsText: { text: 'Controls de reproducció' },
  showMeiToolboxMenuText: { text: 'Caixa d’eines MEI' },
  facsimileTop: { text: 'Facsímil a dalt' },
  facsimileBottom: { text: 'Facsímil a baix' },
  facsimileLeft: { text: "Facsímil a l'esquerra" },
  facsimileRight: { text: 'Facsímil a la dreta' },
  meiToolboxTop: { text: 'Caixa d’eines MEI a dalt' },
  meiToolboxBottom: { text: 'Caixa d’eines MEI a baix' },
  meiToolboxLeft: { text: 'Caixa d’eines MEI a l’esquerra' },
  meiToolboxRight: { text: 'Caixa d’eines MEI a la dreta' },

  // MANIPULATE MENU ITEM / MANIPULACIÓ DELS ELEMENTS DEL MENÚ
  manipulateMenuTitle: { text: 'Manipula' },
  invertPlacementText: { text: 'Inverteix posició' },
  betweenPlacementText: { text: 'Posició entre' },
  addVerticalGroupText: { text: 'Afegeix grup vertical' },
  deleteText: { text: 'Esborra element' },
  pitchChromUpText: { text: 'Puja cromàticament' },
  pitchChromDownText: { text: 'Baixa cromàticament' },
  pitchUpDiatText: { text: 'Puja diatònicament' },
  pitchDownDiatText: { text: 'Baixa diatònicament' },
  pitchOctaveUpText: { text: 'Augmenta 1 octava' },
  pitchOctaveDownText: { text: 'Disminueix 1 octava' },
  staffUpText: { text: 'Element 1 pauta amunt' },
  staffDownText: { text: 'Element 1 pauta avall' },
  increaseDurText: { text: 'Augmenta durada' },
  decreaseDurText: { text: 'Disminueix durada' },
  toggleDotsText: { text: 'Afegeix un punt' },
  increaseHorizontalOffsetText: { text: 'Augmenta el desplaçament horitzontal' },
  decreaseHorizontalOffsetText: { text: 'Redueix el desplaçament horitzontal' },
  increaseVerticalOffsetText: { text: 'Augmenta el desplaçament vertical' },
  decreaseVerticalOffsetText: { text: 'Redueix el desplaçament vertical' },
  cleanAccidText: { text: 'Verificar @accid.ges' },
  meterConformanceText: { text: 'Verificar @metcon' },
  checkLinkedElementsText: { text: 'Verifica els elements enllaçats' },
  renumberMeasuresTestText: { text: 'Reenumera compassos (prova)' },
  renumberMeasuresExecText: { text: 'Reenumera compassos (execució)' },
  convertAttributesToElementsText: {
    text: 'Converteix atributs en elements',
    description:
      'Converteix els atributs que també es poden expressar com a elements en aquests elements, p. ex. @accid, @artic, @syl, @fermata, @tie, @slur, @gliss en notes i acords, o els atributs de clau, armadura i compàs a staffDef i scoreDef.',
  },
  convertAttributesToElementsSummary: { text: 'Atributs convertits en {list}.' },
  convertAttributesToElementsNone: { text: 'No s\'han trobat atributs que es puguin convertir en elements.' },
  convertAttributesToElementsProblems: { text: '{count} atributs no s\'han pogut convertir.' },
  // CHECKER PANEL
  meiToolboxTabCheck: {
    text: 'Comprova',
    description:
      'Comprova a la codificació les alteracions sonores (@accid.ges), les durades dels compassos (@metcon) i els enllaços entre elements (@startid, @endid, @plist, …). Llista cada problema trobat, amb una correcció quan és possible.',
  },
  meiToolboxTabConvert: {
    text: 'Converteix',
    description:
      'Converteix els atributs seleccionats en elements equivalents (com @accid en <accid>), o els elements de nou en atributs quan no es perd cap informació.',
  },
  meiToolboxTabRenumber: {
    text: 'Renumera',
    description:
      'Renumera els compassos (@n) de manera consecutiva, amb sufixos configurables per als compassos que en continuen un d’anterior i per als compassos de les caselles de repetició.',
  },
  meiToolboxCheckButton: { text: 'Comprova' },
  meiToolboxTestButton: { text: 'Prova', description: 'Llista què es canviaria, sense canviar la codificació' },
  meiToolboxRenumberButton: { text: 'Renumera' },
  meiToolboxAttrToElButton: { text: 'Atributs → elements' },
  meiToolboxElToAttrButton: { text: 'Elements → atributs', description: 'Converteix elements en atributs quan no es perd cap informació; els altres elements es conserven i es llisten.' },
  meiToolboxAll: { text: 'tots' },
  meiToolboxNone: { text: 'cap' },
  meiToolboxFilter: { text: 'Filtra els resultats' },
  meiToolboxRunAgain: { text: 'Torna a executar' },
  meiToolboxHideOptions: { text: 'Amaga les opcions' },
  meiToolboxOutdated: { text: '(la codificació ha canviat des d\'aleshores, els resultats poden estar desactualitzats)' },
  meiToolboxNoResults: { text: 'Encara no hi ha resultats. Trieu les opcions i executeu.' },
  meiToolboxGroupsSelected: { text: '{n} de {total} grups d\'atributs' },
  meiToolboxCheckAccidGes: { text: 'Alteracions (@accid.ges)' },
  meiToolboxCheckMetcon: { text: 'Durades dels compassos (@metcon)' },
  meiToolboxCheckLinked: { text: 'Elements enllaçats (@startid, @endid, @plist, …)' },
  meiToolboxClose: { text: 'Tanca la caixa d’eines MEI' },
  meiToolboxMoreTabs: { text: 'Més pestanyes' },
  meiToolboxTabValidate: {
    text: 'Valida',
    description:
      "Valida la codificació en dos passos: amb el seu esquema (RelaxNG), que defineix els elements i atributs permesos, i amb les regles Schematron incloses a l'esquema, que estableixen condicions addicionals (per exemple, que una lligadura d'expressió necessita un final). Els missatges es marquen a l'editor; feu clic en un missatge per anar a la seva línia. La icona d'estat de validació a la cantonada de l'editor mostra el resultat i obre aquesta pestanya.",
  },
  meiToolboxValidateButton: {
    text: 'Valida',
    description:
      'Valida la codificació ara, segons les opcions de sota. No cal mentre la validació automàtica està activada.',
  },
  meiToolboxValidateLine: { text: 'Línia' },
  meiToolboxValidateNothing: { text: 'Validació desactivada' },
  meiToolboxValidateAutomatic: { text: 'automàtica' },
  meiToolboxValidateOnDemand: { text: 'a petició' },
  meiToolboxTabIds: {
    text: 'Ids',
    description:
      'Afegeix xml:ids als elements que no en tenen, en dona un de nou a cada element o els elimina, excepte els que són referenciats. Les referències dins la codificació s’actualitzen.',
  },
  meiToolboxTabFacsimile: {
    text: 'Facsímil',
    description:
      'Enllaça la codificació amb imatges de pàgina: importa un facsímil d’un altre fitxer o afegeix les surfaces que falten, una per salt de pàgina.',
  },
  meiToolboxTabReformat: {
    text: 'Reformata',
    description:
      'Torna a escriure tota la codificació, mitjançant Verovio o l’analitzador XML, i estableix l’ordre d’atributs que mei-friend fa servir en reescriure elements.',
  },
  meiToolboxTabTranspose: {
    text: 'Transposa',
    description:
      'Transposa la notació a una altra tonalitat o per un interval. Només es transposa la notació; la codificació queda tal com és.',
  },
  meiToolboxIdsAdd: { text: 'Afegeix xml:id (als elements que no en tenen)' },
  meiToolboxIdsChange: {
    text: 'Canvia els xml:id (un de nou per a cada element)',
    description: 'Assigna un nou xml:id a cada element. Les referències dins d’aquesta codificació s’actualitzen, però els enllaços des d’altres fitxers, anotacions, eines de facsímil o URL que apunten als xml:id antics deixaran de funcionar.',
  },
  meiToolboxIdsRemove: { text: 'Elimina els xml:id (excepte els referenciats)' },
  meiToolboxIdsButton: { text: 'Aplica' },
  meiToolboxIdsAdded: { text: '{n} afegits' },
  meiToolboxIdsChanged: { text: '{n} canviats' },
  meiToolboxIdsRemoved: { text: '{n} eliminats' },
  meiToolboxIdsKept: { text: '{n} conservats' },
  meiToolboxIdsReferences: { text: '{n} referències actualitzades' },
  meiToolboxIdsKeptReason: { text: 'referenciat dins de la codificació' },
  meiToolboxIdsNothing: { text: 'Res a fer: no s’ha afegit, canviat ni eliminat cap xml:id.' },
  meiToolboxIdsCancelled: { text: 'Cancel·lat, la codificació no ha canviat.' },
  meiToolboxFacsimileInfo: {
    text: 'Enllaça la codificació amb les imatges de les pàgines: incorpora un facsímil d’un altre fitxer o afegeix les superfícies que encara falten, una per salt de pàgina.',
  },
  meiToolboxFacsimileIngest: { text: 'Incorpora un facsímil…' },
  meiToolboxFacsimileAddMissing: {
    text: 'Afegeix les superfícies que falten',
    description: 'Afegeix el que falta: un facsímil si no n’hi ha cap, una superfície amb un gràfic provisional per a cada pàgina que encara no en té, i pb@facs que hi apunta. Les pàgines s’associen a les superfícies ja existents, que es deixen tal com estan.',
  },
  meiToolboxFacsimileAdded: { text: 'Superfícies afegides: {n}' },
  meiToolboxFacsimileLinked: { text: 'Pàgines enllaçades a una superfície ja existent: {n}' },
  meiToolboxFacsimileCreated: { text: 'S’ha afegit el facsímil.' },
  meiToolboxFacsimileUpToDate: { text: 'Cada pàgina ja té la seva superfície; no s’ha afegit res.' },
  meiToolboxFacsimileZones: { text: '{n} zones' },
  meiToolboxFacsimileSummary: { text: '{surfaces} superfícies, {zones} zones' },
  meiToolboxFacsimileNone: { text: 'Aquesta codificació no té facsímil.' },
  meiToolboxReformatVerovio: {
    text: 'Amb Verovio',
    description: 'Deixa que Verovio torni a escriure la codificació a partir de la seva pròpia representació.',
  },
  meiToolboxReformatVerovioNote: {
    text: 'Verovio escriu la codificació a partir de la seva pròpia representació, amb el seu propi format i ordre d’atributs.',
  },
  meiToolboxReformatXml: {
    text: 'Amb l’analitzador XML',
    description: 'Reformata la codificació amb l’analitzador XML: el contingut es manté, només canvien el format i l’ordre dels atributs. Igual que Codi → Reformata amb l’analitzador XML.',
  },
  meiToolboxReformatUnchanged: { text: 'La codificació no ha canviat.' },
  meiToolboxReformatDone: { text: '{lines} línies' },
  meiToolboxAttributeOrder: {
    text: 'Ordre dels atributs',
    description: 'L’ordre en què s’escriuen els atributs cada vegada que mei-friend torna a escriure un element.',
    labels: ['tal com està codificat', 'alfabèticament', 'xml:id primer, després alfabèticament', 'personalitzat…'],
  },
  meiToolboxAttributeOrderPattern: {
    text: 'Patró d’ordre',
    description: 'Noms d’atribut separats per espais o comes, en l’ordre que vulgueu, p. ex. «xml:id n label *». Un nom acabat en * concorda amb tots els atributs amb aquest prefix (clef.*). Un sol * representa tots els atributs no anomenats, per ordre alfabètic; sense ell conserven el seu ordre al final. Les declaracions d’espais de noms sempre van primer.',
  },

  // MEI TOOLBOX: Transpose tab
  meiToolboxTransposeInfo: {
    text: 'Només transposa la notació; la codificació queda tal com és, llevat de la indicació de sota. Per transposar també la codificació, transposeu aquí i després reescriviu-la amb «Amb Verovio» a la pestanya Reformata.',
  },
  meiToolboxTransposeReset: {
    text: 'Restableix',
    description: 'Elimina la transposició, de manera que la notació es torna a mostrar a l’altura codificada.',
  },
  meiToolboxTransposeDone: { text: 'La notació s’ha transposat ({what}).' },
  meiToolboxTransposeRemoved: { text: 'S’ha eliminat la transposició.' },
  meiToolboxTransposeNone: { text: 'Res a fer: no hi ha cap transposició aplicada.' },
  meiToolboxTransposeAddDirective: {
    text: 'Afegeix una indicació de transposició',
    description:
      'Escriu al pgHead de la partitura una línia que indica la tonalitat a què es transposa i la tonalitat de la codificació. S’elimina quan es restableix la transposició.',
  },
  meiToolboxTransposeDirectiveText: { text: 'Transposat a {new}\nOriginal: {original}' },
  meiToolboxTransposeDirectiveUnknown: { text: 'Transposat: {what}' },
  meiToolboxTransposeDirectiveAdded: { text: 'La indicació de transposició s’ha escrit al pgHead.' },
  meiToolboxTransposeDirectiveRemoved: { text: 'La indicació de transposició s’ha eliminat del pgHead.' },
  // MEI toolbox: Lyrics tab
  meiToolboxTabLyrics: {
    text: 'Lletra',
    description:
      'La lletra d’una estrofa d’un pentagrama com a text pla. El camp de text mostra la lletra a partir de la nota inicial; editeu-la, escriviu-la o enganxeu-la allà, i «Aplica» l’escriu a les notes.',
  },
  meiToolboxLyricsInfo: {
    text: 'Una síl·laba per nota, per exemple: In ei-nem Bäch-lein hel-le, da schoss in fro--her__ Eil. Un guionet uneix les síl·labes d’una paraula, un guió baix traça una línia d’extensió després d’una paraula; cada guionet o guió baix addicional manté la síl·laba una nota més, amb espais entre ells o sense. Un asterisc deixa una nota sense síl·laba. Les síl·labes entre claus contenen marcatge o una elisió i es queden tal com són.',
  },
  meiToolboxLyricsPlaceholder: { text: 'In ei-nem Bäch-lein hel-le,\nda schoss in fro--her__ Eil\ndie lau-ni-sche Fo-rel-le\nvor-ü-ber__ wie ein Pfeil.' },
  meiToolboxLyricsSetStart: {
    text: 'Comença a la nota seleccionada',
    description:
      'Pren la nota, l’acord o la síl·laba seleccionats a la notació com el lloc on comença el text, i mostra la lletra des d’allà fins al final del pentagrama. Si hi ha diverses notes d’un pentagrama seleccionades, el text correspon al tram que va de la primera a l’última.',
  },
  meiToolboxLyricsNoStart: {
    text: 'Encara no hi ha nota inicial: seleccioneu una nota a la notació i feu clic a «Comença a la nota seleccionada».',
  },
  meiToolboxLyricsStartLost: { text: 'La nota inicial {id} ja no és a la codificació; torneu-la a establir.' },
  meiToolboxLyricsEndLost: {
    text: 'La nota amb què acaba el tram ja no és en aquest pentagrama; torneu a establir la nota inicial.',
  },
  meiToolboxLyricsMeasure: { text: 'c. {n}' },
  meiToolboxLyricsScopeStaff: { text: 'Pentagrama {n}' },
  meiToolboxLyricsScopeLayer: { text: 'capa {n}' },
  meiToolboxLyricsScopeVerse: { text: 'estrofa {n}' },
  meiToolboxLyricsScopeFrom: { text: 'des de {note}' },
  meiToolboxLyricsScopeTo: { text: 'fins a {note}' },
  meiToolboxLyricsScopeToEnd: { text: 'fins al final del pentagrama' },
  meiToolboxLyricsVerse: {
    text: 'Estrofa',
    description: 'El número de l’estrofa que es mostra i s’escriu.',
  },
  meiToolboxLyricsPerSlur: {
    text: 'Una síl·laba per lligadura d’expressió',
    description:
      'Les notes sota una lligadura d’expressió comparteixen una sola síl·laba, de manera que un melisma marcat amb una lligadura no necessita guions baixos. En canviar aquesta opció, el text es torna a distribuir sota les notes: si això posa síl·labes en altres notes, «Aplica» les escriu; «Recarrega des de la codificació» mostra la lletra tal com la llegeix l’opció. Les síl·labes que la codificació té en notes sota una lligadura d’expressió es mostren al text; amb l’opció activada, «Aplica» redistribueix la lletra a una síl·laba per lligadura.',
  },
  meiToolboxLyricsCountText: { text: 'Text: {syllables} síl·labes en {notes} notes' },
  meiToolboxLyricsCountNotes: { text: 'codificació: {notes} notes que poden portar una síl·laba' },
  meiToolboxLyricsInSync: { text: 'sincronitzat amb la codificació' },
  meiToolboxLyricsNotApplied: { text: '{n} canvis sense aplicar' },
  meiToolboxLyricsNotAppliedOne: { text: '1 canvi sense aplicar' },
  meiToolboxLyricsNotWritten: { text: 'encara no és a la codificació: establiu una nota inicial i apliqueu' },
  meiToolboxLyricsTabDirty: { text: 'El text d’aquesta pestanya té canvis que no s’han aplicat a la codificació.' },
  meiToolboxLyricsApplyButton: {
    text: 'Aplica',
    description:
      'Escriu el text a les notes, a partir de la nota inicial, en un sol pas que es pot desfer. El text és tot el que hi ha al seu tram: les notes que deixa sense síl·laba perden la seva.',
  },
  meiToolboxLyricsReload: {
    text: 'Recarrega des de la codificació',
    description: 'Descarta els canvis del camp de text i mostra la lletra tal com la té la codificació.',
  },
  meiToolboxLyricsHyphenate: {
    text: 'Separa en síl·labes',
    description:
      'Posa guionets entre les síl·labes de les paraules, segons les regles de partició de mots de la llengua triada: al text seleccionat, o a tot el text. Les paraules que ja tenen un guionet es queden tal com són, de manera que una segona passada conserva les vostres correccions. Només canvia el text; «Aplica» l’escriu a les notes. Comproveu el resultat: les regles estan fetes per a text imprès i de tant en tant se’ls escapa una síl·laba.',
  },
  meiToolboxLyricsLanguage: {
    labels: ['Llengua…', 'Detecta la llengua', 'Anglès', 'Francès', 'Alemany', 'Italià', 'Llatí'],
  },
  meiToolboxLyricsLanguageInfo: {
    text: 'La llengua amb les regles de partició de la qual se separen les paraules. S’estableix a partir de xml:lang allà on la codificació l’indica a la lletra; si no, és la llengua triada l’última vegada. «Detecta la llengua» reconeix la llengua per les paraules curtes del text i necessita una o dues línies; si no en troba cap, o no la correcta, trieu la llengua vosaltres mateixos.',
  },
  meiToolboxLyricsLanguageDetected: { text: 'Detectada: {language}' },
  meiToolboxLyricsHyphenated: { text: '{n} paraules separades' },
  meiToolboxLyricsHyphenatedOne: { text: '1 paraula separada' },
  meiToolboxLyricsHyphenatedNone: { text: 'cap paraula separada' },
  meiToolboxLyricsHyphenatedKept: { text: 'ja separades: {n}' },
  meiToolboxLyricsHyphenateFailed: {
    text: 'No s’han pogut carregar les regles de partició de mots de la llengua «{language}».',
  },
  meiToolboxLyricsApplied: { text: 'aplicada' },
  meiToolboxLyricsUnderneath: {
    text: 'La lletra de la codificació ha canviat des que es va editar el camp de text; «Aplica» la sobreescriuria tal com es llista.',
  },
  meiToolboxLyricsReadProtected: {
    text: 'Síl·labes escrites entre claus: {n}. Contenen marcatge o una elisió, no es poden editar aquí i s’han de quedar a les seves notes.',
  },
  meiToolboxLyricsNothing: {
    text: 'La lletra de dalt coincideix ara amb la de la codificació. Si la modifiqueu, els efectes sobre la codificació es mostraran aquí.',
  },
  meiToolboxLyricsMore: { text: '… i {n} més' },
  meiToolboxLyricsSummary: { text: '{syllables} síl·labes' },
  meiToolboxLyricsUnchanged: { text: '{n} sense canvis' },
  meiToolboxLyricsAdded: { text: '{n} noves' },
  meiToolboxLyricsChanged: { text: '{n} canviades' },
  meiToolboxLyricsRemoved: { text: '{n} eliminades' },
  meiToolboxLyricsExtenders: { text: 'línies d’extensió: {added} afegides, {dropped} eliminades' },
  meiToolboxLyricsProblemsTest: { text: 'problemes ({n}): «Aplica» no escriuria res' },
  meiToolboxLyricsProblems: { text: 'problemes ({n}): no s’ha escrit res' },
  meiToolboxLyricsLeftOver: { text: 'síl·labes sense nota: {n}' },
  meiToolboxLyricsDropped: { text: 'síl·labes descartades per falta de notes: {n}' },
  meiToolboxLyricsSurplus: { text: 'Síl·labes sense nota, que es descartarien ({n}): {text}' },
  meiToolboxLyricsSurplusDropped: { text: 'Síl·labes descartades per falta de notes ({n}): {text}' },
  meiToolboxLyricsProtected: {
    text: 'porta {syllable}, que no es pot editar aquí; el text l’ha de conservar, entre claus, en aquesta nota.',
  },
  meiToolboxLyricsMisplaced: {
    text: '{syllable} no és el que porta aquesta nota; una síl·laba entre claus no es pot canviar ni moure aquí.',
  },
  meiToolboxLyricsNoId: { text: 'no té xml:id i no s’hi pot escriure; afegiu primer els xml:id a la pestanya Ids.' },
  meiToolboxLyricsUnderSlur: {
    text: 'Notes sota una lligadura d’expressió que porten una síl·laba: {n}. Amb «Una síl·laba per lligadura d’expressió» activada, «Aplica» torna a distribuir la lletra, una síl·laba per lligadura; desactiveu l’opció per deixar-les on són.',
  },
  meiToolboxLyricsUnderSlurNote: { text: 'sota una lligadura d’expressió' },
  meiToolboxLyricsSlurSwitchedOff: {
    text: '«Una síl·laba per lligadura d’expressió» està desactivada per a aquesta codificació, perquè té síl·labes en notes sota lligadures d’expressió ({n}). Activeu-la per tornar a distribuir la lletra, una síl·laba per lligadura.',
  },
  meiToolboxLyricsSlursNotRead: {
    text: 'Lligadures d’expressió sense nota inicial ni final (@startid, @endid), que no s’han llegit com a melismes: {n}.',
  },

  codeCheckerFixShown: { text: 'Corregeix els {n} mostrats' },
  codeCheckerIgnoreShown: { text: 'Ignora els {n} mostrats' },
  convertGroupAccid: { text: 'Alteracions escrites (@accid)' },
  convertGroupAccidGes: { text: 'Alteracions sonores (@accid.ges)' },
  convertGroupArtic: { text: 'Articulacions (@artic, @artic.ges)' },
  convertGroupSyl: { text: 'Lletra (@syl)' },
  convertGroupFermata: { text: 'Calderons (@fermata)' },
  convertGroupTie: { text: 'Lligadures de prolongació (@tie)' },
  convertGroupSlur: { text: 'Lligadures d\'expressió (@slur)' },
  convertGroupGliss: { text: 'Glissandos (@gliss)' },
  convertGroupDefinitions: { text: 'Clau, armadura, compàs, mensuració (staffDef, scoreDef)' },
  convertGroupLabels: { text: 'Símbols de grup i etiquetes (staffGrp, staffDef)' },
  convertAttributesToElementsTestSummary: { text: 'Els atributs es convertirien en {list}.' },
  convertElementsToAttributesSummary: { text: 'Elements convertits en atributs: {list}.' },
  convertElementsToAttributesTestSummary: { text: 'Els elements es convertirien en atributs: {list}.' },
  convertElementsToAttributesProblems: { text: 'No s\'han pogut convertir {count} elements.' },
  convertElementsToAttributesNone: { text: 'No s\'han trobat elements que es puguin convertir en atributs.' },
  elementsToAttributesConfirmation: { text: '<b>Elements → atributs</b>\n\nAtenció: aquesta operació pot trencar enllaços externs.\n\n{count} dels elements que es convertiran tenen un xml:id, que s\'elimina juntament amb l\'element. Els elements referenciats dins d\'aquest fitxer no es converteixen.\n\nEls enllaços d\'altres fitxers, les anotacions desades fora d\'aquest fitxer, les eines de facsímil o els URL que apunten a aquests xml:id deixaran de funcionar.' },
  elementsToAttributesProceed: { text: 'Converteix' },
  elementsToAttributesCancel: { text: 'Cancel·la' },
  convertScopeAll: { text: 'Abast: tota la codificació (seleccioneu text a l\'editor per restringir la conversió)' },
  convertScopeSelection: { text: 'Abast: selecció, línies {from}–{to}' },
  convertSelectionSuffix: { text: 'selecció' },
  renumberMeasuresStartNumber: {
    text: 'Número inicial',
    description:
      'Número del primer compàs complet; tots els compassos següents es numeren a partir d’aquest. Un primer compàs incomplet (@metcon="false", p. ex. una anacrusi) rep un número menys, de manera que amb el número inicial 1 rep el 0 (tret que ‘Continuar a través de compassos incomplets’ estigui activat).',
  },
  renumberMeasuresRestartAtMdiv: {
    text: 'Reinicia a cada mdiv',
    description:
      'Torna a numerar des del número inicial a cada mdiv (moviment), en lloc de continuar comptant al llarg de tota la codificació.',
  },
  renumberMeasuresUnchanged: { text: 'sense canvis' },
  renumberMeasuresSummary: { text: '{total} compassos, {changed} renumerats.' },
  renumberMeasuresSummaryTest: { text: '{total} compassos, {changed} es renumerarien.' },
  renumberMeasuresNoMeasures: { text: 'No s\'han trobat compassos.' },
  addIdsText: { text: 'Afegeix IDs a MEI' },
  removeIdsText: { text: 'Elimina IDs de MEI' },
  changeIdsText: {
    text: 'Canvia IDs a MEI (trenca els enllaços externs)',
    description:
      'Assigna un nou xml:id a cada element (o als elements seleccionats). Les referències dins d’aquest fitxer s’actualitzen, però els enllaços des d’altres fitxers, anotacions, eines de facsímil o URL que apunten als xml:id antics deixaran de funcionar.',
  },
  changeIdsConfirmation: {
    text: '<b>Canvia IDs a MEI</b>\n\nAtenció: aquesta operació trenca els enllaços externs.\n\nEs canviaran {changed} xml:id i s’afegiran {added} xml:id nous; s’actualitzaran {references} referències dins d’aquest fitxer.\n\nEls enllaços des d’altres fitxers, anotacions, eines de facsímil o URL que apunten als xml:id antics deixaran de funcionar.',
  },
  changeIdsProceed: { text: 'Canvia IDs' },
  changeIdsCancel: { text: 'Cancel·la' },
  reRenderMeiVerovio: { text: 'Torna a renderitzar via Verovio' },
  addFacsimile: { text: 'Afegeix element facsímil' },
  ingestFacsimileText: { text: 'Incorpora facsímil' },
  ingestFacsimileTitle: { text: 'Incorporant el facsímil' },
  ingestFacsimileProgress: { text: '{file}: {done} de {total} zones processades.' },
  ingestFacsimileDoneTitle: { text: 'Facsímil incorporat' },
  ingestFacsimileStoppedTitle: { text: 'Incorporació del facsímil aturada' },
  ingestFacsimileSummary: {
    text: 'Facsímil de {file} amb {surfaces} superfícies (surface) i {zones} zones inserit abans de body; atributs @facs afegits a {added} elements.',
  },
  ingestFacsimileStopped: {
    text: 'Aturat després de {done} de {total} zones. Els canvis fets fins ara es poden desfer en un sol pas.',
  },
  ingestFacsimileProblems: { text: "S'han trobat {count} problemes:" },
  ingestFacsimileNotFound: { text: '{type} amb n="{n}" no trobat.' },
  ingestFacsimileNotUnique: { text: '{type} amb n="{n}" no és únic.' },
  ingestFacsimileNoId: { text: '{type} amb n="{n}" no té xml:id, @facs no afegit.' },
  ingestFacsimileNotInEditor: { text: '{type} amb n="{n}" no trobat a l\'editor, @facs no afegit.' },
  ingestFacsimileNoFacsimile: {
    text: "La incorporació del facsímil ha fallat: no s'ha trobat cap element facsimile a {file}.",
  },
  ingestFacsimileNoBody: {
    text: "La incorporació del facsímil ha fallat: no s'ha trobat cap element body a la codificació.",
  },
  ingestFacsimileNoBodyInEditor: {
    text: "No s'ha trobat cap element body a l'editor, l'element facsimile no s'ha inserit.",
  },

  // INSERT MENU ITEM / INSERCIÓ DELS ELEMENTS DEL MENÚ
  insertMenuTitle: { text: 'Insereix' },
  addNoteText: { text: 'Afegeix nota' },
  convertNoteToRestText: { text: 'Nota(es) <=> silenci(s)' },
  toggleChordText: { text: 'Nota(es) <=> acord' },
  addDoubleSharpText: { html: 'Doble sostingut &#119082;' },
  addSharpText: { html: 'Sostingut &#9839;' },
  addNaturalText: { html: 'Becaire &#9838;' },
  addFlatText: { html: 'Bemoll &#9837;' },
  addDoubleFlatText: { html: 'Doble bemoll &#119083;' },
  addTempoText: { text: 'Tempo' },
  addDirectiveText: { text: 'Anotació de sistema (directive)' },
  addDynamicsText: { text: 'Dinàmica' },
  addLyricsText: { text: 'Lletra' },
  addSlurText: { text: "Lligadura d'expressió" },
  addTieText: { text: 'Lligadura de prolongació' },
  addCrescendoHairpinText: { text: 'Crescendo' },
  addDiminuendoHairpinText: { text: 'Diminuendo' },
  addBeamText: { text: 'Barra (unir pliques)' },
  addBeamSpanText: { text: 'Amplada de la barra' },
  addArpeggioText: { text: 'Arpegi' },
  addFermataText: { text: 'Calderó' },
  addGlissandoText: { text: 'Glissando' },
  addPedalDownText: { text: 'Pedal (accionar)' },
  addPedalUpText: { text: 'Pedal (desaccionar)' },
  addTrillText: { text: 'Trinat' },
  addTurnText: { text: 'Grupetto' },
  addTurnLowerText: { text: 'Grupetto invertit' },
  addMordentText: { text: 'Mordent' },
  addMordentUpperText: { text: 'Mordent superior' },
  addOctave8AboveText: { text: 'Octava (8va per sobre)' },
  addOctave15AboveText: { text: 'Octava (15va per sobre)' },
  addOctave8BelowText: { text: 'Octava (8va per sota)' },
  addOctave15BelowText: { text: 'Octava (15va per sota)' },
  addGClefChangeBeforeText: { text: 'Clau de sol abans' },
  addGClefChangeAfterText: { text: 'Clau de sol després' },
  addFClefChangeBeforeText: { text: 'Clau de fa abans' },
  addFClefChangeAfterText: { text: 'Clau de fa després' },
  addCClefChangeBeforeText: { text: 'Clau de do abans' },
  addCClefChangeAfterText: { text: 'Clau de do després' },
  toggleStaccText: { text: 'Staccato' },
  toggleAccentText: { text: 'Accent' },
  toggleTenutoText: { text: 'Tenuto' },
  toggleMarcatoText: { text: 'Marcato' },
  toggleStaccissText: { text: 'Staccatissimo' },
  toggleSpiccText: { text: 'Spiccato' },

  // HELP MENU ITEM / ELEMENTS DEL MENÚ D'AJUDA
  helpMenuTitle: { text: 'Ajuda' },
  goToHelpPageText: { text: "Pàgines d'ajuda de mei-friend" },
  goToCheatSheet: { text: 'Full de trucs de mei-friend' },
  showChangelog: { text: 'Mostra el registre de canvis de mei-friend' },
  goToGuidelines: { text: 'Mostra les directrius MEI' },
  consultGuidelinesForElementText: { text: "Consulta les directrius per a l'element actual" },
  provideFeedback: { text: 'Proporciona feedback' },
  resetDefault: { text: 'Restableix per defecte' },

  // panel icons / icones del panell
  showMidiPlaybackControlBarButton: { description: 'Activa/desactiva la barra de control de reproducció MIDI' },
  showFacsimileButton: { description: 'Activa/desactiva el panell del facsímil' },
  showAnnotationsButton: { description: "Activa/desactiva el panell d'anotacions" },
  showSettingsButton: { description: 'Mostra el panell de configuració' },

  // Footer texts // Textos del peu de pàgina
  leftFooter: {
    html:
      'Allotjat per <a href="https://iwk.mdw.ac.at" target="_blank">IWK</a> ' +
      'a <a href="https://mdw.ac.at" target="_blank">mdw</a>, amb ' +
      heart +
      ' des de Viena. ' +
      '<a href="https://iwk.mdw.ac.at/impressum" target="_blank">Avís legal</a>.',
  },
  loadingVerovio: { text: "S'està carregant Verovio" },
  verovioLoaded: { text: 'carregat' },
  convertedToPdf: { text: 'convertit a PDF' },
  statusBarCompute: { text: 'Calcular' },
  notationStaleXmlInvalid: { text: 'Representació en pausa: esperant XML vàlid' },
  notationErrorBadgeLabel: { text: 'Error de Verovio:' },
  notationErrorBadgeLabelPlural: { text: 'Errors de Verovio:' },
  notationWarningBadgeLabel: { text: 'Advertiment de Verovio:' },
  notationWarningBadgeLabelPlural: { text: 'Advertiments de Verovio:' },
  notationBadgeClickToExpand: { text: 'feu clic per desplegar' },
  notationBadgeClickToContract: { text: 'feu clic per plegar' },
  middleFooterPage: { text: 'pàgina' },
  middleFooterOf: { text: 'de' },
  middleFooterLoaded: { text: 'carregat' },

  // control menu / menú de control
  verovioIcon: {
    description: `activitat del worker mei-friend: 
    la rotació en sentit horari indica activitat de Verovio, 
    la velocitat de la rotació en sentit antihorari indica activitat del worker`,
  },
  decreaseScaleButton: { description: 'Disminueix la notació' },
  verovioZoom: { description: 'Escala la grandària de la notació' },
  increaseScaleButton: { description: 'Aumenta la notació' },
  pagination1: { html: 'Pàgina ' },
  pagination3: { html: ' de' },
  sectionSelect: { description: "Navega per l'estructura d'encodings de secció/ending" },
  firstPageButton: { description: 'Ves a la primera pàgina' },
  previousPageButton: { description: 'Ves a la pàgina anterior' },
  paginationLabel: {
    description: 'Navegació per pàgines: fes clic per introduir manualment el número de pàgina que es mostrarà',
  },
  nextPageButton: { description: 'Ves a la següent pàgina' },
  lastPageButton: { description: "Ves a l'última pàgina" },
  flipCheckbox: { description: "Gira automàticament la pàgina fins a la posició del cursor d'encoding" },
  flipButton: { description: "Gira manualment la pàgina fins a la posició del cursor d'encoding" },
  breaksSelect: { description: 'Defineix el comportament de les ruptures de sistema/pàgina de la notació' },
  breaksSelectNone: { text: 'Cap' },
  breaksSelectAuto: { text: 'Automàtic' },
  breaksSelectMeasure: { text: 'Compàs' },
  breaksSelectLine: { text: 'Sistema' },
  breaksSelectEncoded: { text: 'Sistema i pàgina' },
  breaksSelectSmart: { text: 'Intel·ligent' },
  choiceSelect: { description: 'Trieu el contingut mostrat pels elements de selecció' },
  choiceDefault: { text: '(opció per defecte)' },
  noChoice: { text: '(cap opció disponible)' },
  updateControlsLabel: {
    text: 'Actualitzar',
    description: "Comportament d'actualització dels controls de la notació després de canvis en l'encoding",
  },
  liveUpdateCheckbox: { description: 'Actualitza automàticament la notació després de canvis en la codificació' },
  codeManualUpdateButton: { description: 'Actualitza la notació manualment' },
  engravingFontSelect: { description: 'Selecciona la font de gravat' },
  textFontSelect: { description: 'Selecciona la font del text' },
  backwardsButton: { description: "Navega a l'esquerra en la notació" },
  forwardsButton: { description: 'Navega a la dreta en la notació' },
  upwardsButton: { description: 'Navega cap amunt en la notació' },
  downwardsButton: { description: 'Navega cap avall en la notació' },
  speedLabel: {
    text: 'Mode de velocitat',
    description:
      'En el mode de velocitat, només esenvia la pàgina actual a Verovio per reduir el temps de renderització amb fitxers grans',
  },

  // PDF/print preview panel / panell de vista prèvia PDF/impressió
  pdfSaveButton: { text: 'Desa PDF', description: 'Desa com a PDF' },
  pdfCloseButton: { description: "Tanca la vista d'impressió" },
  pagesLegendLabel: { text: 'Rang de pàgines', singlePage: 'pàgina', multiplePages: 'pàgines' },
  selectAllPagesLabel: { text: 'Totes' },
  selectCurrentPageLabel: { text: 'Pàgina actual' },
  selectFromLabel: { text: 'de:' },
  selectToLabel: { text: 'a:' },
  selectPageRangeLabel: { text: 'Rang de pàgines:' },
  pdfPreviewSpeedModeWarning: {
    text:
      'Només es renderitza la pàgina actual a PDF, perquè el mode de velocitat està activat. ' +
      'Desmarqueu el mode de velocitat per seleccionar totes les pàgines.',
  },
  pdfPreviewNormalModeTitle: { text: 'Seleccioneu el rang de pàgines que voleu desar com a PDF.' },

  // facsimile panel / panell de facsímil
  facsimileIcon: { description: 'Panell de facsímil' },
  facsimileDecreaseZoomButton: { description: 'Disminueix la imatge de notació' },
  facsimileZoom: { description: 'Ajusta la mida de la imatge de notació' },
  facsimileIncreaseZoomButton: { description: 'Augmenta la imatge de notació' },
  facsimileFullPageLabel: {
    text: 'Pàgina completa',
    description: 'Mostra la pàgina completa de la imatge de facsímil',
  },
  facsimileFullPageCheckbox: { description: 'Mostra la pàgina completa de la imatge de facsímil' },
  facsimileShowZonesLabel: { text: 'Mostra les caixes de zona', description: 'Mostra les caixes de zona del facsímil' },
  facsimileShowZonesCheckbox: { description: 'Mostra les caixes de zona del facsímil' },
  facsimileEditZonesCheckbox: { description: 'Edita les zones del facsímil' },
  facsimileEditZonesLabel: { text: 'Edita les zones', description: 'Edita les zones del facsímil' },
  facsimileCloseButton: { description: 'Tanca el panell del facsímil' },
  facsimileDefaultWarning: { text: 'No hi ha contingut del facsímil per mostrar.' },
  facsimileNoSurfaceWarning: {
    text: "No s'ha trobat cap element de superfície per aquesta pàgina. (Pot faltar un element pb inicial.)",
  },
  facsimileNoZonesFullPageWarning: { text: 'Facsímil sense zones només visible en mode de pàgina completa.' },
  facsimileImgeNotLoadedWarning: { text: "No s'ha pogut carregar la imatge" },

  // drag'n'drop / arrossega i deixa anar
  dragOverlayText: { text: "Arrossega el teu fitxer d'entrada aquí." },

  // public repertoire / repertori públic
  openUrlHeading: { text: 'Obre la codificació allotjada a la web per URL' },
  openUrlInstructions: {
    text: "Si us plau, tria del repertori públic o introdueix l'URL d'una codificació de música allotjada a la web, a continuació. Nota: El servidor ha de suportar el compartiment de recursos en origen creuat (CORS).",
  },
  publicRepertoireSummary: { text: 'Repertori públic' },
  sampleEncodingsComposerLabel: { text: 'Compositor:' },
  sampleEncodingsEncodingLabel: { text: 'Codificació:' },
  sampleEncodingsOptionLabel: { text: 'Tria una codificació...' },
  openUrlButton: { text: 'Obre la URL' },
  openUrlCancel: { text: 'Cancel·la' },
  proposePublicRepertoire: {
    html:
      'Acollim propostes per a <a href="https://github.com/mei-friend/mei-friend/issues/new?template=public_repertoire.md" target="_blank" >' +
      'afegir al repertori públic' +
      '</a>.',
  },
  openUrlChooseEncodingText: { text: 'Tria una codificació...' },
  openUrlChooseComposerText: { text: 'Tria un compositor...' },
  openUrlOpenEncodingByUrlText: { text: 'Obre la codificació allotjada a la web per URL' },

  // GitHub actions modal
  githubActionsHeadingText: { text: 'Sol·licita el flux de treball de GitHub:' },
  githubActionStatusMsgWaiting: {
    text: 'Si us plau, tingueu paciència mentre GitHub processa el vostre flux de treball...',
  },
  githubActionStatusMsgFailure: { text: "No s'ha pogut executar el flux de treball - Estat de GitHub" },
  githubActionsRunCompletedMsg: { text: 'Execució del flux de treball completada:' },
  githubActionsRunFailedMsg: { text: "No s'ha pogut completar l'execució del flux de treball:" },
  githubActionsGitHubStatusLink: { text: 'Estat de GitHub' },
  githubActionsRunButton: { text: 'Executa el flux de treball' },
  githubActionsSupplyWorkpackageDefinition: { text: 'Proporciona la definició del paquet de treball' },
  githubActionsRequiresWorkpackageDefinition: {
    text: "Aquesta acció de GitHub requereix una definició de paquet de treball. Si us plau, proporcioneu-ne una (URL d'un objecte JSON de definició) a la configuració de mei-friend.",
  },
  githubActionsRunButtonReload: { text: "Torna a carregar l'arxiu MEI" },
  githubActionsCancelButton: { text: 'Cancel·la' },
  githubActionsInputSetterFilepath: { text: "Copia la ruta actual de l'arxiu a l'entrada" },
  githubActionsInputSetterSelection: { text: "Copia la selecció actual de MEI a l'entrada" },
  githubActionsNoSummaryProvided: {
    text: 'No s’ha proporcionat cap resum. Consulteu l’enllaç d’estat de GitHub anterior per a més detalls.',
  },
  githubActionsWaitingOpenLink: { text: 'Segueix l’estat del flux de treball a GitHub' },
  githubActionsDisabledTooltip: {
    text: 'Obriu una codificació d’aquest repositori per executar els fluxos de treball de GitHub Actions.',
  },
  githubActionsDisabledDirtyTooltip: {
    text: 'Confirmeu els canvis locals per executar els fluxos de treball de GitHub Actions.',
  },
  githubActionsWorkpackageConfigInvalidResponse: {
    text: "El fitxer de configuració JSON que heu especificat no s'ajusta a l'esquema esperat. Consulteu la documentació per obtenir més detalls.",
  },
  titleGithubActions: {
    text: 'Usa GitHub Actions',
    description: 'Treballar amb GitHub Actions quan estiguin disponibles en un repositori',
  },
  enableGithubActions: {
    text: 'Mostra les GitHub Actions disponibles',
    description: 'Llista les GitHub Actions disponibles en navegar pel repositori al menú de GitHub',
  },
  supplyWorkpackageGithubActionsConfiguration: {
    text: 'Definició del paquet de treball',
    description: 'Utilitza un fitxer de definició de paquet de treball de GitHub Actions',
  },

  // fork modals // forquilles modals
  forkRepoGithubText: { text: 'Fer una forquilla del repositori de Github' },
  forkRepoGithubExplanation: {
    text: "L'enllaç que has seguit crearà una forquilla de Github del següent repositori per a la seva edició en mei-friend:",
  },
  forkRepoGithubConfirm: { text: 'Està bé això?' },
  forkRepositoryInstructions: {
    text:
      "Si us plau, trieu del repertori públic o introduïu el nom de l'usuari o organització de Github " +
      'i el nom del repositori allotjat a Github, a continuació. ' +
      'La vostra forquilla del repositori estarà disponible des del menú Github.',
  },
  forkRepositoryGithubText: { text: 'Fer una forquilla del repositori de Github' },
  forkRepertoireSummary: { text: 'Repertori públic' },
  forkRepertoireComposerLabel: { text: 'Compositor:' },
  forkRepertoireOrganizationLabel: { text: 'Organització:' },
  forkRepertoireOrganizationOption: { text: 'Tria una Organització de GitHub...' },
  forkRepertoireRepositoryLabel: { text: 'Repositori:' },
  forkRepertoireRepositoryOption: { text: 'Tria una codificació...' },
  forkRepositoryInputName: { placeholder: 'Usuari o organització de Github' },
  forkRepositoryInputRepoOption: { text: 'Tria un repositori' },
  forkRepositoryToSelectorText: { text: 'Fer una forquilla a: ' },
  forkRepositoryButton: { text: 'Fer una forquilla del repositori' },
  forkRepositoryCancel: { text: 'Cancel·la' },
  forkProposePublicRepertoire: {
    html:
      'Donem la benvinguda a les propostes per a ' +
      '<a target="_blank" href="https://github.com/mei-friend/mei-friend/issues/new?template=public_repertoire.md">' +
      'afegir al repertori públic' +
      '</a>.',
  },

  // CodeMirror editor
  selectTagNameForEnclosure: { text: "Tancar amb el nom de l'element" },
  selectTagNameForEnclosureOkButton: { value: "D'acord" },
  selectTagNameForEnclosureCancelButton: { value: 'Cancel·la' },

  // restore Solid session overlay
  solidExplanation: {
    description:
      'Solid és una plataforma descentralitzada de dades enllaçades socials. Inicieu la sessió a Solid per crear anotacions de desacobrament utilitzant dades enllaçades (RDF).',
  },
  solidProvider: {
    description: "Si us plau, escolliu un proveïdor d'identitat Solid (IdP) o especifiqueu el vostre propi.",
  },
  solidLoginBtn: { text: 'Iniciar sessió' },
  solidOverlayCancel: {
    html: 'Restaurant la sessió de Solid - premeu <span>Esc</span> o feu clic aquí per cancel·lar.',
  },
  solidWelcomeMsg: { text: 'Benvingut, ' },
  solidLogout: { text: 'Tancar la sessió' },
  solidLoggedOutWarning: {
    html: `T'has desconnectat de la integració Solid de mei-friend, però el teu navegador encara està connectat a Solid!
      <a id="solidIdPLogoutLink" target="_blank">Feu clic aquí per desconnectar-vos de Solid</a>.`,
  },

  // annotation panel  / panell d'annotacions
  annotationCloseButtonText: { text: "Tanca el panell d'annotacions" },
  hideAnnotationPanelButton: { description: "Tanca el panell d'annotacions" },
  closeAnnotationPanelButton: { description: "Tanca el panell d'annotacions" },
  markupToolsButton: { description: 'Eines de marcatge' },
  annotationToolsButton: { description: "Eines d'annotació" },
  annotationListButton: { description: "Llista d'annotacions" },
  writeAnnotStandoffText: { text: 'Anotació web' },
  annotationToolDomainSelectorLegend: { text: "Selecciona l'emmagatzematge d'anotacions" },
  annotationToolTargetTypeSelectorLegend: {
    text: 'Tipus de destinació',
    description: "Selecciona un tipus de destinació de l'anotació",
  },
  annotationToolTargetTypeElements: {
    description: 'Anota els elements MEI seleccionats mitjançant @plist.',
  },
  annotationToolTargetTypeElementsLabel: {
    text: "Enumeració d'elements",
    description: 'Anota els elements MEI seleccionats mitjançant @plist.',
  },
  annotationToolTargetTypeRange: {
    description: 'Anota el rang dels elements MEI seleccionats mitjançant @startid i @endid',
  },
  annotationToolTargetTypeRangeLabel: {
    text: "Rang d'elements",
    description: 'Anota el rang dels elements MEI seleccionats mitjançant @startid i @endid',
  },
  annotationToolTargetTypeInterval: {
    description:
      'Anota l’interval temporal corresponent als elements MEI seleccionats mitjançant @tstamp i @tstamp2',
  },
  annotationToolTargetTypeIntervalLabel: {
    text: 'Rang mètric',
    description:
      'Anota l’interval temporal corresponent als elements MEI seleccionats mitjançant @tstamp i @tstamp2',
  },
  insertInlineAnnotationLegend: { text: 'Insereix una anotació' },
  insertStandoffAnnotationLegend: { text: 'Insereix una anotació independent' },
  annotationToolsIdentifyTitle: { text: 'Identifica' },
  annotationToolsIdentifySpan: { text: 'Identifica objecte musical' },
  annotationToolsHighlightTitle: { text: 'Resalta' },
  annotationToolsHighlightSpan: { text: 'Resalta' },
  annotationToolsDescribeTitle: { text: 'Descriu' },
  annotationToolsDescribeSpan: { text: 'Descriu' },
  annotationToolsLinkTitle: { text: 'Enllaç' },
  annotationToolsLinkSpan: { text: 'Enllaç' },
  listAnnotations: { text: 'No hi ha cap anotació present.' },
  addWebAnnotation: { text: 'Carrega anotació(s) web' },
  loadWebAnnotationMessage: { text: "Introdueix l'URL de l'anotació web o del contenidor d'anotacions web" },
  loadWebAnnotationMessage1: { text: "No s'ha pogut carregar l'URL proporcionada" },
  loadWebAnnotationMessage2: { text: 'Si us plau, intenta-ho de nou' },
  noAnnotationsToDisplay: { text: 'No hi ha cap anotació per mostrar' },
  flipPageToAnnotationText: { description: 'Gira la pàgina fins a aquesta anotació' },
  describeMarkup: { description: 'Descriu aquest marcatge' },
  deleteMarkup: { description: 'Elimina aquest marcatge' },
  deleteMarkupConfirmation: { text: 'Esteu segur que voleu eliminar aquest marcatge?' },
  deleteAnnotation: { description: 'Elimina aquesta anotació' },
  deleteAnnotationConfirmation: { text: 'Esteu segur que voleu eliminar aquesta anotació?' },
  makeStandOffAnnotation: {
    description: 'Estat stand-off (RDF)',
    descriptionSolid: 'Escriu a Solid com a RDF',
    descriptionToLocal: "Obre l'anotació stand-off (RDF) en una pestanya nova",
  },
  makeInlineAnnotation: {
    description: 'Feu clic per a una anotació en línia',
    descriptionCopy: "Copia la id de l'etiqueta <annot> al porta-retalls",
  },
  pageAbbreviation: { text: 'p.' },
  elementsPlural: { text: 'elements' },
  askForLinkUrl: { text: 'Si us plau, introdueix una URL per enllaçar' },
  drawLinkUrl: { text: 'Obre en una nova pestanya' },
  askForDescription: { text: 'Si us plau, introdueix una descripció textual per aplicar' },
  maxNumberOfAnnotationAlert: {
    text1: `El nombre d'elements d'anotació supera la "quantitat màxima d'anotacions" configurable`,
    text2: 'Les noves anotacions encara es poden generar i es mostraran si es configura "Mostra anotacions".',
  },
  annotationsOutsideScoreWarning: {
    text: 'Ho sentim, actualment no es poden escriure anotacions situades fora de <score>',
  },
  rangedAnnotationInvalidSelection: {
    text1: "No es pot escriure l'anotació, perquè com a mínim un element de la selecció no té xml:id.",
    text2: 'Assigneu identificadors a «Manipula» -> «Afegeix IDs al MEI» i torneu-ho a provar.',
  },
  annotationWithoutIdWarning: {
    text1: "No es pot escriure l'annotació perquè el punt d'ancoratge MEI no té xml:id.",
    text2:
      'Assigneu identificadors seleccionant "Manipula" -> "Torna a renderitzar MEI (amb ids)" i torneu-ho a intentar.',
  },
  // MENÚ DE MARCATGE
  respSelect: {
    text: 'Seleccionar la responsabilitat de la marca',
    description: "Seleccionar l'ID de la responsabilitat",
  },
  selectionSelect: {
    text: 'Selecció per defecte per a la marca',
    description:
      "Trieu si la marca de nova creació hauria d'envoltar els elements seleccionats, les articulacions o els accidentals",
    labels: ['Elements seleccionats', 'Articulació', 'Accidental'],
    valuesDescriptions: [
      'Afegeix marcatge als elements seleccionats.',
      'Afegeix marcatge a les articulacions dins la selecció.',
      'Afegeix marcatge als accidentals dins la selecció.',
    ],
  },
  alternativeEncodingsGrp: {
    text: 'Codificacions alternatives',
    description: 'Elements de marcatge que contenen múltiples versions.',
  },
  addChoiceText: {
    text: '<choice>',
    description: 'Agrupa diverses codificacions alternatives pel mateix punt en un text.',
  },
  choiceSicCorr: {
    description: 'Posa la selecció a <sic> i afegeix <corr>.',
  },
  choiceCorrSic: {
    description: 'Posa la selecció a <corr> i afegeix <sic>.',
  },
  choiceOrigReg: {
    description: 'Posa la selecció a <orig> i afegeix <reg>.',
  },
  choiceRegOrig: {
    description: 'Posa la selecció a <reg> i afegeix <orig>.',
  },
  choiceContentTarget: {
    description: 'Primer, selecciona contingut per a aquest element passant el ratolí sobre <choice>.',
  },
  addSubstText: {
    text: '<subst>',
    description:
      '(substitució) – Agrupa elements de transcripció quan la combinació ha de ser considerada com una intervenció única en el text.',
  },
  substAddDel: {
    description: 'Posa la selecció a <add> i afegeix <del>.',
  },
  substDelAdd: {
    description: 'Posa la selecció a <del> i afegeix <add>.',
  },
  substContentTarget: {
    description: 'Primer, selecciona contingut per a aquest element passant el ratolí sobre <subst>.',
  },
  editInterventionsGrp: {
    text: 'Intervencions editorials',
    description: 'Elements de marcatge utilitzats per codificar intervencions editorials.',
  },
  addSuppliedText: {
    text: '<supplied>',
    description: 'Conté material subministrat pel transcriptor o editor per qualsevol motiu.',
  },
  addUnclearText: {
    text: '<unclear>',
    description: 'Conté material que no es pot transcriure amb certesa perquè és il·legible o inaudible a la font.',
  },
  addSicText: { text: '<sic>', description: 'Conté material aparentment incorrecte o inexacte.' },
  addCorrText: {
    text: '<corr>',
    description: "(correcció) – Conté la forma correcta d'un passatge aparentment erroni.",
  },
  addOrigText: {
    text: '<orig>',
    description: "(original) – Conté material marcat com a següent l'original, en lloc de ser normalitzat o corregit.",
  },
  addRegText: {
    text: '<reg>',
    description: "(regularització) – Conté material que ha estat regularitzat o normalitzat d'alguna manera.",
  },
  descMarkupGrp: {
    text: 'Marcatge Descriptiu',
    description: 'Elements de marcatge utilitzats per codificar intervencions en el material font.',
  },
  addAddText: { text: '<add>', description: '(addició) – Marca una addició al text.' },
  addDelText: {
    text: '<del>',
    description:
      '(supressió) – Conté informació eliminada, marcada com a eliminada o indicada com a superflua o espúria al text original per un autor, escriptor, annotador o corrector.',
  },
  missingParentIdWarning: {
    text: "L'acció només és possible si l'element pare té un xml:id. Primer afegiu xml:ids al document.",
  },
  handleMissingParentIdAbort: {
    text: 'Cancel·la',
  },
  handleMissingParentIdProceed: {
    text: 'Afegeix IDs al MEI',
  },

  // MIDI
  midiSpeedmodeIndicator: {
    text: 'Mode de velocitat',
    description:
      'El mode de velocitat està actiu; només es reprodueix el MIDI per a la pàgina actual. Per reproduir tota la codificació, desmarqueu aquesta casella.',
  },
  midiExpansionSelectorTitle: {
    text: "Selecciona l'element d'expansió per a la reproducció MIDI",
  },
  midiExpansionSelectorDisabledTitle: {
    text: 'Desactivat al mode de velocitat (només es renderitza la pàgina actual).',
  },
  noExpansionOption: {
    text: 'Sense expansió',
  },
  closeMidiPlaybackControlBarButton: { description: 'Amaga la barra de control de reproducció MIDI' },
  // mei-friend SETTINGS MENU / MEI-FRIEND MENU DE CONFIGURACIÓ
  meiFriendSettingsHeader: {
    text: 'Configuració de mei-friend',
    description: 'Configuració de mei-friend',
  },
  mfReset: {
    text: 'Per defecte',
    description: 'Restableix els valors per defecte de mei-friend',
  },
  filterSettings: {
    placeholder: 'Filtra les opcions',
    description: 'Escriviu aquí per filtrar les opcions',
  },
  closeSettingsButton: {
    description: 'Tanca el panell de configuració',
  },
  hideSettingsButton: {
    description: 'Amaga el panell de configuració',
  },
  titleGeneral: {
    text: 'General',
    description: 'Configuració general de mei-friend',
  },
  selectToolkitVersion: {
    text: 'Versió de Verovio',
    description:
      "Seleccioneu la versió de l'eina Verovio " +
      '(* Canviar a versions anteriors a la 3.11.0 ' +
      'podria requerir un refrescament per qüestions de memòria.)',
  },
  toggleSpeedMode: {
    text: 'Mode de velocitat',
    description:
      'Activa o desactiva el mode de velocitat de Verovio. ' +
      'En el mode de velocitat, només es processa la pàgina actual ' +
      'per reduir el temps de renderització amb fitxers grans',
  },
  selectIdStyle: {
    text: 'Estil dels xml:ids generats',
    description:
      'Estil dels xml:ids generats (els xml:ids existents no es canviaran)' +
      'p. ex., original de Verovio: "note-0000001318117900", ' +
      'base 36 de Verovio: "nophl5o", ' +
      'estil de mei-friend: "note-ophl5o"',
  },
  addApplicationNote: {
    text: "Inserir declaració d'aplicació",
    description:
      "Inseriu una declaració d'aplicació a la descripció " +
      "de la codificació al capçalera MEI, identificant el nom de l'aplicació, " +
      'la versió, la data de la primera i última edició',
  },
  selectLanguage: {
    text: 'Idioma',
    description: "Seleccioneu l'idioma de la interfície de mei-friend.",
  },

  // Drag select / Selecció per arrossegament
  dragSelection: {
    text: 'Selecciona per arrossegament',
    description: 'Selecciona elements de la notació amb arrossegament del ratolí',
  },
  dragSelectNotes: {
    text: 'Selecciona notes',
    description: 'Selecciona notes',
  },
  dragSelectRests: {
    text: 'Selecciona silencis',
    description: 'Selecciona silencis i repeticions (rest, mRest, beatRpt, halfmRpt, mRpt)',
  },
  dragSelectControlElements: {
    text: 'Selecciona elements de posició',
    description:
      'Selecciona elements de posició (és a dir, amb un atribut @placement: ' + att.attPlacement.join(', ') + ')',
  },
  dragSelectSlurs: {
    text: 'Selecciona lligadures',
    description:
      "Selecciona lligadures (és a dir, elements amb l'atribut @curvature: " + att.attCurvature.join(', ') + ')',
  },
  dragSelectMeasures: {
    text: 'Selecciona compassos',
    description: 'Selecciona compassos',
  },

  // Control menu / Menú de control
  controlMenuSettings: {
    text: 'Barra de control de la notació',
    description: 'Defineix els elements que es mostraran en el menú de control sobre la notació',
  },
  controlMenuFlipToPageControls: {
    text: 'Mostra controls per girar pàgina',
    description: 'Mostra controls per girar pàgina en el menú de control de la notació',
  },
  controlMenuUpdateNotation: {
    text: "Mostra controls d'actualització de la notació",
    description: "Mostra controls de comportament d'actualització de la notació en el menú de control de la notació",
  },
  controlMenuFontSelector: {
    text: 'Mostra selector de font de notació',
    description: 'Mostra el selector de fonts de notació (SMuFL) en el menú de control de la notació',
  },
  controlMenuNavigateArrows: {
    text: 'Mostra fletxes de navegació',
    description: 'Mostra les fletxes de navegació de la notació en el menú de control de la notació',
  },
  controlMenuSpeedmodeCheckbox: {
    text: 'Mostra casella de selecció de mode de velocitat',
    description: 'Mostra la casella de selecció de mode de velocitat en el menú de control de la notació',
  },
  notationControlMenuOverflowIcon: {
    description: 'Mostra botons de control addicionals',
  },

  facsimileControlMenuOverflowIcon: {
    description: 'Mostra botons de control addicionals',
  },

  // MIDI Playback / Reproducció MIDI
  titleMidiPlayback: {
    text: 'Reproducció MIDI',
    description: 'Configuració de reproducció MIDI',
  },
  showMidiPlaybackContextualBubble: {
    text: 'Mostra la drecera de reproducció',
    description:
      'Fa que aparegui una drecera (bombolla a la cantonada inferior esquerra; ' +
      'fes clic per iniciar immediatament la reproducció) ' +
      'quan la barra de control de reproducció MIDI està tancada',
  },
  showMidiPlaybackControlBar: {
    text: 'Mostra la barra de control de reproducció MIDI',
    description: 'Mostra la barra de control de reproducció MIDI',
  },
  scrollFollowMidiPlayback: {
    text: 'Segueix la reproducció MIDI al desplaçament',
    description: 'Desplaça el panell de notació per seguir la reproducció MIDI a la pàgina actual',
  },
  pageFollowMidiPlayback: {
    text: 'Segueix la reproducció MIDI a la pàgina',
    description: 'Gira les pàgines automàticament per seguir la reproducció MIDI',
  },
  highlightCurrentlySoundingNotes: {
    text: 'Destaca les notes que sonen actualment',
    description: 'Destaca visualment les notes que sonen actualment al panell de notació durant la reproducció MIDI',
  },
  selectMidiExpansion: {
    text: 'Expansió de la reproducció',
    description: "Seleccioneu l'element d'expansió a utilitzar per a la reproducció MIDI",
  },

  // Transposition / Transposició
  transposeInterval: {
    text: 'Transposa per interval',
    description:
      "Transposa l'encodatge per interval cromàtic, amb els intervals més comuns (Verovio suporta el sistema base-40)",
    labels: [
      'Uníson perfecte',
      'Uníson augmentat',
      'Segona disminuïda',
      'Segona menor',
      'Segona major',
      'Segona augmentada',
      'Tercera disminuïda',
      'Tercera menor',
      'Tercera major',
      'Tercera augmentada',
      'Quarta disminuïda',
      'Quarta perfecta',
      'Quarta augmentada',
      'Cinquena disminuïda',
      'Cinquena perfecta',
      'Cinquena augmentada',
      'Sisena disminuïda',
      'Sisena menor',
      'Sisena major',
      'Sisena augmentada',
      'Setena disminuïda',
      'Setena menor',
      'Setena major',
      'Setena augmentada',
      'Octava disminuïda',
      'Octava perfecta',
    ],
  },
  transposeKey: {
    text: 'Transposar a tonalitat',
    description: 'Transposar a tonalitat',
    labels: [
      'Do# major / La# menor',
      'Fa# major / Re# menor',
      'Si major / Sol# menor',
      'Mi major / Do# menor',
      'La major / Fa# menor',
      'Re major / Si menor',
      'Sol major / Mi menor',
      'Do major / La menor',
      'Fa major / Re menor',
      'Sib major / Sol menor',
      'Mib major / Do menor',
      'Lab major / Fa menor',
      'Reb major / Sib menor',
      'Solb major / Mib menor',
      'Dob major / Lab menor',
    ],
  },
  transposeDirection: {
    text: 'Direcció de transposició',
    description: 'Direcció de transposició (amunt/avall)',
    labels: ['Amunt', 'Avall', 'Més proper'],
  },
  transposeButton: {
    text: 'Transposar',
    description: 'Aplica la transposició a la notació; la codificació queda sense canvis.',
  },

  // Renumber measures / Renumber measures
  renumberMeasureContinueAcrossIncompleteMeasures: {
    text: 'Continuar a través de compassos incomplets',
    description: "Continuar la numeració de compassos a través de compassos incomplets (@metcon='false')",
  },
  renumberMeasuresUseSuffixAtMeasures: {
    text: 'Sufix als compassos incomplets',
    description: 'Utilitzar sufix numèric als compassos incomplets (p. ex. 23-cont)',
    labels: ['cap', '-cont'],
  },
  renumberMeasuresContinueAcrossEndings: {
    text: 'Continuar a través de finals',
    description: 'Continuar la numeració de compassos a través de finals',
  },
  renumberMeasuresUseSuffixAtEndings: {
    text: 'Sufix als finals',
    description: 'Utilitzar sufix numèric als finals (p. ex. 23-a)',
  },

  // Annotations / Annotations
  titleAnnotations: {
    text: 'Anotacions',
    description: "Opcions d'annotació",
  },
  showAnnotations: {
    text: 'Mostrar anotacions',
    description: 'Mostrar anotacions a la notació',
  },
  showAnnotationPanel: {
    text: "Mostrar panell d'annotació",
    description: "Mostrar panell d'annotació",
  },
  annotationDisplayLimit: {
    text: "Nombre màxim d'anotacions",
    description: "Nombre màxim d'anotacions a mostrar (nombres grans poden afectar el rendiment de mei-friend)",
  },

  // Facsimile / / Facsímil
  titleFacsimilePanel: {
    text: 'Panell de facsímil',
    description: "Mostra les imatges de facsímil de l'edició font, si estan disponibles",
  },
  showFacsimilePanel: {
    text: 'Mostra el panell de facsímil',
    description: "Mostra les imatges de partitura de l'edició font proporcionades a l'element de facsímil",
  },
  selectFacsimilePanelOrientation: {
    text: 'Posició del panell de facsímil',
    description: 'Selecciona la posició del panell de facsímil en relació amb la notació',
    labels: ['esquerra', 'dreta', 'superior', 'inferior'],
  },
  facsimileZoomInput: {
    text: "Zoom d'imatge de facsímil (%)",
    description: 'Nivell de zoom de la imatge de facsímil (en percentatge)',
  },
  showFacsimileFullPage: {
    text: 'Mostra la pàgina completa',
    description: 'Mostra la imatge de facsímil a la pàgina completa',
  },
  showFacsimileZones: {
    text: 'Mostra les caixes de zona de facsímil',
    description: 'Mostra les caixes delimitadores de zona de facsímil',
  },
  editFacsimileZones: {
    text: 'Edita les zones de facsímil',
    description: 'Edita les zones de facsímil (vincularà les caixes delimitadores a les zones de facsímil)',
  },
  showFacsimileTitles: {
    text: 'Mostra els títols dels facsímils',
    description: 'Mostra els títols dels facsímils sobre les imatges de facsímil',
  },
  titleMeiToolbox: {
    text: 'Caixa d’eines MEI',
    description: 'Comprovacions i manipulacions de la codificació, en un plafó al costat de l’editor',
  },
  showMeiToolbox: {
    text: 'Mostra la caixa d’eines MEI',
    description: 'Mostra la caixa d’eines MEI amb les pestanyes Comprova, Converteix, Renumera, Ids, Facsímil i Re-renderitza',
  },
  selectMeiToolboxOrientation: {
    text: 'Posició de la caixa d’eines MEI',
    description: 'Selecciona la posició de la caixa d’eines MEI respecte a l’editor',
    labels: ['esquerra', 'dreta', 'a dalt', 'a baix'],
  },

  // Supplied element / Element subministrat
  titleSupplied: {
    text: 'Gestionar el contingut editorial',
    description: 'Controlar el tractament de la marca editorial',
  },
  showMarkup: {
    text: 'Mostrar elements de marca editorial',
    description: 'Destacar tots els elements continguts per elements de marca editorial',
  },
  markupToPDF: {
    text: 'Mostrar elements de marca editorial a PDF',
    description: 'Mostrar elements de marca editorial a la sortida PDF',
  },
  alternativeVersionContent: {
    text: 'Contingut per defecte per a les codificacions alternatives',
    description: 'Trieu si les codificacions alternatives de nova creació estan buides o còpies de la lectura original',
    labels: ['buit', 'còpia'],
  },
  suppliedColor: {
    text: "Seleccionar el color d'ús de <supplied>",
    description: "Seleccionar el color d'ús de <supplied>",
  },
  unclearColor: {
    text: "Seleccionar el color d'ús de <unclear>",
    description: "Seleccionar el color d'ús de <unclear>",
  },
  sicColor: {
    text: "Seleccionar el color d'ús de <sic>",
    description: "Seleccionar el color d'ús de <sic>",
  },
  corrColor: {
    text: "Seleccionar el color d'ús de <corr>",
    description: "Seleccionar el color d'ús de <corr>",
  },
  origColor: {
    text: "Seleccionar el color d'ús de <orig>",
    description: "Seleccionar el color d'ús de <orig>",
  },
  regColor: {
    text: "Seleccionar el color d'ús de <reg>",
    description: "Seleccionar el color d'ús de <reg>",
  },
  addColor: {
    text: "Seleccionar el color d'ús de <add>",
    description: "Seleccionar el color d'ús de <add>",
  },
  delColor: {
    text: "Seleccionar el color d'ús de <del>",
    description: "Seleccionar el color d'ús de <del>",
  },

  //  EDITOR SETTINGS / CODEMIRROR SETTINGS // CONFIGURACIÓ DE L'EDITOR / CONFIGURACIÓ DE CODEMIRROR
  editorSettingsHeader: {
    text: "Configuració de l'editor",
  },
  cmReset: {
    text: 'Per defecte',
    description: 'Restableix els valors per defecte de mei-friend',
  },
  titleAppearance: {
    text: "Aparença de l'editor",
    description: "Controla l'aparença de l'editor",
  },
  zoomFont: {
    text: 'Mida de la font (%)',
    description: "Canvia la mida de la font de l'editor (en percentatge)",
  },
  theme: {
    text: 'Tema',
    description: "Selecciona el tema de l'editor",
  },
  matchTheme: {
    text: 'La notació coincideix amb el tema',
    description: "Fes que la notació coincideixi amb el tema de colors de l'editor",
  },
  tabSize: {
    text: 'Mida de la tabulació',
    description: "Nombre de caràcters d'espai per cada nivell de tabulació",
  },
  lineWrapping: {
    text: 'Salt de línia',
    description: "Indica si les línies s'han de tallar al final del panell",
  },
  lineNumbers: {
    text: 'Nombres de línia',
    description: 'Mostra els nombres de línia',
  },
  firstLineNumber: {
    text: 'Primer número de línia',
    description: 'Estableix el primer número de línia',
  },
  foldGutter: {
    text: 'Plegament de codi',
    description: 'Permet plegar el codi a través de les barres de plegament',
  },
  titleEditorOptions: {
    text: "Comportament de l'editor",
    description: "Controla el comportament de l'editor",
  },
  autoValidate: {
    text: 'Validació automàtica',
    description:
      "Valida la codificació automàticament després de cada edició. Si està desactivada, valideu amb el botó Valida de la caixa d’eines MEI o fent clic a la icona d'estat de validació.",
  },
  schemaValidate: {
    text: "Validació de l'esquema",
    description:
      "Valida la codificació amb el seu esquema RelaxNG: elements, atributs i valors, tal com els defineix l'esquema indicat a la codificació (xml-model) o la seva versió de MEI",
  },
  schematronValidate: {
    text: 'Validació Schematron',
    description:
      "Valida també amb les regles Schematron incloses a l'esquema, després de la validació de l'esquema. Comença quan l'editor ha estat inactiu dos segons i torna a començar després de cada canvi; lenta en codificacions grans. Activada per defecte per als esquemes de MEI 4.0.1, 5.0 i 5.1; amb altres esquemes triga uns segons més.",
  },
  validatorEngine: {
    text: "Validador d'esquema",
    description:
      "Biblioteca emprada per validar la codificació amb el seu esquema RelaxNG: " +
      'libxml2 (compilació WebAssembly proporcionada per Verovio) o ' +
      "salve (JavaScript), que dóna un missatge per error i anomena l'element i l'atribut afectats",
  },
  autoCloseBrackets: {
    text: 'Tancament automàtic de claudàtors',
    description: 'Tanca els claudàtors automàticament en introduir-los',
  },
  autoCloseTags: {
    text: 'Tancament automàtic de etiquetes',
    description: 'Tanca les etiquetes automàticament en introduir-les',
    type: 'bool',
  },
  matchTags: {
    text: "Coincidència d'etiquetes",
    description: "Resalta les etiquetes coincidents al voltant del cursor de l'editor",
  },
  showLinkedElements: {
    text: 'Mostra elements enllaçats',
    description: "Ressalta els elements referenciats per l'element seleccionat (p. ex. startid/endid/plist) a l'editor i la notació",
  },
  showTrailingSpace: {
    text: 'Resalta els espais finals',
    description: 'Resalta els espais innecessaris al final de les línies',
  },
  keyMap: {
    text: 'Mapa de tecles',
    description: 'Selecciona el mapa de tecles',
  },

  // Verovio settings / Configuració de Verovio
  verovioSettingsHeader: {
    text: 'Configuració de Verovio',
  },
  vrvReset: {
    text: 'Predeterminat',
    description: 'Restableix Verovio als valors per defecte de mei-friend',
  },
  safariAutoValidateWarning: {
    text:
      'A Safari, mei-friend ha de validar a la mateixa finestra del navegador, ' +
      'perquè allà la validació no s’executa en un worker. Amb la validació automàtica ' +
      'activada, la interfície s’atura breument després de cada canvi, tant més ' +
      'com més gran sigui la codificació. Desactiveu-la per validar a demanda, ' +
      'fent clic a la icona d’estat de validació.',
  },

  // main.js alert messages / Missatges d'alerta del fitxer main.js
  githubLoggedOutWarning: {
    text: `Heu tancat la sessió d'integració de mei-friend amb GitHub, 
    però el vostre navegador encara té oberta la sessió a GitHub! 
    <a href="https://github.com/logout" target="_blank">Cliqueu aquí per tancar la sessió a GitHub</a>.`,
  },
  generateUrlError: {
    text: 'No es pot generar la URL per al fitxer local ',
  },
  generateUrlSuccess: {
    text: 'URL copiada al porta-retalls correctament',
  },
  generateUrlNotCopied: {
    text: "La URL no s'ha copiat al porta-retalls, si us plau, torneu-ho a provar!",
  },
  errorCode: { text: "Codi d'error" },
  submitBugReport: { text: 'Enviar informe d’error' },
  loadingSchema: { text: 'Carregant esquema' },
  schemaLoaded: { text: 'Esquema carregat' },
  noSchemaFound: { text: "No s'ha trobat informació d'esquema a MEI." },
  schemaNotFound: { text: "No s'ha trobat l'esquema" },
  errorLoadingSchema: { text: 'Error en carregar l’esquema' },
  notValidated: { text: 'No validat. Cliqueu aquí per validar.' },
  validatingAgainst: { text: 'Validant contra' },
  validatedAgainst: { text: 'Validat contra' },
  validationMessages: { text: 'missatges de validació' },
  schemaValidation: { text: "Validació de l'esquema" },
  schematronValidation: { text: 'Validació Schematron' },
  schematronValidationRunning: { text: 'en curs…' },
  validationSwitchedOff: { text: 'desactivada' },
  schematronValidationNoRules: { text: "l'esquema no conté regles Schematron" },
  validationComplete: { text: 'Validació completa' },
  validationFailed: { text: 'Validació fallida' },
  noErrors: { text: 'sense errors' },
  errorsFound: { text: `s’han trobat errors` }, // 5 errors trobats // 5 errors found

  // github-menu.js / github-menu.js
  githubRepository: { text: 'Repositori' },
  githubBranch: { text: 'Branca' },
  githubFilepath: { text: 'Camí' },
  githubCommit: { text: 'Commit' },
  githubCommitButton: { classes: { commitAsNewFile: { value: 'Confirmar com a nou fitxer' } }, value: 'Confirmar' },
  // Let's Encode! campaign mode (see lib/lets-encode.js)
  splashLetsEncode: {
    html:
      "<p>Arribes des de <strong>Let's\u00a0Encode!</strong> per treballar en una tasca de codificació. mei-friend és un dels editors que «Let's\u00a0Encode!» ofereix per a aquesta feina. Fes servir <strong>Desa</strong> al menú <strong>Gestió de la tasca</strong> (a dalt a l'esquerra) per anar desant el teu progrés, i <strong>Completa la tasca</strong> quan hagis acabat, per aportar la teva feina a la campanya.</p>",
  },
  letsEncodeCompleteTaskButton: { text: 'Completa la tasca' },
  letsEncodeMenuLabel: { text: 'Gestió de la tasca' },
  letsEncodeLoggedInAs: { text: 'Sessió iniciada com a' },
  letsEncodeSaveButton: { text: 'Desa' },
  letsEncodeSaving: { text: "S'està desant la teva feina…" },
  letsEncodeSaveFailed: { text: "No s'ha pogut desar la teva feina." },
  letsEncodeDismiss: { value: 'Tanca' },
  letsEncodeLastSave: { text: 'Últim desament:' },
  letsEncodeLastAutosave: { text: 'Desat automàticament:' },
  letsEncodeSavedAt: { text: 'Desat el' },
  letsEncodeExpiresAt: { text: 'Venç el' },
  letsEncodeTimeRemaining: { text: 'per completar la tasca' },
  letsEncodeHoursShort: { text: 'h' },
  letsEncodeMinutesShort: { text: 'min' },
  letsEncodeDaysShort: { text: 'd' },
  letsEncodeAgo: { text: 'fa {n}' },
  letsEncodeJustNow: { text: 'ara mateix' },
  letsEncodeTimeExpired: { text: "S'ha esgotat el temps per completar aquesta tasca" },
  letsEncodeAutosaveMinutes: {
    title: 'Interval de desament automàtic (minuts)',
    description:
      'Cada quants minuts es desa automàticament la teva feina mentre edites. Només es desa si has fet canvis; 0 desactiva el desament automàtic.',
  },
  titleLetsEncode: {
    title: 'Let\'s\u00a0Encode!',
    description: "Configuració de la tasca de «Let's\u00a0Encode!» en què estàs treballant",
  },
  letsEncodeAbandonTaskButton: { text: 'Abandona la tasca' },
  letsEncodeKeepWorking: { value: 'Continua treballant' },
  letsEncodeCompleteAnyway: { value: 'Completa la tasca igualment' },
  letsEncodeAbandonConfirm: { value: 'Abandona la tasca' },
  letsEncodeNoChangesPrompt: {
    text:
      'No has modificat aquesta codificació. Això també compta: en completar la tasca queda constància que no calia cap canvi. També pots continuar treballant-hi.',
  },
  letsEncodeConfirmCompletePrompt: {
    text:
      "Vols completar aquesta tasca? La teva feina es desarà i es lliurarà a «Let's\u00a0Encode!», i la tasca quedarà tancada.",
  },
  letsEncodeValidating: { text: 'Comprovant la vostra codificació…' },
  letsEncodeInvalidPrompt: {
    text: 'La vostra codificació encara no és MEI vàlid, i una tasca només es pot completar quan ho sigui. L’informe de validació enumera els problemes i on trobar-los. Mentrestant podeu continuar desant la vostra feina.',
  },
  letsEncodeCannotValidatePrompt: {
    text: 'La vostra codificació no es pot comprovar ara mateix, i una tasca només es pot completar quan es reconegui com a MEI vàlid. Deseu la vostra feina i torneu-ho a provar més tard.',
  },
  letsEncodeAbandonPrompt: {
    text:
      "Vols abandonar aquesta tasca? La feina que hi has fet es perdrà, fins i tot el que ja hagis desat, i es comunicarà a «Let's\u00a0Encode!» que no has completat la tasca.",
  },
  letsEncodeLoading: { text: "S'està carregant la teva tasca des de «Let's\u00a0Encode!»…" },
  letsEncodeLogoLinkTitle: {
    text: "Obre la teva campanya de «Let's\u00a0Encode!» en una pestanya nova (la teva tasca continua oberta aquí)",
  },
  letsEncodeDragOverlayText: { text: "No es poden obrir altres fitxers durant una tasca de «Let's\u00a0Encode!»." },
  letsEncodeCommitting: { text: "S'està completant la teva tasca…" },
  letsEncodeCompleted: { text: "Tasca completada: tornant a «Let's\u00a0Encode!»…" },
  letsEncodeCommitFailed: { text: "No s'ha pogut completar la teva tasca." },
  letsEncodeRetryButton: { value: 'Torna-ho a provar' },
  letsEncodeAbandonButton: { value: "Torna a «Let's\u00a0Encode!»" },
  letsEncodeNoCampaignError: {
    text:
      "Aquest enllaç de «Let's\u00a0Encode!» és incomplet: no indica cap campanya, de manera que no hi ha on enviar el resultat. Torna a «Let's\u00a0Encode!» i obre la tasca de nou.",
  },
  letsEncodeMissingParameterError: { text: "Al traspàs des de «Let's\u00a0Encode!» hi faltava un paràmetre obligatori:" },
  letsEncodeFileError: { text: "No s'ha pogut obrir a GitHub el fitxer rebut." },
  letsEncodeCloneError: { text: "No s'ha pogut carregar la teva tasca des de GitHub." },
  letsEncodeRemoteChangedError: {
    text: "El fitxer s'ha modificat a GitHub mentre treballaves, de manera que no s'ha pogut desar la teva feina.",
  },
  commitLog: { text: 'Registre de confirmacions' },
  githubDate: { text: 'Data' },
  githubAuthor: { text: 'Autor' },
  githubMessage: { text: 'Missatge' },
  none: { text: 'Cap' },
  commitFileNameText: { text: 'Nom del fitxer' },
  cloneError: { text: 'Error en clonar el repositori. ' },
  repoTooLargeError: { text: 'El repositori és massa gran per clonar-lo: ' },
  repoSizeWarning: {
    text: 'Per obrir el fitxer sol·licitat des de GitHub, mei-friend haurà de clonar aquest repositori força gran. Segur que voleu continuar? Volum de dades que es descarregaran: ',
  },
  repoSizeWarningCancel: {
    text: 'Cancel·la',
  },
  repoSizeWarningProceed: {
    text: 'Continua',
  },
  forkRepository: { text: 'Bifurcar el repositori' },
  forkError: { text: "Ho sentim, no s'ha pogut bifurcar el repositori" },
  forkBranchMissingError: {
    text: "Ho sentim, el teu fork existent no conté la branca sol·licitada i no s'hi ha pogut crear. Actualitza o elimina el teu fork i torna-ho a provar. Branca",
  },
  loadingFile: { text: 'Carregant fitxer' },
  loadFileError: { text: "Ho sentim, no s'ha pogut llegir el fitxer del repositori" },
  loadingFromGithub: { text: 'Carregant des de Github' },
  logOut: { text: 'Tancar sessió' },
  githubLogout: { text: 'Tancar sessió' },
  selectRepository: { text: 'Seleccionar repositori' },
  selectBranch: { text: 'Seleccionar branca' },
  commitMessageInput: { placeholder: 'Actualitzat amb mei-friend en línia' },
  reportIssueWithEncoding: { value: "Informar d'un problema amb la codificació" },
  clickToOpenInMeiFriend: { text: 'Feu clic per obrir a mei-friend' },
  repoAccessError: {
    text: "Ho sentim, no es poden accedir als repositoris per a l'usuari o organització subministrada",
  },
  allComposers: { text: 'Tots els compositors' },

  // utils renumber measures / fork-repository.js
  renumberMeasuresModalText: { text: 'Reenumerar compassos' },

  // Code checker panel (accid.ges)
  accidGesCodeCheckerTitle: {
    text: 'Verifica els atributs @accid.ges (en comparació amb la clau de sol, els accid. per compàs i les lligadures).',
  },
  metConCodeCheckerTitle: {
    text: 'Comprovant conformitat mètrica (almenys una capa per pentagrama té número de pulsació segons la indicació de compàs).',
  },
  codeCheckerFix: { text: 'Corregeix' },
  codeCheckerFixAll: { text: 'Corregir tot' },
  codeCheckerIgnore: { text: 'Ignora' },
  codeCheckerIgnoreAll: { text: 'Ignora tot' },
  codeCheckerStop: { text: 'Atura' },
  codeCheckerStopped: { text: 'Verificació aturada.' },
  codeCheckerCheckingCode: { text: 'Comprovant codi...' },
  codeCheckerNoAccidMessagesFound: { text: 'Tots els atributs accid.ges semblen correctes.' },
  codeCheckerMeterConformanceMessage: { text: 'Tots els compassos compleixen la seva indicació de compàs.' },
  codeCheckerMeasure: { text: 'compàs' },
  codeCheckerStaff: { text: 'Pentagrama' },
  codeCheckerNote: { text: 'Nota' },
  codeCheckerHasBoth: { text: 'té ambdós' },
  codeCheckerHasMultiple: { text: 'té múltiples' },
  codeCheckerKeepOne: { text: 'Conserva un' },
  codeCheckerAnd: { text: 'i' },
  codeCheckerHasADurationOf: { text: 'té una durada de' },
  codeCheckerInsteadOf: { text: 'en lloc de' },
  codeCheckerRemove: { text: 'Suprimeix' },
  codeCheckerFixTo: { text: 'Corregir a' },
  codeCheckerAdd: { text: 'Afegir' },
  codeCheckerWithContradictingContent: { text: 'amb contingut contradictori' },
  codeCheckerWithAgreeingContent: { text: 'amb contingut coincident' },
  codeCheckerTiedNote: { text: 'Nota lligada' },
  codeCheckerNotSamePitchAs: { text: 'no té la mateixa alçada que' },
  codeCheckerNotSameOctaveAs: { text: 'no té el mateix octavatge que' },
  codeCheckerNotSameAsStartingNote: { text: "no és la mateixa que la nota d'inici" },
  codeCheckerExtra: { text: 'extra' },
  codeCheckerHasExtra: { text: 'té extra' },
  codeCheckerLacksAn: { text: 'li falta un' },
  codeCheckerBecauseAlreadyDefined: { text: "perquè ja s'ha definit anteriorment a la compàs" },
  linkedElementsCodeCheckerTitle: {
    text: 'Verificació dels elements enllaçats (referències amb startid, endid, plist i altres atributs d’enllaç).',
  },
  codeCheckerNoLinkedElementsIssues: {
    text: 'Totes les referències a elements enllaçats s’han trobat a la codificació.',
  },
  codeCheckerLinkedElementNotFound: { text: '— destinació no trobada a la codificació' },
  codeCheckerLinkingAttrEmpty: { text: '— atribut d’enllaç sense valor' },
  codeCheckerPlistMultipleBlanks: { text: '— conté espais múltiples o sobrants entre les entrades' },

  // Lyrics entry in the notation
  lyricsEntryNoNote: { text: 'Seleccioneu una nota, un acord o una síl·laba per introduir la lletra.' },
  lyricsEntryMarkup: { text: 'Aquesta síl·laba conté marcatge; editeu-la a la codificació.' },
  lyricsEntrySeveralSyllables: {
    text: 'Aquesta nota porta diverses síl·labes en una mateixa estrofa; editeu-les a la codificació.',
  },
  lyricsEntryEndOfLine: { text: 'S’ha arribat a l’última nota; síl·labes enganxades que sobren: {n}.' },
  lyricsEntryNotWritten: { text: 'La síl·laba no s’ha pogut escriure a la codificació.' },
  lyricsEntryNotShown: {
    text: 'La introducció de la lletra s’ha acabat, perquè la seva nota no s’ha pogut mostrar a la notació.',
  },
  lyricsEntryPull: {
    text: 'Estira: feu clic o arrossegueu per moure aquesta síl·laba i les següents a una nota anterior',
  },
  lyricsEntryPush: {
    text: 'Empeny: feu clic o arrossegueu per moure aquesta síl·laba i les següents a una nota posterior',
  },
  lyricsEntryNoPull: {
    text: 'La lletra només es pot estirar cap a una nota sense síl·laba que la precedeixi immediatament.',
  },
  lyricsEntryNoPush: {
    text: 'La lletra només es pot empènyer on hi ha una nota sense síl·laba abans del silenci següent.',
  },
  lyricsEntryNothingToMove: { text: 'Aquí no hi ha cap síl·laba per empènyer o estirar.' },

  // Warning for missing ids
  missingIdsWarningAlert: {
    text: 'mei-friend no pot fer scroll als elements seleccionats en la codificació. Si us plau, afegiu identificadors a la codificació.',
  },
};
