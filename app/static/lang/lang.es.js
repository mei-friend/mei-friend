/**
 * Language file for Spanish Espagnol
 */

import * as att from '../lib/attribute-classes.js';
import { heart } from '../css/icons.js';
import { getChangelogUrl, getDocsUrl } from '../lib/utils.js';

export const lang = {
  // Pantalla de bienvenida
  aboutMeiFriend: { text: 'Acerca de mei-friend' },
  showSplashScreen: {
    text: 'Mostrar pantalla de bienvenida al cargar',
    description: 'Mostrar la pantalla de bienvenida de mei-friend cuando se carga la aplicación',
  },
  splashUpdateIndicator: {
    html: `
      El siguiente texto ha sido actualizado desde la última vez que reconociste la pantalla de bienvenida. Para más detalles, por favor <a href="${getChangelogUrl()}" target="_blank">consulta la lista de cambios</a>.`,
  },
  splashLastUpdated: { text: 'Texto actualizado por última vez el: ' },
  splashBody: {
    html: `
      <p>
        mei-friend es un editor de <a href="https://music-encoding.org" target="_blank">codificaciones musicales</a>, alojado en la
        <a href="https://mdw.ac.at" target="_blank">mdw &ndash; Universidad de Música y Artes Escénicas de Viena</a>. 
        Consulta nuestra <a href="${getDocsUrl()}" target="_blank">documentación extensa</a> para obtener
        más información.
      </p>
      <p>
        Aunque mei-friend es una aplicación basada en el navegador, tus datos personales (incluyendo la codificación que estás editando y tus configuraciones de la aplicación) se almacenan en el <a href="https://developer.mozilla.org/en-US/docs/Web/API/Window/localStorage" target="_blank">almacenamiento local</a> de tu navegador y no se almacenan en nuestros servidores. Para proteger tus credenciales de acceso a GitHub, tu sesión de inicio de sesión de GitHub (incluyendo tu token de acceso) se mantiene en el servidor de mei-friend en lugar de en tu navegador; tu navegador solo conserva un identificador de sesión opaco.
      </p>
      <p>
        Los datos se transmiten a GitHub solo cuando lo solicitas explícitamente (por ejemplo, cuando inicias sesión en GitHub, cargas tu codificación desde o confirmas en un repositorio de GitHub, o cuando solicitas que se ejecute un flujo de trabajo de GitHub Action para ti). De manera similar, los datos se transmiten a tu proveedor de Solid elegido solo cuando lo solicitas explícitamente (por ejemplo, cuando inicias sesión en Solid, o cargas o guardas anotaciones stand-off). Para mantener seguras tus credenciales de acceso, todas las interacciones con GitHub se enrutan a través de un servidor proxy alojado por la mdw – Universidad de Música y Artes Escénicas de Viena, que adjunta tus credenciales a estas solicitudes desde tu sesión de inicio de sesión. Este servidor actúa como intermediario entre tu navegador y GitHub, y no almacena el contenido transmitido a través de él; como con cualquier servidor web, los metadatos de las solicitudes (como los nombres de los repositorios y archivos a los que accedes) pueden aparecer en sus registros técnicos.
      </p>
      <p>
        Utilizamos <a href="https://matomo.org/" target="_blank">Matomo</a>
        para recopilar estadísticas de uso anónimas. Estas incluyen tu dirección IP truncada (permitiendo la geolocalización
        a nivel de país pero sin identificación adicional), tu navegador y sistema operativo, desde dónde llegaste (es decir,
        el sitio web de referencia), la hora y duración de tu visita y las páginas que visitaste. Esta información se almacena
        en la instancia de Matomo que se ejecuta en los servidores de la Universidad de Música y Artes Escénicas de Viena (mdw)
        y no se comparte con ningún tercero.
      </p>
      <p>
        Las tablaturas de laúd se convierten a MEI utilizando 
        <a href="https://bitbucket.org/bayleaf/luteconv/" target="_blank">luteconv</a> desarrollado por Paul Overell, 
        a través del servicio <a href="https://codeberg.org/mdwRepository/luteconv-webui" target="_blank">luteconv-webui</a> 
        desarrollado por Stefan Szepe y <a href="https://luteconv.mdw.ac.at" target="_blank">alojado por el mdw</a>. 
        Este servicio crea copias accesibles en la web de tus codificaciones como parte del proceso de conversión, 
        pero estas solo son accesibles a través de un valor de hash de enlace único y son eliminadas periódicamente.
      </p>
      <p>
        La herramienta Verovio se carga desde <a href="https://verovio.org" target="_blank">https://verovio.org</a>, 
        alojada por <a href="https://rism.digital/" target="_blank">RISM Digital Switzerland</a>. 
        Esto permite que mei-friend esté siempre actualizado con la última versión de la herramienta
        y ofrezca la opción de todas las versiones admitidas a través del panel de configuración. 
        Cuando usas mei-friend, tu dirección IP es visible para RISM Digital.
      </p>
      <p>
        Por último, la reproducción MIDI se presenta utilizando la fuente de sonido SGM_plus proporcionada por Google Magenta y
        servida a través de googleapis.com. Por lo tanto, tu dirección IP es visible para Google al iniciar la reproducción MIDI.
        Si no deseas que esto ocurra, abstente de utilizar la función de reproducción MIDI.
      </p>
      <p>
        mei-friend está desarrollado por
        <a href="https://iwk.mdw.ac.at/werner-goebl" target="_blank">Werner Goebl</a> y
        <a href="https://iwk.mdw.ac.at/david-weigl" target="_blank">David M. Weigl</a> en el Departamento de Acústica Musical 
        &ndash; Wiener Klangstil de la mdw &ndash; Universidad de Música y Artes Escénicas de Viena y está bajo licencia de la
        <a href="https://spdx.org/licenses/AGPL-3.0-or-later.html" target="_blank"
          >Licencia Pública General Affero de GNU versión 3.0 (GNU AGPLv3)</a
        >. Consulta nuestra <a href="${getDocsUrl('about/')}" target="_blank">página de agradecimientos</a> para
        obtener más información sobre los colaboradores y los componentes de código abierto reutilizados en nuestro proyecto.
        Agradecemos a nuestros colegas por sus contribuciones y orientación.
      </p>
      <p>
        El desarrollo de la aplicación web de mei-friend está financiado por el
        <a href="https://fwf.ac.at" target="_blank">Fondo de Ciencia de Austria (FWF)</a> en los proyectos
        <a href="https://iwk.mdw.ac.at/signature-sound-vienna/" target="_blank"
          >P 34664-G (Signature Sound Vienna)</a
        >,
        <a href="https://e-laute.info" target="_blank">I 6019 (E-LAUTE)</a> y <a href="https://lets-encode.mdw.ac.at" target="_blank">PAT 2277625 (Let's\u00a0Encode!)</a>.
      </p>
    `,
  },
  splashGotItButtonText: { text: '¡Entendido!' },
  splashVersionText: { text: 'Versión' },
  splashAlwaysShow: {
    text: 'Mostrar siempre esta pantalla de bienvenida',
    description: 'Mostrar siempre esta pantalla de bienvenida al cargar la aplicación',
  },
  splashAlwaysShowLabel: {
    text: 'Mostrar siempre esta pantalla de bienvenida',
    description: 'Mostrar siempre esta pantalla de bienvenida al cargar la aplicación',
  },

  // Main menu bar / Menú principal
  githubLoginLink: { text: 'Iniciar sesión en GitHub' },

  month: {
    jan: 'Enero',
    feb: 'Febrero',
    mar: 'Marzo',
    apr: 'Abril',
    may: 'Mayo',
    jun: 'Junio',
    jul: 'Julio',
    aug: 'Agosto',
    sep: 'Septiembre',
    oct: 'Octubre',
    nov: 'Noviembre',
    dec: 'Diciembre',
  },

  // FILE MENU ITEM / ELEMENTOS DEL MENÚ ARCHIVO
  fileMenuTitle: { text: 'Archivo' },
  openMeiText: { text: 'Abrir archivo' },
  openUrlText: { text: 'Abrir URL' },
  openExample: { text: 'Repositorio público', description: 'Lista de repertorio con licencia pública' },
  importMusicXml: { text: 'Importar MusicXML' },
  importHumdrum: { text: 'Importar Humdrum' },
  importPae: { text: 'Importar PAE, ABC' },
  saveMeiText: { text: 'Guardar MEI' },
  saveMeiBasicText: { text: 'Guardar como MEI Basic' },
  saveMusicXml: { text: 'Guardar como MusicXML' },
  musicXmlExportFailed: { text: 'Error al exportar a MusicXML' },
  saveSvg: { text: 'Guardar SVG' },
  saveMidi: { text: 'Guardar MIDI' },
  printPreviewText: { text: 'Vista previa en PDF' },
  generateUrlText: { text: 'Generar URL de mei-friend' },

  // EDIT/CODE MENU ITEM / ELEMENTOS DEL MENÚ EDICIÓN/CÓDIGO
  editMenuTitle: { text: 'Código' },
  undoMenuText: { text: 'Deshacer' },
  redoMenuText: { text: 'Rehacer' },
  startSearchText: { text: 'Buscar' },
  findNextText: { text: 'Buscar siguiente' },
  findPreviousText: { text: 'Buscar anterior' },
  replaceMenuText: { text: 'Reemplazar' },

  // search panel of the editor
  searchPanelFind: { text: 'Buscar' },
  searchPanelReplace: { text: 'Reemplazar' },
  searchPanelMatchCase: { text: 'Coincidir mayúsculas y minúsculas' },
  searchPanelWholeWord: { text: 'Solo palabras completas' },
  searchPanelRegex: { text: 'Usar expresión regular' },
  searchPanelPrevious: { text: 'Resultado anterior (Mayús+Intro)' },
  searchPanelNext: { text: 'Resultado siguiente (Intro)' },
  searchPanelClose: { text: 'Cerrar (Esc)' },
  searchPanelToggleReplace: { text: 'Mostrar u ocultar reemplazar' },
  searchPanelReplaceOne: { text: 'Reemplazar' },
  searchPanelReplaceAll: { text: 'Reemplazar todo' },
  searchPanelNoResults: { text: 'No hay resultados' },
  searchPanelOf: { text: 'de' },
  searchPanelInvalidRegex: { text: 'Expresión no válida' },

  // compare view of the editor (differences to the last commit)
  compareWithLastCommitText: { text: 'Comparar con el último commit' },
  githubCompareButton: { value: 'Mostrar cambios' },
  compareViewLastCommit: { text: 'Último commit' },
  compareViewCurrent: { text: 'Codificación actual' },
  compareViewChanges: { text: 'Cambios' },
  compareViewNoChanges: { text: 'Sin cambios' },
  compareViewPrevious: { text: 'Cambio anterior' },
  compareViewNext: { text: 'Cambio siguiente' },
  compareViewIgnoreWhitespace: { text: 'Ignorar los cambios de espacios y tabulaciones (p. ej., la sangría)' },
  compareViewMaximize: { text: 'Maximizar o restaurar la vista de comparación' },
  compareViewClose: { text: 'Cerrar (Escape)' },
  compareViewRevert: { text: 'Revertir este cambio al último commit' },
  compareViewCollapsed: { text: 'Texto idéntico contraído. Haga clic para expandir.' },
  compareViewNotAvailable: { text: 'Este archivo no tiene una versión en el último commit con la que comparar.' },
  compareViewShowChanges: { text: 'Mostrar los cambios desde el último commit' },
  compareViewUnchanged: { text: 'No disponible: la codificación no tiene cambios desde el último commit.' },
  compareViewNotFromGithub: { text: 'No disponible: solo para codificaciones abiertas desde GitHub.' },

  indentSelectionText: { text: 'Indentar selección' },
  reformatEncodingText: {
    text: 'Reformatear mediante el analizador XML',
    description:
      'Reformatea toda la codificación mediante el analizador XML: atributos ordenados (primero xml:id, luego alfabéticamente), serialización XML normalizada (p. ej. comillas dobles, elementos vacíos como etiquetas autocerradas, referencias de caracteres como caracteres), todas las líneas sangradas.',
  },
  reformatEncodingDone: { text: 'Codificación reformateada mediante el analizador XML ({lines} líneas).' },
  reformatEncodingParseError: { text: 'No se puede reformatear: la codificación no es XML bien formado.' },
  surroundWithTagsText: { text: 'Envolver con tags' },
  surroundWithLastTagText: { text: 'Envolver con ' },
  jumpToLineText: { text: 'Ir a línea' },
  toMatchingTagText: { text: 'Ir al tag correspondiente' },
  manualValidateText: { text: 'Validar' },

  // VIEW MENU ITEM / ELEMENTOS DEL MENÚ VER
  viewMenuTitle: { text: 'Ver' },
  notationTop: { text: 'Notación arriba' },
  notationBottom: { text: 'Notación abajo' },
  notationLeft: { text: 'Notación izquierda' },
  notationRight: { text: 'Notación derecha' },
  showSettingsMenuText: { text: 'Configuración' },
  showAnnotationMenuText: { text: 'Anotaciones' },
  showFacsimileMenuText: { text: 'Facsímil' },
  showPlaybackControlsText: { text: 'Reproducción' },
  showMeiToolboxMenuText: { text: 'Caja de herramientas MEI' },
  facsimileTop: { text: 'Facsímil arriba' },
  facsimileBottom: { text: 'Facsímil abajo' },
  facsimileLeft: { text: 'Facsímil izquierda' },
  facsimileRight: { text: 'Facsímil derecha' },
  meiToolboxTop: { text: 'Caja de herramientas MEI arriba' },
  meiToolboxBottom: { text: 'Caja de herramientas MEI abajo' },
  meiToolboxLeft: { text: 'Caja de herramientas MEI a la izquierda' },
  meiToolboxRight: { text: 'Caja de herramientas MEI a la derecha' },

  // MANIPULATE MENU ITEM / MANIPULAR EL ELEMENTO DEL MENÚ
  manipulateMenuTitle: { text: 'Manipular' },
  invertPlacementText: { text: 'Invertir colocación' },
  betweenPlacementText: { text: 'Colocar en medio' },
  addVerticalGroupText: { text: 'Añadir grupo vertical' },
  deleteText: { text: 'Eliminar elemento' },
  pitchChromUpText: { text: 'Subir cromáticamente' },
  pitchChromDownText: { text: 'Bajar cromáticamente' },
  pitchUpDiatText: { text: 'Subir diatónicamente' },
  pitchDownDiatText: { text: 'Bajar diatónicamente' },
  pitchOctaveUpText: { text: 'Aumentar altura en una octava' },
  pitchOctaveDownText: { text: 'Disminuir altura en una octava' },
  staffUpText: { text: 'Mover elemento un pentagrama hacia arriba' },
  staffDownText: { text: 'Mover elemento un pentagrama hacia abajo' },
  increaseDurText: { text: 'Aumentar duración de nota' },
  decreaseDurText: { text: 'Disminuir duración de nota' },
  toggleDotsText: { text: 'Alternar el puntillo' },
  increaseHorizontalOffsetText: { text: 'Aumentar el desplazamiento horizontal' },
  decreaseHorizontalOffsetText: { text: 'Reducir el desplazamiento horizontal' },
  increaseVerticalOffsetText: { text: 'Aumentar el desplazamiento vertical' },
  decreaseVerticalOffsetText: { text: 'Reducir el desplazamiento vertical' },
  cleanAccidText: { text: 'Verificar @accid.ges' },
  meterConformanceText: { text: 'Verificar @metcon' },
  checkLinkedElementsText: { text: 'Verificar elementos enlazados' },
  renumberMeasuresTestText: { text: 'Renumerar compases (prueba)' },
  renumberMeasuresExecText: { text: 'Renumerar compases (ejecutar)' },
  convertAttributesToElementsText: {
    text: 'Convertir atributos en elementos',
    description:
      'Convierte los atributos que también pueden expresarse como elementos en dichos elementos, p. ej. @accid, @artic, @syl, @fermata, @tie, @slur, @gliss en notas y acordes, o los atributos de clave, armadura y compás en staffDef y scoreDef.',
  },
  convertAttributesToElementsSummary: { text: 'Atributos convertidos en {list}.' },
  convertAttributesToElementsNone: { text: 'No se encontraron atributos que puedan convertirse en elementos.' },
  convertAttributesToElementsProblems: { text: 'No se pudieron convertir {count} atributos.' },
  // CHECKER PANEL
  meiToolboxTabCheck: {
    text: 'Comprobar',
    description:
      'Comprueba en la codificación las alteraciones sonoras (@accid.ges), las duraciones de los compases (@metcon) y los enlaces entre elementos (@startid, @endid, @plist, …). Enumera cada problema encontrado, con una corrección cuando es posible.',
  },
  meiToolboxTabConvert: {
    text: 'Convertir',
    description:
      'Convierte los atributos seleccionados en elementos equivalentes (como @accid en <accid>), o los elementos de nuevo en atributos cuando no se pierde información.',
  },
  meiToolboxTabRenumber: {
    text: 'Renumerar',
    description:
      'Renumera los compases (@n) de forma consecutiva, con sufijos configurables para los compases que continúan uno anterior y para los compases en finales de repetición.',
  },
  meiToolboxCheckButton: { text: 'Comprobar' },
  meiToolboxTestButton: { text: 'Probar', description: 'Listar lo que se cambiaría, sin cambiar la codificación' },
  meiToolboxRenumberButton: { text: 'Renumerar' },
  meiToolboxAttrToElButton: { text: 'Atributos → elementos' },
  meiToolboxElToAttrButton: { text: 'Elementos → atributos', description: 'Convierte elementos en atributos cuando no se pierde información; los demás elementos se conservan y se listan.' },
  meiToolboxAll: { text: 'todos' },
  meiToolboxNone: { text: 'ninguno' },
  meiToolboxFilter: { text: 'Filtrar resultados' },
  meiToolboxRunAgain: { text: 'Ejecutar de nuevo' },
  meiToolboxHideOptions: { text: 'Ocultar opciones' },
  meiToolboxOutdated: { text: '(la codificación ha cambiado desde entonces, los resultados pueden estar desactualizados)' },
  meiToolboxNoResults: { text: 'Aún no hay resultados. Elija las opciones y ejecute.' },
  meiToolboxGroupsSelected: { text: '{n} de {total} grupos de atributos' },
  meiToolboxCheckAccidGes: { text: 'Alteraciones (@accid.ges)' },
  meiToolboxCheckMetcon: { text: 'Duraciones de compases (@metcon)' },
  meiToolboxCheckLinked: { text: 'Elementos enlazados (@startid, @endid, @plist, …)' },
  meiToolboxClose: { text: 'Cerrar la caja de herramientas MEI' },
  meiToolboxMoreTabs: { text: 'Más pestañas' },
  meiToolboxTabValidate: {
    text: 'Validar',
    description:
      'Valida la codificación en dos pasos: con su esquema (RelaxNG), que define los elementos y atributos permitidos, y con las reglas Schematron incluidas en el esquema, que establecen condiciones adicionales (por ejemplo, que una ligadura de expresión necesita un final). Los mensajes se marcan en el editor; haga clic en un mensaje para ir a su línea. El icono de estado de validación en la esquina del editor muestra el resultado y abre esta pestaña.',
  },
  meiToolboxValidateButton: {
    text: 'Validar',
    description:
      'Valida la codificación ahora, según las opciones de abajo. No es necesario mientras la validación automática esté activada.',
  },
  meiToolboxValidateLine: { text: 'Línea' },
  meiToolboxValidateNothing: { text: 'Validación desactivada' },
  meiToolboxValidateAutomatic: { text: 'automática' },
  meiToolboxValidateOnDemand: { text: 'a petición' },
  meiToolboxTabIds: {
    text: 'Ids',
    description:
      'Añade xml:ids a los elementos que no tienen, asigna uno nuevo a cada elemento o los elimina, salvo los que están referenciados. Las referencias dentro de la codificación se actualizan.',
  },
  meiToolboxTabFacsimile: {
    text: 'Facsímil',
    description:
      'Vincula la codificación con imágenes de página: importa un facsímil de otro archivo o añade las surfaces que faltan, una por salto de página.',
  },
  meiToolboxTabReformat: {
    text: 'Reformatear',
    description:
      'Reescribe toda la codificación, mediante Verovio o el analizador XML, y establece el orden de atributos que mei-friend usa al reescribir elementos.',
  },
  meiToolboxTabTranspose: {
    text: 'Transponer',
    description:
      'Transpone la notación a otra tonalidad o por un intervalo. Solo se transpone la notación; la codificación queda tal como está.',
  },
  meiToolboxIdsAdd: { text: 'Añadir xml:id (a los elementos que no lo tienen)' },
  meiToolboxIdsChange: {
    text: 'Cambiar los xml:id (uno nuevo para cada elemento)',
    description: 'Asigna un nuevo xml:id a cada elemento. Las referencias dentro de esta codificación se actualizan, pero los enlaces desde otros archivos, anotaciones, herramientas de facsímil o URL que apunten a los xml:id antiguos dejarán de funcionar.',
  },
  meiToolboxIdsRemove: { text: 'Eliminar los xml:id (excepto los referenciados)' },
  meiToolboxIdsButton: { text: 'Aplicar' },
  meiToolboxIdsAdded: { text: '{n} añadidos' },
  meiToolboxIdsChanged: { text: '{n} cambiados' },
  meiToolboxIdsRemoved: { text: '{n} eliminados' },
  meiToolboxIdsKept: { text: '{n} conservados' },
  meiToolboxIdsReferences: { text: '{n} referencias actualizadas' },
  meiToolboxIdsKeptReason: { text: 'referenciado dentro de la codificación' },
  meiToolboxIdsNothing: { text: 'Nada que hacer: no se ha añadido, cambiado ni eliminado ningún xml:id.' },
  meiToolboxIdsCancelled: { text: 'Cancelado, la codificación no ha cambiado.' },
  meiToolboxFacsimileInfo: {
    text: 'Enlaza la codificación con las imágenes de página: incorpora un facsímil de otro archivo o añade las superficies que aún faltan, una por salto de página.',
  },
  meiToolboxFacsimileIngest: { text: 'Incorporar facsímil…' },
  meiToolboxFacsimileAddMissing: {
    text: 'Añadir las superficies que faltan',
    description: 'Añade lo que falta: un facsímil si no hay ninguno, una superficie con un gráfico provisional para cada página que aún no la tiene, y pb@facs que apunta a ella. Las páginas se asocian a las superficies ya existentes, que se dejan como están.',
  },
  meiToolboxFacsimileAdded: { text: 'Superficies añadidas: {n}' },
  meiToolboxFacsimileLinked: { text: 'Páginas enlazadas a una superficie ya existente: {n}' },
  meiToolboxFacsimileCreated: { text: 'Facsímil añadido.' },
  meiToolboxFacsimileUpToDate: { text: 'Cada página ya tiene su superficie; no se ha añadido nada.' },
  meiToolboxFacsimileZones: { text: '{n} zonas' },
  meiToolboxFacsimileSummary: { text: '{surfaces} superficies, {zones} zonas' },
  meiToolboxFacsimileNone: { text: 'Esta codificación no tiene facsímil.' },
  meiToolboxReformatVerovio: {
    text: 'Con Verovio',
    description: 'Deja que Verovio reescriba la codificación a partir de su propia representación.',
  },
  meiToolboxReformatVerovioNote: {
    text: 'Verovio escribe la codificación a partir de su propia representación, con su propio formato y orden de atributos.',
  },
  meiToolboxReformatXml: {
    text: 'Con el analizador XML',
    description: 'Reformatea la codificación con el analizador XML: el contenido se mantiene, solo cambian el formato y el orden de los atributos. Igual que Código → Reformatear con el analizador XML.',
  },
  meiToolboxReformatUnchanged: { text: 'La codificación no ha cambiado.' },
  meiToolboxReformatDone: { text: '{lines} líneas' },
  meiToolboxAttributeOrder: {
    text: 'Orden de los atributos',
    description: 'El orden en que se escriben los atributos cada vez que mei-friend vuelve a escribir un elemento.',
    labels: ['tal como está codificado', 'alfabéticamente', 'xml:id primero, después alfabéticamente', 'personalizado…'],
  },
  meiToolboxAttributeOrderPattern: {
    text: 'Patrón de orden',
    description: 'Nombres de atributo separados por espacios o comas, en el orden deseado, p. ej. «xml:id n label *». Un nombre terminado en * coincide con todos los atributos con ese prefijo (clef.*). Un solo * representa todos los atributos no nombrados, en orden alfabético; sin él conservan su orden al final. Las declaraciones de espacios de nombres van siempre primero.',
  },

  // MEI TOOLBOX: Transpose tab
  meiToolboxTransposeInfo: {
    text: 'Solo transpone la notación; la codificación queda tal como está, salvo la indicación de abajo. Para transponer también la codificación, transponga aquí y luego reescríbala con «Con Verovio» en la pestaña Reformatear.',
  },
  meiToolboxTransposeReset: {
    text: 'Restablecer',
    description: 'Elimina la transposición, de modo que la notación vuelve a mostrarse en la altura codificada.',
  },
  meiToolboxTransposeDone: { text: 'La notación está transpuesta ({what}).' },
  meiToolboxTransposeRemoved: { text: 'Se ha eliminado la transposición.' },
  meiToolboxTransposeNone: { text: 'Nada que hacer: no hay ninguna transposición aplicada.' },
  meiToolboxTransposeAddDirective: {
    text: 'Añadir indicación de transposición',
    description:
      'Escribe en el pgHead de la partitura una línea que indica la tonalidad a la que se transpone y la tonalidad de la codificación. Se elimina al restablecer la transposición.',
  },
  meiToolboxTransposeDirectiveText: { text: 'Transpuesto a {new}\nOriginal: {original}' },
  meiToolboxTransposeDirectiveUnknown: { text: 'Transpuesto: {what}' },
  meiToolboxTransposeDirectiveAdded: { text: 'La indicación de transposición se escribió en el pgHead.' },
  meiToolboxTransposeDirectiveRemoved: { text: 'La indicación de transposición se eliminó del pgHead.' },
  // MEI toolbox: Lyrics tab
  meiToolboxTabLyrics: {
    text: 'Letra',
    description:
      'La letra de una estrofa de un pentagrama, como texto sin formato. El campo de texto muestra la letra a partir de la nota inicial; edítela, escríbala o péguela allí, y «Aplicar» la escribe en las notas.',
  },
  meiToolboxLyricsInfo: {
    text: 'Una sílaba por nota, por ejemplo: In ei-nem Bäch-lein hel-le, da schoss in fro--her__ Eil. Un guion une las sílabas de una palabra, un guion bajo traza una línea de extensión tras una palabra; cada guion o guion bajo adicional prolonga la sílaba una nota más, con o sin espacios entre ellos. Un asterisco deja una nota sin sílaba. Las sílabas entre llaves contienen marcado o una sinalefa y se quedan como están.',
  },
  meiToolboxLyricsPlaceholder: { text: 'In ei-nem Bäch-lein hel-le,\nda schoss in fro--her__ Eil\ndie lau-ni-sche Fo-rel-le\nvor-ü-ber__ wie ein Pfeil.' },
  meiToolboxLyricsSetStart: {
    text: 'Empezar en la nota seleccionada',
    description:
      'Toma la nota, el acorde o la sílaba seleccionados en la notación como el lugar donde empieza el texto y muestra la letra desde allí hasta el final del pentagrama. Con varias notas de un pentagrama seleccionadas, el texto corresponde al tramo que va de la primera a la última.',
  },
  meiToolboxLyricsNoStart: {
    text: 'Aún no hay nota inicial: seleccione una nota en la notación y haga clic en «Empezar en la nota seleccionada».',
  },
  meiToolboxLyricsStartLost: { text: 'La nota inicial {id} ya no está en la codificación; vuelva a establecerla.' },
  meiToolboxLyricsEndLost: {
    text: 'La nota con la que termina el tramo ya no está en este pentagrama; vuelva a establecer la nota inicial.',
  },
  meiToolboxLyricsMeasure: { text: 'c. {n}' },
  meiToolboxLyricsScopeStaff: { text: 'Pentagrama {n}' },
  meiToolboxLyricsScopeLayer: { text: 'capa {n}' },
  meiToolboxLyricsScopeVerse: { text: 'estrofa {n}' },
  meiToolboxLyricsScopeFrom: { text: 'desde {note}' },
  meiToolboxLyricsScopeTo: { text: 'hasta {note}' },
  meiToolboxLyricsScopeToEnd: { text: 'hasta el final del pentagrama' },
  meiToolboxLyricsVerse: {
    text: 'Estrofa',
    description: 'El número de la estrofa que se muestra y se escribe.',
  },
  meiToolboxLyricsPerSlur: {
    text: 'Una sílaba por ligadura de expresión',
    description:
      'Las notas bajo una ligadura de expresión reciben juntas una sola sílaba, de modo que un melisma marcado con una ligadura no necesita guiones bajos. Al cambiar esta opción, el texto se distribuye de nuevo bajo las notas: si con ello hay sílabas que pasan a otras notas, «Aplicar» las escribe; «Recargar desde la codificación» muestra la letra tal como la lee la opción. Las sílabas que la codificación tiene en notas bajo una ligadura de expresión se muestran en el texto; con la opción activada, «Aplicar» pasa la letra a una sílaba por ligadura.',
  },
  meiToolboxLyricsCountText: { text: 'Texto: {syllables} sílabas en {notes} notas' },
  meiToolboxLyricsCountNotes: { text: 'codificación: {notes} notas que admiten una sílaba' },
  meiToolboxLyricsInSync: { text: 'sincronizado con la codificación' },
  meiToolboxLyricsNotApplied: { text: '{n} cambios sin aplicar' },
  meiToolboxLyricsNotAppliedOne: { text: '1 cambio sin aplicar' },
  meiToolboxLyricsNotWritten: { text: 'aún no está en la codificación: establezca una nota inicial y aplique' },
  meiToolboxLyricsTabDirty: {
    text: 'El texto de esta pestaña tiene cambios que no se han aplicado a la codificación.',
  },
  meiToolboxLyricsApplyButton: {
    text: 'Aplicar',
    description:
      'Escribe el texto en las notas, a partir de la nota inicial, en un solo paso que se puede deshacer. El texto vale para todo su tramo: las notas que deja sin sílaba pierden la suya.',
  },
  meiToolboxLyricsReload: {
    text: 'Recargar desde la codificación',
    description: 'Descarta los cambios del campo de texto y muestra la letra tal como está en la codificación.',
  },
  meiToolboxLyricsHyphenate: {
    text: 'Separar en sílabas',
    description:
      'Pone guiones entre las sílabas de las palabras, según las reglas de división de palabras del idioma elegido: en el texto seleccionado o en todo el texto. Las palabras que ya tienen un guion se quedan como están, de modo que una segunda pasada conserva sus correcciones. Solo cambia el texto; «Aplicar» lo escribe en las notas. Revise el resultado: las reglas están hechas para texto impreso y de vez en cuando se les escapa una sílaba.',
  },
  meiToolboxLyricsLanguage: {
    labels: ['Idioma…', 'Detectar idioma', 'Inglés', 'Francés', 'Alemán', 'Italiano', 'Latín'],
  },
  meiToolboxLyricsLanguageInfo: {
    text: 'El idioma cuyas reglas de división separan las palabras. Se toma de xml:lang cuando la codificación lo indica en la letra; si no, es el último idioma elegido. «Detectar idioma» reconoce el idioma por las palabras cortas del texto y necesita una o dos líneas; si no encuentra ninguno, o no el correcto, elija el idioma usted mismo.',
  },
  meiToolboxLyricsLanguageDetected: { text: 'Detectado: {language}' },
  meiToolboxLyricsHyphenated: { text: '{n} palabras separadas' },
  meiToolboxLyricsHyphenatedOne: { text: '1 palabra separada' },
  meiToolboxLyricsHyphenatedNone: { text: 'ninguna palabra separada' },
  meiToolboxLyricsHyphenatedKept: { text: 'ya separadas: {n}' },
  meiToolboxLyricsHyphenateFailed: {
    text: 'No se han podido cargar las reglas de división de palabras del idioma «{language}».',
  },
  meiToolboxLyricsApplied: { text: 'aplicada' },
  meiToolboxLyricsUnderneath: {
    text: 'La letra de la codificación ha cambiado desde que se editó el campo de texto; «Aplicar» la sobrescribiría como se indica en la lista.',
  },
  meiToolboxLyricsReadProtected: {
    text: 'Sílabas escritas entre llaves: {n}. Contienen marcado o una sinalefa, no se pueden editar aquí y tienen que quedarse en sus notas.',
  },
  meiToolboxLyricsNothing: {
    text: 'La letra de arriba coincide actualmente con la de la codificación. Si la modifica, los efectos sobre la codificación se mostrarán aquí.',
  },
  meiToolboxLyricsMore: { text: '… y {n} más' },
  meiToolboxLyricsSummary: { text: '{syllables} sílabas' },
  meiToolboxLyricsUnchanged: { text: '{n} sin cambios' },
  meiToolboxLyricsAdded: { text: '{n} nuevas' },
  meiToolboxLyricsChanged: { text: '{n} cambiadas' },
  meiToolboxLyricsRemoved: { text: '{n} eliminadas' },
  meiToolboxLyricsExtenders: { text: 'líneas de extensión: {added} añadidas, {dropped} eliminadas' },
  meiToolboxLyricsProblemsTest: { text: '{n} problemas: «Aplicar» no escribiría nada' },
  meiToolboxLyricsProblems: { text: '{n} problemas: no se ha escrito nada' },
  meiToolboxLyricsLeftOver: { text: '{n} sílabas sin nota' },
  meiToolboxLyricsDropped: { text: '{n} sílabas descartadas por falta de notas' },
  meiToolboxLyricsSurplus: { text: '{n} sílabas sin nota, que se descartarían: {text}' },
  meiToolboxLyricsSurplusDropped: { text: '{n} sílabas descartadas por falta de notas: {text}' },
  meiToolboxLyricsProtected: {
    text: 'lleva {syllable}, que no se puede editar aquí; el texto tiene que conservar esta sílaba, entre llaves, en esta nota.',
  },
  meiToolboxLyricsMisplaced: {
    text: '{syllable} no es lo que lleva esta nota; una sílaba entre llaves no se puede cambiar ni mover aquí.',
  },
  meiToolboxLyricsNoId: {
    text: 'no tiene xml:id, por lo que no se le puede escribir nada; añada primero los xml:id en la pestaña Ids.',
  },
  meiToolboxLyricsUnderSlur: {
    text: 'Notas bajo una ligadura de expresión que llevan una sílaba: {n}. Con «Una sílaba por ligadura de expresión» activada, «Aplicar» distribuye de nuevo la letra, una sílaba por ligadura; desactive la opción para dejarla donde está.',
  },
  meiToolboxLyricsUnderSlurNote: { text: 'bajo una ligadura de expresión' },
  meiToolboxLyricsSlurSwitchedOff: {
    text: '«Una sílaba por ligadura de expresión» está desactivada para esta codificación, porque tiene sílabas en notas bajo ligaduras de expresión ({n}). Actívela para distribuir de nuevo la letra, una sílaba por ligadura.',
  },
  meiToolboxLyricsSlursNotRead: {
    text: 'Ligaduras de expresión sin nota de inicio y de fin (@startid, @endid), no leídas como melismas: {n}.',
  },

  codeCheckerFixShown: { text: 'Corregir {n} mostrados' },
  codeCheckerIgnoreShown: { text: 'Ignorar {n} mostrados' },
  convertGroupAccid: { text: 'Alteraciones escritas (@accid)' },
  convertGroupAccidGes: { text: 'Alteraciones sonoras (@accid.ges)' },
  convertGroupArtic: { text: 'Articulaciones (@artic, @artic.ges)' },
  convertGroupSyl: { text: 'Letra (@syl)' },
  convertGroupFermata: { text: 'Calderones (@fermata)' },
  convertGroupTie: { text: 'Ligaduras de prolongación (@tie)' },
  convertGroupSlur: { text: 'Ligaduras de expresión (@slur)' },
  convertGroupGliss: { text: 'Glissandi (@gliss)' },
  convertGroupDefinitions: { text: 'Clave, armadura, compás, mensuración (staffDef, scoreDef)' },
  convertGroupLabels: { text: 'Símbolos de grupo y etiquetas (staffGrp, staffDef)' },
  convertAttributesToElementsTestSummary: { text: 'Los atributos se convertirían en {list}.' },
  convertElementsToAttributesSummary: { text: 'Elementos convertidos en atributos: {list}.' },
  convertElementsToAttributesTestSummary: { text: 'Los elementos se convertirían en atributos: {list}.' },
  convertElementsToAttributesProblems: { text: 'No se pudieron convertir {count} elementos.' },
  convertElementsToAttributesNone: { text: 'No se encontraron elementos que puedan convertirse en atributos.' },
  elementsToAttributesConfirmation: { text: '<b>Elementos → atributos</b>\n\nAtención: esta operación puede romper enlaces externos.\n\n{count} de los elementos que se convertirán tienen un xml:id, que se elimina junto con el elemento. Los elementos referenciados dentro de este archivo no se convierten.\n\nLos enlaces de otros archivos, las anotaciones guardadas fuera de este archivo, las herramientas de facsímil o las URL que apuntan a estos xml:id dejarán de funcionar.' },
  elementsToAttributesProceed: { text: 'Convertir' },
  elementsToAttributesCancel: { text: 'Cancelar' },
  convertScopeAll: { text: 'Alcance: toda la codificación (seleccione texto en el editor para restringir la conversión)' },
  convertScopeSelection: { text: 'Alcance: selección, líneas {from}–{to}' },
  convertSelectionSuffix: { text: 'selección' },
  renumberMeasuresStartNumber: {
    text: 'Número inicial',
    description:
      'Número del primer compás completo; todos los compases siguientes se numeran a partir de él. Un primer compás incompleto (@metcon="false", p. ej. una anacrusa) recibe un número menos, así que con el número inicial 1 recibe el 0 (salvo que ‘Continuar en compases incompletas’ esté activado).',
  },
  renumberMeasuresRestartAtMdiv: {
    text: 'Reiniciar en cada mdiv',
    description:
      'Vuelve a numerar desde el número inicial en cada mdiv (movimiento), en lugar de seguir contando a lo largo de toda la codificación.',
  },
  renumberMeasuresUnchanged: { text: 'sin cambios' },
  renumberMeasuresSummary: { text: '{total} compases, {changed} renumerados.' },
  renumberMeasuresSummaryTest: { text: '{total} compases, {changed} se renumerarían.' },
  renumberMeasuresNoMeasures: { text: 'No se encontraron compases.' },
  addIdsText: { text: 'Añadir IDs a MEI' },
  removeIdsText: { text: 'Eliminar IDs de MEI' },
  changeIdsText: {
    text: 'Cambiar IDs en MEI (rompe los enlaces externos)',
    description:
      'Asigna un nuevo xml:id a cada elemento (o a los elementos seleccionados). Las referencias dentro de este archivo se actualizan, pero los enlaces desde otros archivos, anotaciones, herramientas de facsímil o URL que apuntan a los xml:id antiguos dejarán de funcionar.',
  },
  changeIdsConfirmation: {
    text: '<b>Cambiar IDs en MEI</b>\n\nAtención: esta operación rompe los enlaces externos.\n\nSe cambiarán {changed} xml:id y se añadirán {added} xml:id nuevos; se actualizarán {references} referencias dentro de este archivo.\n\nLos enlaces desde otros archivos, anotaciones, herramientas de facsímil o URL que apuntan a los xml:id antiguos dejarán de funcionar.',
  },
  changeIdsProceed: { text: 'Cambiar IDs' },
  changeIdsCancel: { text: 'Cancelar' },
  reRenderMeiVerovio: { text: 'Volver a renderizar con Verovio' },
  addFacsimile: { text: 'Añadir elemento de faksimile' },
  ingestFacsimileText: { text: 'Leer información de faksimile' },
  ingestFacsimileTitle: { text: 'Leyendo información de facsímil' },
  ingestFacsimileProgress: { text: '{file}: {done} de {total} zonas procesadas.' },
  ingestFacsimileDoneTitle: { text: 'Información de facsímil leída' },
  ingestFacsimileStoppedTitle: { text: 'Lectura de facsímil detenida' },
  ingestFacsimileSummary: {
    text: 'Facsímil de {file} con {surfaces} superficies (surface) y {zones} zonas insertado antes de body; atributos @facs añadidos a {added} elementos.',
  },
  ingestFacsimileStopped: {
    text: 'Detenido tras {done} de {total} zonas. Los cambios realizados hasta ahora se pueden deshacer en un solo paso.',
  },
  ingestFacsimileProblems: { text: 'Se encontraron {count} problemas:' },
  ingestFacsimileNotFound: { text: '{type} con n="{n}" no encontrado.' },
  ingestFacsimileNotUnique: { text: '{type} con n="{n}" no es único.' },
  ingestFacsimileNoId: { text: '{type} con n="{n}" no tiene xml:id, @facs no añadido.' },
  ingestFacsimileNotInEditor: { text: '{type} con n="{n}" no encontrado en el editor, @facs no añadido.' },
  ingestFacsimileNoFacsimile: {
    text: 'La lectura del facsímil falló: no se encontró ningún elemento facsimile en {file}.',
  },
  ingestFacsimileNoBody: {
    text: 'La lectura del facsímil falló: no se encontró ningún elemento body en la codificación.',
  },
  ingestFacsimileNoBodyInEditor: {
    text: 'No se encontró ningún elemento body en el editor, el elemento facsimile no se insertó.',
  },

  // INSERT MENU ITEM
  insertMenuTitle: { text: 'Insertar' },
  addNoteText: { text: 'Añadir nota' },
  convertNoteToRestText: { text: 'Nota(s) <=> silencio(s)' },
  toggleChordText: { text: 'Nota(s) <=> acorde' },
  addDoubleSharpText: { html: 'Doble stostenido &#119082;' },
  addSharpText: { html: 'Sostenido &#9839;' },
  addNaturalText: { html: 'Becuadro &#9838;' },
  addFlatText: { html: 'Bemol &#9837;' },
  addDoubleFlatText: { html: 'Doble bemol &#119083;' },
  addTempoText: { text: 'Tempo' },
  addDirectiveText: { text: 'Directiva de juego' },
  addDynamicsText: { text: 'Dinámica' },
  addLyricsText: { text: 'Letra' },
  addSlurText: { text: 'Ligadura de expresión' },
  addTieText: { text: 'Ligadura de prolongación' },
  addCrescendoHairpinText: { text: 'Crescendo' },
  addDiminuendoHairpinText: { text: 'Diminuendo' },
  addBeamText: { text: 'Haz' },
  addBeamSpanText: { text: 'Extensión de haz' },
  addArpeggioText: { text: 'Arpegio' },
  addFermataText: { text: 'Calderón' },
  addGlissandoText: { text: 'Glissando' },
  addPedalDownText: { text: 'Pulsar pedal' },
  addPedalUpText: { text: 'Soltar pedal' },
  addTrillText: { text: 'Trino' },
  addTurnText: { text: 'Gruppetto' },
  addTurnLowerText: { text: 'Gruppetto hacia abajo' },
  addMordentText: { text: 'Mordente' },
  addMordentUpperText: { text: 'Mordente superior' },
  addOctave8AboveText: { text: 'Octava (8va arriba)' },
  addOctave15AboveText: { text: 'Octava (15va arriba)' },
  addOctave8BelowText: { text: 'Octava (8va abajo)' },
  addOctave15BelowText: { text: 'Octava (15va abajo)' },
  addGClefChangeBeforeText: { text: 'Cambio de clave de Sol antes' },
  addGClefChangeAfterText: { text: 'Cambio de clave de Sol después' },
  addFClefChangeBeforeText: { text: 'Cambio de clave de Fa antes' },
  addFClefChangeAfterText: { text: 'Cambio de clave de Fa después' },
  addCClefChangeBeforeText: { text: 'Cambio de clave de Do antes' },
  addCClefChangeAfterText: { text: 'Cambio de clave de Do después' },
  toggleStaccText: { text: 'Staccato' },
  toggleAccentText: { text: 'Acento' },
  toggleTenutoText: { text: 'Tenuto' },
  toggleMarcatoText: { text: 'Marcato' },
  toggleStaccissText: { text: 'Staccatissimo' },
  toggleSpiccText: { text: 'Spiccato' },

  // HELP MENU ITEM
  helpMenuTitle: { text: 'Ayuda' },
  goToHelpPageText: { text: 'Páginas de ayuda de mei-friend' },
  goToCheatSheet: { text: 'Hoja de trucos de mei-friend' },
  showChangelog: { text: 'Lista de cambios de mei-friend' },
  goToGuidelines: { text: 'Directrices de MEI' },
  consultGuidelinesForElementText: { text: 'Directrices para el elemento actual' },
  provideFeedback: { text: 'Proporcionar comentarios' },
  resetDefault: { text: 'Restablecer valores predeterminados' },

  // panel icons
  showMidiPlaybackControlBarButton: { description: 'Mostrar/Ocultar barra de control de reproducción MIDI' },
  showFacsimileButton: { description: 'Mostrar/Ocultar barra de control de faksímil' },
  showAnnotationsButton: { description: 'Mostrar/Ocultar barra de control de anotaciones' },
  showSettingsButton: { description: 'Mostrar barra de control de configuración' },

  // Footer texts
  leftFooter: {
    html:
      'Alojado por <a href="https://iwk.mdw.ac.at" target="_blank">IWK</a> ' +
      '@ <a href="https://mdw.ac.at" target="_blank">mdw</a>, con ' +
      heart +
      ' desde Viena. ' +
      '<a href="https://iwk.mdw.ac.at/impressum" target="_blank">Impressum</a>.',
  },
  loadingVerovio: { text: 'Cargando Verovio' },
  verovioLoaded: { text: 'cargado' },
  convertedToPdf: { text: 'Convirtiendo a PDF' },
  statusBarCompute: { text: 'Calculando' },
  notationStaleXmlInvalid: { text: 'Representación en pausa: esperando XML válido' },
  notationErrorBadgeLabel: { text: 'Error de Verovio:' },
  notationErrorBadgeLabelPlural: { text: 'Errores de Verovio:' },
  notationWarningBadgeLabel: { text: 'Advertencia de Verovio:' },
  notationWarningBadgeLabelPlural: { text: 'Advertencias de Verovio:' },
  notationBadgeClickToExpand: { text: 'pulse para desplegar' },
  notationBadgeClickToContract: { text: 'pulse para plegar' },
  middleFooterPage: { text: 'Página' },
  middleFooterOf: { text: 'de' },
  middleFooterLoaded: { text: 'cargado' },

  // control menu/ menú de control
  verovioIcon: {
    description: `Actividad de mei-friend worker: 
    la rotación en sentido horario denota la actividad de Verovio, 
    la velocidad de rotación en sentido antihorario denota la actividad del worker,`,
  },
  decreaseScaleButton: { description: 'Reducir la notación' },
  verovioZoom: { description: 'Escalar el tamaño de la notación' },
  increaseScaleButton: { description: 'Aumentar la notación' },
  pagination1: { html: 'Página ' },
  pagination3: { html: ' de' },
  sectionSelect: { description: 'Navegar por la estructura de sección/fin codificada' },
  firstPageButton: { description: 'Ir a la primera página' },
  previousPageButton: { description: 'Ir a la página anterior' },
  paginationLabel: {
    description: 'Navegación de página: haz clic para introducir manualmente el número de página que se mostrará',
  },
  nextPageButton: { description: 'Ir a la siguiente página' },
  lastPageButton: { description: 'Ir a la última página' },
  flipCheckbox: { description: 'Voltear automáticamente la página a la posición del cursor de codificación' },
  flipButton: { description: 'Voltear la página manualmente a la posición del cursor de codificación' },
  breaksSelect: { description: 'Definir el comportamiento de los saltos de sistema/página en la notación' },
  breaksSelectNone: { text: 'Ninguno' },
  breaksSelectAuto: { text: 'Automático' },
  breaksSelectLine: { text: 'Sistema' },
  breaksSelectMeasure: { text: 'Compás' },
  breaksSelectEncoded: { text: 'Sistema y página' },
  breaksSelectSmart: { text: 'Smart' },
  choiceSelect: { description: 'Elegir contenido mostrado para elementos de elección' },
  choiceDefault: { text: '(elección por defecto)' },
  noChoice: { text: '(ninguna opción disponible)' },
  updateControlsLabel: {
    text: 'Actualizar',
    description: 'Controlar el comportamiento de actualización de la notación después de cambios en la codificación',
  },
  liveUpdateCheckbox: { description: 'Actualizar automáticamente la notación después de cambios en la codificación' },
  codeManualUpdateButton: { description: 'Actualizar manualmente la notación' },
  engravingFontSelect: { description: 'Seleccionar la fuente de grabado' },
  textFontSelect: { description: 'Seleccionar la fuente de texto' },
  backwardsButton: { description: 'Navegar hacia la izquierda en la notación' },
  forwardsButton: { description: 'Navegar hacia la derecha en la notación' },
  upwardsButton: { description: 'Navegar hacia arriba en la notación' },
  downwardsButton: { description: 'Navegar hacia abajo en la notación' },
  speedLabel: {
    text: 'Modo de velocidad',
    description:
      'En modo de velocidad (speed mode), solo se envía la página actual a Verovio para reducir el tiempo de renderización con archivos grandes',
  },

  // Print preview PDF / Panel de vista previa de impresión/PDF
  pdfSaveButton: { text: 'Guardar PDF', description: 'Guardar como PDF' },
  pdfCloseButton: { description: 'Cerrar vista de impresión' },
  pagesLegendLabel: { text: 'Rango de páginas', singlePage: 'página', multiplePages: 'páginas' },
  selectAllPagesLabel: { text: 'Todo' },
  selectCurrentPageLabel: { text: 'Página actual' },
  selectFromLabel: { text: 'desde:' },
  selectToLabel: { text: 'hasta:' },
  selectPageRangeLabel: { text: 'Rango de páginas:' },
  pdfPreviewSpeedModeWarning: {
    text:
      'Solo se renderiza la página actual para PDF, porque el modo de velocidad está activado. ' +
      'Desactive el modo de velocidad para seleccionar de todas las páginas.',
  },
  pdfPreviewNormalModeTitle: { text: 'Seleccione el rango de páginas para guardar en PDF.' },

  // Facsimile panel / Panel de facsímil
  facsimileIcon: { description: 'Panel de facsímil' },
  facsimileDecreaseZoomButton: { description: 'Reducir imagen de notación' },
  facsimileZoom: { description: 'Ajustar tamaño de imagen de notación' },
  facsimileIncreaseZoomButton: { description: 'Aumentar imagen de notación' },
  facsimileFullPageLabel: { text: 'Página completa', description: 'Mostrar página completa de la imagen de facsímil' },
  facsimileFullPageCheckbox: { description: 'Mostrar página completa de la imagen de facsímil' },
  facsimileShowZonesLabel: { text: 'Mostrar cajas de zona', description: 'Mostrar cajas de zona del facsímil' },
  facsimileShowZonesCheckbox: { description: 'Mostrar cajas de zona del facsímil' },
  facsimileEditZonesCheckbox: { description: 'Editar zonas del facsímil' },
  facsimileEditZonesLabel: { text: 'Editar zonas', description: 'Editar zonas del facsímil' },
  facsimileCloseButton: { description: 'Cerrar panel de facsímil' },
  facsimileDefaultWarning: { text: 'No hay contenido de facsímil para mostrar.' },
  facsimileNoSurfaceWarning: {
    text: 'No se encontró elemento de superficie para esta página.\n(Podría faltar un elemento inicial de pb).',
  },
  facsimileNoZonesFullPageWarning: { text: 'El facsímil sin zonas solo es visible en el modo de página completa.' },
  facsimileImgeNotLoadedWarning: { text: 'No se pudo cargar la imagen' },

  // Arrastrar y soltar
  dragOverlayText: { text: 'Arrastre su archivo de entrada aquí.' },

  // Repertorio público
  openUrlHeading: { text: 'Abrir codificación alojada en la web por URL' },
  openUrlInstructions: {
    text:
      'Elija del repertorio público o ingrese la URL de ' +
      'una codificación de música alojada en la web, a continuación. Nota: El servidor host debe ' +
      'soportar el intercambio de recursos entre orígenes (CORS).',
  },
  publicRepertoireSummary: { text: 'Repertorio público' },
  sampleEncodingsComposerLabel: { text: 'Compositor:' },
  sampleEncodingsEncodingLabel: { text: 'Codificación:' },
  sampleEncodingsOptionLabel: { text: 'Elija una codificación...' },
  openUrlButton: { text: 'Abrir URL' },
  openUrlCancel: { text: 'Cancelar' },
  proposePublicRepertoire: {
    html:
      'Agradecemos propuestas para ' +
      '<a href="https://github.com/mei-friend/mei-friend/issues/new?template=public_repertoire.md" target="_blank" >' +
      'añadir al repertorio público' +
      '</a>.',
  },
  openUrlChooseEncodingText: { text: 'Elija una codificación...' },
  openUrlChooseComposerText: { text: 'Elija un compositor...' },
  openUrlOpenEncodingByUrlText: { text: 'Abrir codificación alojada en la web por URL' },

  // GitHub actions modal
  githubActionsHeadingText: { text: 'Solicitar flujo de trabajo de GitHub:' },
  githubActionStatusMsgWaiting: { text: 'Por favor, ten paciencia mientras GitHub procesa tu flujo de trabajo...' },
  githubActionStatusMsgFailure: { text: 'No se pudo ejecutar el flujo de trabajo - Estado de GitHub' },
  githubActionsRunCompletedMsg: { text: 'Ejecución del flujo de trabajo completada:' },
  githubActionsRunFailedMsg: { text: 'No se pudo completar la ejecución del flujo de trabajo:' },
  githubActionsGitHubStatusLink: { text: 'Estado de GitHub' },
  githubActionsRunButton: { text: 'Ejecutar flujo de trabajo' },
  githubActionsSupplyWorkpackageDefinition: { text: 'Proporcionar definición del paquete de trabajo' },
  githubActionsRequiresWorkpackageDefinition: {
    text: 'Esta acción de GitHub requiere una definición de paquete de trabajo. Por favor, proporcione una (URL de un objeto JSON de definición) en la configuración de mei-friend.',
  },
  githubActionsRunButtonReload: { text: 'Recargar archivo MEI' },
  githubActionsCancelButton: { text: 'Cancelar' },
  githubActionsInputSetterFilepath: { text: 'Copiar la ruta actual del archivo a la entrada' },
  githubActionsInputSetterSelection: { text: 'Copiar la selección actual de MEI a la entrada' },
  githubActionsNoSummaryProvided: {
    text: 'No se proporcionó resumen. Consulte el enlace de estado de GitHub arriba para más detalles.',
  },
  githubActionsWaitingOpenLink: { text: 'Seguir el estado del workflow en GitHub' },
  githubActionsDisabledTooltip: {
    text: 'Abra una codificación de este repositorio para ejecutar flujos de trabajo de GitHub Actions.',
  },
  githubActionsDisabledDirtyTooltip: {
    text: 'Confirme sus cambios locales para ejecutar los flujos de trabajo de GitHub Actions.',
  },
  githubActionsWorkpackageConfigInvalidResponse: {
    text: 'El archivo de configuración JSON que ha especificado no se ajusta al esquema esperado. Consulte la documentación para obtener más detalles.',
  },
  titleGithubActions: {
    text: 'Usar GitHub Actions',
    description: 'Trabajar con GitHub Actions cuando estén disponibles en un repositorio',
  },
  enableGithubActions: {
    text: 'Mostrar las GitHub Actions disponibles',
    description: 'Listar las GitHub Actions disponibles al navegar por el repositorio en el menú de GitHub',
  },
  supplyWorkpackageGithubActionsConfiguration: {
    text: 'Definición de paquete de trabajo',
    description: 'Usar un archivo de definición de paquete de trabajo de GitHub Actions',
  },

  // modales de fork
  forkRepoGithubText: { text: 'Hacer un fork del repositorio de Github' },
  forkRepoGithubExplanation: {
    text:
      'El enlace que ha seguido ' + 'creará un fork de Github del siguiente repositorio para editarlo en mei-friend:',
  },
  forkRepoGithubConfirm: { text: '¿Está bien?' },
  forkRepositoryInstructions: {
    text:
      'Por favor, elija entre el repertorio público o introduzca el nombre del usuario u organización de Github y el nombre del repositorio alojado en Github a continuación. ' +
      'Su repositorio bifurcado estará disponible desde el menú de Github.',
  },
  forkRepositoryGithubText: { text: 'Hacer un fork del repositorio de Github' },
  forkRepertoireSummary: { text: 'Repertorio público' },
  forkRepertoireComposerLabel: { text: 'Compositor:' },
  forkRepertoireOrganizationLabel: { text: 'Organización:' },
  forkRepertoireOrganizationOption: { text: 'Elija una organización de GitHub...' },
  forkRepertoireRepositoryLabel: { text: 'Repositorio:' },
  forkRepertoireRepositoryOption: { text: 'Elija una codificación...' },
  forkRepositoryInputName: { placeholder: 'Usuario u organización de Github' },
  forkRepositoryInputRepoOption: { text: 'Elija un repositorio' },
  forkRepositoryToSelectorText: { text: 'Hacer un fork en: ' },
  forkRepositoryButton: { text: 'Hacer un fork del repositorio' },
  forkRepositoryCancel: { text: 'Cancelar' },
  forkProposePublicRepertoire: {
    html:
      'Agradecemos propuestas para ' +
      '<a target="_blank" href="https://github.com/mei-friend/mei-friend/issues/new?template=public_repertoire.md">' +
      'añadir al repertorio público' +
      '</a>.',
  },

  // CodeMirror editor
  selectTagNameForEnclosure: { text: 'Encerrar con nombre de elemento' },
  selectTagNameForEnclosureOkButton: { value: 'Vale' },
  selectTagNameForEnclosureCancelButton: { value: 'Cancelar' },

  // restore Solid session overlay
  solidExplanation: {
    description:
      'Solid es una plataforma descentralizada para datos vinculados sociales. Inicie sesión en Solid para crear anotaciones de desacople utilizando datos vinculados (RDF).',
  },
  solidProvider: {
    description: 'Por favor, elija un proveedor de identidad Solid (IdP) o especifique el suyo propio.',
  },
  solidLoginBtn: { text: 'Iniciar sesión' },
  solidOverlayCancel: {
    html: 'Restaurando sesión de Solid - presione <span>Esc</span> o haga clic aquí para cancelar.',
  },
  solidWelcomeMsg: { text: 'Bienvenido, ' },
  solidLogout: { text: 'Cerrar sesión' },
  solidLoggedOutWarning: {
    html: `Has cerrado sesión en la integración Solid de mei-friend, ¡pero tu navegador todavía está iniciado en Solid!
    <a id="solidIdPLogoutLink" target="_blank">Haz clic aquí para cerrar sesión en Solid</a>.`,
  },

  // annotation panel / panel de anotaciones
  annotationCloseButtonText: { text: 'Cerrar panel de anotaciones' },
  hideAnnotationPanelButton: { description: 'Cerrar panel de anotaciones' },
  closeAnnotationPanelButton: { description: 'Cerrar panel de anotaciones' },
  markupToolsButton: { description: 'Herramientas de marcado' },
  annotationToolsButton: { description: 'Herramientas de anotación' },
  annotationListButton: { description: 'Lista de anotaciones' },
  writeAnnotStandoffText: { text: 'Anotación Web' },
  annotationToolDomainSelectorLegend: { text: 'Seleccionar almacenamiento de anotaciones' },
  annotationToolTargetTypeSelectorLegend: {
    text: 'Tipo de destino',
    description: 'Seleccionar un tipo de destino de la anotación',
  },
  annotationToolTargetTypeElements: {
    description: 'Anotar los elementos MEI seleccionados mediante @plist.',
  },
  annotationToolTargetTypeElementsLabel: {
    text: 'Enumeración de elementos',
    description: 'Anotar los elementos MEI seleccionados mediante @plist.',
  },
  annotationToolTargetTypeRange: {
    description: 'Anotar el rango de los elementos MEI seleccionados mediante @startid y @endid',
  },
  annotationToolTargetTypeRangeLabel: {
    text: 'Rango de elementos',
    description: 'Anotar el rango de los elementos MEI seleccionados mediante @startid y @endid',
  },
  annotationToolTargetTypeInterval: {
    description:
      'Anotar el intervalo temporal correspondiente a los elementos MEI seleccionados mediante @tstamp y @tstamp2',
  },
  annotationToolTargetTypeIntervalLabel: {
    text: 'Rango métrico',
    description:
      'Anotar el intervalo temporal correspondiente a los elementos MEI seleccionados mediante @tstamp y @tstamp2',
  },
  insertInlineAnnotationLegend: { text: 'Insertar anotación' },
  insertStandoffAnnotationLegend: { text: 'Insertar anotación independiente' },
  annotationToolsIdentifyTitle: { text: 'Identificar' },
  annotationToolsIdentifySpan: { text: 'Identificar objeto musical' },
  annotationToolsHighlightTitle: { text: 'Resaltar' },
  annotationToolsHighlightSpan: { text: 'Resaltar' },
  annotationToolsDescribeTitle: { text: 'Describir' },
  annotationToolsDescribeSpan: { text: 'Describir' },
  annotationToolsLinkTitle: { text: 'Enlazar' },
  annotationToolsLinkSpan: { text: 'Enlazar' },
  listAnnotations: { text: 'No hay anotaciones presentes.' },
  addWebAnnotation: { text: 'Cargar anotación(es) web' },
  loadWebAnnotationMessage: { text: 'Introduce la URL de la anotación web o contenedor de anotación web' },
  loadWebAnnotationMessage1: { text: 'No se pudo cargar la URL proporcionada' },
  loadWebAnnotationMessage2: { text: 'por favor, inténtalo de nuevo' },
  noAnnotationsToDisplay: { text: 'No hay anotaciones para mostrar' },
  flipPageToAnnotationText: { description: 'Ir a esta anotación' },
  describeMarkup: { description: 'Describir este marcado' },
  deleteMarkup: { description: 'Eliminar este marcado' },
  deleteMarkupConfirmation: { text: '¿Estás seguro/a de que deseas eliminar este marcado?' },
  deleteAnnotation: { description: 'Eliminar esta anotación' },
  deleteAnnotationConfirmation: { text: '¿Estás seguro de que deseas eliminar esta anotación?' },
  makeStandOffAnnotation: {
    description: 'Estado stand-off (RDF)',
    descriptionSolid: 'Escribir en Solid como RDF',
    descriptionToLocal: 'Abrir anotación stand-off (RDF) en una nueva pestaña',
  },
  makeInlineAnnotation: {
    description: 'Hacer clic para anotación en línea',
    descriptionCopy: 'Copiar xml:id de <annot> al portapapeles',
  },
  pageAbbreviation: { text: 'p.' },
  elementsPlural: { text: 'elementos' },
  askForLinkUrl: { text: 'Por favor, introduce una URL para enlazar' },
  drawLinkUrl: { text: 'Abrir en una pestaña nueva' },
  askForDescription: { text: 'Por favor, introduce una descripción textual para aplicar' },
  maxNumberOfAnnotationAlert: {
    text1: 'El número de elementos de anotación supera el valor máximo configurado para "Máximo número de anotaciones"',
    text2: 'Las nuevas anotaciones todavía pueden generarse y se mostrarán si se activa "Mostrar anotaciones".',
  },
  annotationsOutsideScoreWarning: {
    text: 'Lo siento, actualmente no se pueden escribir anotaciones fuera de <score>',
  },
  rangedAnnotationInvalidSelection: {
    text1: 'No se puede escribir la anotación, pues al menos un elemento de la selección carece de xml:id.',
    text2: 'Asigne identificadores en «Manipular» -> «Añadir IDs al MEI» e inténtelo de nuevo.',
  },
  annotationWithoutIdWarning: {
    text1: 'No se puede escribir la anotación porque el punto de anclaje MEI carece de xml:id.',
    text2:
      'Asigna identificadores seleccionando "Manipular" -> "Volver a renderizar MEI (con identificadores)" e inténtalo de nuevo.',
  },
  // MENÚ DE MARCADO
  respSelect: {
    text: 'Seleccionar responsabilidad de marcado',
    description: 'Seleccionar ID de responsabilidad',
  },
  selectionSelect: {
    text: 'Selección predeterminada para marcar',
    description:
      'Elija si la marca recién creada debe incluir los elementos seleccionados, articulaciones o alteraciones',
    labels: ['Elementos seleccionados', 'Articulación', 'Accidental'],
    valuesDescriptions: [
      'Añade marcado a los elementos seleccionados.',
      'Añade marcado a las articulaciones dentro de la selección.',
      'Añade marcado a los accidentales dentro de la selección.',
    ],
  },
  alternativeEncodingsGrp: {
    text: 'Codificaciones alternativas',
    description: 'Elementos de marcado que contienen múltiples versiones.',
  },
  addChoiceText: {
    text: '<choice>',
    description: 'Agrupa varias codificaciones alternativas para el mismo punto en un texto.',
  },
  choiceSicCorr: {
    description: 'Coloca la selección en <sic> y añade <corr>.',
  },
  choiceCorrSic: {
    description: 'Coloca la selección en <corr> y añade <sic>.',
  },
  choiceOrigReg: {
    description: 'Coloca la selección en <orig> y añade <reg>.',
  },
  choiceRegOrig: {
    description: 'Coloca la selección en <reg> y añade <orig>.',
  },
  choiceContentTarget: {
    description: 'Primero, selecciona el contenido para este elemento pasando el cursor sobre <elección>.',
  },
  addSubstText: {
    text: '<subst>',
    description:
      '(sustitución) – Agrupa elementos de transcripción cuando la combinación debe considerarse como una intervención única en el texto.',
  },
  substAddDel: {
    description: 'Coloca la selección en <add> y añade <del>.',
  },
  substDelAdd: {
    description: 'Coloca la selección en <del> y añade <add>.',
  },
  substContentTarget: {
    description: 'Primero, selecciona el contenido para este elemento pasando el cursor sobre <sustitución>.',
  },
  editInterventionsGrp: {
    text: 'Intervenciones editoriales',
    description: 'Elementos de marcado utilizados para codificar intervenciones editoriales.',
  },
  addSuppliedText: {
    text: '<supplied>',
    description: 'Contiene material suministrado por el transcriptor o editor por cualquier motivo.',
  },
  addUnclearText: {
    text: '<unclear>',
    description:
      'Contiene material que no se puede transcribir con certeza porque es ilegible o inaudible en la fuente.',
  },
  addSicText: { text: '<sic>', description: 'Contiene material aparentemente incorrecto o inexacto.' },
  addCorrText: {
    text: '<corr>',
    description: '(corrección) – Contiene la forma correcta de un pasaje aparentemente erróneo.',
  },
  addOrigText: {
    text: '<orig>',
    description:
      '(original) – Contiene material que se marca como siguiendo el original, en lugar de ser normalizado o corregido.',
  },
  addRegText: {
    text: '<reg>',
    description: '(regularización) – Contiene material que ha sido regularizado o normalizado en algún sentido.',
  },
  descMarkupGrp: {
    text: 'Marcado descriptivo',
    description: 'Elementos de marcado utilizados para codificar intervenciones en el material fuente.',
  },
  addAddText: { text: '<add>', description: '(adición) – Marca una adición al texto.' },
  addDelText: {
    text: '<del>',
    description:
      '(eliminación) – Contiene información eliminada, marcada como eliminada, o indicada como superflua o espuria en el texto copiado por un autor, escribano, anotador o corrector.',
  },
  missingParentIdWarning: {
    text: 'La acción solo es posible si el elemento padre tiene un xml:id. Añada primero xml:ids al documento.',
  },
  handleMissingParentIdAbort: {
    text: 'Cancelar',
  },
  handleMissingParentIdProceed: {
    text: 'Añadir IDs al MEI',
  },

  // MIDI // MIDI
  midiSpeedmodeIndicator: {
    text: 'Modo de velocidad',
    description:
      'Modo de velocidad activado; solo se está reproduciendo MIDI para la página actual. Para reproducir todo el archivo, desmarque esta casilla.',
  },
  midiExpansionSelectorTitle: {
    text: 'Seleccionar elemento de expansión para reproducción MIDI',
  },
  midiExpansionSelectorDisabledTitle: {
    text: 'Desactivado en modo de velocidad (solo se renderiza la página actual).',
  },
  noExpansionOption: {
    text: 'Sin expansión',
  },
  closeMidiPlaybackControlBarButton: { description: 'Ocultar la barra de control de reproducción de MIDI' },
  // mei-friend SETTINGS MENU / MEI-FRIEND MENU DE CONFIGURACIÓN
  meiFriendSettingsHeader: {
    text: 'Configuración',
    description: 'Configuración de mei-friend',
  },
  mfReset: {
    text: 'Predeterminado',
    description: 'Restablecer a los valores predeterminados de mei-friend',
  },
  filterSettings: {
    placeholder: 'Ajustes del filtro',
    description: 'Escriba aquí para filtrar los ajustes',
  },
  closeSettingsButton: {
    description: 'Cerrar panel de configuración',
  },
  hideSettingsButton: {
    description: 'Cerrar panel de configuración',
  },
  titleGeneral: {
    text: 'General',
    description: 'Configuraciones generales de mei-friend',
  },
  selectToolkitVersion: {
    text: 'Versión de Verovio',
    description:
      'Seleccionar la versión de la herramienta Verovio ' +
      '(* Cambiar a versiones anteriores a 3.11.0 ' +
      'podría requerir una actualización debido a problemas de memoria.)',
  },
  toggleSpeedMode: {
    text: 'Modo de velocidad',
    description:
      'Alternar el modo de velocidad de Verovio. ' +
      'En el modo de velocidad, solo se envía la página actual ' +
      'a Verovio para reducir el tiempo de renderización ' +
      'con archivos grandes',
  },
  selectIdStyle: {
    text: 'Estilo de xml:ids generados',
    description:
      'Estilo de xml:ids generados (los xml:ids existentes no cambian)' +
      'por ejemplo, original de Verovio: "note-0000001318117900", ' +
      'base 36 de Verovio: "nophl5o", ' +
      'estilo de mei-friend: "note-ophl5o"',
  },
  addApplicationNote: {
    text: 'Insertar declaración de aplicación',
    description:
      'Insertar una declaración de aplicación en la descripción ' +
      'de la codificación en el encabezado MEI, identificando ' +
      'el nombre de la aplicación, versión, fecha de primera ' +
      'y última edición',
  },
  selectLanguage: {
    text: 'Idioma',
    description: 'Seleccionar el idioma de la interfaz de mei-friend.',
  },
  // Drag select / Selección de arrastre
  dragSelection: {
    text: 'Selección de arrastre',
    description: 'Seleccionar elementos en la notación con arrastre del mouse',
  },
  dragSelectNotes: {
    text: 'Seleccionar notas',
    description: 'Seleccionar notas',
  },
  dragSelectRests: {
    text: 'Seleccionar silencios',
    description: 'Seleccionar silencios y repeticiones (rest, mRest, beatRpt, halfmRpt, mRpt)',
  },
  dragSelectControlElements: {
    text: 'Seleccionar elementos de posición ',
    description:
      'Seleccionar elementos de posición (es decir, con un atributo @placement: ' + att.attPlacement.join(', ') + ')',
  },
  dragSelectSlurs: {
    text: 'Seleccionar ligaduras ',
    description:
      'Seleccionar ligaduras (es decir, elementos con el atributo @curvature: ' + att.attCurvature.join(', ') + ')',
  },
  dragSelectMeasures: {
    text: 'Seleccionar compases',
    description: 'Seleccionar compases',
  },
  // Control menu / Menú de control
  controlMenuSettings: {
    text: 'Barra de control de notación',
    description: 'Define los elementos que se mostrarán en el menú de control sobre la notación',
  },
  controlMenuFlipToPageControls: {
    text: 'Mostrar controles de cambio de página',
    description: 'Mostrar controles de cambio de página en el menú de control de notación',
  },
  controlMenuUpdateNotation: {
    text: 'Mostrar controles de actualización de notación',
    description: 'Mostrar controles de comportamiento de actualización de notación en el menú de control de notación',
  },
  controlMenuFontSelector: {
    text: 'Mostrar selector de fuente de notación',
    description: 'Mostrar selector de fuente de notación (SMuFL) en el menú de control de notación',
  },
  controlMenuNavigateArrows: {
    text: 'Mostrar flechas de navegación',
    description: 'Mostrar flechas de navegación de notación en el menú de control de notación',
  },
  controlMenuSpeedmodeCheckbox: {
    text: 'Mostrar casilla de verificación de modo de velocidad',
    description: 'Mostrar casilla de verificación de modo de velocidad en el menú de control de notación',
  },
  notationControlMenuOverflowIcon: {
    description: 'Mostrar botones de control adicionales',
  },

  facsimileControlMenuOverflowIcon: {
    description: 'Mostrar botones de control adicionales',
  },
  // MIDI Playback / Reproducción MIDI
  titleMidiPlayback: {
    text: 'Reproducción MIDI',
    description: 'Configuraciones de reproducción MIDI',
  },
  showMidiPlaybackContextualBubble: {
    text: 'Mostrar acceso directo de reproducción',
    description:
      'Hace que aparezca un acceso directo (burbuja en la esquina inferior izquierda;' +
      'haga clic para iniciar la reproducción inmediatamente) cuando se cierra la barra de control de reproducción MIDI',
  },
  showMidiPlaybackControlBar: {
    text: 'Mostrar barra de control de reproducción MIDI',
    description: 'Mostrar barra de control de reproducción MIDI',
  },
  scrollFollowMidiPlayback: {
    text: 'Seguir reproducción MIDI al desplazarse',
    description: 'Desplaza el panel de notación para seguir la reproducción MIDI en la página actual',
  },
  pageFollowMidiPlayback: {
    text: 'Seguir reproducción MIDI al cambiar de página',
    description: 'Girar automáticamente las páginas para seguir la reproducción MIDI',
  },
  highlightCurrentlySoundingNotes: {
    text: 'Resaltar notas que suenan actualmente',
    description:
      'Destacar visualmente las notas que suenan actualmente en el panel de notación durante la reproducción MIDI',
  },
  selectMidiExpansion: {
    text: 'Expansión de reproducción',
    description: 'Seleccione el elemento de expansión que se utilizará para la reproducción MIDI',
  },

  // Transposition / Transposición
  transposeInterval: {
    text: 'Por intervalos',
    description:
      'Transponer la codificación por intervalos cromáticos utilizando los intervalos más comunes ' +
      '(Verovio admite el sistema base 40)',
    labels: [
      'Unísono',
      'Unísono aumentada',
      'Segunda disminuida',
      'Segunda menor',
      'Segunda mayor',
      'Segunda aumentada',
      'Tercera disminuida',
      'Tercera menor',
      'Tercera mayor',
      'Tercera aumentada',
      'Cuarta disminuida',
      'Cuarta justa',
      'Cuarta aumentada',
      'Quinta disminuida',
      'Quinta justa',
      'Quinta aumentada',
      'Sexta disminuida',
      'Sexta menor',
      'Sexta mayor',
      'Sexta aumentada',
      'Séptima disminuida',
      'Séptima menor',
      'Séptima mayor',
      'Séptima aumentada',
      'Octava disminuida',
      'Octava justa',
    ],
  },
  transposeKey: {
    text: 'Transponer a la tonalidad',
    description: 'Transponer a la tonalidad',
    labels: [
      'Do sostenido mayor / la bemol menor',
      'Fa sostenido mayor / re bemol menor',
      'Si mayor / sol sostenido menor',
      'Mi mayor / do sostenido menor',
      'La mayor / fa sostenido menor',
      'Re mayor / si menor',
      'Sol mayor / mi menor',
      'Do mayor / la menor',
      'Fa mayor / re menor',
      'Si bemol mayor / sol menor',
      'Mi bemol mayor / do menor',
      'La bemol mayor / fa menor',
      'Re bemol mayor / si bemol menor',
      'Sol bemol mayor / mi bemol menor',
      'Do bemol mayor / la bemol menor',
    ],
  },
  transposeDirection: {
    text: 'Dirección de transposición',
    description: 'Dirección de transposición (arriba/abajo)',
    labels: ['Arriba', 'Abajo', 'Más cercano'],
  },
  transposeButton: {
    text: 'Transponer',
    description: 'Aplica la transposición a la notación; la codificación queda sin cambios.',
  },

  // Renumber measures / Renumerar compases
  renumberMeasureContinueAcrossIncompleteMeasures: {
    text: 'Continuar en compases incompletas',
    description: 'Continuar los números de las compases en compases incompletas (@metcon="false")',
  },
  renumberMeasuresUseSuffixAtMeasures: {
    text: 'Sufijo en compases incompletas',
    description: 'Usar un sufijo numérico en compases incompletas (por ejemplo, 23-cont)',
    labels: ['ninguno', '-cont'],
  },
  renumberMeasuresContinueAcrossEndings: {
    text: 'Continuar en los finales',
    description: 'Continuar los números de las compases en los finales',
  },
  renumberMeasuresUseSuffixAtEndings: {
    text: 'Sufijo en los finales',
    description: 'Usar un sufijo numérico en los finales (por ejemplo, 23-a)',
  },

  // Annotations / Anotaciones
  titleAnnotations: {
    text: 'Anotaciones',
    description: 'Configuraciones de anotaciones',
  },
  showAnnotations: {
    text: 'Mostrar anotaciones',
    description: 'Mostrar anotaciones en la notación',
  },
  showAnnotationPanel: {
    text: 'Mostrar panel de anotaciones',
    description: 'Mostrar el panel de anotaciones',
  },
  annotationDisplayLimit: {
    text: 'Número máximo de anotaciones',
    description: 'Número máximo de anotaciones para mostrar (números grandes pueden ralentizar a mei-friend)',
  },

  // Facsimile/ Facsímil
  titleFacsimilePanel: {
    text: 'Panel de facsímil',
    description: 'Mostrar las imágenes de facsímil de la edición fuente, si están disponibles',
  },
  showFacsimilePanel: {
    text: 'Mostrar panel de facsímil',
    description: 'Mostrar las imágenes de partituras de la edición fuente proporcionadas en el elemento de facsímil',
  },
  selectFacsimilePanelOrientation: {
    text: 'Posición del panel de facsímil',
    description: 'Seleccionar la posición del panel de facsímil en relación a la notación',
    labels: ['izquierda', 'derecha', 'arriba', 'abajo'],
  },
  facsimileZoomInput: {
    text: 'Zoom de la imagen de facsímil (%)',
    description: 'Nivel de zoom de la imagen de facsímil (en porcentaje)',
  },
  showFacsimileFullPage: {
    text: 'Mostrar página completa',
    description: 'Mostrar la imagen de facsímil en la página completa',
  },
  showFacsimileZones: {
    text: 'Mostrar cuadros de zona de facsímil',
    description: 'Mostrar los cuadros delimitadores de zona de facsímil',
  },
  editFacsimileZones: {
    text: 'Editar zonas de facsímil',
    description: 'Editar zonas de facsímil (vinculará los recuadros delimitadores a las zonas de facsímil)',
  },
  showFacsimileTitles: {
    text: 'Mostrar títulos de facsímiles',
    description: 'Mostrar títulos de facsímiles sobre las imágenes de facsímil',
  },
  titleMeiToolbox: {
    text: 'Caja de herramientas MEI',
    description: 'Comprobaciones y manipulaciones de la codificación, en un panel junto al editor',
  },
  showMeiToolbox: {
    text: 'Mostrar la caja de herramientas MEI',
    description: 'Mostrar la caja de herramientas MEI con las pestañas Comprobar, Convertir, Renumerar, Ids, Facsímil y Regenerar',
  },
  selectMeiToolboxOrientation: {
    text: 'Posición de la caja de herramientas MEI',
    description: 'Seleccionar la posición de la caja de herramientas MEI respecto al editor',
    labels: ['izquierda', 'derecha', 'arriba', 'abajo'],
  },

  // Supplied element / Elemento suministrado
  titleSupplied: {
    text: 'Gestionar contenido editorial',
    description: 'Controlar el manejo del marcado editorial',
  },
  showMarkup: {
    text: 'Mostrar elementos de marcado editorial',
    description: 'Resaltar todos los elementos contenidos por elementos de marcado editorial',
  },
  markupToPDF: {
    text: 'Mostrar marcado editorial en PDF',
    description: 'Mostrar marcado editorial en PDF',
  },
  alternativeVersionContent: {
    text: 'Contenido predeterminado para codificaciones alternativas',
    description:
      'Elegir si las codificaciones alternativas recién creadas están vacías o son copias de la lectura original',
    labels: ['vacío', 'copia'],
  },
  suppliedColor: {
    text: 'Seleccionar color de resaltado para <supplied>',
    description: 'Seleccionar color de resaltado para <supplied>',
  },
  unclearColor: {
    text: 'Seleccionar color de resaltado para <unclear>',
    description: 'Seleccionar color de resaltado para <unclear>',
  },
  sicColor: {
    text: 'Seleccionar color de resaltado para <sic>',
    description: 'Seleccionar color de resaltado para <sic>',
  },
  corrColor: {
    text: 'Seleccionar color de resaltado para <corr>',
    description: 'Seleccionar color de resaltado para <corr>',
  },
  origColor: {
    text: 'Seleccionar color de resaltado para <orig>',
    description: 'Seleccionar color de resaltado para <orig>',
  },
  regColor: {
    text: 'Seleccionar color de resaltado para <reg>',
    description: 'Seleccionar color de resaltado para <reg>',
  },
  addColor: {
    text: 'Seleccionar color de resaltado para <add>',
    description: 'Seleccionar color de resaltado para <add>',
  },
  delColor: {
    text: 'Seleccionar color de resaltado para <del>',
    description: 'Seleccionar color de resaltado para <del>',
  },

  //  EDITOR SETTINGS / CODEMIRROR SETTINGS // CONFIGURACIÓN DEL EDITOR / CONFIGURACIÓN DE CODEMIRROR
  editorSettingsHeader: {
    text: 'Configuración',
  },
  cmReset: {
    text: 'Restaurar valores predeterminados',
    description: 'Restablecer a los valores predeterminados de mei-friend',
  },
  titleAppearance: {
    text: 'Apariencia del editor',
    description: 'Controla la apariencia del editor',
  },
  zoomFont: {
    text: 'Tamaño de fuente (%)',
    description: 'Cambiar el tamaño de fuente del editor (en porcentaje)',
  },
  theme: {
    text: 'Tema',
    description: 'Seleccione el tema del editor',
  },
  matchTheme: {
    text: 'La notación coincide con el tema',
    description: 'Coincidir la notación con el tema de color del editor',
  },
  tabSize: {
    text: 'Tamaño de sangría',
    description: 'Número de caracteres de espacio para cada nivel de sangría',
  },
  lineWrapping: {
    text: 'Ajuste de línea',
    description: 'Si las líneas se ajustan o no al final del panel',
  },
  lineNumbers: {
    text: 'Números de línea',
    description: 'Mostrar números de línea',
  },
  firstLineNumber: {
    text: 'Número de primera línea',
    description: 'Establecer el número de primera línea',
  },
  foldGutter: {
    text: 'Plegado de código',
    description: 'Permite plegar el código a través de los separadores de plegado',
  },
  titleEditorOptions: {
    text: 'Comportamiento del editor',
    description: 'Controla el comportamiento del editor',
  },
  autoValidate: {
    text: 'Validación automática',
    description:
      'Validar la codificación automáticamente después de cada edición. Si está desactivada, valide con el botón Validar de la caja de herramientas MEI o haciendo clic en el icono de estado de validación.',
  },
  schemaValidate: {
    text: 'Validación del esquema',
    description:
      'Validar la codificación con su esquema RelaxNG: elementos, atributos y valores, tal como los define el esquema indicado en la codificación (xml-model) o su versión de MEI',
  },
  schematronValidate: {
    text: 'Validación Schematron',
    description:
      'Validar también con las reglas Schematron incluidas en el esquema, después de la validación del esquema. Empieza cuando el editor ha estado inactivo dos segundos y vuelve a empezar tras cada cambio; lenta en codificaciones grandes. Activada por defecto para los esquemas de MEI 4.0.1, 5.0 y 5.1; con otros esquemas tarda unos segundos más.',
  },
  validatorEngine: {
    text: 'Validador de esquema',
    description:
      'Biblioteca empleada para validar la codificación con su esquema RelaxNG: ' +
      'libxml2 (compilación WebAssembly proporcionada por Verovio) o ' +
      'salve (JavaScript), que da un mensaje por error y nombra el elemento y el atributo afectados',
  },
  autoCloseBrackets: {
    text: 'Cerrar corchetes automáticamente',
    description: 'Cerrar automáticamente los corchetes al escribir',
  },
  autoCloseTags: {
    text: 'Cerrar etiquetas automáticamente',
    description: 'Cerrar automáticamente las etiquetas al escribir',
    type: 'bool',
  },
  matchTags: {
    text: 'Coincidir etiquetas',
    description: 'Resalta las etiquetas coincidentes alrededor del cursor del editor',
  },
  showLinkedElements: {
    text: 'Mostrar elementos vinculados',
    description: 'Resaltar los elementos referenciados por el elemento seleccionado (p. ej. startid/endid/plist) en el editor y la notación',
  },
  showTrailingSpace: {
    text: 'Resaltar espacios finales',
    description: 'Resalta los espacios innecesarios al final de las líneas',
  },
  keyMap: {
    text: 'Mapa de teclas',
    description: 'Seleccione el mapa de teclas',
  },
  // Persistent Search / Búsqueda persistente

  // Verovio settings / Configuraciones de Verovio
  verovioSettingsHeader: {
    text: 'Configuraciones',
  },
  vrvReset: {
    text: 'Predeterminado',
    description: 'Restablece Verovio a los valores predeterminados de mei-friend',
  },
  safariAutoValidateWarning: {
    text:
      'En Safari, mei-friend debe validar en la propia ventana del navegador, ' +
      'porque allí la validación no se ejecuta en un worker. Con la validación automática ' +
      'activada, la interfaz se detiene brevemente tras cada cambio, tanto más cuanto ' +
      'mayor sea la codificación. Desactívela para validar a demanda, ' +
      'pulsando el icono de estado de validación.',
  },

  //  main.js alert messages / Mensajes de alerta de main.js
  githubLoggedOutWarning: {
    text: 'Ha cerrado la sesión de integración de GitHub de mei-friend, ¡pero su navegador todavía tiene la sesión iniciada en GitHub! <a href="https://github.com/logout" target="_blank">Haga clic aquí para cerrar la sesión de GitHub</a>.',
  },
  generateUrlError: {
    text: 'No se puede generar URL para el archivo local ',
  },
  generateUrlSuccess: {
    text: 'URL copiada con éxito al portapapeles',
  },
  generateUrlNotCopied: {
    text: 'La URL no se copió al portapapeles, ¡inténtelo de nuevo!',
  },
  errorCode: { text: 'Código de error' },
  submitBugReport: { text: 'Enviar informe de error' },
  loadingSchema: { text: 'Cargando esquema' },
  schemaLoaded: { text: 'Esquema cargado' },
  noSchemaFound: { text: 'No se encontró información de esquema en MEI.' },
  schemaNotFound: { text: 'Esquema no encontrado' },
  errorLoadingSchema: { text: 'Error al cargar el esquema' },
  notValidated: { text: 'No validado. Haga clic aquí para validar.' },
  validatingAgainst: { text: 'Validando contra' },
  validatedAgainst: { text: 'Validado contra' },
  validationMessages: { text: 'Mensajes de validación' },
  schemaValidation: { text: 'Validación del esquema' },
  schematronValidation: { text: 'Validación Schematron' },
  schematronValidationRunning: { text: 'en curso…' },
  validationSwitchedOff: { text: 'desactivada' },
  schematronValidationNoRules: { text: 'el esquema no contiene reglas Schematron' },
  validationComplete: { text: 'Validación completa' },
  validationFailed: { text: 'Validación fallida' },
  noErrors: { text: 'ningún error' },
  errorsFound: { text: 'Errores encontrados' }, // 5 errores encontrados

  // github-menu.js / github-menu.js
  githubRepository: { text: 'Repositorio' },
  githubBranch: { text: 'Rama' },
  githubFilepath: { text: 'Ruta' },
  githubCommit: { text: 'Commit' },
  githubCommitButton: { classes: { commitAsNewFile: { value: 'Confirmar como nuevo archivo' } }, value: 'Confirmar' },
  // Let's Encode! campaign mode (see lib/lets-encode.js)
  splashLetsEncode: {
    html:
      "<p>Llegas desde <strong>Let's\u00a0Encode!</strong> para trabajar en una tarea de codificación. mei-friend es uno de los editores que «Let's\u00a0Encode!» ofrece para este trabajo. Usa <strong>Guardar</strong> en el menú <strong>Gestión de la tarea</strong> (arriba a la izquierda) para guardar tu progreso sobre la marcha y <strong>Completar tarea</strong> cuando hayas terminado, para aportar tu trabajo a la campaña.</p>",
  },
  letsEncodeCompleteTaskButton: { text: 'Completar tarea' },
  letsEncodeMenuLabel: { text: 'Gestión de la tarea' },
  letsEncodeLoggedInAs: { text: 'Sesión iniciada como' },
  letsEncodeSaveButton: { text: 'Guardar' },
  letsEncodeSaving: { text: 'Guardando tu trabajo…' },
  letsEncodeSaveFailed: { text: 'No se ha podido guardar tu trabajo.' },
  letsEncodeDismiss: { value: 'Cerrar' },
  letsEncodeLastSave: { text: 'Último guardado:' },
  letsEncodeLastAutosave: { text: 'Guardado automático:' },
  letsEncodeSavedAt: { text: 'Guardado el' },
  letsEncodeExpiresAt: { text: 'Vence el' },
  letsEncodeTimeRemaining: { text: 'para completar la tarea' },
  letsEncodeHoursShort: { text: 'h' },
  letsEncodeMinutesShort: { text: 'min' },
  letsEncodeDaysShort: { text: 'd' },
  letsEncodeAgo: { text: 'hace {n}' },
  letsEncodeJustNow: { text: 'ahora mismo' },
  letsEncodeTimeExpired: { text: 'Se ha agotado el tiempo para completar esta tarea' },
  letsEncodeAutosaveMinutes: {
    title: 'Intervalo de guardado automático (minutos)',
    description:
      'Cada cuántos minutos se guarda automáticamente tu trabajo mientras editas. Solo se guarda si has hecho cambios; 0 desactiva el guardado automático.',
  },
  titleLetsEncode: {
    title: 'Let\'s\u00a0Encode!',
    description: "Configuración de la tarea de «Let's\u00a0Encode!» en la que estás trabajando",
  },
  letsEncodeAbandonTaskButton: { text: 'Abandonar tarea' },
  letsEncodeKeepWorking: { value: 'Seguir trabajando' },
  letsEncodeCompleteAnyway: { value: 'Completar la tarea de todos modos' },
  letsEncodeAbandonConfirm: { value: 'Abandonar tarea' },
  letsEncodeNoChangesPrompt: {
    text:
      'No has modificado esta codificación. Eso también cuenta: al completar la tarea queda constancia de que no necesitaba cambios. También puedes seguir trabajando en ella.',
  },
  letsEncodeConfirmCompletePrompt: {
    text:
      "¿Quieres completar esta tarea? Tu trabajo se guardará y se entregará a «Let's\u00a0Encode!», y la tarea quedará cerrada.",
  },
  letsEncodeValidating: { text: 'Comprobando su codificación…' },
  letsEncodeInvalidPrompt: {
    text: 'Su codificación todavía no es MEI válido, y una tarea solo puede completarse cuando lo sea. El informe de validación enumera los problemas y dónde encontrarlos. Mientras tanto puede seguir guardando su trabajo.',
  },
  letsEncodeCannotValidatePrompt: {
    text: 'Su codificación no se puede comprobar en este momento, y una tarea solo puede completarse cuando se reconozca como MEI válido. Guarde su trabajo e inténtelo más tarde.',
  },
  letsEncodeAbandonPrompt: {
    text:
      "¿Abandonar esta tarea? Tu trabajo en ella se perderá, incluido lo que ya hayas guardado, y se comunicará a «Let's\u00a0Encode!» que no has completado la tarea.",
  },
  letsEncodeLoading: { text: "Cargando tu tarea desde «Let's\u00a0Encode!»…" },
  letsEncodeLogoLinkTitle: {
    text: "Abrir tu campaña de «Let's\u00a0Encode!» en una pestaña nueva (tu tarea sigue abierta aquí)",
  },
  letsEncodeDragOverlayText: { text: "No se pueden abrir otros archivos durante una tarea de «Let's\u00a0Encode!»." },
  letsEncodeCommitting: { text: 'Completando tu tarea…' },
  letsEncodeCompleted: { text: "Tarea completada: volviendo a «Let's\u00a0Encode!»…" },
  letsEncodeCommitFailed: { text: 'No se ha podido completar tu tarea.' },
  letsEncodeRetryButton: { value: 'Reintentar' },
  letsEncodeAbandonButton: { value: "Volver a «Let's\u00a0Encode!»" },
  letsEncodeNoCampaignError: {
    text:
      "Este enlace de «Let's\u00a0Encode!» está incompleto: no indica ninguna campaña, así que no hay adónde enviar el resultado. Vuelve a «Let's\u00a0Encode!» y abre la tarea de nuevo.",
  },
  letsEncodeMissingParameterError: {
    text: "A la transferencia desde «Let's\u00a0Encode!» le faltaba un parámetro obligatorio:",
  },
  letsEncodeFileError: { text: 'No se ha podido abrir en GitHub el archivo recibido.' },
  letsEncodeCloneError: { text: 'No se ha podido cargar tu tarea desde GitHub.' },
  letsEncodeRemoteChangedError: {
    text: 'El archivo se modificó en GitHub mientras trabajabas, así que no se ha podido guardar tu trabajo.',
  },
  commitLog: { text: 'Registro de confirmaciones' },
  githubDate: { text: 'Fecha' },
  githubAuthor: { text: 'Autor' },
  githubMessage: { text: 'Mensaje' },
  none: { text: 'Ninguno' },
  commitFileNameText: { text: 'Nombre del archivo' },
  cloneError: { text: 'Error al clonar el repositorio. ' },
  repoTooLargeError: { text: 'El repositorio es demasiado grande para clonarlo: ' },
  repoSizeWarning: {
    text: 'Para abrir el archivo solicitado desde GitHub, mei-friend tendrá que clonar este repositorio bastante grande. ¿Seguro que desea continuar? Volumen de datos que se descargarán: ',
  },
  repoSizeWarningCancel: {
    text: 'Cancelar',
  },
  repoSizeWarningProceed: {
    text: 'Continuar',
  },
  forkRepository: { text: 'Forkar repositorio' },
  forkError: { text: 'Lo siento, no se pudo forkar el repositorio' },
  forkBranchMissingError: {
    text: 'Lo sentimos, tu fork existente no contiene la rama solicitada y no se pudo crear allí. Por favor, actualiza o elimina tu fork y vuelve a intentarlo. Rama',
  },
  loadingFile: { text: 'Cargando archivo' },
  loadFileError: { text: 'Lo siento, no se pudo leer el archivo del repositorio' },
  loadingFromGithub: { text: 'Cargando desde Github' },
  logOut: { text: 'Cerrar sesión' },
  githubLogout: { text: 'Cerrar sesión' },
  selectRepository: { text: 'Seleccionar repositorio' },
  selectBranch: { text: 'Seleccionar rama' },
  commitMessageInput: { placeholder: 'Actualizado utilizando mei-friend en línea' },
  reportIssueWithEncoding: { value: 'Informar problema con la codificación' },
  clickToOpenInMeiFriend: { text: 'Haga clic para abrir en mei-friend' },
  repoAccessError: {
    text: 'Lo siento, no se pueden acceder a los repositorios para el usuario u organización suministrados',
  },
  allComposers: { text: 'Todos los compositores' }, // fork-repository.js

  // utils renumber measures
  renumberMeasuresModalText: { text: 'Renumerar compases' },

  // Code checker panel (accid.ges)
  accidGesCodeCheckerTitle: {
    text: 'Verificar los atributos @accid.ges (en relación con la armadura de clave, los accid. por compás y las ligaduras).',
  },
  metConCodeCheckerTitle: {
    text: 'Verificando conformidad métrica (al menos una capa por pentagrama tiene número de pulso según la indicación de compás).',
  },
  codeCheckerFix: { text: 'Corregir' },
  codeCheckerFixAll: { text: 'Corregir todo' },
  codeCheckerIgnore: { text: 'Ignorar' },
  codeCheckerIgnoreAll: { text: 'Ignorar todo' },
  codeCheckerStop: { text: 'Detener' },
  codeCheckerStopped: { text: 'Verificación detenida.' },
  codeCheckerCheckingCode: { text: 'Verificando código...' },
  codeCheckerNoAccidMessagesFound: { text: 'Todos los atributos accid.ges parecen correctos.' },
  codeCheckerMeterConformanceMessage: { text: 'Todos los compases se ajustan a su indicación de compás.' },
  codeCheckerMeasure: { text: 'Compás' },
  codeCheckerStaff: { text: 'Pentagrama' },
  codeCheckerNote: { text: 'Nota' },
  codeCheckerHasBoth: { text: 'tiene ambos' },
  codeCheckerHasMultiple: { text: 'tiene múltiples' },
  codeCheckerKeepOne: { text: 'Conservar uno' },
  codeCheckerAnd: { text: 'y' },
  codeCheckerHasADurationOf: { text: 'tiene una duración de' },
  codeCheckerInsteadOf: { text: 'en lugar de' },
  codeCheckerRemove: { text: 'Eliminar' },
  codeCheckerFixTo: { text: 'Corregir a' },
  codeCheckerAdd: { text: 'Agregar' },
  codeCheckerWithContradictingContent: { text: 'con contenido contradictorio' },
  codeCheckerWithAgreeingContent: { text: 'con contenido coincidente' },
  codeCheckerTiedNote: { text: 'Nota ligada' },
  codeCheckerNotSamePitchAs: { text: 'no misma altura que' },
  codeCheckerNotSameOctaveAs: { text: 'no mismo octavo que' },
  codeCheckerNotSameAsStartingNote: { text: 'no es igual que la nota de inicio' },
  codeCheckerExtra: { text: 'extra' },
  codeCheckerHasExtra: { text: 'tiene extra' },
  codeCheckerLacksAn: { text: 'carece de un' },
  codeCheckerBecauseAlreadyDefined: { text: 'porque ya se ha definido anteriormente en el compás' },
  linkedElementsCodeCheckerTitle: {
    text: 'Verificación de elementos enlazados (referencias mediante startid, endid, plist y otros atributos de enlace).',
  },
  codeCheckerNoLinkedElementsIssues: {
    text: 'Todas las referencias a elementos enlazados se han encontrado en la codificación.',
  },
  codeCheckerLinkedElementNotFound: { text: '— destino no encontrado en la codificación' },
  codeCheckerLinkingAttrEmpty: { text: '— atributo de enlace sin valor' },
  codeCheckerPlistMultipleBlanks: { text: '— contiene espacios múltiples o sobrantes entre las entradas' },

  // Lyrics entry in the notation
  lyricsEntryNoNote: { text: 'Seleccione una nota, un acorde o una sílaba para introducir la letra.' },
  lyricsEntryMarkup: { text: 'Esta sílaba contiene marcado; edítela en la codificación.' },
  lyricsEntrySeveralSyllables: {
    text: 'Esta nota lleva varias sílabas en una misma estrofa; edítelas en la codificación.',
  },
  lyricsEntryEndOfLine: { text: 'Se ha llegado a la última nota; sílabas pegadas que sobran: {n}.' },
  lyricsEntryNotWritten: { text: 'No se pudo escribir la sílaba en la codificación.' },
  lyricsEntryNotShown: {
    text: 'La introducción de la letra ha terminado, porque no se pudo mostrar su nota en la notación.',
  },
  lyricsEntryPull: { text: 'Tirar: haga clic o arrastre para mover esta sílaba y las siguientes a una nota anterior' },
  lyricsEntryPush: {
    text: 'Empujar: haga clic o arrastre para mover esta sílaba y las siguientes a una nota posterior',
  },
  lyricsEntryNoPull: { text: 'Solo se puede tirar de la letra hacia una nota sin sílaba situada justo antes de ella.' },
  lyricsEntryNoPush: {
    text: 'Solo se puede empujar la letra donde hay una nota sin sílaba antes del siguiente silencio.',
  },
  lyricsEntryNothingToMove: { text: 'Aquí no hay ninguna sílaba que empujar o tirar.' },

  // Warning for missing ids
  missingIdsWarningAlert: {
    text: 'mei-friend no puede desplazarse a los elementos seleccionados en la codificación. Por favor, añade ids a la codificación.',
  },
};
