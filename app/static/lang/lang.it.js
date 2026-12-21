/**
 * Language file for Italian
 */

import * as att from '../lib/attribute-classes.js';
import { heart } from '../css/icons.js';
import { getChangelogUrl, getDocsUrl } from '../lib/utils.js';

export const lang = {
  // Schermata iniziale
  aboutMeiFriend: { text: 'Informazioni su mei-friend' },
  showSplashScreen: {
    text: "Mostra schermata iniziale all'avvio",
    description: "Mostra la schermata iniziale di mei-friend quando l'applicazione viene caricata",
  },
  splashUpdateIndicator: {
    html: `
      Il seguente testo è stato aggiornato dall'ultima volta che hai riconosciuto la schermata iniziale. Per i dettagli, si prega di <a href="${getChangelogUrl()}" target="_blank">consultare il registro delle modifiche</a>.`,
  },
  splashLastUpdated: { text: 'Testo aggiornato il: ' },
  splashBody: {
    html: `
      <p>
        mei-friend è un editor per le <a href="https://music-encoding.org" target="_blank">codifiche musicali</a>, ospitato presso
        l'<a href="https://mdw.ac.at" target="_blank">Università di Musica e Arti dello Spettacolo di Vienna</a>. Si prega
        di consultare la nostra <a href="${getDocsUrl()}" target="_blank">documentazione completa</a> per ulteriori
        informazioni.
      </p>
      <p>
        Sebbene mei-friend sia un'applicazione basata su browser, i tuoi dati personali (inclusi la codifica che stai modificando e le impostazioni dell'applicazione) sono memorizzati nel <a href="https://developer.mozilla.org/en-US/docs/Web/API/Window/localStorage" target="_blank">local storage</a> del tuo browser e non sono memorizzati sui nostri server. Per proteggere le tue credenziali di accesso a GitHub, la tua sessione di accesso a GitHub (incluso il tuo token di accesso) è conservata sul server di mei-friend anziché nel tuo browser; il tuo browser conserva soltanto un identificatore di sessione opaco.
      </p>
      <p>
        I dati vengono trasmessi a GitHub solo quando lo richiedi esplicitamente (ad esempio, quando accedi a GitHub, carichi la tua codifica da o fai commit su un repository GitHub, o quando richiedi l'esecuzione di un workflow di GitHub Action per te). Allo stesso modo, i dati vengono trasmessi al provider Solid scelto solo quando lo richiedi esplicitamente (ad esempio, quando accedi a Solid, o carichi o salvi annotazioni stand-off). Per mantenere al sicuro le tue credenziali di accesso, tutte le interazioni con GitHub vengono instradate attraverso un server proxy ospitato dalla mdw – Università di Musica e Arti dello Spettacolo di Vienna, che allega le tue credenziali a queste richieste a partire dalla tua sessione di accesso. Questo server funge da intermediario tra il tuo browser e GitHub, e non memorizza il contenuto trasmesso attraverso di esso; come per qualsiasi server web, i metadati delle richieste (come i nomi dei repository e dei file a cui accedi) possono comparire nei suoi log tecnici.
      </p>
      <p>
        Utilizziamo <a href="https://matomo.org/" target="_blank">Matomo</a>
        per raccogliere statistiche di utilizzo anonime. Queste includono il tuo indirizzo IP troncato (consentendo la
        geolocalizzazione a livello di paese ma senza ulteriori identificazioni), il tuo browser e sistema operativo, da dove
        provieni (cioè il sito Web di riferimento), l'ora e la durata della tua visita e le pagine che hai visitato. Queste
        informazioni sono archiviate sull'istanza Matomo in esecuzione sui server dell'Università di Musica e Arti dello
        Spettacolo di Vienna e non sono condivise con terze parti.
      </p>
      <p>
        Le tablature per liuto vengono convertite in MEI utilizzando 
        <a href="https://bitbucket.org/bayleaf/luteconv/" target="_blank">luteconv</a> 
        sviluppato da Paul Overell, 
        tramite il servizio <a href="https://codeberg.org/mdwRepository/luteconv-webui" target="_blank">luteconv-webui</a> 
        sviluppato da Stefan Szepe e <a href="https://luteconv.mdw.ac.at" target="_blank">ospitato dalla mdw</a>. 
        Questo servizio crea copie accessibili sul Web delle tue codifiche come parte del processo di conversione, 
        ma queste sono accessibili solo tramite un valore hash di link unico e vengono cancellate periodicamente.
      </p>
      <p>
        Il toolkit Verovio è caricato da <a href="https://verovio.org" target="_blank">https://verovio.org</a>, ospitato da
        <a href="https://rism.digital/" target="_blank">RISM Digital Switzerland</a>. 
        Ciò consente a mei-friend di rimanere aggiornato con l'ultima versione del toolkit
        e di fornire la scelta di tutte le versioni supportate attraverso il pannello delle impostazioni. 
        Quando si utilizza mei-friend, il tuo indirizzo IP è quindi visibile a RISM Digital.
      </p>
      <p>
        Infine, la riproduzione MIDI è presentata utilizzando il font sonoro SGM_plus fornito da Google Magenta e servito tramite
        googleapis.com. Pertanto, il tuo indirizzo IP è visibile a Google durante l'avvio della riproduzione MIDI. Se non desideri
        che ciò accada, ti preghiamo di astenerti dall'utilizzare la funzione di riproduzione MIDI.
      </p>
      <p>
        mei-friend è sviluppato da
        <a href="https://iwk.mdw.ac.at/werner-goebl" target="_blank">Werner Goebl</a> e
        <a href="https://iwk.mdw.ac.at/david-weigl" target="_blank">David M. Weigl</a> presso il Dipartimento di Acustica
        Musicale - Wiener Klangstil dell'Università di Musica e Arti dello Spettacolo di Vienna ed è distribuito con licenza
        <a href="https://spdx.org/licenses/AGPL-3.0-or-later.html" target="_blank"
          >GNU Affero General Public License v3.0</a
        >. Si prega di consultare la nostra <a href="${getDocsUrl('about/')}" target="_blank">pagina di
        riconoscimenti</a> per ulteriori informazioni sui contributori e sui componenti open source riutilizzati nel nostro
        progetto. Ringraziamo i nostri colleghi per il loro contributo e la loro guida.
      </p>
      <p>
        Lo sviluppo dell'applicazione Web mei-friend è finanziato dal
        <a href="https://fwf.ac.at" target="_blank">Fondo austriaco per la scienza (FWF)</a> nei progetti
        <a href="https://iwk.mdw.ac.at/signature-sound-vienna/" target="_blank"
          >P 34664-G (Signature Sound Vienna)</a
        >,
        <a href="https://e-laute.info" target="_blank">I 6019 (E-LAUTE)</a> e <a href="https://lets-encode.mdw.ac.at" target="_blank">PAT 2277625 (Let's\u00a0Encode!)</a>.
      </p>
    `,
  },
  splashGotItButtonText: { text: 'Ho capito!' },
  splashVersionText: { text: 'Versione' },
  splashAlwaysShow: {
    text: 'Mostra sempre questa schermata iniziale',
    description: "Mostra sempre questa schermata iniziale al caricamento dell'applicazione",
  },
  splashAlwaysShowLabel: {
    text: 'Mostra sempre questa schermata iniziale',
    description: "Mostra sempre questa schermata iniziale al caricamento dell'applicazione",
  },

  // Main menu bar
  githubLoginLink: { text: 'Accedi' },

  month: {
    jan: 'Gennaio',
    feb: 'Febbraio',
    mar: 'Marzo',
    apr: 'Aprile',
    may: 'Maggio',
    jun: 'Giugno',
    jul: 'Luglio',
    aug: 'Agosto',
    sep: 'Settembre',
    oct: 'Ottobre',
    nov: 'Novembre',
    dec: 'Dicembre',
  },

  // FILE MENU ITEM// MENU FILE
  fileMenuTitle: { text: 'File' },
  openMeiText: { text: 'Apri file' },
  openUrlText: { text: 'Apri URL' },
  openExample: {
    text: 'Repertorio pubblico',
    description: 'Apri un repertorio di pubblico dominio',
  },
  importMusicXml: { text: 'Importa MusicXML' },
  importHumdrum: { text: 'Importa Humdrum' },
  importPae: { text: 'Importa PAE, ABC' },
  saveMeiText: { text: 'Salva MEI' },
  saveMeiBasicText: { text: 'Salva come MEI Basic' },
  saveMusicXml: { text: 'Salva come MusicXML' },
  musicXmlExportFailed: { text: 'Esportazione MusicXML non riuscita' },
  saveSvg: { text: 'Salva SVG' },
  saveMidi: { text: 'Salva MIDI' },
  printPreviewText: { text: 'Anteprima PDF' },
  generateUrlText: { text: 'Genera URL di mei-friend' },

  // EDIT/CODE MENU ITEM / MENU EDIT/CODE
  editMenuTitle: { text: 'Codice' },
  undoMenuText: { text: 'Annulla' },
  redoMenuText: { text: 'Ripristina' },
  startSearchText: { text: 'Cerca' },
  findNextText: { text: 'Trova successivo' },
  findPreviousText: { text: 'Trova precedente' },
  replaceMenuText: { text: 'Sostituisci' },

  // search panel of the editor
  searchPanelFind: { text: 'Trova' },
  searchPanelReplace: { text: 'Sostituisci' },
  searchPanelMatchCase: { text: 'Maiuscole/minuscole' },
  searchPanelWholeWord: { text: 'Parola intera' },
  searchPanelRegex: { text: 'Usa espressione regolare' },
  searchPanelPrevious: { text: 'Risultato precedente (Maiusc+Invio)' },
  searchPanelNext: { text: 'Risultato successivo (Invio)' },
  searchPanelClose: { text: 'Chiudi (Esc)' },
  searchPanelToggleReplace: { text: 'Mostra o nascondi sostituzione' },
  searchPanelReplaceOne: { text: 'Sostituisci' },
  searchPanelReplaceAll: { text: 'Sostituisci tutto' },
  searchPanelNoResults: { text: 'Nessun risultato' },
  searchPanelOf: { text: 'di' },
  searchPanelInvalidRegex: { text: 'Espressione non valida' },

  // compare view of the editor (differences to the last commit)
  compareWithLastCommitText: { text: 'Confronta con l’ultimo commit' },
  githubCompareButton: { value: 'Mostra modifiche' },
  compareViewLastCommit: { text: 'Ultimo commit' },
  compareViewCurrent: { text: 'Codifica attuale' },
  compareViewChanges: { text: 'Modifiche' },
  compareViewNoChanges: { text: 'Nessuna modifica' },
  compareViewPrevious: { text: 'Modifica precedente' },
  compareViewNext: { text: 'Modifica successiva' },
  compareViewIgnoreWhitespace: { text: 'Ignora le modifiche di spazi e tabulazioni (ad es. il rientro)' },
  compareViewMaximize: { text: 'Ingrandisci o ripristina la vista di confronto' },
  compareViewClose: { text: 'Chiudi (Esc)' },
  compareViewRevert: { text: 'Ripristina questa modifica all’ultimo commit' },
  compareViewCollapsed: { text: 'Testo identico compresso. Clicca per espandere.' },
  compareViewNotAvailable: { text: 'Questo file non ha una versione nell’ultimo commit con cui confrontarlo.' },
  compareViewShowChanges: { text: 'Mostra le modifiche dall’ultimo commit' },
  compareViewUnchanged: { text: 'Non disponibile: la codifica non ha modifiche dall’ultimo commit.' },
  compareViewNotFromGithub: { text: 'Non disponibile: solo per codifiche aperte da GitHub.' },

  indentSelectionText: { text: 'Indenta selezione' },
  reformatEncodingText: {
    text: 'Riformatta tramite parser XML',
    description:
      'Riformatta l\'intera codifica tramite il parser XML: attributi ordinati (prima xml:id, poi in ordine alfabetico), serializzazione XML normalizzata (ad es. virgolette doppie, elementi vuoti come tag autochiudenti, riferimenti di carattere come caratteri), tutte le righe indentate.',
  },
  reformatEncodingDone: { text: 'Codifica riformattata tramite il parser XML ({lines} righe).' },
  reformatEncodingParseError: { text: 'Impossibile riformattare: la codifica non è XML ben formato.' },
  surroundWithTagsText: { text: 'Circonda con tags' },
  surroundWithLastTagText: { text: 'Circonda con' },
  jumpToLineText: { text: 'Vai alla riga' },
  toMatchingTagText: { text: 'Vai al tag corrispondente' },
  manualValidateText: { text: 'Convalida' },

  // VIEW MENU ITEM / MENU VISUALIZZA
  viewMenuTitle: { text: 'Visualizza' },
  notationTop: { text: 'Notazione in alto' },
  notationBottom: { text: 'Notazione in basso' },
  notationLeft: { text: 'Notazione a sinistra' },
  notationRight: { text: 'Notazione a destra' },
  showSettingsMenuText: { text: 'Pannello di impostazioni' },
  showAnnotationMenuText: { text: 'Finestra di annotazioni' },
  showFacsimileMenuText: { text: 'Finestra di facsimili' },
  showPlaybackControlsText: { text: 'Controlli di riproduzione' },
  showMeiToolboxMenuText: { text: 'Cassetta degli attrezzi MEI' },
  facsimileTop: { text: 'Facsimile in alto' },
  facsimileBottom: { text: 'Facsimile in basso' },
  facsimileLeft: { text: 'Facsimile a sinistra' },
  facsimileRight: { text: 'Facsimile a destra' },
  meiToolboxTop: { text: 'Cassetta MEI in alto' },
  meiToolboxBottom: { text: 'Cassetta MEI in basso' },
  meiToolboxLeft: { text: 'Cassetta MEI a sinistra' },
  meiToolboxRight: { text: 'Cassetta MEI a destra' },

  // MANIPULATE MENU ITEM/ MENU MODIFICA
  manipulateMenuTitle: { text: 'Modifica' },
  invertPlacementText: { text: 'Inverti posizione' },
  betweenPlacementText: { text: 'Posiziona in mezzo' },
  addVerticalGroupText: { text: 'Aggiungi gruppo verticale' },
  deleteText: { text: 'Elimina elemento' },
  pitchChromUpText: { text: 'Alza cromaticamente' },
  pitchChromDownText: { text: 'Abbassa cromaticamente' },
  pitchUpDiatText: { text: 'Alza diatonicamente' },
  pitchDownDiatText: { text: 'Abbassa diatonicamente' },
  pitchOctaveUpText: { text: "Alza di un'ottava" },
  pitchOctaveDownText: { text: "Abbassa di un'ottava" },
  staffUpText: { text: 'Alza di un rigo' },
  staffDownText: { text: 'Abbassa di un rigo' },
  increaseDurText: { text: 'Aumenta durata' },
  decreaseDurText: { text: 'Riduci durata' },
  toggleDotsText: { text: 'Attiva/disattiva il punto di valore' },
  increaseHorizontalOffsetText: { text: 'Aumenta lo spostamento orizzontale' },
  decreaseHorizontalOffsetText: { text: 'Riduci lo spostamento orizzontale' },
  increaseVerticalOffsetText: { text: 'Aumenta lo spostamento verticale' },
  decreaseVerticalOffsetText: { text: 'Riduci lo spostamento verticale' },
  cleanAccidText: { text: 'Verificare @accid.ges' },
  meterConformanceText: { text: 'Verificare @metcon' },
  checkLinkedElementsText: { text: 'Verifica elementi collegati' },
  renumberMeasuresTestText: { text: 'Rinumera misure (test)' },
  renumberMeasuresExecText: { text: 'Rinumera misure (esegui)' },
  convertAttributesToElementsText: {
    text: 'Converti attributi in elementi',
    description:
      'Converte gli attributi che possono essere espressi anche come elementi in tali elementi, ad es. @accid, @artic, @syl, @fermata, @tie, @slur, @gliss su note e accordi, o gli attributi di chiave, armatura e tempo su staffDef e scoreDef.',
  },
  convertAttributesToElementsSummary: { text: 'Attributi convertiti in {list}.' },
  convertAttributesToElementsNone: { text: 'Nessun attributo trovato che possa essere convertito in elementi.' },
  convertAttributesToElementsProblems: { text: 'Non è stato possibile convertire {count} attributi.' },
  // CHECKER PANEL
  meiToolboxTabCheck: {
    text: 'Verifica',
    description:
      'Verifica nella codifica le alterazioni effettive (@accid.ges), le durate delle battute (@metcon) e i collegamenti tra elementi (@startid, @endid, @plist, …). Elenca ogni problema trovato, con una correzione quando possibile.',
  },
  meiToolboxTabConvert: {
    text: 'Converti',
    description:
      'Converte gli attributi selezionati in elementi equivalenti (ad esempio @accid in <accid>), oppure gli elementi di nuovo in attributi quando non si perde alcuna informazione.',
  },
  meiToolboxTabRenumber: {
    text: 'Rinumera',
    description:
      'Rinumera le battute (@n) in modo consecutivo, con suffissi configurabili per le battute che ne continuano una precedente e per le battute nei finali di ripetizione.',
  },
  meiToolboxCheckButton: { text: 'Verifica' },
  meiToolboxTestButton: { text: 'Prova', description: 'Elenca ciò che verrebbe modificato, senza modificare la codifica' },
  meiToolboxRenumberButton: { text: 'Rinumera' },
  meiToolboxAttrToElButton: { text: 'Attributi → elementi' },
  meiToolboxElToAttrButton: { text: 'Elementi → attributi', description: 'Converte gli elementi in attributi quando non si perde alcuna informazione; gli altri elementi vengono mantenuti ed elencati.' },
  meiToolboxAll: { text: 'tutti' },
  meiToolboxNone: { text: 'nessuno' },
  meiToolboxFilter: { text: 'Filtra i risultati' },
  meiToolboxRunAgain: { text: 'Esegui di nuovo' },
  meiToolboxHideOptions: { text: 'Nascondi opzioni' },
  meiToolboxOutdated: { text: '(la codifica è cambiata nel frattempo, i risultati potrebbero non essere aggiornati)' },
  meiToolboxNoResults: { text: 'Ancora nessun risultato. Scegli le opzioni ed esegui.' },
  meiToolboxGroupsSelected: { text: '{n} di {total} gruppi di attributi' },
  meiToolboxCheckAccidGes: { text: 'Alterazioni (@accid.ges)' },
  meiToolboxCheckMetcon: { text: 'Durate delle misure (@metcon)' },
  meiToolboxCheckLinked: { text: 'Elementi collegati (@startid, @endid, @plist, …)' },
  meiToolboxClose: { text: 'Chiudi la cassetta degli attrezzi MEI' },
  meiToolboxMoreTabs: { text: 'Altre schede' },
  meiToolboxTabValidate: {
    text: 'Valida',
    description:
      "Valida la codifica in due passaggi: rispetto al suo schema (RelaxNG), che definisce gli elementi e gli attributi consentiti, e rispetto alle regole Schematron incorporate nello schema, che pongono ulteriori condizioni (per esempio, che una legatura di portamento abbia una fine). I messaggi sono segnalati nell'editor; fai clic su un messaggio per andare alla sua riga. L'icona dello stato di validazione nell'angolo dell'editor mostra il risultato e apre questa scheda.",
  },
  meiToolboxValidateButton: {
    text: 'Valida',
    description:
      'Valida la codifica ora, secondo le opzioni qui sotto. Non necessario finché la validazione automatica è attiva.',
  },
  meiToolboxValidateLine: { text: 'Riga' },
  meiToolboxValidateNothing: { text: 'Validazione disattivata' },
  meiToolboxValidateAutomatic: { text: 'automatica' },
  meiToolboxValidateOnDemand: { text: 'su richiesta' },
  meiToolboxTabIds: {
    text: 'Id',
    description:
      'Aggiunge xml:id agli elementi che non ne hanno, ne assegna uno nuovo a ogni elemento o li rimuove, tranne quelli a cui si fa riferimento. I riferimenti nella codifica vengono aggiornati.',
  },
  meiToolboxTabFacsimile: {
    text: 'Facsimile',
    description:
      'Collega la codifica alle immagini delle pagine: importa un facsimile da un altro file o aggiunge le surfaces mancanti, una per ogni interruzione di pagina.',
  },
  meiToolboxTabReformat: {
    text: 'Riformatta',
    description:
      'Riscrive l’intera codifica, tramite Verovio o il parser XML, e stabilisce l’ordine degli attributi che mei-friend usa quando riscrive gli elementi.',
  },
  meiToolboxTabTranspose: {
    text: 'Trasponi',
    description:
      'Traspone la notazione in un’altra tonalità o di un intervallo. Viene trasposta solo la notazione; la codifica resta com’è.',
  },
  meiToolboxIdsAdd: { text: 'Aggiungi xml:id (agli elementi che non ne hanno)' },
  meiToolboxIdsChange: {
    text: 'Cambia gli xml:id (uno nuovo per ogni elemento)',
    description: 'Assegna un nuovo xml:id a ogni elemento. I riferimenti all’interno di questa codifica vengono aggiornati, ma i collegamenti da altri file, annotazioni, strumenti di facsimile o URL che puntano ai vecchi xml:id non funzioneranno più.',
  },
  meiToolboxIdsRemove: { text: 'Rimuovi gli xml:id (tranne quelli referenziati)' },
  meiToolboxIdsButton: { text: 'Applica' },
  meiToolboxIdsAdded: { text: '{n} aggiunti' },
  meiToolboxIdsChanged: { text: '{n} modificati' },
  meiToolboxIdsRemoved: { text: '{n} rimossi' },
  meiToolboxIdsKept: { text: '{n} mantenuti' },
  meiToolboxIdsReferences: { text: '{n} riferimenti aggiornati' },
  meiToolboxIdsKeptReason: { text: 'referenziato all’interno della codifica' },
  meiToolboxIdsNothing: { text: 'Niente da fare: nessun xml:id è stato aggiunto, modificato o rimosso.' },
  meiToolboxIdsCancelled: { text: 'Annullato, la codifica è invariata.' },
  meiToolboxFacsimileInfo: {
    text: 'Collega la codifica alle immagini delle pagine: importa un facsimile da un altro file o aggiungi le surface che ancora mancano, una per ogni interruzione di pagina.',
  },
  meiToolboxFacsimileIngest: { text: 'Importa facsimile…' },
  meiToolboxFacsimileAddMissing: {
    text: 'Aggiungi le surface mancanti',
    description: 'Aggiunge ciò che manca: un facsimile se non c’è, una surface con un graphic segnaposto per ogni pagina che non ne ha ancora una, e pb@facs che vi punta. Le pagine vengono associate alle surface già presenti, che restano invariate.',
  },
  meiToolboxFacsimileAdded: { text: 'Surface aggiunte: {n}' },
  meiToolboxFacsimileLinked: { text: 'Pagine collegate a una surface già presente: {n}' },
  meiToolboxFacsimileCreated: { text: 'Facsimile aggiunto.' },
  meiToolboxFacsimileUpToDate: { text: 'Ogni pagina ha già la sua surface; non è stato aggiunto nulla.' },
  meiToolboxFacsimileZones: { text: '{n} zone' },
  meiToolboxFacsimileSummary: { text: '{surfaces} surface, {zones} zone' },
  meiToolboxFacsimileNone: { text: 'Questa codifica non ha un facsimile.' },
  meiToolboxReformatVerovio: {
    text: 'Tramite Verovio',
    description: 'Lascia che Verovio riscriva la codifica dalla propria rappresentazione.',
  },
  meiToolboxReformatVerovioNote: {
    text: 'Verovio scrive la codifica dalla propria rappresentazione, con la propria formattazione e il proprio ordine degli attributi.',
  },
  meiToolboxReformatXml: {
    text: 'Tramite il parser XML',
    description: 'Riformatta la codifica tramite il parser XML: il contenuto resta invariato, cambiano solo la formattazione e l’ordine degli attributi. Come Codice → Riformatta tramite il parser XML.',
  },
  meiToolboxReformatUnchanged: { text: 'La codifica è invariata.' },
  meiToolboxReformatDone: { text: '{lines} righe' },
  meiToolboxAttributeOrder: {
    text: 'Ordine degli attributi',
    description: 'L’ordine in cui gli attributi vengono scritti ogni volta che mei-friend riscrive un elemento.',
    labels: ['come codificato', 'alfabeticamente', 'xml:id per primo, poi alfabeticamente', 'personalizzato…'],
  },
  meiToolboxAttributeOrderPattern: {
    text: 'Schema dell’ordine',
    description: 'Nomi di attributo separati da spazi o virgole, nell’ordine desiderato, ad es. «xml:id n label *». Un nome che termina con * corrisponde a tutti gli attributi con quel prefisso (clef.*). Un singolo * rappresenta tutti gli attributi non nominati, in ordine alfabetico; senza di esso mantengono il loro ordine alla fine. Le dichiarazioni di namespace vengono sempre per prime.',
  },

  // MEI TOOLBOX: Transpose tab
  meiToolboxTransposeInfo: {
    text: 'Traspone solo la notazione; la codifica resta com’è, tranne l’indicazione qui sotto. Per trasporre anche la codifica, trasponi qui e poi riscrivila con «Tramite Verovio» nella scheda Riformatta.',
  },
  meiToolboxTransposeReset: {
    text: 'Reimposta',
    description: 'Rimuove la trasposizione, così che la notazione torni all’altezza codificata.',
  },
  meiToolboxTransposeDone: { text: 'La notazione è trasposta ({what}).' },
  meiToolboxTransposeRemoved: { text: 'La trasposizione è stata rimossa.' },
  meiToolboxTransposeNone: { text: 'Nulla da fare: nessuna trasposizione è applicata.' },
  meiToolboxTransposeAddDirective: {
    text: 'Aggiungi indicazione di trasposizione',
    description:
      'Scrive nel pgHead della partitura una riga che indica la tonalità in cui si traspone e la tonalità della codifica. Viene rimossa quando la trasposizione è reimpostata.',
  },
  meiToolboxTransposeDirectiveText: { text: 'Trasposto in {new}\nOriginale: {original}' },
  meiToolboxTransposeDirectiveUnknown: { text: 'Trasposto: {what}' },
  meiToolboxTransposeDirectiveAdded: { text: 'L’indicazione di trasposizione è stata scritta nel pgHead.' },
  meiToolboxTransposeDirectiveRemoved: { text: 'L’indicazione di trasposizione è stata rimossa dal pgHead.' },
  // MEI toolbox: Lyrics tab
  meiToolboxTabLyrics: {
    text: 'Testo cantato',
    description:
      'Il testo cantato di una strofa di un pentagramma, come testo semplice. Il campo di testo mostra il testo cantato a partire dalla nota iniziale; modificalo, digitalo o incollalo lì, e «Applica» lo scrive sulle note.',
  },
  meiToolboxLyricsInfo: {
    text: 'Una sillaba per nota, ad esempio: In ei-nem Bäch-lein hel-le, da schoss in fro--her__ Eil. Un trattino unisce le sillabe di una parola, un trattino basso traccia una linea di estensione dopo una parola; ogni trattino o trattino basso in più prolunga la sillaba su un’altra nota, con o senza spazi tra loro. Un asterisco lascia una nota senza sillaba. Le sillabe tra parentesi graffe contengono markup o un’elisione e restano come sono.',
  },
  meiToolboxLyricsPlaceholder: { text: 'In ei-nem Bäch-lein hel-le,\nda schoss in fro--her__ Eil\ndie lau-ni-sche Fo-rel-le\nvor-ü-ber__ wie ein Pfeil.' },
  meiToolboxLyricsSetStart: {
    text: 'Inizia dalla nota selezionata',
    description:
      'Prende la nota, l’accordo o la sillaba selezionati nella notazione come punto in cui inizia il testo e mostra il testo cantato da lì fino alla fine del pentagramma. Se sono selezionate più note di un pentagramma, il testo vale per il tratto dalla prima all’ultima.',
  },
  meiToolboxLyricsNoStart: {
    text: 'Ancora nessuna nota iniziale: seleziona una nota nella notazione, poi fai clic su «Inizia dalla nota selezionata».',
  },
  meiToolboxLyricsStartLost: { text: 'La nota iniziale {id} non è più nella codifica; impostala di nuovo.' },
  meiToolboxLyricsEndLost: {
    text: 'La nota con cui termina il tratto non è più in questo pentagramma; imposta di nuovo la nota iniziale.',
  },
  meiToolboxLyricsMeasure: { text: 'mis. {n}' },
  meiToolboxLyricsScopeStaff: { text: 'Pentagramma {n}' },
  meiToolboxLyricsScopeLayer: { text: 'livello {n}' },
  meiToolboxLyricsScopeVerse: { text: 'strofa {n}' },
  meiToolboxLyricsScopeFrom: { text: 'da {note}' },
  meiToolboxLyricsScopeTo: { text: 'fino a {note}' },
  meiToolboxLyricsScopeToEnd: { text: 'fino alla fine del pentagramma' },
  meiToolboxLyricsVerse: {
    text: 'Strofa',
    description: 'Il numero della strofa mostrata e scritta.',
  },
  meiToolboxLyricsPerSlur: {
    text: 'Una sillaba per legatura di portamento',
    description:
      'Le note sotto una legatura di portamento ricevono insieme una sola sillaba, così che un melisma indicato da una legatura non richieda trattini bassi. Cambiando questa opzione il testo viene disposto di nuovo sotto le note: se così delle sillabe finiscono su altre note, «Applica» le scrive; «Ricarica dalla codifica» mostra il testo cantato come lo legge l’opzione. Le sillabe che la codifica ha su note sotto una legatura di portamento sono mostrate nel testo; con l’opzione attiva, «Applica» riporta il testo cantato a una sillaba per legatura.',
  },
  meiToolboxLyricsCountText: { text: 'Testo: {syllables} sillabe su {notes} note' },
  meiToolboxLyricsCountNotes: { text: 'codifica: {notes} note che possono portare una sillaba' },
  meiToolboxLyricsInSync: { text: 'sincronizzato con la codifica' },
  meiToolboxLyricsNotApplied: { text: '{n} modifiche non applicate' },
  meiToolboxLyricsNotAppliedOne: { text: '1 modifica non applicata' },
  meiToolboxLyricsNotWritten: { text: 'non ancora nella codifica: imposta una nota iniziale, poi applica' },
  meiToolboxLyricsTabDirty: { text: 'Il testo in questa scheda contiene modifiche non applicate alla codifica.' },
  meiToolboxLyricsApplyButton: {
    text: 'Applica',
    description:
      'Scrive il testo sulle note, a partire dalla nota iniziale, in un unico passaggio annullabile. Il testo vale per tutto il suo tratto: le note che lascia senza sillaba perdono la loro.',
  },
  meiToolboxLyricsReload: {
    text: 'Ricarica dalla codifica',
    description: 'Scarta le modifiche nel campo di testo e mostra il testo cantato così com’è nella codifica.',
  },
  meiToolboxLyricsHyphenate: {
    text: 'Dividi in sillabe',
    description:
      'Inserisce trattini tra le sillabe delle parole, secondo le regole di sillabazione della lingua scelta: nel testo selezionato, oppure in tutto il testo. Le parole che hanno già un trattino restano come sono, così un secondo passaggio conserva le tue correzioni. Cambia solo il testo; «Applica» lo scrive sulle note. Controlla il risultato: le regole sono fatte per il testo stampato e ogni tanto non colgono una sillaba.',
  },
  meiToolboxLyricsLanguage: {
    labels: ['Lingua…', 'Rileva lingua', 'Inglese', 'Francese', 'Tedesco', 'Italiano', 'Latino'],
  },
  meiToolboxLyricsLanguageInfo: {
    text: 'La lingua le cui regole di sillabazione dividono le parole. È impostata da xml:lang dove la codifica lo indica sul testo cantato, altrimenti è l’ultima lingua scelta. «Rileva lingua» riconosce la lingua dalle parole brevi del testo e ha bisogno di una riga o due; se non ne trova nessuna, o trova quella sbagliata, scegli tu la lingua.',
  },
  meiToolboxLyricsLanguageDetected: { text: 'Rilevata: {language}' },
  meiToolboxLyricsHyphenated: { text: '{n} parole divise' },
  meiToolboxLyricsHyphenatedOne: { text: '1 parola divisa' },
  meiToolboxLyricsHyphenatedNone: { text: 'nessuna parola divisa' },
  meiToolboxLyricsHyphenatedKept: { text: 'già divise: {n}' },
  meiToolboxLyricsHyphenateFailed: {
    text: 'Non è stato possibile caricare le regole di sillabazione per la lingua «{language}».',
  },
  meiToolboxLyricsApplied: { text: 'applicato' },
  meiToolboxLyricsUnderneath: {
    text: 'Il testo cantato nella codifica è cambiato da quando il campo di testo è stato modificato; «Applica» lo sovrascriverebbe come indicato nell’elenco.',
  },
  meiToolboxLyricsReadProtected: {
    text: 'Sillabe scritte tra parentesi graffe: {n}. Contengono markup o un’elisione, non possono essere modificate qui e devono restare sulle loro note.',
  },
  meiToolboxLyricsNothing: {
    text: 'Il testo cantato qui sopra corrisponde attualmente a quello della codifica. Se lo modifichi, gli effetti sulla codifica saranno elencati qui.',
  },
  meiToolboxLyricsMore: { text: '… e altri {n}' },
  meiToolboxLyricsSummary: { text: '{syllables} sillabe' },
  meiToolboxLyricsUnchanged: { text: '{n} invariate' },
  meiToolboxLyricsAdded: { text: '{n} nuove' },
  meiToolboxLyricsChanged: { text: '{n} modificate' },
  meiToolboxLyricsRemoved: { text: '{n} rimosse' },
  meiToolboxLyricsExtenders: { text: 'linee di estensione: {added} aggiunte, {dropped} eliminate' },
  meiToolboxLyricsProblemsTest: { text: '{n} problemi: «Applica» non scriverebbe nulla' },
  meiToolboxLyricsProblems: { text: '{n} problemi: non è stato scritto nulla' },
  meiToolboxLyricsLeftOver: { text: '{n} sillabe senza nota' },
  meiToolboxLyricsDropped: { text: '{n} sillabe scartate per mancanza di note' },
  meiToolboxLyricsSurplus: { text: '{n} sillabe senza nota, che verrebbero scartate: {text}' },
  meiToolboxLyricsSurplusDropped: { text: '{n} sillabe scartate per mancanza di note: {text}' },
  meiToolboxLyricsProtected: {
    text: 'porta {syllable}, non modificabile qui; il testo deve mantenere questa sillaba, tra parentesi graffe, su questa nota.',
  },
  meiToolboxLyricsMisplaced: {
    text: '{syllable} non è ciò che porta questa nota; una sillaba tra parentesi graffe non può essere modificata né spostata qui.',
  },
  meiToolboxLyricsNoId: {
    text: 'non ha un xml:id e non vi si può scrivere; aggiungi prima gli xml:id nella scheda Id.',
  },
  meiToolboxLyricsUnderSlur: {
    text: 'Note sotto una legatura di portamento che portano una sillaba: {n}. Con «Una sillaba per legatura di portamento» attiva, «Applica» dispone di nuovo il testo cantato, una sillaba per legatura; disattiva l’opzione per lasciarlo dov’è.',
  },
  meiToolboxLyricsUnderSlurNote: { text: 'sotto una legatura di portamento' },
  meiToolboxLyricsSlurSwitchedOff: {
    text: '«Una sillaba per legatura di portamento» è disattivata per questa codifica, perché ha sillabe su note sotto legature di portamento ({n}). Attivala per disporre di nuovo il testo cantato, una sillaba per legatura.',
  },
  meiToolboxLyricsSlursNotRead: {
    text: 'Legature di portamento senza nota di inizio e di fine (@startid, @endid), non lette come melismi: {n}.',
  },

  codeCheckerFixShown: { text: 'Correggi {n} mostrati' },
  codeCheckerIgnoreShown: { text: 'Ignora {n} mostrati' },
  convertGroupAccid: { text: 'Alterazioni scritte (@accid)' },
  convertGroupAccidGes: { text: 'Alterazioni sonore (@accid.ges)' },
  convertGroupArtic: { text: 'Articolazioni (@artic, @artic.ges)' },
  convertGroupSyl: { text: 'Testo (@syl)' },
  convertGroupFermata: { text: 'Corone (@fermata)' },
  convertGroupTie: { text: 'Legature di valore (@tie)' },
  convertGroupSlur: { text: 'Legature di portamento (@slur)' },
  convertGroupGliss: { text: 'Glissandi (@gliss)' },
  convertGroupDefinitions: { text: 'Chiave, armatura, indicazione di tempo, mensura (staffDef, scoreDef)' },
  convertGroupLabels: { text: 'Simboli di gruppo ed etichette (staffGrp, staffDef)' },
  convertAttributesToElementsTestSummary: { text: 'Gli attributi verrebbero convertiti in {list}.' },
  convertElementsToAttributesSummary: { text: 'Elementi convertiti in attributi: {list}.' },
  convertElementsToAttributesTestSummary: { text: 'Gli elementi verrebbero convertiti in attributi: {list}.' },
  convertElementsToAttributesProblems: { text: 'Non è stato possibile convertire {count} elementi.' },
  convertElementsToAttributesNone: { text: 'Nessun elemento trovato che possa essere convertito in attributi.' },
  elementsToAttributesConfirmation: { text: '<b>Elementi → attributi</b>\n\nAttenzione: questa operazione può interrompere i link esterni.\n\n{count} degli elementi da convertire hanno un xml:id, che viene rimosso insieme all\'elemento. Gli elementi referenziati all\'interno di questo file non vengono convertiti.\n\nI link da altri file, le annotazioni salvate al di fuori di questo file, gli strumenti per facsimili o gli URL che puntano a questi xml:id non funzioneranno più.' },
  elementsToAttributesProceed: { text: 'Converti' },
  elementsToAttributesCancel: { text: 'Annulla' },
  convertScopeAll: { text: 'Ambito: intera codifica (seleziona del testo nell\'editor per limitare la conversione)' },
  convertScopeSelection: { text: 'Ambito: selezione, righe {from}–{to}' },
  convertSelectionSuffix: { text: 'selezione' },
  renumberMeasuresStartNumber: {
    text: 'Numero iniziale',
    description:
      'Numero della prima battuta completa; tutte le battute successive sono numerate a partire da esso. Una prima battuta incompleta (@metcon="false", ad es. un’anacrusi) riceve un numero in meno, quindi con numero iniziale 1 riceve 0 (a meno che ‘Continua tra le misure incomplete’ sia attivo).',
  },
  renumberMeasuresRestartAtMdiv: {
    text: 'Ricomincia a ogni mdiv',
    description:
      'Ricomincia la numerazione dal numero iniziale a ogni mdiv (movimento), invece di proseguire il conteggio in tutta la codifica.',
  },
  renumberMeasuresUnchanged: { text: 'invariato' },
  renumberMeasuresSummary: { text: '{total} misure, {changed} rinumerate.' },
  renumberMeasuresSummaryTest: { text: '{total} misure, {changed} verrebbero rinumerate.' },
  renumberMeasuresNoMeasures: { text: 'Nessuna misura trovata.' },
  addIdsText: { text: 'Aggiungi ids a MEI' },
  removeIdsText: { text: 'Rimuovi ids da MEI' },
  changeIdsText: {
    text: 'Cambia ids in MEI (interrompe i collegamenti esterni)',
    description:
      'Assegna un nuovo xml:id a ogni elemento (o agli elementi selezionati). I riferimenti all’interno di questo file vengono aggiornati, ma i collegamenti da altri file, annotazioni, strumenti per facsimili o URL che puntano ai vecchi xml:id non funzioneranno più.',
  },
  changeIdsConfirmation: {
    text: '<b>Cambia ids in MEI</b>\n\nAttenzione: questa operazione interrompe i collegamenti esterni.\n\n{changed} xml:id verranno modificati e {added} nuovi xml:id aggiunti; {references} riferimenti all’interno di questo file verranno aggiornati.\n\nI collegamenti da altri file, annotazioni, strumenti per facsimili o URL che puntano ai vecchi xml:id non funzioneranno più.',
  },
  changeIdsProceed: { text: 'Cambia ids' },
  changeIdsCancel: { text: 'Annulla' },
  reRenderMeiVerovio: { text: 'Ridisegna tramite Verovio' },
  addFacsimile: { text: 'Aggiungi elemento facsimile' },
  ingestFacsimileText: { text: 'Incorpora facsimile' },
  ingestFacsimileTitle: { text: 'Incorporazione del facsimile' },
  ingestFacsimileProgress: { text: '{file}: {done} di {total} zone elaborate.' },
  ingestFacsimileDoneTitle: { text: 'Facsimile incorporato' },
  ingestFacsimileStoppedTitle: { text: 'Incorporazione del facsimile interrotta' },
  ingestFacsimileSummary: {
    text: 'Facsimile da {file} con {surfaces} superfici (surface) e {zones} zone inserito prima di body; attributi @facs aggiunti a {added} elementi.',
  },
  ingestFacsimileStopped: {
    text: 'Interrotto dopo {done} di {total} zone. Le modifiche fatte finora possono essere annullate in un solo passaggio.',
  },
  ingestFacsimileProblems: { text: 'Sono stati riscontrati {count} problemi:' },
  ingestFacsimileNotFound: { text: '{type} con n="{n}" non trovato.' },
  ingestFacsimileNotUnique: { text: '{type} con n="{n}" non univoco.' },
  ingestFacsimileNoId: { text: '{type} con n="{n}" senza xml:id, @facs non aggiunto.' },
  ingestFacsimileNotInEditor: { text: '{type} con n="{n}" non trovato nell\'editor, @facs non aggiunto.' },
  ingestFacsimileNoFacsimile: {
    text: 'Incorporazione del facsimile fallita: nessun elemento facsimile trovato in {file}.',
  },
  ingestFacsimileNoBody: { text: 'Incorporazione del facsimile fallita: nessun elemento body trovato nella codifica.' },
  ingestFacsimileNoBodyInEditor: { text: "Nessun elemento body trovato nell'editor, elemento facsimile non inserito." },

  // INSERT MENU ITEM / INSERISCI VOCE DI MENU
  insertMenuTitle: { text: 'Inserisci' },
  addNoteText: { text: 'Aggiungi nota' },
  convertNoteToRestText: { text: 'Nota(e) <=> pausa(e)' },
  toggleChordText: { text: 'Nota(e) <=> accordo' },
  addDoubleSharpText: { html: 'Doppio diesis &#119082;' },
  addSharpText: { html: 'Diesis &#9839;' },
  addNaturalText: { html: 'Bequadro &#9838;' },
  addFlatText: { html: 'Bemolle &#9837;' },
  addDoubleFlatText: { html: 'Doppio bemolle &#119083;' },
  addTempoText: { text: 'Tempo' },
  addDirectiveText: { text: 'Direttiva' },
  addDynamicsText: { text: 'Dinamica' },
  addLyricsText: { text: 'Testo cantato' },
  addSlurText: { text: 'Legatura di portamento' },
  addTieText: { text: 'Legatura di valore' },
  addCrescendoHairpinText: { text: 'Crescendo' },
  addDiminuendoHairpinText: { text: 'Diminuendo' },
  addBeamText: { text: 'Travatura' },
  addBeamSpanText: { text: 'Travatura su più battute' },
  addArpeggioText: { text: 'Arpeggio' },
  addFermataText: { text: 'Corona' },
  addGlissandoText: { text: 'Glissando' },
  addPedalDownText: { text: 'Pedale giù' },
  addPedalUpText: { text: 'Pedale su' },
  addTrillText: { text: 'Trillo' },
  addTurnText: { text: 'Gruppetto' },
  addTurnLowerText: { text: 'Gruppetto inferiore' },
  addMordentText: { text: 'Mordente' },
  addMordentUpperText: { text: 'Mordente superiore' },
  addOctave8AboveText: { text: 'Ottava (8va sopra)' },
  addOctave15AboveText: { text: 'Ottava (15ma sopra)' },
  addOctave8BelowText: { text: 'Ottava (8va sotto)' },
  addOctave15BelowText: { text: 'Ottava (15ma sotto)' },
  addGClefChangeBeforeText: { text: 'Cambio di chiave di violino prima' },
  addGClefChangeAfterText: { text: 'Cambio di chiave di violino dopo' },
  addFClefChangeBeforeText: { text: 'Cambio di chiave di basso prima' },
  addFClefChangeAfterText: { text: 'Cambio di chiave di basso dopo' },
  addCClefChangeBeforeText: { text: 'Cambio di chiave di do prima' },
  addCClefChangeAfterText: { text: 'Cambio di chiave di do dopo' },
  toggleStaccText: { text: 'Staccato' },
  toggleAccentText: { text: 'Accento' },
  toggleTenutoText: { text: 'Tenuto' },
  toggleMarcatoText: { text: 'Marcato' },
  toggleStaccissText: { text: 'Staccatissimo' },
  toggleSpiccText: { text: 'Spiccato' },

  // HELP MENU ITEM / VOCE DI MENU AIUTO
  helpMenuTitle: { text: 'Aiuto' },
  goToHelpPageText: { text: 'Pagina di aiuto di mei-friend' },
  goToCheatSheet: { text: 'Documentatione di mei-friend' },
  showChangelog: { text: 'Registro delle modifiche di mei-friend' },
  goToGuidelines: { text: 'Linee guida MEI' },
  consultGuidelinesForElementText: { text: "Informazioni dell'elemento corrente" },
  provideFeedback: { text: 'Fornisci un feedback' },
  resetDefault: { text: 'Ripristina impostazioni predefinite' },

  // panel icons/ icone pannello
  showMidiPlaybackControlBarButton: { description: 'Attiva/Disattiva barra di controllo della riproduzione MIDI' },
  showFacsimileButton: { description: 'Attiva/Disattiva la finestra di Facsimile' },
  showAnnotationsButton: { description: 'Attiva/Disattiva la finestra Annotazioni' },
  showSettingsButton: { description: 'Mostra il pannello delle impostazioni' },

  // Footer texts/ Testi di piè di pagina
  leftFooter: {
    html:
      'Ospitato da <a href="https://iwk.mdw.ac.at" target="_blank">IWK</a> ' +
      'a <a href="https://mdw.ac.at" target="_blank">mdw</a>, con ' +
      heart +
      ' da Vienna. ' +
      '<a href="https://iwk.mdw.ac.at/impressum" target="_blank">Imprint</a>.',
  },
  loadingVerovio: { text: 'Caricamento Verovio' },
  verovioLoaded: { text: 'Caricato' },
  convertedToPdf: { text: 'Convertito in PDF' },
  statusBarCompute: { text: 'Calcola' },
  notationStaleXmlInvalid: { text: 'Visualizzazione sospesa: in attesa di XML valido' },
  notationErrorBadgeLabel: { text: 'Errore di Verovio:' },
  notationErrorBadgeLabelPlural: { text: 'Errori di Verovio:' },
  notationWarningBadgeLabel: { text: 'Avviso di Verovio:' },
  notationWarningBadgeLabelPlural: { text: 'Avvisi di Verovio:' },
  notationBadgeClickToExpand: { text: 'clicca per espandere' },
  notationBadgeClickToContract: { text: 'clicca per comprimere' },
  middleFooterPage: { text: 'Pagina' },
  middleFooterOf: { text: 'Di' },
  middleFooterLoaded: { text: 'Caricato' },

  // control menu/ menu di controllo
  verovioIcon: {
    description: `attività del worker di mei-friend: 
    la rotazione in senso orario indica l'attività di Verovio, 
    la velocità di rotazione in senso antiorario indica l'attività del worker`,
  },
  decreaseScaleButton: { description: 'Riduci notazione' },
  verovioZoom: { description: 'Scala dimensioni dello spartito' },
  increaseScaleButton: { description: 'Ingrandisci notazione' },
  pagination1: { html: 'Pagina ' },
  pagination3: { html: ' di' },
  sectionSelect: { description: 'Naviga la sezione/finale del codice' },
  firstPageButton: { description: 'Vai alla prima pagina' },
  previousPageButton: { description: 'Vai alla pagina precedente' },
  paginationLabel: {
    description: 'Navigazione della pagina: fai clic per inserire manualmente il numero di pagina da visualizzare',
  },
  nextPageButton: { description: 'Vai alla pagina successiva' },
  lastPageButton: { description: "Vai all'ultima pagina" },
  flipCheckbox: { description: 'Passa automaticamente alla posizione del cursore nel codice' },
  flipButton: { description: 'Passa manualmente alla posizione del cursore nel codice' },
  breaksSelect: { description: 'Definisci il comportamento degli intervalli/pagine di sistema nello spartito' },
  breaksSelectNone: { text: 'Nessuno' },
  breaksSelectAuto: { text: 'Automatico' },
  breaksSelectMeasure: { text: 'Misura' },
  breaksSelectLine: { text: 'Sistema' },
  breaksSelectEncoded: { text: 'Sistema e pagina' },
  breaksSelectSmart: { text: 'Intelligente' },
  choiceSelect: { description: 'Scegli il contenuto visualizzato per gli elementi di scelta' },
  choiceDefault: { text: '(scelta predefinita)' },
  noChoice: { text: '(nessuna scelta disponibile)' },
  updateControlsLabel: {
    text: 'Aggiorna',
    description: 'Cambia il comportamento di controllo dello spartito dopo le modifiche nel codice',
  },
  liveUpdateCheckbox: { description: 'Aggiorna automaticamente lo spartito dopo le modifiche nella codice' },
  codeManualUpdateButton: { description: 'Aggiorna manualmente lo spartito' },
  engravingFontSelect: { description: 'Seleziona il carattere di incisione' },
  textFontSelect: { description: 'Seleziona il carattere del testo' },
  backwardsButton: { description: 'Vai a sinistra nello spartito' },
  forwardsButton: { description: 'Vai a destra nello spartito' },
  upwardsButton: { description: "Naviga verso l'alto nello spartito" },
  downwardsButton: { description: 'Naviga verso il basso nello spartito' },
  speedLabel: {
    text: 'Modalità veloce',
    description:
      'Nella modalità veloce, solamente la pagina corrente viene inviata a Verovio per ridurre i tempi di rendering in caso di file di grandi dimensioni',
  },

  // PDF/print preview panel / Pannello di anteprima PDF/stampa
  pdfSaveButton: { text: 'Salva PDF', description: 'Salva come PDF' },
  pdfCloseButton: { description: 'Chiudi anteprima di stampa' },
  pagesLegendLabel: { text: 'Intervallo di pagine', singlePage: 'pagina', multiplePages: 'Pagine' },
  selectAllPagesLabel: { text: 'Tutte' },
  selectCurrentPageLabel: { text: 'Pagina corrente' },
  selectFromLabel: { text: 'da:' },
  selectToLabel: { text: 'a:' },
  selectPageRangeLabel: { text: 'Intervallo di pagine:' },
  pdfPreviewSpeedModeWarning: {
    text:
      'In modalità veloce solamente la pagina corrente viene renderizzata in PDF.' +
      'Deseleziona la modalità veloce per selezionare tutte le pagine.',
  },
  pdfPreviewNormalModeTitle: { text: "Seleziona l'intervallo di pagine da salvare in PDF." },

  // facsimile panel/ finestra facsimile
  facsimileIcon: { description: 'Finestra facsimile' },
  facsimileDecreaseZoomButton: { description: 'Riduci la finestra dello spartito' },
  facsimileZoom: { description: 'Regola la dimensione la finestra dello spartito' },
  facsimileIncreaseZoomButton: { description: 'Ingrandisci la finestra dello spartito' },
  facsimileFullPageLabel: {
    text: 'Pagina intera',
    description: 'Mostra la finestra del facsimile a pagina intera',
  },
  facsimileFullPageCheckbox: { description: 'Mostra la finestra del facsimile a pagina intera' },
  facsimileShowZonesLabel: {
    text: 'Mostra i riquadri delle zone',
    description: 'Mostra i riquadri delle zone del facsimile',
  },
  facsimileShowZonesCheckbox: { description: 'Mostra i riquadri delle zone del facsimile' },
  facsimileEditZonesCheckbox: { description: 'Modifica le zone del facsimile' },
  facsimileEditZonesLabel: {
    text: 'Modifica le zone',
    description: 'Modifica le zone del facsimile',
  },
  facsimileCloseButton: { description: 'Chiudi la finestra di facsimile' },
  facsimileDefaultWarning: { text: 'Nessun contenuto facsimile da visualizzare.' },
  facsimileNoSurfaceWarning: {
    text: 'Nessun elemento superficiale trovato in questa pagina.\n(Potrebbe mancare un elemento pb iniziale.)',
  },
  facsimileNoZonesFullPageWarning: { text: 'Facsimile senza zone visibili a pagina intera.' },
  facsimileImgeNotLoadedWarning: { text: "Impossibile caricare l'immagine" },

  // drag'n'drop / trascina e rilascia
  dragOverlayText: { text: 'Trascina il file di input qui.' },

  // public repertoire / repertorio pubblico
  openUrlHeading: { text: "Apri l'encoding ospitato sul Web tramite URL" },
  openUrlInstructions: {
    text: "Scegli tra il repertorio pubblico o inserisci l'URL dell'encoding musicale ospitato sul Web, di seguito. Nota: il server di hosting deve supportare la condivisione di risorse tra origini diverse (CORS).",
  },
  publicRepertoireSummary: { text: 'Repertorio pubblico' },
  sampleEncodingsComposerLabel: { text: 'Compositore:' },
  sampleEncodingsEncodingLabel: { text: 'Encoding:' },
  sampleEncodingsOptionLabel: { text: 'Scegli un encoding...' },
  openUrlButton: { text: 'Apri URL' },
  openUrlCancel: { text: 'Annulla' },
  proposePublicRepertoire: {
    html:
      'Accettiamo proposte su ' +
      '<a href="https://github.com/mei-friend/mei-friend/issues/new?template=public_repertoire.md" target="_blank" >' +
      'aggiunte al repertorio pubblico' +
      '</a>.',
  },
  openUrlChooseEncodingText: { text: 'Scegli un encoding...' },
  openUrlChooseComposerText: { text: 'Scegli un compositore...' },
  openUrlOpenEncodingByUrlText: { text: "Apri l'encoding ospitato sul Web tramite URL" },

  // GitHub actions modal
  githubActionsHeadingText: { text: 'Richiedi workflow di GitHub:' },
  githubActionStatusMsgWaiting: { text: 'Attendi, GitHub sta elaborando il tuo workflow...' },
  githubActionStatusMsgFailure: { text: 'Impossibile eseguire il workflow - Stato GitHub' },
  githubActionsRunCompletedMsg: { text: 'Esecuzione del workflow completata:' },
  githubActionsRunFailedMsg: { text: "Impossibile completare l'esecuzione del workflow:" },
  githubActionsGitHubStatusLink: { text: 'Stato GitHub' },
  githubActionsRunButton: { text: 'Esegui workflow' },
  githubActionsSupplyWorkpackageDefinition: { text: 'Fornisci definizione del pacchetto di lavoro' },
  githubActionsRequiresWorkpackageDefinition: {
    text: 'Questa GitHub Action richiede una definizione del pacchetto di lavoro. Si prega di fornirne una (URL di un oggetto JSON di definizione) nelle impostazioni di mei-friend.',
  },
  githubActionsRunButtonReload: { text: 'Ricarica file MEI' },
  githubActionsCancelButton: { text: 'Annulla' },
  githubActionsInputSetterFilepath: { text: "Copia il percorso del file corrente nell'input" },
  githubActionsInputSetterSelection: { text: "Copia la selezione MEI corrente nell'input" },
  githubActionsNoSummaryProvided: {
    text: 'Nessun riepilogo fornito. Fare riferimento al link dello stato di GitHub sopra per i dettagli.',
  },
  githubActionsWaitingOpenLink: { text: 'Monitora lo stato del workflow su GitHub' },
  githubActionsDisabledTooltip: {
    text: 'Apri una codifica da questo repository per eseguire i workflow di GitHub Actions.',
  },
  githubActionsDisabledDirtyTooltip: {
    text: 'Esegui il commit delle modifiche locali per eseguire i workflow di GitHub Actions.',
  },
  githubActionsWorkpackageConfigInvalidResponse: {
    text: 'Il file di configurazione JSON specificato non è conforme allo schema atteso. Si prega di consultare la documentazione per i dettagli.',
  },
  titleGithubActions: {
    text: 'Usa GitHub Actions',
    description: 'Lavorare con GitHub Actions quando disponibili in un repository',
  },
  enableGithubActions: {
    text: 'Mostra le GitHub Actions disponibili',
    description: 'Elenca le GitHub Actions disponibili durante la navigazione nel repository dal menu GitHub',
  },
  supplyWorkpackageGithubActionsConfiguration: {
    text: 'Definizione del pacchetto di lavoro',
    description: 'Usa un file di definizione del pacchetto di lavoro per GitHub Actions',
  },

  // fork modals / fork modals
  forkRepoGithubText: { text: 'Fork Repository Github' },
  forkRepoGithubExplanation: {
    text: 'Il link che hai seguito ' + 'creerà una fork del seguente repository GitHub per la modifica in mei-friend:',
  },
  forkRepoGithubConfirm: { text: 'Va bene?' },
  forkRepositoryInstructions: {
    text:
      'Scegli dal repertorio pubblico o inserisci il nome Github (utente o organizzazione) e il nome del repository di un repository ospitato su Github, qui sotto. ' +
      'La tua forked repository sarà disponibile dal menu di Github.',
  },
  forkRepositoryGithubText: { text: 'Fork Repository Github' },
  forkRepertoireSummary: { text: 'Repertorio pubblico' },
  forkRepertoireComposerLabel: { text: 'Compositore:' },
  forkRepertoireOrganizationLabel: { text: 'Organizzazione:' },
  forkRepertoireOrganizationOption: { text: "Scegli un'organizzazione GitHub..." },
  forkRepertoireRepositoryLabel: { text: 'Repository:' },
  forkRepertoireRepositoryOption: { text: 'Scegli un codice...' },
  forkRepositoryInputName: { placeholder: 'Nome utente o organizzazione Github' },
  forkRepositoryInputRepoOption: { text: 'Scegli un repository' },
  forkRepositoryToSelectorText: { text: 'Fork a: ' },
  forkRepositoryButton: { text: 'Fork repository' },
  forkRepositoryCancel: { text: 'Annulla' },
  forkProposePublicRepertoire: {
    html:
      'Accettiamo proposte per ' +
      '<a target="_blank" href="https://github.com/mei-friend/mei-friend/issues/new?template=public_repertoire.md">' +
      'aggiunte al repertorio pubblico' +
      '</a>.',
  },

  // CodeMirror editor
  selectTagNameForEnclosure: { text: "Racchiudere con il nome dell'elemento" },
  selectTagNameForEnclosureOkButton: { value: 'OK' },
  selectTagNameForEnclosureCancelButton: { value: 'Annulla' },

  // restore Solid session overlay
  solidExplanation: {
    description:
      'Solid è una piattaforma decentralizzata per memorizzare i dati personali degli utenti. Accedi a Solid per creare annotazioni stand-off utilizzando dati collegati (RDF).',
  },
  solidProvider: { description: 'Per favore, scegli un provider di identità Solid (IdP) o specifica il tuo.' },
  solidLoginBtn: { text: 'Accedi' },
  solidOverlayCancel: {
    html: 'Ripristino della sessione Solid - premere <span>Esc</span> o fare clic qui per annullare.',
  },
  solidWelcomeMsg: { text: 'Benvenuto, ' },
  solidLogout: { text: 'Esci' },
  solidLoggedOutWarning: {
    html: `Ti sei disconnesso dall'integrazione Solid di mei-friend, ma il tuo browser è ancora connesso a Solid!
      <a id="solidIdPLogoutLink" target="_blank">Fai clic qui per disconnetterti da Solid</a>.`,
  },

  // annotation panel / annotation panel
  annotationCloseButtonText: { text: 'Chiudi la finestra di annotazione' },
  hideAnnotationPanelButton: { description: 'Nascondi la finestra di annotazione' },
  markupToolsButton: { description: 'Strumenti di marcatura' },
  closeAnnotationPanelButton: { description: 'Chiudi la finestra di annotazione' },
  annotationToolsButton: { description: 'Strumenti di annotazione' },
  annotationListButton: { description: 'Elenco delle annotazioni' },
  writeAnnotStandoffText: { text: 'Annotazione Web' },
  annotationToolDomainSelectorLegend: { text: 'Seleziona archiviazione delle annotazioni' },
  annotationToolTargetTypeSelectorLegend: {
    text: 'Tipo di destinazione',
    description: "Seleziona un tipo di destinazione dell'annotazione",
  },
  annotationToolTargetTypeElements: {
    description: 'Annota gli elementi MEI selezionati tramite @plist.',
  },
  annotationToolTargetTypeElementsLabel: {
    text: 'Elenco di elementi',
    description: 'Annota gli elementi MEI selezionati tramite @plist.',
  },
  annotationToolTargetTypeRange: {
    description: "Annota l'intervallo degli elementi MEI selezionati tramite @startid e @endid",
  },
  annotationToolTargetTypeRangeLabel: {
    text: 'Intervallo di elementi',
    description: "Annota l'intervallo degli elementi MEI selezionati tramite @startid e @endid",
  },
  annotationToolTargetTypeInterval: {
    description:
      'Annota l’intervallo temporale corrispondente agli elementi MEI selezionati tramite @tstamp e @tstamp2',
  },
  annotationToolTargetTypeIntervalLabel: {
    text: 'Intervallo metrico',
    description:
      'Annota l’intervallo temporale corrispondente agli elementi MEI selezionati tramite @tstamp e @tstamp2',
  },
  insertInlineAnnotationLegend: { text: 'Inserisci annotazione' },
  insertStandoffAnnotationLegend: { text: 'Inserisci annotazione stand-off' },
  annotationToolsIdentifyTitle: { text: 'Identifica' },
  annotationToolsIdentifySpan: { text: 'Identifica oggetto musicale' },
  annotationToolsHighlightTitle: { text: 'Evidenzia' },
  annotationToolsHighlightSpan: { text: 'Evidenzia' },
  annotationToolsDescribeTitle: { text: 'Descrivi' },
  annotationToolsDescribeSpan: { text: 'Descrivi' },
  annotationToolsLinkTitle: { text: 'Link' },
  annotationToolsLinkSpan: { text: 'Link' },
  listAnnotations: { text: 'Nessuna annotazione presente.' },
  addWebAnnotation: { text: 'Carica annotazione/i Web' },
  loadWebAnnotationMessage: { text: "Inserisci l'URL dell'annotazione Web o del contenitore dell'annotazione Web" },
  loadWebAnnotationMessage1: { text: "Impossibile caricare l'URL fornito" },
  loadWebAnnotationMessage2: { text: 'per favore riprova' },
  noAnnotationsToDisplay: { text: 'Nessuna annotazione da visualizzare' },
  flipPageToAnnotationText: { description: 'Passa alla pagina di questa annotazione' },
  describeMarkup: { description: 'Descrivi questo markup' },
  deleteMarkup: { description: 'Elimina questo markup' },
  deleteMarkupConfirmation: { text: 'Sei sicuro di voler eliminare questo markup?' },
  deleteAnnotation: { description: 'Elimina questa annotazione' },
  deleteAnnotationConfirmation: { text: 'Sei sicuro di voler eliminare questa annotazione?' },
  makeStandOffAnnotation: {
    description: 'Stato stand-off (RDF)',
    descriptionSolid: 'Scrivi in Solid come RDF',
    descriptionToLocal: "Apri l'annotazione stand-off (RDF) in una nuova scheda",
  },
  makeInlineAnnotation: {
    description: 'Clicca per annotazione in-line',
    descriptionCopy: "Copia l'xml:id di <annot> negli appunti",
  },
  pageAbbreviation: { text: 'p.' },
  elementsPlural: { text: 'elementi' },
  askForLinkUrl: { text: "Inserisci l'URL a cui collegare" },
  drawLinkUrl: { text: 'Apri in una nuova scheda' },
  askForDescription: { text: 'Inserisci una descrizione' },
  maxNumberOfAnnotationAlert: {
    text1: 'Il numero di elementi <annot> supera il valore massimo configurabile di "Numero massimo di annotazioni"',
    text2:
      'Nuove annotazioni possono ancora essere generate e saranno visualizzate se "Mostra annotazioni" è attivato.',
  },
  annotationsOutsideScoreWarning: {
    text: 'Spiacente, non è possibile scrivere annotazioni al di fuori del tag <score>',
  },
  rangedAnnotationInvalidSelection: {
    text1: "Impossibile scrivere l'annotazione: ad almeno un elemento della selezione manca un xml:id.",
    text2: 'Assegna gli identificatori con «Manipola» -> «Aggiungi ID al MEI» e riprova.',
  },
  annotationWithoutIdWarning: {
    text1: "Impossibile scrivere l'annotazione perché il punto di ancoraggio MEI non ha un xml:id.",
    text2: 'Assegna un identificativo selezionando "Manipola" -> "Rendi il MEI di nuovo con id" e riprova.',
  },
  // MENU DI MARCATURA
  respSelect: {
    text: 'Seleziona responsabilità di markup',
    description: 'Seleziona ID di responsabilità',
  },
  selectionSelect: {
    text: 'Selezione predefinita per il markup',
    description:
      "Scegli se il markup appena creato deve racchiudere gli elementi selezionati, l'articolazione o gli accidenti",
    labels: ['Elementi selezionati', 'Articolazione', 'Accidentale'],
    valuesDescriptions: [
      'Aggiungi il markup agli elementi selezionati.',
      'Aggiungi il markup alle articolazioni nella selezione.',
      'Aggiungi il markup agli accidentali nella selezione.',
    ],
  },
  alternativeEncodingsGrp: {
    text: 'Codifiche alternative',
    description: 'Elementi di markup che contengono diverse versioni.',
  },
  addChoiceText: {
    text: '<choice>',
    description: 'Raggruppa diverse codifiche alternative per lo stesso punto in un testo.',
  },
  choiceSicCorr: {
    description: 'Inserisci la selezione in <sic> e aggiungi <corr>.',
  },
  choiceCorrSic: {
    description: 'Inserisci la selezione in <corr> e aggiungi <sic>.',
  },
  choiceOrigReg: {
    description: 'Inserisci la selezione in <orig> e aggiungi <reg>.',
  },
  choiceRegOrig: {
    description: 'Inserisci la selezione in <reg> e aggiungi <orig>.',
  },
  choiceContentTarget: {
    description: 'Prima, seleziona il contenuto per questo elemento passando sopra a <scelta>.',
  },
  addSubstText: {
    text: '<subst>',
    description:
      "(sostituzione) - Raggruppa gli elementi di trascrizione quando la combinazione deve essere considerata come un'intervento singolo nel testo.",
  },
  substAddDel: {
    description: 'Inserisci la selezione in <add> e aggiungi <del>.',
  },
  substDelAdd: {
    description: 'Inserisci la selezione in <del> e aggiungi <add>.',
  },
  substContentTarget: {
    description: 'Prima, seleziona il contenuto per questo elemento passando sopra a <sostituzione>.',
  },
  editInterventionsGrp: {
    text: 'Interventi editoriali',
    description: 'Elementi di markup utilizzati per codificare gli interventi editoriali.',
  },
  addSuppliedText: {
    text: '<supplied>',
    description: "Contiene materiale fornito dal trascrittore o dall'editore per qualsiasi motivo.",
  },
  addUnclearText: {
    text: '<unclear>',
    description:
      'Contiene materiale che non può essere trascritto con certezza perché è illeggibile o incomprensibile nella fonte.',
  },
  addSicText: { text: '<sic>', description: 'Contiene materiale apparentemente scorretto o inaccurato.' },
  addCorrText: {
    text: '<corr>',
    description: '(correzione) - Contiene la forma corretta di un passaggio apparentemente errato.',
  },
  addOrigText: {
    text: '<orig>',
    description:
      "(originale) - Contiene materiale contrassegnato come seguente l'originale, piuttosto che essere normalizzato o corretto.",
  },
  addRegText: {
    text: '<reg>',
    description: '(regolarizzazione) - Contiene materiale che è stato regolarizzato o normalizzato in qualche modo.',
  },
  descMarkupGrp: {
    text: 'Markup descrittivo',
    description: 'Elementi di markup utilizzati per codificare le modifiche nel materiale di origine.',
  },
  addAddText: { text: '<add>', description: "(aggiunta) - Marca un'aggiunta al testo." },
  addDelText: {
    text: '<del>',
    description:
      '(eliminazione) - Contiene informazioni eliminate, contrassegnate come eliminate o indicate come superflue o spurie nel testo di copia da parte di un autore, uno scriba, un annotatore o un correttore.',
  },
  missingParentIdWarning: {
    text: "L'azione è possibile solo se l'elemento padre ha un xml:id. Aggiungi prima gli xml:id al documento.",
  },
  handleMissingParentIdAbort: {
    text: 'Annulla',
  },
  handleMissingParentIdProceed: {
    text: 'Aggiungi ID al MEI',
  },

  // MIDI
  midiSpeedmodeIndicator: {
    text: 'Modalità di velocità',
    description:
      "La modalità di velocità è attiva; viene riprodotto solo il MIDI per la pagina corrente. Per riprodurre l'intero codice, deseleziona questa casella.",
  },
  midiExpansionSelectorTitle: {
    text: 'Seleziona elemento di espansione per la riproduzione MIDI',
  },
  midiExpansionSelectorDisabledTitle: {
    text: 'Disabilitato nella modalità di velocità (viene visualizzata solo la pagina corrente).',
  },
  noExpansionOption: {
    text: 'Nessuna espansione',
  },
  closeMidiPlaybackControlBarButton: { description: 'Nascondi la barra di controllo della riproduzione MIDI' },
  // mei-friend SETTINGS MENU// MENU IMPOSTAZIONI di mei-friend
  meiFriendSettingsHeader: {
    text: 'Impostazioni',
    description: 'Impostazioni di mei-friend',
  },
  mfReset: {
    text: 'Predefinito',
    description: 'Reimposta ai valori predefiniti di mei-friend',
  },
  filterSettings: {
    placeholder: 'Cerca',
    description: 'Digita qui per cercare',
  },
  closeSettingsButton: {
    description: 'Chiudi il pannello delle impostazioni',
  },
  hideSettingsButton: {
    description: 'Chiudi il pannello delle impostazioni',
  },
  titleGeneral: {
    text: 'Generale',
    description: 'Impostazioni generali di mei-friend',
  },
  selectToolkitVersion: {
    text: 'Versione di Verovio',
    description:
      'Seleziona la versione del toolkit Verovio ' +
      '(*Passare a versioni precedenti alla 3.11.0 ' +
      'potrebbe richiedere un aggiornamento a causa di problemi di memoria.)',
  },
  toggleSpeedMode: {
    text: 'Modalità di velocità',
    description:
      'Attiva/Disattiva la modalità di velocità di Verovio. ' +
      'In modalità di velocità, solo la pagina corrente ' +
      'viene inviata a Verovio per ridurre il tempo di rendering ' +
      'con file di grandi dimensioni',
  },
  selectIdStyle: {
    text: 'Stile degli xml:id generati',
    description:
      'Stile degli xml:id appena generati (gli xml:id esistenti non vengono modificati)' +
      'ad esempio, originale di Verovio: "note-0000001318117900", ' +
      'base 36 di Verovio: "nophl5o", ' +
      'stile di mei-friend: "note-ophl5o"',
  },
  addApplicationNote: {
    text: "Inserisci dichiarazione dell'applicazione",
    description:
      "Inserisci una dichiarazione dell'applicazione nell'intestazione MEI, identificando" +
      "nome dell'applicazione, versione, data della prima e ultima modifica",
  },
  selectLanguage: {
    text: 'Lingua',
    description: "Seleziona la lingua dell'interfaccia di mei-friend.",
  },

  // Drag select / Selezione tramite trascinamento
  dragSelection: {
    text: 'Seleziona tramite trascinamento',
    description: 'Seleziona gli elementi nello spartito trascinandole col mouse',
  },
  dragSelectNotes: {
    text: 'Seleziona le note',
    description: 'Seleziona le note',
  },
  dragSelectRests: {
    text: 'Seleziona le pause',
    description: 'Seleziona le pause e le ripetizioni (rest, mRest, beatRpt, halfmRpt, mRpt)',
  },
  dragSelectControlElements: {
    text: 'Seleziona gli elementi di posizionamento',
    description:
      'Seleziona gli elementi di posizionamento (cioè con un attributo @placement: ' +
      att.attPlacement.join(', ') +
      ')',
  },
  dragSelectSlurs: {
    text: 'Seleziona le legature',
    description:
      "Seleziona le legature (cioè gli elementi con l'attributo @curvature: " + att.attCurvature.join(', ') + ')',
  },
  dragSelectMeasures: {
    text: 'Seleziona le misure',
    description: 'Seleziona le misure',
  },

  // Control menu / Menu di controllo
  controlMenuSettings: {
    text: 'Barra di controllo dello spartito',
    description: 'Definisci gli elementi da mostrare nel menu di controllo sopra lo spartito',
  },
  controlMenuFlipToPageControls: {
    text: 'Mostra i controlli per cambiare pagina',
    description: 'Mostra i controlli per cambiare la pagina nel menu di controllo dello spartito',
  },
  controlMenuUpdateNotation: {
    text: "Mostra i controlli per l'aggiornamento dello spartito",
    description:
      'Mostra i controlli per il comportamento di aggiornamento dello spartito nel menu di controllo dello spartito',
  },
  controlMenuFontSelector: {
    text: 'Mostra il selettore del carattere di notazione',
    description: 'Mostra il selettore del carattere di notazione (SMuFL) nel menu di controllo dello spartito',
  },
  controlMenuNavigateArrows: {
    text: 'Mostra le frecce di navigazione',
    description: 'Mostra le frecce di navigazione nello spartito nel menu di controllo dello spartito',
  },
  controlMenuSpeedmodeCheckbox: {
    text: 'Mostra la casella di controllo della modalità di velocità',
    description: 'Mostra la casella di controllo della modalità di velocità nel menu di controllo dello spartito',
  },
  notationControlMenuOverflowIcon: {
    description: 'Mostra pulsanti di controllo aggiuntivi',
  },

  facsimileControlMenuOverflowIcon: {
    description: 'Mostra pulsanti di controllo aggiuntivi',
  },

  // MIDI Playback / Riproduzione MIDI
  titleMidiPlayback: {
    text: 'Riproduzione MIDI',
    description: 'Impostazioni riproduzione MIDI',
  },
  showMidiPlaybackContextualBubble: {
    text: 'Mostra icona di riproduzione',
    description:
      "Fa apparire un'icona nell'angolo in basso a sinistra " +
      'per avviare immediatamente la riproduzione quando la barra di controllo della riproduzione MIDI è chiusa',
  },
  showMidiPlaybackControlBar: {
    text: 'Mostra barra di controllo riproduzione MIDI',
    description: 'Mostra barra di controllo riproduzione MIDI',
  },
  scrollFollowMidiPlayback: {
    text: 'Scorrimento automatico',
    description: 'Scorri la finestra dello spartito durante la riproduzione MIDI sulla pagina corrente',
  },
  pageFollowMidiPlayback: {
    text: 'Cambio pagina automatico',
    description: 'Cambia automaticamente la pagina durante la riproduzione MIDI',
  },
  highlightCurrentlySoundingNotes: {
    text: 'Evidenzia note attualmente suonate',
    description:
      'Evidenzia visivamente le note attualmente suonate nella finestra di notazione durante la riproduzione MIDI',
  },

  selectMidiExpansion: {
    text: 'Espansione',
    description: "Seleziona l'espansione da utilizzare perla riproduzione MIDI",
  },

  // Transposition // Trasposizione
  transposeInterval: {
    text: 'Trasponi per intervallo',
    description:
      'Trasponi la codice per intervallo cromatico attraverso gli intervalli più comuni (Verovio supporta il sistema base-40)',
    labels: [
      'Unisono Perfetto',
      'Unisono Aumentato',
      'Seconda diminuita',
      'Seconda minore',
      'Seconda maggiore',
      'Seconda aumentata',
      'Terza diminuita',
      'Terza minore',
      'Terza maggiore',
      'Terza aumentata',
      'Quarta diminuita',
      'Quarta Perfetta',
      'Quarta aumentata',
      'Quinta diminuita',
      'Quinta Perfetta',
      'Quinta aumentata',
      'Sesta diminuita',
      'Sesta minore',
      'Sesta maggiore',
      'Sesta aumentata',
      'Settima diminuita',
      'Settima minore',
      'Settima maggiore',
      'Settima aumentata',
      'Ottava diminuita',
      'Ottava Perfetta',
    ],
  },
  transposeKey: {
    text: 'Trasponi per tonalità',
    description: 'Trasponi per tonalità',
    labels: [
      'Do# maggiore / La# minore',
      'Fa# maggiore / Re# minore',
      'Si maggiore / Sol# minore',
      'Mi maggiore / Do# minore',
      'La maggiore / Fa# minore',
      'Re maggiore / Si minore',
      'Sol maggiore / Mi minore',
      'Do maggiore / La minore',
      'Fa maggiore / Re minore',
      'Si♭ maggiore / Sol minore',
      'Mi♭ maggiore / Do minore',
      'La♭ maggiore / Fa minore',
      'Re♭ maggiore / Si♭ minore',
      'Sol♭ maggiore / Mi♭ minore',
      'Do♭ maggiore / La♭ minore',
    ],
  },
  transposeDirection: {
    text: 'Direzione di trasposizione',
    description: 'Direzione di trasposizione (su/giù)',
    labels: ['Su', 'Giù', 'Più vicino'],
  },
  transposeButton: {
    text: 'Trasponi',
    description: 'Applica la trasposizione alla notazione; la codifica resta invariata.',
  },

  // Renumber measures / Rinumerazione misure
  renumberMeasureContinueAcrossIncompleteMeasures: {
    text: 'Continua tra le misure incomplete',
    description: 'Continua i numeri delle misure tra le misure incomplete (@metcon="false")',
  },
  renumberMeasuresUseSuffixAtMeasures: {
    text: 'Aggiungi suffisso alle misure incomplete',
    description: 'Aggiungi un suffisso numerico alle misure incomplete (ad esempio, 23-cont)',
    labels: ['nessuno', '-cont'],
  },
  renumberMeasuresContinueAcrossEndings: {
    text: 'Continua tra le chiusure',
    description: 'Continua i numeri delle misure tra le chiusure',
  },
  renumberMeasuresUseSuffixAtEndings: {
    text: 'Aggiungi suffisso alle chiusure',
    description: 'Aggiungi un suffisso numerico alle chiusure (ad esempio, 23-a)',
  },

  // Annotations / Annotazioni
  titleAnnotations: {
    text: 'Annotazioni',
    description: 'Impostazioni delle annotazioni',
  },
  showAnnotations: {
    text: 'Mostra annotazioni',
    description: 'Mostra le annotazioni nello spartito',
  },
  showAnnotationPanel: {
    text: 'Mostra la finestra annotazioni',
    description: 'Mostra la finestra delle annotazioni',
  },
  annotationDisplayLimit: {
    text: 'Numero massimo di annotazioni',
    description: 'Numero massimo di annotazioni da visualizzare (numeri elevati possono rallentare mei-friend)',
  },

  // Facsimile / Facsimile
  titleFacsimilePanel: {
    text: 'Finestra di facsimile',
    description: "Mostra le immagini di facsimile dell'edizione originale, se disponibili",
  },
  showFacsimilePanel: {
    text: 'Mostra la finestra di facsimile',
    description: "Mostra le immagini dello spartito dell'edizione originale fornite nell'elemento di facsimile",
  },
  selectFacsimilePanelOrientation: {
    text: 'Posizione della finestra di facsimile',
    description: 'Seleziona la posizione della finestra di facsimile rispetto allo spartito',
    labels: ['sinistra', 'destra', 'alto', 'basso'],
  },
  facsimileZoomInput: {
    text: 'Zoom immagine di facsimile (%)',
    description: "Livello di zoom dell'immagine di facsimile (in percentuale)",
  },
  showFacsimileFullPage: {
    text: 'Mostra pagina intera',
    description: "Mostra l'immagine di facsimile su tutta la pagina",
  },
  showFacsimileZones: {
    text: 'Mostra le zone del facsimile',
    description: 'Mostra le zone di delimitazione del facsimile',
  },
  editFacsimileZones: {
    text: 'Modifica le zone del facsimile',
    description: 'Modifica le zone del facsimile (collegando le zone delimitate ai facsimile)',
  },
  showFacsimileTitles: {
    text: 'Mostra i titoli dei facsimili',
    description: 'Mostra i titoli dei facsimili sopra le immagini di origine',
  },
  titleMeiToolbox: {
    text: 'Cassetta degli attrezzi MEI',
    description: 'Controlli e manipolazioni della codifica, in un pannello accanto all’editor',
  },
  showMeiToolbox: {
    text: 'Mostra la cassetta degli attrezzi MEI',
    description: 'Mostra la cassetta degli attrezzi MEI con le schede Controlla, Converti, Rinumera, Id, Facsimile e Rigenera',
  },
  selectMeiToolboxOrientation: {
    text: 'Posizione della cassetta degli attrezzi MEI',
    description: 'Seleziona la posizione della cassetta degli attrezzi MEI rispetto all’editor',
    labels: ['sinistra', 'destra', 'alto', 'basso'],
  },

  // Supplied element // Elemento fornito
  titleSupplied: {
    text: 'Gestisci contenuto editoriale',
    description: 'Controllo della gestione del markup editoriale',
  },
  showMarkup: {
    text: 'Mostra elementi di markup editoriale',
    description: 'Evidenzia tutti gli elementi contenuti dagli elementi di markup editoriale',
  },
  markupToPDF: {
    text: 'Mostra elementi di markup editoriale nel PDF',
    description: 'Mostra gli elementi di markup editoriale nel PDF generato',
  },
  alternativeVersionContent: {
    text: 'Contenuto predefinito per le codifiche alternative',
    description: 'Scegli se le codifiche alternative appena create sono vuote o copie della lettura originale',
    labels: ['vuoto', 'copia'],
  },
  suppliedColor: {
    text: 'Seleziona colore di evidenziazione per <supplied>',
    description: 'Seleziona colore di evidenziazione per <supplied>',
  },
  unclearColor: {
    text: 'Seleziona colore di evidenziazione per <unclear>',
    description: 'Seleziona colore di evidenziazione per <unclear>',
  },
  sicColor: {
    text: 'Seleziona colore di evidenziazione per <sic>',
    description: 'Seleziona colore di evidenziazione per <sic>',
  },
  corrColor: {
    text: 'Seleziona colore di evidenziazione per <corr>',
    description: 'Seleziona colore di evidenziazione per <corr>',
  },
  origColor: {
    text: 'Seleziona colore di evidenziazione per <orig>',
    description: 'Seleziona colore di evidenziazione per <orig>',
  },
  regColor: {
    text: 'Seleziona colore di evidenziazione per <reg>',
    description: 'Seleziona colore di evidenziazione per <reg>',
  },
  addColor: {
    text: 'Seleziona colore di evidenziazione per <add>',
    description: 'Seleziona colore di evidenziazione per <add>',
  },
  delColor: {
    text: 'Seleziona colore di evidenziazione per <del>',
    description: 'Seleziona colore di evidenziazione per <del>',
  },

  // EDITOR SETTINGS / CODEMIRROR SETTINGS
  editorSettingsHeader: {
    text: "Impostazioni dell'editor",
  },
  cmReset: {
    text: 'Predefinito',
    description: 'Reimposta alle impostazioni predefinite di mei-friend',
  },
  titleAppearance: {
    text: "Aspetto dell'editor",
    description: "Controlla l'aspetto dell'editor",
  },
  zoomFont: {
    text: 'Dimensione del carattere (%)',
    description: "Cambia la dimensione del carattere dell'editor (in percentuale)",
  },
  theme: {
    text: 'Tema',
    description: "Seleziona il tema dell'editor",
  },
  matchTheme: {
    text: 'lo spartito corrisponde al tema',
    description: "Corrispondenza dello spartito al tema di colore dell'editor",
  },
  tabSize: {
    text: 'Dimensione indentazione',
    description: 'Numero di spazi per ogni livello di indentazione',
  },
  lineWrapping: {
    text: 'Rientro righe',
    description: 'Indica se le righe vengono spezzate alla fine della finestra',
  },
  lineNumbers: {
    text: 'Numeri di riga',
    description: 'Mostra i numeri di riga',
  },
  firstLineNumber: {
    text: 'Primo numero di riga',
    description: 'Imposta il primo numero di riga',
  },
  foldGutter: {
    text: 'Piegatura codice',
    description: 'Abilita la piegatura del codice attraverso la piega delle linee',
  },
  titleEditorOptions: {
    text: "Comportamento dell'editor",
    description: "Controlla il comportamento dell'editor",
  },
  autoValidate: {
    text: 'Validazione automatica',
    description:
      "Valida automaticamente la codifica dopo ogni modifica. Se disattivata, valida con il pulsante Valida della cassetta degli attrezzi MEI o facendo clic sull'icona dello stato di validazione.",
  },
  schemaValidate: {
    text: 'Validazione dello schema',
    description:
      'Valida la codifica rispetto al suo schema RelaxNG: elementi, attributi e valori, come li definisce lo schema indicato nella codifica (xml-model) o la sua versione di MEI',
  },
  schematronValidate: {
    text: 'Validazione Schematron',
    description:
      "Valida anche rispetto alle regole Schematron incorporate nello schema, dopo la validazione dello schema. Parte quando l'editor è rimasto inattivo per due secondi e riparte dopo ogni modifica; lenta per codifiche di grandi dimensioni. Attiva per impostazione predefinita per gli schemi di MEI 4.0.1, 5.0 e 5.1; con altri schemi richiede alcuni secondi in più.",
  },
  validatorEngine: {
    text: 'Validatore dello schema',
    description:
      'Libreria usata per validare la codifica rispetto al suo schema RelaxNG: ' +
      'libxml2 (build WebAssembly fornita da Verovio) oppure ' +
      "salve (JavaScript), che dà un messaggio per ogni errore indicando l'elemento e l'attributo interessati",
  },
  autoCloseBrackets: {
    text: 'Chiusura parentesi automatica',
    description: 'Chiude automaticamente le parentesi quando vengono inserite',
  },
  autoCloseTags: {
    text: 'Chiusura tag automatica',
    description: 'Chiude automaticamente i tag quando vengono inseriti',
    type: 'bool',
  },
  matchTags: {
    text: 'Corrispondenza tag',
    description: "Evidenzia i tag corrispondenti intorno al cursore dell'editor",
  },
  showLinkedElements: {
    text: 'Mostra elementi collegati',
    description: "Evidenzia gli elementi referenziati dall'elemento selezionato (es. startid/endid/plist) nell'editor e nella notazione",
  },
  showTrailingSpace: {
    text: 'Evidenzia spazi finali',
    description: 'Evidenzia gli spazi inutili alla fine delle righe',
  },
  keyMap: {
    text: 'Mappa tasti',
    description: 'Seleziona la mappa tasti',
  },

  // Verovio settings / Impostazioni di Verovio
  verovioSettingsHeader: {
    text: 'Impostazioni',
  },
  vrvReset: {
    text: 'Predefinito',
    description: 'Ripristina Verovio ai valori predefiniti di mei-friend',
  },
  safariAutoValidateWarning: {
    text:
      'Su Safari mei-friend deve validare nella finestra del browser stessa, ' +
      'perché lì la validazione non viene eseguita in un worker. Con la validazione automatica ' +
      'attiva, l’interfaccia si blocca quindi brevemente dopo ogni modifica, tanto più ' +
      'quanto più grande è la codifica. Disattivala per validare su richiesta, ' +
      'facendo clic sull’icona di stato della validazione.',
  },

  // main.js alert messages / messaggi di avviso di main.js
  githubLoggedOutWarning: {
    text:
      "Hai effettuato il logout dall'integrazione di GitHub di mei-friend, " +
      'ma il tuo browser è ancora connesso a GitHub! ' +
      '<a href="https://github.com/logout" target="_blank">Clicca qui per effettuare il logout da GitHub</a>.',
  },
  generateUrlError: {
    text: "Impossibile generare l'URL per il file locale ",
  },
  generateUrlSuccess: {
    text: 'URL copiato negli appunti con successo',
  },
  generateUrlNotCopied: {
    text: 'URL non copiato negli appunti, riprova!',
  },
  errorCode: { text: 'Codice errore' },
  submitBugReport: { text: 'Invia segnalazione di bug' },
  loadingSchema: { text: 'Caricamento schema' },
  schemaLoaded: { text: 'Schema caricato' },
  noSchemaFound: { text: 'Nessuna informazione di schema trovata in MEI.' },
  schemaNotFound: { text: 'Schema non trovato' },
  errorLoadingSchema: { text: 'Errore nel caricamento dello schema' },
  notValidated: { text: 'Non validato. Premere qui per validare.' },
  validatingAgainst: { text: 'Validazione contro' },
  validatedAgainst: { text: 'Validato contro' },
  validationMessages: { text: 'messaggi di validazione' },
  schemaValidation: { text: 'Validazione dello schema' },
  schematronValidation: { text: 'Validazione Schematron' },
  schematronValidationRunning: { text: 'in corso…' },
  validationSwitchedOff: { text: 'disattivata' },
  schematronValidationNoRules: { text: 'nessuna regola Schematron nello schema' },
  validationComplete: { text: 'Validazione completa' },
  validationFailed: { text: 'Validazione fallita' },
  noErrors: { text: 'nessun errore' },
  errorsFound: { text: 'errori trovati' }, // 5 errori trovati

  // github-menu.js / github-menu.js
  githubRepository: { text: 'Repository' },
  githubBranch: { text: 'Ramo' },
  githubFilepath: { text: 'Percorso' },
  githubCommit: { text: 'Commit' },
  githubCommitButton: { classes: { commitAsNewFile: { value: 'Commit come nuovo file' } }, value: 'Commit' },
  // Let's Encode! campaign mode (see lib/lets-encode.js)
  splashLetsEncode: {
    html:
      "<p>Arrivi da <strong>Let's\u00a0Encode!</strong> per lavorare a un'attività di codifica. mei-friend è uno degli editor che «Let's\u00a0Encode!» offre per questo lavoro. Usa <strong>Salva</strong> nel menu <strong>Gestione attività</strong> (in alto a sinistra) per salvare i tuoi progressi man mano, e <strong>Completa l'attività</strong> quando hai finito, per dare il tuo contributo alla campagna.</p>",
  },
  letsEncodeCompleteTaskButton: { text: "Completa l'attività" },
  letsEncodeMenuLabel: { text: 'Gestione attività' },
  letsEncodeLoggedInAs: { text: 'Accesso effettuato come' },
  letsEncodeSaveButton: { text: 'Salva' },
  letsEncodeSaving: { text: 'Salvataggio del tuo lavoro…' },
  letsEncodeSaveFailed: { text: 'Non è stato possibile salvare il tuo lavoro.' },
  letsEncodeDismiss: { value: 'Chiudi' },
  letsEncodeLastSave: { text: 'Ultimo salvataggio:' },
  letsEncodeLastAutosave: { text: 'Salvataggio automatico:' },
  letsEncodeSavedAt: { text: 'Salvato il' },
  letsEncodeExpiresAt: { text: 'Scade il' },
  letsEncodeTimeRemaining: { text: "per completare l'attività" },
  letsEncodeHoursShort: { text: 'h' },
  letsEncodeMinutesShort: { text: 'min' },
  letsEncodeDaysShort: { text: 'g' },
  letsEncodeAgo: { text: '{n} fa' },
  letsEncodeJustNow: { text: 'proprio ora' },
  letsEncodeTimeExpired: { text: 'Il tempo per completare questa attività è scaduto' },
  letsEncodeAutosaveMinutes: {
    title: 'Intervallo di salvataggio automatico (minuti)',
    description:
      'Ogni quanti minuti il tuo lavoro viene salvato automaticamente mentre modifichi. Il salvataggio avviene solo se hai apportato modifiche; 0 disattiva il salvataggio automatico.',
  },
  titleLetsEncode: {
    title: 'Let\'s\u00a0Encode!',
    description: "Impostazioni dell'attività «Let's\u00a0Encode!» su cui stai lavorando",
  },
  letsEncodeAbandonTaskButton: { text: "Abbandona l'attività" },
  letsEncodeKeepWorking: { value: 'Continua a lavorare' },
  letsEncodeCompleteAnyway: { value: "Completa comunque l'attività" },
  letsEncodeAbandonConfirm: { value: "Abbandona l'attività" },
  letsEncodeNoChangesPrompt: {
    text:
      "Non hai modificato questa codifica. Conta anche questo: completando l'attività si registra che non servivano modifiche. Puoi anche continuare a lavorarci.",
  },
  letsEncodeConfirmCompletePrompt: {
    text:
      "Vuoi completare questa attività? Il tuo lavoro verrà salvato e consegnato a «Let's\u00a0Encode!», e l'attività verrà chiusa.",
  },
  letsEncodeValidating: { text: 'Verifica della codifica in corso…' },
  letsEncodeInvalidPrompt: {
    text: 'La tua codifica non è ancora MEI valido e un compito può essere completato solo quando lo è. Il rapporto di validazione elenca i problemi e dove trovarli. Nel frattempo puoi continuare a salvare il tuo lavoro.',
  },
  letsEncodeCannotValidatePrompt: {
    text: 'La tua codifica non può essere verificata al momento e un compito può essere completato solo quando è riconosciuto come MEI valido. Salva il tuo lavoro e riprova più tardi.',
  },
  letsEncodeAbandonPrompt: {
    text:
      "Abbandonare questa attività? Il tuo lavoro andrà perso, compreso ciò che hai già salvato, e «Let's\u00a0Encode!» verrà informato che non hai completato l'attività.",
  },
  letsEncodeLoading: { text: "Caricamento della tua attività da «Let's\u00a0Encode!»…" },
  letsEncodeLogoLinkTitle: {
    text: "Apri la tua campagna «Let's\u00a0Encode!» in una nuova scheda (la tua attività resta aperta qui)",
  },
  letsEncodeDragOverlayText: { text: "Non è possibile aprire altri file durante un'attività «Let's\u00a0Encode!»." },
  letsEncodeCommitting: { text: 'Completamento della tua attività…' },
  letsEncodeCompleted: { text: "Attività completata: ritorno a «Let's\u00a0Encode!»…" },
  letsEncodeCommitFailed: { text: 'Non è stato possibile completare la tua attività.' },
  letsEncodeRetryButton: { value: 'Riprova' },
  letsEncodeAbandonButton: { value: "Torna a «Let's\u00a0Encode!»" },
  letsEncodeNoCampaignError: {
    text:
      "Questo link di «Let's\u00a0Encode!» è incompleto: non indica alcuna campagna, quindi non c'è modo di comunicare il risultato. Torna a «Let's\u00a0Encode!» e apri di nuovo l'attività.",
  },
  letsEncodeMissingParameterError: { text: "Nel passaggio da «Let's\u00a0Encode!» mancava un parametro obbligatorio:" },
  letsEncodeFileError: { text: 'Non è stato possibile aprire su GitHub il file ricevuto.' },
  letsEncodeCloneError: { text: 'Non è stato possibile caricare la tua attività da GitHub.' },
  letsEncodeRemoteChangedError: {
    text: 'Il file è stato modificato su GitHub mentre lavoravi, quindi non è stato possibile salvare il tuo lavoro.',
  },
  commitLog: { text: 'Registro commit' },
  githubDate: { text: 'Data' },
  githubAuthor: { text: 'Autore' },
  githubMessage: { text: 'Messaggio' },
  none: { text: 'Nessuno' },
  commitFileNameText: { text: 'Nome del file' },
  cloneError: { text: 'Errore durante la clonazione del repository. ' },
  repoTooLargeError: { text: 'Il repository è troppo grande per essere clonato: ' },
  repoSizeWarning: {
    text: 'Per aprire il file richiesto da GitHub, mei-friend dovrà clonare questo repository piuttosto grande. Vuoi davvero procedere? Quantità di dati da scaricare: ',
  },
  repoSizeWarningCancel: {
    text: 'Annulla',
  },
  repoSizeWarningProceed: {
    text: 'Procedi',
  },
  forkRepository: { text: 'Fork del repository' },
  forkError: { text: 'Spiacenti, non è possibile eseguire il fork del repository' },
  forkBranchMissingError: {
    text: 'Spiacenti, il tuo fork esistente non contiene il ramo richiesto e non è stato possibile crearlo lì. Aggiorna o elimina il tuo fork e riprova. Ramo',
  },
  loadingFile: { text: 'Caricamento file' },
  loadFileError: { text: 'Spiacenti, non è stato possibile leggere il file dal repository' },
  loadingFromGithub: { text: 'Caricamento da Github' },
  logOut: { text: 'Esci' },
  githubLogout: { text: 'Esci' },
  selectRepository: { text: 'Seleziona repository' },
  selectBranch: { text: 'Seleziona ramo' },
  commitMessageInput: { placeholder: 'Aggiornato usando mei-friend online' },
  reportIssueWithEncoding: { value: 'Segnala problema di codice' },
  clickToOpenInMeiFriend: { text: 'Clicca per aprire in mei-friend' },
  repoAccessError: {
    text: "Spiacenti, non è possibile accedere ai repository per l'utente o l'organizzazione forniti",
  },
  allComposers: { text: 'Tutti i compositori' }, // fork-repository.js

  // utils renumber measures
  renumberMeasuresModalText: { text: 'Rinumera misure' },

  // Code checker panel (accid.ges)
  accidGesCodeCheckerTitle: {
    text: 'Verifica gli attributi @accid.ges (rispetto alla tonalità della chiave, gli accid. per misura e legature).',
  },
  metConCodeCheckerTitle: {
    text: "Verifica della conformità metrica (almeno un livello per pentagramma ha il numero di movimenti indicato dall'indicazione di tempo).",
  },
  codeCheckerFix: { text: 'Correggi' },
  codeCheckerFixAll: { text: 'Correggi tutto' },
  codeCheckerIgnore: { text: 'Ignora' },
  codeCheckerIgnoreAll: { text: 'Ignora tutto' },
  codeCheckerStop: { text: 'Interrompi' },
  codeCheckerStopped: { text: 'Verifica interrotta.' },
  codeCheckerCheckingCode: { text: 'Verifica del codice in corso...' },
  codeCheckerNoAccidMessagesFound: { text: 'Tutti gli attributi accid.ges sembrano corretti.' },
  codeCheckerMeterConformanceMessage: { text: 'Tutte le misure rispettano la loro indicazione di tempo.' },
  codeCheckerMeasure: { text: 'Misura' },
  codeCheckerStaff: { text: 'Pentagramma' },
  codeCheckerNote: { text: 'Nota' },
  codeCheckerHasBoth: { text: 'ha entrambi' },
  codeCheckerHasMultiple: { text: 'ha più' },
  codeCheckerKeepOne: { text: 'Mantieni un solo' },
  codeCheckerAnd: { text: 'e' },
  codeCheckerHasADurationOf: { text: 'ha una durata di' },
  codeCheckerInsteadOf: { text: 'invece di' },
  codeCheckerRemove: { text: 'Rimuovi' },
  codeCheckerFixTo: { text: 'Correggi a' },
  codeCheckerAdd: { text: 'Aggiungi' },
  codeCheckerWithContradictingContent: { text: 'con contenuto contrastante' },
  codeCheckerWithAgreeingContent: { text: 'con contenuto concorde' },
  codeCheckerTiedNote: { text: 'Nota legata' },
  codeCheckerNotSamePitchAs: { text: 'non stessa altezza di' },
  codeCheckerNotSameOctaveAs: { text: 'non stesso ottavo di' },
  codeCheckerNotSameAsStartingNote: { text: 'non uguale alla nota di partenza' },
  codeCheckerExtra: { text: 'extra' },
  codeCheckerHasExtra: { text: 'ha extra' },
  codeCheckerLacksAn: { text: 'manca un' },
  codeCheckerBecauseAlreadyDefined: { text: 'poiché è già stato definito in precedenza nella misura' },
  linkedElementsCodeCheckerTitle: {
    text: 'Verifica degli elementi collegati (riferimenti tramite startid, endid, plist e altri attributi di collegamento).',
  },
  codeCheckerNoLinkedElementsIssues: {
    text: 'Tutti i riferimenti a elementi collegati sono stati trovati nella codifica.',
  },
  codeCheckerLinkedElementNotFound: { text: '— destinazione non trovata nella codifica' },
  codeCheckerLinkingAttrEmpty: { text: '— attributo di collegamento senza valore' },
  codeCheckerPlistMultipleBlanks: { text: '— contiene spazi multipli o superflui tra le voci' },

  // Lyrics entry in the notation
  lyricsEntryNoNote: { text: 'Seleziona una nota, un accordo o una sillaba per inserire il testo cantato.' },
  lyricsEntryMarkup: { text: 'Questa sillaba contiene markup; modificala nella codifica.' },
  lyricsEntrySeveralSyllables: {
    text: 'Questa nota porta più sillabe in una stessa strofa; modificale nella codifica.',
  },
  lyricsEntryEndOfLine: { text: 'È stata raggiunta l’ultima nota; sillabe incollate rimaste: {n}.' },
  lyricsEntryNotWritten: { text: 'Non è stato possibile scrivere la sillaba nella codifica.' },
  lyricsEntryNotShown: {
    text: 'L’inserimento del testo cantato è terminato, perché non è stato possibile mostrare la sua nota nella notazione.',
  },
  lyricsEntryPull: {
    text: 'Tira: fai clic o trascina per spostare questa sillaba e le successive su una nota precedente',
  },
  lyricsEntryPush: {
    text: 'Spingi: fai clic o trascina per spostare questa sillaba e le successive su una nota successiva',
  },
  lyricsEntryNoPull: {
    text: 'Il testo cantato può essere tirato solo su una nota senza sillaba che lo precede direttamente.',
  },
  lyricsEntryNoPush: {
    text: 'Il testo cantato può essere spinto solo dove segue una nota senza sillaba prima della pausa successiva.',
  },
  lyricsEntryNothingToMove: { text: 'Qui non c’è nessuna sillaba da spingere o tirare.' },

  // Warning for missing ids
  missingIdsWarningAlert: {
    text: 'mei-friend non è in grado di scorrere gli elementi selezionati nella codifica. Aggiungere gli id alla codifica.',
  },
};
