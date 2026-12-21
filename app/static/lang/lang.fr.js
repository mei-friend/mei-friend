/**
 * Language file for French / Français
 */

import * as att from '../lib/attribute-classes.js';
import { heart } from '../css/icons.js';
import { getChangelogUrl, getDocsUrl } from '../lib/utils.js';

export const lang = {
  // Écran de démarrage
  aboutMeiFriend: { text: 'À propos de mei-friend' },
  showSplashScreen: {
    text: "Afficher l'écran de démarrage",
    description: "Afficher l'écran de démarrage de mei-friend lorsque l'application est chargée",
  },
  splashUpdateIndicator: {
    html: `
      Le texte suivant a été mis à jour depuis la dernière fois que vous avez reconnu l'écran de démarrage. Pour plus de détails, veuillez <a href="${getChangelogUrl()}" target="_blank">consulter le journal des modifications</a>.`,
  },
  splashLastUpdated: { text: 'Texte mis à jour le :' },
  splashBody: {
    html: `
      <p>
        mei-friend est un éditeur pour les <a href="https://music-encoding.org" target="_blank">encodages musicaux</a>, hébergé à l'
        <a href="https://mdw.ac.at" target="_blank">Université de Musique et des Arts du Spectacle de Vienne</a>. 
        Veuillez consulter notre <a href="${getDocsUrl()}" target="_blank">documentation complète</a> pour 
        plus d'informations.
      </p>
      <p>
        Bien que mei-friend soit une application basée sur un navigateur, vos données personnelles (y compris l'encodage que vous éditez et vos paramètres d'application) sont stockées dans le <a href="https://developer.mozilla.org/en-US/docs/Web/API/Window/localStorage" target="_blank">stockage local</a> de votre navigateur et ne sont pas stockées sur nos serveurs. Afin de protéger vos identifiants d'accès GitHub, votre session de connexion GitHub (y compris votre jeton d'accès) est conservée sur le serveur mei-friend plutôt que dans votre navigateur ; votre navigateur ne détient qu'un identifiant de session opaque.
      </p>
      <p>
        Les données sont transmises à GitHub uniquement lorsque vous le demandez explicitement (par exemple, lorsque vous vous connectez à GitHub, chargez votre encodage depuis ou validez dans un dépôt GitHub, ou lorsque vous demandez l'exécution d'un flux de travail GitHub Action). De même, les données sont transmises à votre fournisseur Solid choisi uniquement lorsque vous le demandez explicitement (par exemple, lorsque vous vous connectez à Solid, ou chargez ou enregistrez des annotations stand-off). Afin de garantir la sécurité de vos identifiants d'accès, toutes les interactions avec GitHub sont acheminées via un serveur proxy hébergé par le mdw – Université de Musique et des Arts du Spectacle de Vienne, qui joint vos identifiants à ces requêtes à partir de votre session de connexion. Ce serveur agit comme un intermédiaire entre votre navigateur et GitHub, et ne stocke pas le contenu transmis par son intermédiaire ; comme pour tout serveur web, des métadonnées de requête (telles que les noms des dépôts et des fichiers auxquels vous accédez) peuvent apparaître dans ses journaux techniques.
      </p>
      <p>
        Nous utilisons <a href="https://matomo.org/" target="_blank">Matomo</a>
        pour collecter des statistiques d'utilisation anonymes. Celles-ci comprennent votre adresse IP tronquée (permettant
        la géolocalisation au niveau du pays mais sans identification supplémentaire), votre navigateur et système
        d'exploitation, d'où vous venez (c'est-à-dire le site Web de référence), l'heure et la durée de votre visite, et
        les pages que vous avez visitées. Ces informations sont stockées sur l'instance Matomo fonctionnant sur les serveurs
        de l'Université de musique et des arts du spectacle de Vienne et ne sont pas partagées avec des tiers.
      </p>
      <p>
        Les tablatures de luth sont converties en MEI en utilisant 
        <a href="https://bitbucket.org/bayleaf/luteconv/" target="_blank">luteconv</a> développé par Paul Overell, 
        via le service <a href="https://codeberg.org/mdwRepository/luteconv-webui" target="_blank">luteconv-webui</a> 
        développé par Stefan Szepe et <a href="https://luteconv.mdw.ac.at" target="_blank">hébergé par le mdw</a>. 
        Ce service crée des copies accessibles sur le Web de vos encodages dans le cadre du processus de conversion, 
        mais celles-ci ne sont accessibles que via une valeur de hachage de lien unique et sont périodiquement supprimées.
      </p>
      <p>
        La boîte à outils Verovio est chargée depuis <a href="https://verovio.org" target="_blank">https://verovio.org</a>, 
        hébergée par <a href="https://rism.digital/" target="_blank">RISM Digital Switzerland</a>. 
        Cela permet à mei-friend de rester à jour avec la dernière version de la boîte à outils
        et de proposer le choix de toutes les versions prises en charge via le panneau de configuration. 
        Lorsque vous utilisez mei-friend, votre adresse IP est donc visible par RISM Digital.
      </p>
      <p>
        Enfin, la lecture MIDI est présentée à l'aide de la police sonore SGM_plus fournie par Google Magenta et servie via
        googleapis.com. Votre adresse IP est donc visible par Google lors du démarrage de la lecture MIDI. Si vous ne souhaitez
        pas que cela se produise, veuillez vous abstenir d'utiliser la fonction de lecture MIDI.
      </p>
      <p>
        mei-friend est développé par
        <a href="https://iwk.mdw.ac.at/werner-goebl" target="_blank">Werner Goebl</a> et
        <a href="https://iwk.mdw.ac.at/david-weigl" target="_blank">David M. Weigl</a> au Département d'acoustique musicale -
        Wiener Klangstil de l'Université de musique et des arts du spectacle de Vienne, et est sous licence
        <a href="https://spdx.org/licenses/AGPL-3.0-or-later.html" target="_blank"
          >GNU Affero General Public License v3.0</a
        >. Veuillez consulter notre <a href="${getDocsUrl('about/')}" target="_blank">page de remerciements</a>
        pour plus d'informations sur les contributeurs et les composants open source réutilisés dans notre projet. Nous
        remercions nos collègues pour leurs contributions et leur orientation.
      </p>
      <p>
        Le développement de l'application Web mei-friend est financé par le
        <a href="https://fwf.ac.at" target="_blank">Fonds autrichien pour la science (FWF)</a> dans le cadre des projets
        <a href="https://iwk.mdw.ac.at/signature-sound-vienna/" target="_blank"
          >P 34664-G (Signature Sound Vienna)</a
        >,
        <a href="https://e-laute.info" target="_blank">I 6019 (E-LAUTE)</a> et <a href="https://lets-encode.mdw.ac.at" target="_blank">PAT 2277625 (Let's\u00a0Encode!)</a>.
      </p>
    `,
  },
  splashGotItButtonText: { text: 'Compris !' },
  splashVersionText: { text: 'Version' },
  splashAlwaysShow: {
    text: 'Toujours afficher cet écran de démarrage',
    description: "Toujours afficher cet écran de démarrage lors du chargement de l'application",
  },
  splashAlwaysShowLabel: {
    text: 'Toujours afficher cet écran de démarrage',
    description: "Toujours afficher cet écran de démarrage lors du chargement de l'application",
  },

  // Main menu bar
  githubLoginLink: { text: 'Connexion' },

  month: {
    jan: 'Janvier',
    feb: 'Février',
    mar: 'Mars',
    apr: 'Avril',
    may: 'Mai',
    jun: 'Juin',
    jul: 'Juillet',
    aug: 'Août',
    sep: 'Septembre',
    oct: 'Octobre',
    nov: 'Novembre',
    dec: 'Décembre',
  },

  // FILE MENU ITEM / ÉLÉMENT DE MENU FICHIER
  fileMenuTitle: { text: 'Fichier' },
  openMeiText: { text: 'Ouvrir le fichier' },
  openUrlText: { text: "Ouvrir l'URL" },
  openExample: {
    text: 'Répertoire public',
    description: 'Ouvrir une liste de répertoire de domaine public',
  },
  importMusicXml: { text: 'Importer MusicXML' },
  importHumdrum: { text: 'Importer Humdrum' },
  importPae: { text: 'Importer PAE, ABC' },
  saveMeiText: { text: 'Enregistrer MEI' },
  saveMeiBasicText: { text: 'Enregistrer comme MEI Basic' },
  saveMusicXml: { text: 'Enregistrer comme MusicXML' },
  musicXmlExportFailed: { text: "L'export MusicXML a échoué" },
  saveSvg: { text: 'Enregistrer SVG' },
  saveMidi: { text: 'Enregistrer MIDI' },
  printPreviewText: { text: 'Aperçu PDF' },
  generateUrlText: { text: 'Générer URL mei-friend' },

  // EDIT/CODE MENU ITEM / ÉLÉMENT DE MENU ÉDITION/ CODE
  editMenuTitle: { text: 'Code' },
  undoMenuText: { text: 'Annuler' },
  redoMenuText: { text: 'Rétablir' },
  startSearchText: { text: 'Rechercher' },
  findNextText: { text: 'Trouver le suivant' },
  findPreviousText: { text: 'Trouver le précédent' },
  replaceMenuText: { text: 'Remplacer' },

  // search panel of the editor
  searchPanelFind: { text: 'Rechercher' },
  searchPanelReplace: { text: 'Remplacer' },
  searchPanelMatchCase: { text: 'Respecter la casse' },
  searchPanelWholeWord: { text: 'Mot entier' },
  searchPanelRegex: { text: 'Utiliser une expression régulière' },
  searchPanelPrevious: { text: 'Résultat précédent (Maj+Entrée)' },
  searchPanelNext: { text: 'Résultat suivant (Entrée)' },
  searchPanelClose: { text: 'Fermer (Échap)' },
  searchPanelToggleReplace: { text: 'Afficher ou masquer le remplacement' },
  searchPanelReplaceOne: { text: 'Remplacer' },
  searchPanelReplaceAll: { text: 'Tout remplacer' },
  searchPanelNoResults: { text: 'Aucun résultat' },
  searchPanelOf: { text: 'sur' },
  searchPanelInvalidRegex: { text: 'Expression non valide' },

  // compare view of the editor (differences to the last commit)
  compareWithLastCommitText: { text: 'Comparer avec le dernier commit' },
  githubCompareButton: { value: 'Afficher les modifications' },
  compareViewLastCommit: { text: 'Dernier commit' },
  compareViewCurrent: { text: 'Encodage actuel' },
  compareViewChanges: { text: 'Modifications' },
  compareViewNoChanges: { text: 'Aucune modification' },
  compareViewPrevious: { text: 'Modification précédente' },
  compareViewNext: { text: 'Modification suivante' },
  compareViewIgnoreWhitespace: { text: 'Ignorer les modifications d’espaces et de tabulations (p. ex. l’indentation)' },
  compareViewMaximize: { text: 'Agrandir ou restaurer la vue de comparaison' },
  compareViewClose: { text: 'Fermer (Échap)' },
  compareViewRevert: { text: 'Rétablir cette modification à l’état du dernier commit' },
  compareViewCollapsed: { text: 'Texte identique replié. Cliquer pour déplier.' },
  compareViewNotAvailable: { text: 'Ce fichier n’a pas de version dans le dernier commit à comparer.' },
  compareViewShowChanges: { text: 'Afficher les modifications depuis le dernier commit' },
  compareViewUnchanged: { text: 'Indisponible : l’encodage n’a pas été modifié depuis le dernier commit.' },
  compareViewNotFromGithub: { text: 'Indisponible : uniquement pour les encodages ouverts depuis GitHub.' },

  indentSelectionText: { text: "Sélection d'indentation" },
  reformatEncodingText: {
    text: 'Reformater via l\'analyseur XML',
    description:
      'Reformate tout l\'encodage via l\'analyseur XML : attributs triés (xml:id d\'abord, puis par ordre alphabétique), sérialisation XML normalisée (p. ex. guillemets doubles, éléments vides en balises auto-fermantes, références de caractères en caractères), toutes les lignes indentées.',
  },
  reformatEncodingDone: { text: 'Encodage reformaté via l\'analyseur XML ({lines} lignes).' },
  reformatEncodingParseError: { text: 'Impossible de reformater : l\'encodage n\'est pas un XML bien formé.' },
  surroundWithTagsText: { text: 'Entourer de tags' },
  surroundWithLastTagText: { text: 'Entourer de ' },
  jumpToLineText: { text: 'Aller à la ligne' },
  toMatchingTagText: { text: 'Aller au tag correspondant' },
  manualValidateText: { text: 'Valider' },

  // VIEW MENU ITEM / ELEMENT DE MENU AFFICHAGE
  viewMenuTitle: { text: 'Afficher' },
  notationTop: { text: 'Notation en haut' },
  notationBottom: { text: 'Notation en bas' },
  notationLeft: { text: 'Notation à gauche' },
  notationRight: { text: 'Notation à droite' },
  showSettingsMenuText: { text: 'Panneau des paramètres' },
  showAnnotationMenuText: { text: 'Panneau des annotations' },
  showFacsimileMenuText: { text: 'Panneau des fac-similés' },
  showPlaybackControlsText: { text: 'Contrôles de lecture' },
  showMeiToolboxMenuText: { text: 'Boîte à outils MEI' },
  facsimileTop: { text: 'Fac-similé en haut' },
  facsimileBottom: { text: 'Fac-similé en bas' },
  facsimileLeft: { text: 'Fac-similé à gauche' },
  facsimileRight: { text: 'Fac-similé à droite' },
  meiToolboxTop: { text: 'Boîte à outils MEI en haut' },
  meiToolboxBottom: { text: 'Boîte à outils MEI en bas' },
  meiToolboxLeft: { text: 'Boîte à outils MEI à gauche' },
  meiToolboxRight: { text: 'Boîte à outils MEI à droite' },

  // MANIPULATE MENU ITEM / ELEMENT DE MENU MANIPULATION
  manipulateMenuTitle: { text: 'Manipuler' },
  invertPlacementText: { text: 'Inverser le placement' },
  betweenPlacementText: { text: 'Placement entre deux' },
  addVerticalGroupText: { text: 'Ajouter un groupe vertical' },
  deleteText: { text: "Supprimer l'élément" },
  pitchChromUpText: { text: 'Monter chromatique' },
  pitchChromDownText: { text: 'Descendre chromatique' },
  pitchUpDiatText: { text: 'Monter diatonique' },
  pitchDownDiatText: { text: 'Descendre diatonique' },
  pitchOctaveUpText: { text: "Monter d'une octave" },
  pitchOctaveDownText: { text: "Descendre d'une octave" },
  staffUpText: { text: "Monter l'élément d'une portée" },
  staffDownText: { text: "Descendre l'élément d'une portée" },
  increaseDurText: { text: 'Augmenter la durée' },
  decreaseDurText: { text: 'Réduire la durée' },
  toggleDotsText: { text: 'Activer/désactiver le point' },
  increaseHorizontalOffsetText: { text: 'Augmenter le décalage horizontal' },
  decreaseHorizontalOffsetText: { text: 'Réduire le décalage horizontal' },
  increaseVerticalOffsetText: { text: 'Augmenter le décalage vertical' },
  decreaseVerticalOffsetText: { text: 'Réduire le décalage vertical' },
  cleanAccidText: { text: 'Vérifier les @accid.ges' },
  meterConformanceText: { text: 'Vérifier les @metcon' },
  checkLinkedElementsText: { text: 'Vérifier les éléments liés' },
  renumberMeasuresTestText: { text: 'Renommer les mesures (test)' },
  renumberMeasuresExecText: { text: 'Renommer les mesures (exécution)' },
  convertAttributesToElementsText: {
    text: 'Convertir les attributs en éléments',
    description:
      'Convertit les attributs qui peuvent aussi être exprimés sous forme d\'éléments en ces éléments, p. ex. @accid, @artic, @syl, @fermata, @tie, @slur, @gliss sur les notes et accords, ou les attributs de clé, d\'armure et de mesure sur staffDef et scoreDef.',
  },
  convertAttributesToElementsSummary: { text: 'Attributs convertis en {list}.' },
  convertAttributesToElementsNone: { text: 'Aucun attribut convertible en élément trouvé.' },
  convertAttributesToElementsProblems: { text: '{count} attributs n\'ont pas pu être convertis.' },
  // CHECKER PANEL
  meiToolboxTabCheck: {
    text: 'Vérifier',
    description:
      'Vérifie dans l’encodage les altérations sonores (@accid.ges), les durées des mesures (@metcon) et les liens entre éléments (@startid, @endid, @plist, …). Liste chaque problème trouvé, avec une correction lorsque c’est possible.',
  },
  meiToolboxTabConvert: {
    text: 'Convertir',
    description:
      'Convertit les attributs sélectionnés en éléments équivalents (par exemple @accid en <accid>), ou les éléments à nouveau en attributs lorsqu’aucune information n’est perdue.',
  },
  meiToolboxTabRenumber: {
    text: 'Renuméroter',
    description:
      'Renumérote les mesures (@n) de façon consécutive, avec des suffixes configurables pour les mesures qui en prolongent une précédente et pour les mesures dans les fins de reprise.',
  },
  meiToolboxCheckButton: { text: 'Vérifier' },
  meiToolboxTestButton: { text: 'Tester', description: 'Lister ce qui serait modifié, sans modifier l\'encodage' },
  meiToolboxRenumberButton: { text: 'Renuméroter' },
  meiToolboxAttrToElButton: { text: 'Attributs → éléments' },
  meiToolboxElToAttrButton: { text: 'Éléments → attributs', description: 'Convertit les éléments en attributs lorsqu\'aucune information n\'est perdue ; les autres éléments sont conservés et listés.' },
  meiToolboxAll: { text: 'tous' },
  meiToolboxNone: { text: 'aucun' },
  meiToolboxFilter: { text: 'Filtrer les résultats' },
  meiToolboxRunAgain: { text: 'Relancer' },
  meiToolboxHideOptions: { text: 'Masquer les options' },
  meiToolboxOutdated: { text: '(l\'encodage a changé depuis, les résultats peuvent être obsolètes)' },
  meiToolboxNoResults: { text: 'Pas encore de résultats. Choisissez les options et lancez.' },
  meiToolboxGroupsSelected: { text: '{n} sur {total} groupes d\'attributs' },
  meiToolboxCheckAccidGes: { text: 'Altérations (@accid.ges)' },
  meiToolboxCheckMetcon: { text: 'Durées des mesures (@metcon)' },
  meiToolboxCheckLinked: { text: 'Éléments liés (@startid, @endid, @plist, …)' },
  meiToolboxClose: { text: 'Fermer la boîte à outils MEI' },
  meiToolboxMoreTabs: { text: 'Plus d’onglets' },
  meiToolboxTabValidate: {
    text: 'Valider',
    description:
      'Valide l’encodage en deux étapes : par rapport à son schéma (RelaxNG), qui définit les éléments et attributs autorisés, et par rapport aux règles Schematron intégrées au schéma, qui posent des conditions supplémentaires (par exemple, qu’une liaison doit avoir une fin). Les messages sont signalés dans l’éditeur ; cliquez sur un message pour aller à sa ligne. L’icône d’état de validation dans le coin de l’éditeur affiche le résultat et ouvre cet onglet.',
  },
  meiToolboxValidateButton: {
    text: 'Valider',
    description:
      'Valide l’encodage maintenant, selon les options ci-dessous. Inutile tant que la validation automatique est activée.',
  },
  meiToolboxValidateLine: { text: 'Ligne' },
  meiToolboxValidateNothing: { text: 'Validation désactivée' },
  meiToolboxValidateAutomatic: { text: 'automatique' },
  meiToolboxValidateOnDemand: { text: 'sur demande' },
  meiToolboxTabIds: {
    text: 'Ids',
    description:
      'Ajoute des xml:ids aux éléments qui n’en ont pas, en attribue un nouveau à chaque élément ou les supprime, sauf ceux qui sont référencés. Les références dans l’encodage sont mises à jour.',
  },
  meiToolboxTabFacsimile: {
    text: 'Fac-similé',
    description:
      'Relie l’encodage aux images de pages : importe un fac-similé depuis un autre fichier, ou ajoute les surfaces manquantes, une par saut de page.',
  },
  meiToolboxTabReformat: {
    text: 'Reformater',
    description:
      'Réécrit tout l’encodage, via Verovio ou l’analyseur XML, et définit l’ordre des attributs que mei-friend utilise lorsqu’il réécrit des éléments.',
  },
  meiToolboxTabTranspose: {
    text: 'Transposer',
    description:
      'Transpose la notation vers une autre tonalité ou d’un intervalle. Seule la notation est transposée ; l’encodage reste tel quel.',
  },
  meiToolboxIdsAdd: { text: 'Ajouter des xml:id (aux éléments qui n’en ont pas)' },
  meiToolboxIdsChange: {
    text: 'Changer les xml:id (un nouveau pour chaque élément)',
    description: 'Attribue un nouvel xml:id à chaque élément. Les références au sein de cet encodage sont mises à jour, mais les liens provenant d’autres fichiers, d’annotations, d’outils de fac-similé ou d’URL pointant vers les anciens xml:id ne fonctionneront plus.',
  },
  meiToolboxIdsRemove: { text: 'Supprimer les xml:id (sauf ceux qui sont référencés)' },
  meiToolboxIdsButton: { text: 'Appliquer' },
  meiToolboxIdsAdded: { text: '{n} ajoutés' },
  meiToolboxIdsChanged: { text: '{n} modifiés' },
  meiToolboxIdsRemoved: { text: '{n} supprimés' },
  meiToolboxIdsKept: { text: '{n} conservés' },
  meiToolboxIdsReferences: { text: '{n} références mises à jour' },
  meiToolboxIdsKeptReason: { text: 'référencé dans l’encodage' },
  meiToolboxIdsNothing: { text: 'Rien à faire : aucun xml:id n’a été ajouté, modifié ou supprimé.' },
  meiToolboxIdsCancelled: { text: 'Annulé, l’encodage est inchangé.' },
  meiToolboxFacsimileInfo: {
    text: 'Relier l’encodage aux images de pages : importer un fac-similé depuis un autre fichier, ou ajouter les surfaces qui manquent encore, une par saut de page.',
  },
  meiToolboxFacsimileIngest: { text: 'Importer un fac-similé…' },
  meiToolboxFacsimileAddMissing: {
    text: 'Ajouter les surfaces manquantes',
    description: 'Ajoute ce qui manque : un fac-similé s’il n’y en a pas, une surface avec un graphic provisoire pour chaque page qui n’en a pas encore, et pb@facs qui y renvoie. Les pages sont associées aux surfaces déjà présentes, qui restent inchangées.',
  },
  meiToolboxFacsimileAdded: { text: 'Surfaces ajoutées : {n}' },
  meiToolboxFacsimileLinked: { text: 'Pages reliées à une surface déjà présente : {n}' },
  meiToolboxFacsimileCreated: { text: 'Fac-similé ajouté.' },
  meiToolboxFacsimileUpToDate: { text: 'Chaque page a déjà sa surface ; rien n’a été ajouté.' },
  meiToolboxFacsimileZones: { text: '{n} zones' },
  meiToolboxFacsimileSummary: { text: '{surfaces} surfaces, {zones} zones' },
  meiToolboxFacsimileNone: { text: 'Cet encodage ne comporte pas de fac-similé.' },
  meiToolboxReformatVerovio: {
    text: 'Via Verovio',
    description: 'Laisse Verovio réécrire l’encodage à partir de sa propre représentation.',
  },
  meiToolboxReformatVerovioNote: {
    text: 'Verovio écrit l’encodage à partir de sa propre représentation, avec sa propre mise en forme et son propre ordre d’attributs.',
  },
  meiToolboxReformatXml: {
    text: 'Via l’analyseur XML',
    description: 'Reformate l’encodage avec l’analyseur XML : le contenu est conservé, seuls la mise en forme et l’ordre des attributs changent. Identique à Code → Reformater via l’analyseur XML.',
  },
  meiToolboxReformatUnchanged: { text: 'L’encodage est inchangé.' },
  meiToolboxReformatDone: { text: '{lines} lignes' },
  meiToolboxAttributeOrder: {
    text: 'Ordre des attributs',
    description: 'L’ordre dans lequel les attributs sont écrits chaque fois que mei-friend réécrit un élément.',
    labels: ['tel quel', 'alphabétique', 'xml:id en premier, puis alphabétique', 'personnalisé…'],
  },
  meiToolboxAttributeOrderPattern: {
    text: 'Motif d’ordre',
    description: 'Noms d’attributs séparés par des espaces ou des virgules, dans l’ordre souhaité, p. ex. « xml:id n label * ». Un nom se terminant par * correspond à tous les attributs ayant ce préfixe (clef.*). Un * seul représente tous les attributs non nommés, par ordre alphabétique ; sans lui, ils conservent leur ordre à la fin. Les déclarations d’espaces de noms viennent toujours en premier.',
  },

  // MEI TOOLBOX: Transpose tab
  meiToolboxTransposeInfo: {
    text: 'Transpose uniquement la notation ; l’encodage reste tel quel, hormis l’indication ci-dessous. Pour transposer aussi l’encodage, transposez ici puis réécrivez-le avec « Via Verovio » dans l’onglet Reformater.',
  },
  meiToolboxTransposeReset: {
    text: 'Réinitialiser',
    description: 'Supprime la transposition, de sorte que la notation réapparaisse à la hauteur encodée.',
  },
  meiToolboxTransposeDone: { text: 'La notation est transposée ({what}).' },
  meiToolboxTransposeRemoved: { text: 'La transposition a été supprimée.' },
  meiToolboxTransposeNone: { text: 'Rien à faire : aucune transposition n’est appliquée.' },
  meiToolboxTransposeAddDirective: {
    text: 'Ajouter une indication de transposition',
    description:
      'Écrit dans le pgHead de la partition une ligne indiquant la tonalité de la transposition et celle de l’encodage. Elle est supprimée lors de la réinitialisation de la transposition.',
  },
  meiToolboxTransposeDirectiveText: { text: 'Transposé en {new}\nOriginal : {original}' },
  meiToolboxTransposeDirectiveUnknown: { text: 'Transposé : {what}' },
  meiToolboxTransposeDirectiveAdded: { text: 'L’indication de transposition a été écrite dans le pgHead.' },
  meiToolboxTransposeDirectiveRemoved: { text: 'L’indication de transposition a été supprimée du pgHead.' },
  // MEI toolbox: Lyrics tab
  meiToolboxTabLyrics: {
    text: 'Paroles',
    description:
      'Les paroles d’une strophe d’une portée, sous forme de texte brut. Le champ de texte affiche les paroles à partir de la note de départ ; modifiez-les, saisissez-les ou collez-les dans ce champ, et « Appliquer » les écrit sur les notes.',
  },
  meiToolboxLyricsInfo: {
    text: 'Une syllabe par note, par exemple : In ei-nem Bäch-lein hel-le, da schoss in fro--her__ Eil. Un trait d’union relie les syllabes d’un mot, un tiret bas trace une ligne d’extension après un mot ; chaque trait d’union ou tiret bas supplémentaire prolonge la syllabe sur une note de plus, avec ou sans espaces entre eux. Un astérisque laisse une note sans syllabe. Les syllabes entre accolades contiennent du balisage ou une élision et restent telles quelles.',
  },
  meiToolboxLyricsPlaceholder: { text: 'In ei-nem Bäch-lein hel-le,\nda schoss in fro--her__ Eil\ndie lau-ni-sche Fo-rel-le\nvor-ü-ber__ wie ein Pfeil.' },
  meiToolboxLyricsSetStart: {
    text: 'Commencer à la note sélectionnée',
    description:
      'Prend l’élément sélectionné dans la notation (note, accord ou syllabe) comme point de départ du texte et affiche les paroles de là jusqu’à la fin de la portée. Si plusieurs notes d’une portée sont sélectionnées, le texte correspond au passage allant de la première à la dernière.',
  },
  meiToolboxLyricsNoStart: {
    text: 'Pas encore de note de départ : sélectionnez une note dans la notation, puis cliquez sur « Commencer à la note sélectionnée ».',
  },
  meiToolboxLyricsStartLost: {
    text: 'La note de départ {id} n’est plus dans l’encodage ; veuillez la définir à nouveau.',
  },
  meiToolboxLyricsEndLost: {
    text: 'La note sur laquelle le passage se termine n’est plus sur cette portée ; veuillez définir à nouveau la note de départ.',
  },
  meiToolboxLyricsMeasure: { text: 'mes. {n}' },
  meiToolboxLyricsScopeStaff: { text: 'Portée {n}' },
  meiToolboxLyricsScopeLayer: { text: 'couche {n}' },
  meiToolboxLyricsScopeVerse: { text: 'strophe {n}' },
  meiToolboxLyricsScopeFrom: { text: 'à partir de {note}' },
  meiToolboxLyricsScopeTo: { text: 'jusqu’à {note}' },
  meiToolboxLyricsScopeToEnd: { text: 'jusqu’à la fin de la portée' },
  meiToolboxLyricsVerse: {
    text: 'Strophe',
    description: 'Le numéro de la strophe affichée et écrite.',
  },
  meiToolboxLyricsPerSlur: {
    text: 'Une syllabe par liaison',
    description:
      'Les notes sous une liaison reçoivent ensemble une seule syllabe, de sorte qu’un mélisme marqué par une liaison n’a pas besoin de tirets bas. Changer cette option répartit à nouveau le texte sous les notes : si des syllabes se retrouvent ainsi sur d’autres notes, « Appliquer » les écrit ; « Recharger depuis l’encodage » affiche les paroles telles que l’option les lit. Les syllabes que l’encodage place sur des notes sous une liaison sont affichées dans le texte ; lorsque l’option est activée, « Appliquer » ramène les paroles à une syllabe par liaison.',
  },
  meiToolboxLyricsCountText: { text: 'Texte : {syllables} syllabes sur {notes} notes' },
  meiToolboxLyricsCountNotes: { text: 'encodage : {notes} notes pouvant porter une syllabe' },
  meiToolboxLyricsInSync: { text: 'synchronisé avec l’encodage' },
  meiToolboxLyricsNotApplied: { text: '{n} modifications non appliquées' },
  meiToolboxLyricsNotAppliedOne: { text: '1 modification non appliquée' },
  meiToolboxLyricsNotWritten: { text: 'pas encore dans l’encodage : définissez une note de départ, puis appliquez' },
  meiToolboxLyricsTabDirty: {
    text: 'Le texte de cet onglet comporte des modifications qui ne sont pas appliquées à l’encodage.',
  },
  meiToolboxLyricsApplyButton: {
    text: 'Appliquer',
    description:
      'Écrit le texte sur les notes, à partir de la note de départ, en une seule étape annulable. Le texte vaut pour tout son passage : les notes qu’il laisse sans syllabe perdent la leur.',
  },
  meiToolboxLyricsReload: {
    text: 'Recharger depuis l’encodage',
    description:
      'Abandonne les modifications du champ de texte et affiche les paroles telles qu’elles figurent dans l’encodage.',
  },
  meiToolboxLyricsHyphenate: {
    text: 'Diviser en syllabes',
    description:
      'Place des traits d’union entre les syllabes des mots, selon les règles de césure de la langue choisie : dans le texte sélectionné, ou dans tout le texte. Les mots qui ont déjà un trait d’union restent tels quels, si bien qu’un second passage conserve vos corrections. Seul le texte change ; « Appliquer » l’écrit sur les notes. Vérifiez le résultat : les règles sont faites pour le texte imprimé et manquent de temps en temps une syllabe.',
  },
  meiToolboxLyricsLanguage: {
    labels: ['Langue…', 'Détecter la langue', 'Anglais', 'Français', 'Allemand', 'Italien', 'Latin'],
  },
  meiToolboxLyricsLanguageInfo: {
    text: 'La langue dont les règles de césure divisent les mots. Elle est tirée de xml:lang là où l’encodage l’indique sur les paroles ; sinon, c’est la langue choisie en dernier. « Détecter la langue » reconnaît la langue aux petits mots du texte et a besoin pour cela d’une ligne ou deux ; si elle n’en trouve aucune, ou pas la bonne, choisissez la langue vous-même.',
  },
  meiToolboxLyricsLanguageDetected: { text: 'Détectée : {language}' },
  meiToolboxLyricsHyphenated: { text: '{n} mots divisés' },
  meiToolboxLyricsHyphenatedOne: { text: '1 mot divisé' },
  meiToolboxLyricsHyphenatedNone: { text: 'aucun mot divisé' },
  meiToolboxLyricsHyphenatedKept: { text: 'déjà divisés : {n}' },
  meiToolboxLyricsHyphenateFailed: {
    text: 'Les règles de césure pour la langue « {language} » n’ont pas pu être chargées.',
  },
  meiToolboxLyricsApplied: { text: 'appliquées' },
  meiToolboxLyricsUnderneath: {
    text: 'Les paroles de l’encodage ont changé depuis la modification du champ de texte ; « Appliquer » les écraserait comme indiqué dans la liste.',
  },
  meiToolboxLyricsReadProtected: {
    text: 'Syllabes écrites entre accolades : {n}. Elles contiennent du balisage ou une élision, ne peuvent pas être modifiées ici et doivent rester sur leurs notes.',
  },
  meiToolboxLyricsNothing: {
    text: 'Les paroles ci-dessus correspondent actuellement à celles de l’encodage. Si vous les modifiez, les effets sur l’encodage seront listés ici.',
  },
  meiToolboxLyricsMore: { text: '… et {n} de plus' },
  meiToolboxLyricsSummary: { text: '{syllables} syllabes' },
  meiToolboxLyricsUnchanged: { text: '{n} inchangées' },
  meiToolboxLyricsAdded: { text: '{n} nouvelles' },
  meiToolboxLyricsChanged: { text: '{n} modifiées' },
  meiToolboxLyricsRemoved: { text: '{n} supprimées' },
  meiToolboxLyricsExtenders: { text: 'lignes d’extension : {added} ajoutées, {dropped} supprimées' },
  meiToolboxLyricsProblemsTest: { text: '{n} problèmes : « Appliquer » n’écrirait rien' },
  meiToolboxLyricsProblems: { text: '{n} problèmes : rien n’a été écrit' },
  meiToolboxLyricsLeftOver: { text: '{n} syllabes sans note' },
  meiToolboxLyricsDropped: { text: '{n} syllabes écartées faute de notes' },
  meiToolboxLyricsSurplus: { text: '{n} syllabes sans note, qui seraient écartées : {text}' },
  meiToolboxLyricsSurplusDropped: { text: '{n} syllabes écartées faute de notes : {text}' },
  meiToolboxLyricsProtected: {
    text: 'porte {syllable}, non modifiable ici ; le texte doit conserver cette syllabe, entre accolades, sur cette note.',
  },
  meiToolboxLyricsMisplaced: {
    text: '{syllable} n’est pas ce que porte cette note ; une syllabe entre accolades ne peut être ni modifiée ni déplacée ici.',
  },
  meiToolboxLyricsNoId: {
    text: 'n’a pas d’xml:id, on ne peut donc rien y écrire ; ajoutez d’abord des xml:id dans l’onglet Ids.',
  },
  meiToolboxLyricsUnderSlur: {
    text: 'Notes sous une liaison qui portent une syllabe : {n}. Lorsque « Une syllabe par liaison » est activée, « Appliquer » répartit à nouveau les paroles, à raison d’une syllabe par liaison ; désactivez l’option pour les laisser où elles sont.',
  },
  meiToolboxLyricsUnderSlurNote: { text: 'sous une liaison' },
  meiToolboxLyricsSlurSwitchedOff: {
    text: '« Une syllabe par liaison » est désactivée pour cet encodage, car il comporte des syllabes sur des notes sous des liaisons ({n}). Activez l’option pour répartir à nouveau les paroles, à raison d’une syllabe par liaison.',
  },
  meiToolboxLyricsSlursNotRead: {
    text: 'Liaisons sans note de début et de fin (@startid, @endid), non lues comme mélismes : {n}.',
  },

  codeCheckerFixShown: { text: 'Corriger les {n} affichés' },
  codeCheckerIgnoreShown: { text: 'Ignorer les {n} affichés' },
  convertGroupAccid: { text: 'Altérations écrites (@accid)' },
  convertGroupAccidGes: { text: 'Altérations sonores (@accid.ges)' },
  convertGroupArtic: { text: 'Articulations (@artic, @artic.ges)' },
  convertGroupSyl: { text: 'Paroles (@syl)' },
  convertGroupFermata: { text: 'Points d\'orgue (@fermata)' },
  convertGroupTie: { text: 'Liaisons de prolongation (@tie)' },
  convertGroupSlur: { text: 'Liaisons (@slur)' },
  convertGroupGliss: { text: 'Glissandos (@gliss)' },
  convertGroupDefinitions: { text: 'Clé, armure, mesure, mensuration (staffDef, scoreDef)' },
  convertGroupLabels: { text: 'Symboles de groupe et étiquettes (staffGrp, staffDef)' },
  convertAttributesToElementsTestSummary: { text: 'Les attributs seraient convertis en {list}.' },
  convertElementsToAttributesSummary: { text: 'Éléments convertis en attributs : {list}.' },
  convertElementsToAttributesTestSummary: { text: 'Les éléments seraient convertis en attributs : {list}.' },
  convertElementsToAttributesProblems: { text: '{count} éléments n\'ont pas pu être convertis.' },
  convertElementsToAttributesNone: { text: 'Aucun élément convertible en attribut trouvé.' },
  elementsToAttributesConfirmation: { text: '<b>Éléments → attributs</b>\n\nAttention : cette opération peut rompre des liens externes.\n\n{count} des éléments à convertir ont un xml:id, qui est supprimé avec l\'élément. Les éléments référencés dans ce fichier ne sont pas convertis.\n\nLes liens provenant d\'autres fichiers, les annotations enregistrées hors de ce fichier, les outils de fac-similé ou les URL qui pointent vers ces xml:id ne fonctionneront plus.' },
  elementsToAttributesProceed: { text: 'Convertir' },
  elementsToAttributesCancel: { text: 'Annuler' },
  convertScopeAll: { text: 'Portée : tout l\'encodage (sélectionnez du texte dans l\'éditeur pour restreindre la conversion)' },
  convertScopeSelection: { text: 'Portée : sélection, lignes {from}–{to}' },
  convertSelectionSuffix: { text: 'sélection' },
  renumberMeasuresStartNumber: {
    text: 'Numéro de départ',
    description:
      'Numéro de la première mesure complète ; toutes les mesures suivantes sont numérotées à partir de lui. Une première mesure incomplète (@metcon="false", p. ex. une anacrouse) reçoit un numéro de moins : avec le numéro de départ 1, elle reçoit donc 0 (sauf si ‘Continuer à travers les mesures incomplètes’ est activé).',
  },
  renumberMeasuresRestartAtMdiv: {
    text: 'Recommencer à chaque mdiv',
    description:
      'Recommence la numérotation à partir du numéro de départ à chaque mdiv (mouvement), au lieu de poursuivre le décompte sur tout l’encodage.',
  },
  renumberMeasuresUnchanged: { text: 'inchangé' },
  renumberMeasuresSummary: { text: '{total} mesures, {changed} renumérotées.' },
  renumberMeasuresSummaryTest: { text: '{total} mesures, {changed} seraient renumérotées.' },
  renumberMeasuresNoMeasures: { text: 'Aucune mesure trouvée.' },
  addIdsText: { text: 'Ajouter des identifiants à MEI' },
  removeIdsText: { text: 'Supprimer les identifiants de MEI' },
  changeIdsText: {
    text: 'Modifier les identifiants dans MEI (rompt les liens externes)',
    description:
      'Attribue un nouvel xml:id à chaque élément (ou aux éléments sélectionnés). Les références dans ce fichier sont mises à jour, mais les liens provenant d’autres fichiers, d’annotations, d’outils de fac-similé ou d’URL qui pointent vers les anciens xml:id ne fonctionneront plus.',
  },
  changeIdsConfirmation: {
    text: '<b>Modifier les identifiants dans MEI</b>\n\nAttention : cette opération rompt les liens externes.\n\n{changed} xml:id seront modifiés et {added} nouveaux xml:id ajoutés ; {references} références dans ce fichier seront mises à jour.\n\nLes liens provenant d’autres fichiers, d’annotations, d’outils de fac-similé ou d’URL qui pointent vers les anciens xml:id ne fonctionneront plus.',
  },
  changeIdsProceed: { text: 'Modifier les identifiants' },
  changeIdsCancel: { text: 'Annuler' },
  reRenderMeiVerovio: { text: 'Rendu à nouveau via Verovio' },
  addFacsimile: { text: 'Ajouter un élément de fac-similé' },
  ingestFacsimileText: { text: 'Ingestion de fac-similé' },
  ingestFacsimileTitle: { text: 'Ingestion du fac-similé' },
  ingestFacsimileProgress: { text: '{file} : {done} zones sur {total} traitées.' },
  ingestFacsimileDoneTitle: { text: 'Fac-similé ingéré' },
  ingestFacsimileStoppedTitle: { text: 'Ingestion du fac-similé arrêtée' },
  ingestFacsimileSummary: {
    text: 'Fac-similé de {file} avec {surfaces} surfaces et {zones} zones inséré avant body ; attributs @facs ajoutés à {added} éléments.',
  },
  ingestFacsimileStopped: {
    text: "Arrêté après {done} zones sur {total}. Les modifications effectuées jusqu'ici peuvent être annulées en une seule étape.",
  },
  ingestFacsimileProblems: { text: '{count} problèmes rencontrés :' },
  ingestFacsimileNotFound: { text: '{type} avec n="{n}" introuvable.' },
  ingestFacsimileNotUnique: { text: '{type} avec n="{n}" non unique.' },
  ingestFacsimileNoId: { text: '{type} avec n="{n}" sans xml:id, @facs non ajouté.' },
  ingestFacsimileNotInEditor: { text: '{type} avec n="{n}" introuvable dans l\'éditeur, @facs non ajouté.' },
  ingestFacsimileNoFacsimile: {
    text: "Échec de l'ingestion du fac-similé : aucun élément facsimile trouvé dans {file}.",
  },
  ingestFacsimileNoBody: { text: "Échec de l'ingestion du fac-similé : aucun élément body trouvé dans l'encodage." },
  ingestFacsimileNoBodyInEditor: { text: "Aucun élément body trouvé dans l'éditeur, élément facsimile non inséré." },

  // INSERT MENU ITEM  ELEMENT DE MENU INSERTION
  insertMenuTitle: { text: 'Insérer' },
  addNoteText: { text: 'Ajouter une note' },
  convertNoteToRestText: { text: 'Note(s) <=> silence(s)' },
  toggleChordText: { text: 'Note(s) <=> accord' },
  addDoubleSharpText: { html: 'Double dièse &#119082;' },
  addSharpText: { html: 'Dièse &#9839;' },
  addNaturalText: { html: 'Bécarre &#9838;' },
  addFlatText: { html: 'Bémol &#9837;' },
  addDoubleFlatText: { html: 'Double bémol &#119083;' },
  addTempoText: { text: 'Tempo' },
  addDirectiveText: { text: 'Directive' },
  addDynamicsText: { text: 'Dynamique' },
  addLyricsText: { text: 'Paroles' },
  addSlurText: { text: 'Liaison' },
  addTieText: { text: 'Liaison de prolongation' },
  addCrescendoHairpinText: { text: 'Crescendo' },
  addDiminuendoHairpinText: { text: 'Diminuendo' },
  addBeamText: { text: 'Ligature' },
  addBeamSpanText: { text: 'Ligature étendue' },
  addArpeggioText: { text: 'Arpège' },
  addFermataText: { text: "Point d'orgue" },
  addGlissandoText: { text: 'Glissando' },
  addPedalDownText: { text: 'Pédale enfoncée' },
  addPedalUpText: { text: 'Pédale relevée' },
  addTrillText: { text: 'Trille' },
  addTurnText: { text: 'Gruppetto' },
  addTurnLowerText: { text: 'Gruppetto inversé' },
  addMordentText: { text: 'Mordant' },
  addMordentUpperText: { text: 'Mordant supérieur' },
  addOctave8AboveText: { text: 'Octave (8va au-dessus)' },
  addOctave15AboveText: { text: 'Octave (15ma au-dessus)' },
  addOctave8BelowText: { text: 'Octave (8va en-dessous)' },
  addOctave15BelowText: { text: 'Octave (15ma en-dessous)' },
  addGClefChangeBeforeText: { text: 'Changement de clef de sol avant' },
  addGClefChangeAfterText: { text: 'Changement de clef de sol après' },
  addFClefChangeBeforeText: { text: 'Changement de clef de fa avant' },
  addFClefChangeAfterText: { text: 'Changement de clef de fa après' },
  addCClefChangeBeforeText: { text: 'Changement de clef de do avant' },
  addCClefChangeAfterText: { text: 'Changement de clef de do après' },
  toggleStaccText: { text: 'Staccato' },
  toggleAccentText: { text: 'Accent' },
  toggleTenutoText: { text: 'Tenuto' },
  toggleMarcatoText: { text: 'Marcato' },
  toggleStaccissText: { text: 'Staccatissimo' },
  toggleSpiccText: { text: 'Spiccato' },

  // HELP MENU ITEM / ÉLÉMENT DE MENU D'AIDE
  helpMenuTitle: { text: 'Aide' },
  goToHelpPageText: { text: "Pages d'aide de mei-friend" },
  goToCheatSheet: { text: 'Antisèche de mei-friend' },
  showChangelog: { text: 'Journal des modifications de mei-friend' },
  goToGuidelines: { text: 'Lignes directrices MEI' },
  consultGuidelinesForElementText: { text: "Lignes directrices pour l'élément actuel" },
  provideFeedback: { text: 'Fournir des commentaires' },
  resetDefault: { text: 'Réinitialiser par défaut' },

  // panel icons / icônes du panneau
  showMidiPlaybackControlBarButton: { description: 'Basculer la barre de contrôle de lecture MIDI' },
  showFacsimileButton: { description: 'Basculer le panneau de fac-similé' },
  showAnnotationsButton: { description: "Afficher/Masquer le panneau d'annotations" },
  showSettingsButton: { description: 'Afficher le panneau des paramètres' },

  // Footer texts / Textes du pied de page
  leftFooter: {
    html:
      'Hébergé par <a href="https://iwk.mdw.ac.at" target="_blank">IWK</a> ' +
      'à <a href="https://mdw.ac.at" target="_blank">mdw</a>, avec ' +
      heart +
      ' de Vienne. ' +
      '<a href="https://iwk.mdw.ac.at/impressum" target="_blank">Mentions légales</a>.',
  },
  loadingVerovio: { text: 'Chargement de Verovio' },
  verovioLoaded: { text: 'chargé' },
  convertedToPdf: { text: 'converti en PDF' },
  statusBarCompute: { text: 'Calculer' },
  notationStaleXmlInvalid: { text: 'Rendu suspendu – en attente de XML valide' },
  notationErrorBadgeLabel: { text: 'Erreur Verovio :' },
  notationErrorBadgeLabelPlural: { text: 'Erreurs Verovio :' },
  notationWarningBadgeLabel: { text: 'Avertissement Verovio :' },
  notationWarningBadgeLabelPlural: { text: 'Avertissements Verovio :' },
  notationBadgeClickToExpand: { text: 'cliquer pour développer' },
  notationBadgeClickToContract: { text: 'cliquer pour réduire' },
  middleFooterPage: { text: 'page' },
  middleFooterOf: { text: 'sur' },
  middleFooterLoaded: { text: 'chargées' },

  // control menu / Menu de contrôle
  verovioIcon: {
    description: `Activité de travail de mei-friend : 
  la rotation dans le sens horaire indique l'activité de Verovio, 
  la rotation dans le sens antihoraire indique l'activité du travailleur`,
  },
  decreaseScaleButton: { description: 'Réduire la notation' },
  verovioZoom: { description: 'Modifier la taille de la notation' },
  increaseScaleButton: { description: 'Augmenter la notation' },
  pagination1: { html: 'Page ' },
  pagination3: { html: ' sur' },
  sectionSelect: { description: "Naviguer dans la structure d'encodage des sections/fins" },
  firstPageButton: { description: 'Aller à la première page' },
  previousPageButton: { description: 'Aller à la page précédente' },
  paginationLabel: {
    description: 'Navigation de la page : cliquez pour entrer manuellement le numéro de page à afficher',
  },
  nextPageButton: { description: 'Aller à la page suivante' },
  lastPageButton: { description: 'Aller à la dernière page' },
  flipCheckbox: { description: "Tourner automatiquement la page vers la position du curseur d'encodage" },
  flipButton: { description: "Tourner manuellement la page vers la position du curseur d'encodage" },
  breaksSelect: { description: 'Définir le comportement des sauts de système/page de la notation' },
  breaksSelectNone: { text: 'Aucun' },
  breaksSelectAuto: { text: 'Automatique' },
  breaksSelectMeasure: { text: 'Mesure' },
  breaksSelectLine: { text: 'Système' },
  breaksSelectEncoded: { text: 'Système et page' },
  breaksSelectSmart: { text: 'Intelligent' },
  choiceSelect: { description: 'Choisissez le contenu affiché pour les éléments de choix' },
  choiceDefault: { text: '(choix par défaut)' },
  noChoice: { text: '(aucun choix disponible)' },
  updateControlsLabel: {
    text: 'Mise à jour',
    description: "Comportement de mise à jour des contrôles de la notation après les modifications de l'encodage",
  },
  liveUpdateCheckbox: {
    description: "Mettre automatiquement à jour la notation après les modifications de l'encodage",
  },
  codeManualUpdateButton: { description: 'Mettre manuellement à jour la notation' },
  engravingFontSelect: { description: 'Sélectionnez la police de gravure' },
  textFontSelect: { description: 'Sélectionnez la police de texte' },
  backwardsButton: { description: 'Naviguer vers la gauche dans la notation' },
  forwardsButton: { description: 'Naviguer vers la droite dans la notation' },
  upwardsButton: { description: 'Naviguer vers le haut dans la notation' },
  downwardsButton: { description: 'Naviguer vers le bas dans la notation' },
  speedLabel: {
    text: 'Mode de vitesse',
    description:
      'En mode de vitesse, seule la page actuelle est envoyée à Verovio pour réduire le temps de rendu avec des fichiers volumineux',
  },

  // PDF/print preview panel / Panneau d'aperçu PDF/impression
  pdfSaveButton: { text: 'Enregistrer en PDF', description: 'Enregistrer en tant que PDF' },
  pdfCloseButton: { description: "Fermer l'aperçu d'impression" },
  pagesLegendLabel: { text: 'Plage de pages', singlePage: 'page', multiplePages: 'pages' },
  selectAllPagesLabel: { text: 'Tout' },
  selectCurrentPageLabel: { text: 'Page actuelle' },
  selectFromLabel: { text: 'de :' },
  selectToLabel: { text: 'à :' },
  selectPageRangeLabel: { text: 'Plage de pages :' },
  pdfPreviewSpeedModeWarning: {
    text:
      'Seule la page actuelle est rendue en PDF, car le mode de vitesse est activé. ' +
      'Décochez le mode de vitesse pour sélectionner toutes les pages.',
  },
  pdfPreviewNormalModeTitle: { text: 'Sélectionnez la plage de pages à enregistrer en PDF.' },

  // facsimile panel / Panneau de fac-similé
  facsimileIcon: { description: 'Panneau de fac-similé' },
  facsimileDecreaseZoomButton: { description: "Réduire l'image de notation" },
  facsimileZoom: { description: "Ajuster la taille de l'image de notation" },
  facsimileIncreaseZoomButton: { description: "Agrandir l'image de notation" },
  facsimileFullPageLabel: { text: 'Page complète', description: "Afficher la page complète de l'image de fac-similé" },
  facsimileFullPageCheckbox: { description: "Afficher la page complète de l'image de fac-similé" },
  facsimileShowZonesLabel: { text: 'Afficher les zones', description: 'Afficher les zones de la fac-similé' },
  facsimileShowZonesCheckbox: { description: 'Afficher les zones de la fac-similé' },
  facsimileEditZonesCheckbox: { description: 'Modifier les zones de la fac-similé' },
  facsimileEditZonesLabel: { text: 'Modifier les zones', description: 'Modifier les zones de la fac-similé' },
  facsimileCloseButton: { description: 'Fermer le panneau de fac-similé' },
  facsimileDefaultWarning: { text: 'Aucun contenu de fac-similé à afficher.' },
  facsimileNoSurfaceWarning: {
    text: 'Aucun élément de surface trouvé pour cette page. (Un élément pb initial pourrait être manquant.)',
  },
  facsimileNoZonesFullPageWarning: { text: 'Fac-similé sans zones uniquement visible en mode page entière.' },
  facsimileImgeNotLoadedWarning: { text: "Impossible de charger l'image." },

  // drag'n'drop
  dragOverlayText: { text: "Faites glisser votre fichier d'entrée ici." },

  // public repertoire / répertoire public
  openUrlHeading: { text: 'Ouvrir une encodage hébergée sur le Web via une URL' },
  openUrlInstructions: {
    text: "Veuillez choisir dans le répertoire public ou entrer l'URL d'un encodage musical hébergé sur le Web, ci-dessous. Remarque: Le serveur hôte doit prendre en charge le partage de ressources entre origines différentes (CORS).",
  },
  publicRepertoireSummary: { text: 'Répertoire public' },
  sampleEncodingsComposerLabel: { text: 'Compositeur :' },
  sampleEncodingsEncodingLabel: { text: 'Encodage :' },
  sampleEncodingsOptionLabel: { text: 'Choisissez un encodage...' },
  openUrlButton: { text: "Ouvrir l'URL" },
  openUrlCancel: { text: 'Annuler' },
  proposePublicRepertoire: {
    html:
      "Nous accueillons les propositions d'ajout au " +
      '<a href="https://github.com/mei-friend/mei-friend/issues/new?template=public_repertoire.md" target="_blank" >' +
      'répertoire public' +
      '</a>.',
  },
  openUrlChooseEncodingText: { text: 'Choisissez un encodage...' },
  openUrlChooseComposerText: { text: 'Choisissez un compositeur...' },
  openUrlOpenEncodingByUrlText: { text: 'Ouvrir une encodage hébergée sur le Web via une URL' },

  // Modal GitHub actions
  githubActionsHeadingText: { text: 'Demander le flux de travail GitHub :' },
  githubActionStatusMsgWaiting: { text: 'Veuillez patienter pendant que GitHub traite votre flux de travail...' },
  githubActionStatusMsgFailure: { text: "Impossible d'exécuter le flux de travail - Statut GitHub" },
  githubActionsRunCompletedMsg: { text: 'Exécution du flux de travail terminée :' },
  githubActionsRunFailedMsg: { text: "Impossible de terminer l'exécution du flux de travail :" },
  githubActionsGitHubStatusLink: { text: 'Statut GitHub' },
  githubActionsRunButton: { text: 'Exécuter le flux de travail' },
  githubActionsSupplyWorkpackageDefinition: { text: 'Fournir la définition du lot de travail' },
  githubActionsRequiresWorkpackageDefinition: {
    text: "Cette GitHub Action nécessite une définition de lot de travail. Veuillez en fournir une (URL d'un objet JSON de définition) dans les paramètres mei-friend.",
  },
  githubActionsRunButtonReload: { text: 'Recharger le fichier MEI' },
  githubActionsCancelButton: { text: 'Annuler' },
  githubActionsInputSetterFilepath: { text: "Copier le chemin du fichier actuel dans l'entrée" },
  githubActionsInputSetterSelection: { text: "Copier la sélection MEI actuelle dans l'entrée" },
  githubActionsNoSummaryProvided: {
    text: 'Aucun résumé fourni. Veuillez consulter le lien de statut GitHub ci-dessus pour plus de détails.',
  },
  githubActionsWaitingOpenLink: { text: 'Suivre le statut du workflow sur GitHub' },
  githubActionsDisabledTooltip: {
    text: 'Ouvrez un encodage de ce dépôt pour exécuter des workflows GitHub Actions.',
  },
  githubActionsDisabledDirtyTooltip: {
    text: 'Validez vos modifications locales pour exécuter des workflows GitHub Actions.',
  },
  githubActionsWorkpackageConfigInvalidResponse: {
    text: "Le fichier de configuration JSON que vous avez spécifié n'est pas conforme au schéma attendu. Veuillez consulter la documentation pour plus de détails.",
  },
  titleGithubActions: {
    text: 'Utiliser GitHub Actions',
    description: "Travailler avec GitHub Actions lorsqu'elles sont disponibles dans un dépôt",
  },
  enableGithubActions: {
    text: 'Afficher les GitHub Actions disponibles',
    description: 'Lister les GitHub Actions disponibles lors de la navigation dans le dépôt depuis le menu GitHub',
  },
  supplyWorkpackageGithubActionsConfiguration: {
    text: 'Définition du lot de travail',
    description: 'Utiliser un fichier de définition de lot de travail GitHub Actions',
  },

  // fork modals / fenêtres modales de fork
  forkRepoGithubText: { text: 'Créer une copie du dépôt Github' },
  forkRepoGithubExplanation: {
    text: 'Le lien que vous avez suivi ' + "créera une copie du dépôt GitHub suivant pour l'édition dans mei-friend :",
  },
  forkRepoGithubConfirm: { text: 'Est-ce correct ?' },
  forkRepositoryInstructions: {
    text: "Veuillez choisir dans le répertoire public ou entrer le nom GitHub (utilisateur ou organisation) et le nom du dépôt d'un dépôt hébergé sur GitHub, ci-dessous. Votre dépôt forké sera disponible dans le menu Github.",
  },
  forkRepositoryGithubText: { text: 'Créer une copie du dépôt Github' },
  forkRepertoireSummary: { text: 'Répertoire public' },
  forkRepertoireComposerLabel: { text: 'Compositeur : ' },
  forkRepertoireOrganizationLabel: { text: 'Organisation : ' },
  forkRepertoireOrganizationOption: { text: 'Choisir une organisation GitHub...' },
  forkRepertoireRepositoryLabel: { text: 'Dépôt : ' },
  forkRepertoireRepositoryOption: { text: 'Choisir un encodage...' },
  forkRepositoryInputName: { placeholder: "Nom d'utilisateur ou d'organisation Github" },
  forkRepositoryInputRepoOption: { text: 'Choisir un dépôt' },
  forkRepositoryToSelectorText: { text: 'Fork vers : ' },
  forkRepositoryButton: { text: 'Forker le dépôt' },
  forkRepositoryCancel: { text: 'Annuler' },
  forkProposePublicRepertoire: {
    html:
      'Nous acceptons les propositions pour des ' +
      '<a target="_blank" href="https://github.com/mei-friend/mei-friend/issues/new?template=public_repertoire.md">' +
      'ajouts au répertoire public' +
      '</a>.',
  },

  // CodeMirror editor
  selectTagNameForEnclosure: { text: "Entourer du nom de l'élément" },
  selectTagNameForEnclosureOkButton: { value: 'OK' },
  selectTagNameForEnclosureCancelButton: { value: 'Annuller' },

  // restore Solid session overlay
  solidExplanation: {
    description:
      'Solid est une plateforme décentralisée pour les données liées sociales. Connectez-vous à Solid pour créer des annotations stand-off en utilisant des données liées (RDF).',
  },
  solidProvider: { description: "Veuillez choisir un fournisseur d'identité Solid (IdP) ou spécifier le vôtre." },
  solidLoginBtn: { text: 'Se connecter' },

  solidOverlayCancel: {
    html: 'Restauration de la session Solid - appuyez sur <span>Esc</span> ou cliquez ici pour annuler.',
  },
  solidWelcomeMsg: { text: 'Bienvenue, ' },
  solidLogout: { text: 'Déconnectez-vous' },
  solidLoggedOutWarning: {
    html: `Vous vous êtes déconnecté de l'intégration Solid de mei-friend, mais votre navigateur est toujours connecté à Solid !
      <a id="solidIdPLogoutLink" target="_blank">Cliquez ici pour vous déconnecter de Solid</a>.`,
  },

  // annotation panel / panneau d'annotation
  annotationCloseButtonText: { text: "Fermer le panneau d'annotations" },
  hideAnnotationPanelButton: { description: "Fermer le panneau d'annotations" },
  closeAnnotationPanelButton: { description: "Fermer le panneau d'annotations" },
  markupToolsButton: { description: 'Outils de mise en forme' },
  annotationToolsButton: { description: "Outils d'annotation" },
  annotationListButton: { description: 'Liste des annotations' },
  writeAnnotStandoffText: { text: 'Annotation Web' },
  annotationToolDomainSelectorLegend: { text: "Choisir le stockage de l'annotation" },
  annotationToolTargetTypeSelectorLegend: {
    text: 'Type de cible',
    description: "Choisir un type de cible pour l'annotation",
  },
  annotationToolTargetTypeElements: {
    description: 'Annoter les éléments MEI sélectionnés au moyen de @plist.',
  },
  annotationToolTargetTypeElementsLabel: {
    text: "Énumération d'éléments",
    description: 'Annoter les éléments MEI sélectionnés au moyen de @plist.',
  },
  annotationToolTargetTypeRange: {
    description: "Annoter l'étendue des éléments MEI sélectionnés au moyen de @startid et @endid",
  },
  annotationToolTargetTypeRangeLabel: {
    text: "Étendue d'éléments",
    description: "Annoter l'étendue des éléments MEI sélectionnés au moyen de @startid et @endid",
  },
  annotationToolTargetTypeInterval: {
    description:
      "Annoter l'intervalle de temps correspondant aux éléments MEI sélectionnés au moyen de @tstamp et @tstamp2",
  },
  annotationToolTargetTypeIntervalLabel: {
    text: 'Étendue métrique',
    description:
      "Annoter l'intervalle de temps correspondant aux éléments MEI sélectionnés au moyen de @tstamp et @tstamp2",
  },
  insertInlineAnnotationLegend: { text: 'Insérer une annotation' },
  insertStandoffAnnotationLegend: { text: 'Insérer une annotation distante' },
  annotationToolsIdentifyTitle: { text: 'Identifier' },
  annotationToolsIdentifySpan: { text: 'Identifier un objet musical' },
  annotationToolsHighlightTitle: { text: 'Surligner' },
  annotationToolsHighlightSpan: { text: 'Surligner' },
  annotationToolsDescribeTitle: { text: 'Décrire' },
  annotationToolsDescribeSpan: { text: 'Décrire' },
  annotationToolsLinkTitle: { text: 'Lien' },
  annotationToolsLinkSpan: { text: 'Lien' },
  listAnnotations: { text: 'Aucune annotation présente.' },
  addWebAnnotation: { text: 'Charger les annotation(s) web' },
  loadWebAnnotationMessage: { text: "Entrez l'URL de l'annotation web ou du conteneur d'annotations web" },
  loadWebAnnotationMessage1: { text: "Impossible de charger l'URL fournie" },
  loadWebAnnotationMessage2: { text: 'veuillez réessayer' },
  noAnnotationsToDisplay: { text: 'Aucune annotation à afficher' },
  flipPageToAnnotationText: { description: 'Aller à cette annotation' },
  describeMarkup: { description: 'Décrire ce balisage' },
  deleteMarkup: { description: 'Supprimer ce balisage' },
  deleteMarkupConfirmation: { text: 'Êtes-vous sûr(e) de vouloir supprimer ce balisage ?' },
  deleteAnnotation: { description: 'Supprimer cette annotation' },
  deleteAnnotationConfirmation: { text: 'Êtes-vous sûr de vouloir supprimer cette annotation ?' },
  makeStandOffAnnotation: {
    description: 'Statut stand-off (RDF)',
    descriptionSolid: 'Écrire sur Solid en RDF',
    descriptionToLocal: "Ouvrir l'annotation stand-off (RDF) dans un nouvel onglet",
  },
  makeInlineAnnotation: {
    description: 'Cliquez pour une annotation en ligne',
    descriptionCopy: "Copier l'xml:id de l'annotation dans le presse-papiers",
  },
  pageAbbreviation: { text: 'p.' },
  elementsPlural: { text: 'éléments' },
  askForLinkUrl: { text: 'Veuillez entrer une URL pour lier à' },
  drawLinkUrl: { text: 'Ouvrir dans un nouvel onglet' },
  askForDescription: { text: 'Veuillez entrer une description textuelle à appliquer' },
  maxNumberOfAnnotationAlert: {
    text1: `Le nombre d'éléments annotés dépasse le "Nombre maximum d'annotations" configurable`,
    text2: `De nouvelles annotations peuvent encore être générées et seront affichées si "Afficher les annotations" est activé.`,
  },
  annotationsOutsideScoreWarning: {
    text: "Désolé, il est actuellement impossible d'écrire des annotations placées à l'extérieur de la balise <score>",
  },
  rangedAnnotationInvalidSelection: {
    text1: "Impossible d'écrire l'annotation : au moins un élément de la sélection n'a pas de xml:id.",
    text2: 'Veuillez attribuer des identifiants via « Manipuler » -> « Ajouter des IDs au MEI », puis réessayez.',
  },
  annotationWithoutIdWarning: {
    text1: "Impossible d'écrire une annotation car le point d'ancrage MEI ne possède pas d'identifiant xml:",
    text2:
      'Veuillez assigner des identifiants en sélectionnant "Manipuler" -> "Re-render MEI (avec ids)" et réessayer.',
  },
  // MENU DE BALISAGE
  respSelect: {
    text: 'Sélectionner la responsabilité de la mise en forme',
    description: "Sélectionner l'ID de la responsabilité",
  },
  selectionSelect: {
    text: 'Sélection par défaut pour la balise',
    description:
      'Choisissez si la balise nouvellement créée doit englober les éléments sélectionnés, les articulations ou les accidentels',
    labels: ['Éléments sélectionnés', 'Articulation', 'Accidentel'],
    valuesDescriptions: [
      'Ajoute une balise aux éléments sélectionnés.',
      'Ajoute une balise aux articulations dans la sélection.',
      'Ajoute une balise aux accidentels dans la sélection.',
    ],
  },
  alternativeEncodingsGrp: {
    text: 'Encodages alternatifs',
    description: 'Éléments de balisage contenant plusieurs versions.',
  },
  addChoiceText: {
    text: '<choice>',
    description: 'Regroupe plusieurs encodages alternatifs pour le même point dans un texte.',
  },
  choiceSicCorr: {
    description: 'Place la sélection dans <sic> et ajoute <corr>.',
  },
  choiceCorrSic: {
    description: 'Place la sélection dans <corr> et ajoute <sic>.',
  },
  choiceOrigReg: {
    description: 'Place la sélection dans <orig> et ajoute <reg>.',
  },
  choiceRegOrig: {
    description: 'Place la sélection dans <reg> et ajoute <orig>.',
  },
  choiceContentTarget: {
    description: "D'abord, sélectionnez le contenu pour cet élément en survolant <choix>.",
  },
  addSubstText: {
    text: '<subst>',
    description:
      '(substitution) - Regroupe les éléments de transcription lorsque la combinaison doit être considérée comme une intervention unique dans le texte.',
  },
  substAddDel: {
    description: 'Place la sélection dans <add> et ajoute <del>.',
  },
  substDelAdd: {
    description: 'Place la sélection dans <del> et ajoute <add>.',
  },
  substContentTarget: {
    description: "D'abord, sélectionnez le contenu pour cet élément en survolant <subst>.",
  },
  editInterventionsGrp: {
    text: 'Interventions éditoriales',
    description: 'Éléments de balisage utilisés pour encoder les interventions éditoriales.',
  },
  addSuppliedText: {
    text: '<supplied>',
    description: "Contient du matériel fourni par le transcripteur ou l'éditeur pour n'importe quelle raison.",
  },
  addUnclearText: {
    text: '<unclear>',
    description:
      'Contient du matériel qui ne peut pas être transcrit avec certitude car il est illisible ou inaudible dans la source.',
  },
  addSicText: { text: '<sic>', description: 'Contient un matériel apparemment incorrect ou inexact.' },
  addCorrText: {
    text: '<corr>',
    description: "(correction) - Contient la forme correcte d'un passage apparemment erroné.",
  },
  addOrigText: {
    text: '<orig>',
    description:
      "(original) - Contient du matériel qui est marqué comme suivant l'original, plutôt que d'être normalisé ou corrigé.",
  },
  addRegText: {
    text: '<reg>',
    description: "(normalisation) - Contient du matériel qui a été normalisé ou régularisé d'une certaine manière.",
  },
  descMarkupGrp: {
    text: 'Balisage descriptif',
    description: 'Éléments de balisage utilisés pour encoder les interventions dans le matériel source.',
  },
  addAddText: { text: '<add>', description: '(ajout) - Marque une addition au texte.' },
  addDelText: {
    text: '<del>',
    description:
      '(suppression) - Contient des informations supprimées, marquées comme supprimées ou indiquées comme superflues ou erronées dans le texte de copie par un auteur, un scribe, un annotateur ou un correcteur.',
  },
  missingParentIdWarning: {
    text: "L'action n'est possible que si l'élément parent possède un xml:id. Veuillez d'abord ajouter des xml:ids au document.",
  },
  handleMissingParentIdAbort: {
    text: 'Annuler',
  },
  handleMissingParentIdProceed: {
    text: 'Ajouter des IDs au MEI',
  },

  // MIDI
  midiSpeedmodeIndicator: {
    text: 'Mode de vitesse',
    description:
      "Le mode de vitesse est actif ; seuls les fichiers MIDI pour la page en cours sont joués. Pour jouer l'ensemble de l'encodage, décochez cette case.",
  },
  midiExpansionSelectorTitle: {
    text: "Sélectionner l'élément d'expansion pour la lecture MIDI",
  },
  midiExpansionSelectorDisabledTitle: {
    text: 'Désactivé en mode de vitesse (seule la page en cours est rendue).',
  },
  noExpansionOption: {
    text: 'Aucune expansion',
  },
  closeMidiPlaybackControlBarButton: {
    description: 'Masquer la barre de contrôle de lecture MIDI',
  },
  // mei-friend SETTINGS MENU
  meiFriendSettingsHeader: {
    text: 'Paramètres mei-friend',
    description: 'Paramètres mei-friend',
  },
  mfReset: {
    text: 'Réinitialiser',
    description: 'Réinitialiser aux paramètres par défaut de mei-friend',
  },
  filterSettings: {
    placeholder: 'Filtrer les paramètres',
    description: 'Tapez ici pour filtrer les paramètres',
  },
  closeSettingsButton: {
    description: 'Fermer le panneau des paramètres',
  },
  hideSettingsButton: {
    description: 'Fermer le panneau des paramètres',
  },
  titleGeneral: {
    text: 'Général',
    description: 'Paramètres généraux de mei-friend',
  },
  selectToolkitVersion: {
    text: 'Version de Verovio',
    description:
      "Sélectionnez la version de la trousse d'outils Verovio " +
      '(* Le passage à des versions antérieures à 3.11.0 ' +
      'peut nécessiter un rafraîchissement en raison de problèmes de mémoire.)',
  },
  toggleSpeedMode: {
    text: 'Mode de vitesse',
    description:
      'Activer/désactiver le mode de vitesse Verovio. ' +
      'En mode de vitesse, seule la page en cours ' +
      'est envoyée à Verovio pour réduire le temps de rendu ' +
      'avec des fichiers volumineux',
  },
  selectIdStyle: {
    text: 'Style des xml:ids générés',
    description:
      'Style des xml:ids nouvellement générés (les xml:ids existants ne sont pas modifiés)' +
      'par exemple, Verovio original : "note-0000001318117900", ' +
      'base 36 Verovio : "nophl5o", ' +
      'style mei-friend : "note-ophl5o"',
  },
  addApplicationNote: {
    text: "Insérer une déclaration d'application",
    description:
      "Insérer une déclaration d'application dans la description " +
      "d'encodage dans l'en-tête MEI, identifiant " +
      "le nom de l'application, la version, la date de première " +
      'et de dernière édition',
  },
  selectLanguage: {
    text: 'Langue',
    description: "Sélectionnez la langue de l'interface mei-friend.",
  },

  // Drag select / Sélection par glisser-déposer
  dragSelection: {
    text: 'Sélection par glisser-déposer',
    description: 'Sélectionner des éléments dans la notation en faisant glisser la souris',
  },
  dragSelectNotes: {
    text: 'Sélectionner les notes',
    description: 'Sélectionner les notes',
  },
  dragSelectRests: {
    text: 'Sélectionner les silences',
    description: 'Sélectionner les silences et les répétitions (rest, mRest, beatRpt, halfmRpt, mRpt)',
  },
  dragSelectControlElements: {
    text: 'Sélectionner les éléments de placement',
    description:
      "Sélectionner les éléments de placement (c'est-à-dire ceux avec un attribut @placement : " +
      att.attPlacement.join(', ') +
      ')',
  },
  dragSelectSlurs: {
    text: 'Sélectionner les liaisons',
    description:
      "Sélectionner les liaisons (c'est-à-dire les éléments avec un attribut @curvature : " +
      att.attCurvature.join(', ') +
      ')',
  },
  dragSelectMeasures: {
    text: 'Sélectionner les mesures',
    description: 'Sélectionner les mesures',
  },

  // Control menu// Menu de contrôle
  controlMenuSettings: {
    text: 'Barre de contrôle de notation',
    description: 'Définir les éléments à afficher dans le menu de contrôle au-dessus de la notation',
  },
  controlMenuFlipToPageControls: {
    text: 'Afficher les contrôles de changement de page',
    description: 'Afficher les contrôles de changement de page dans le menu de contrôle de notation',
  },
  controlMenuUpdateNotation: {
    text: 'Afficher les contrôles de mise à jour de notation',
    description:
      'Afficher les contrôles de comportement de mise à jour de notation dans le menu de contrôle de notation',
  },
  controlMenuFontSelector: {
    text: 'Afficher le sélecteur de police de notation',
    description: 'Afficher le sélecteur de police de notation (SMuFL) dans le menu de contrôle de notation',
  },
  controlMenuNavigateArrows: {
    text: 'Afficher les flèches de navigation',
    description: 'Afficher les flèches de navigation de notation dans le menu de contrôle de notation',
  },
  controlMenuSpeedmodeCheckbox: {
    text: 'Afficher la case de mode rapide',
    description: 'Afficher la case de mode rapide dans le menu de contrôle de notation',
  },
  notationControlMenuOverflowIcon: {
    description: 'Afficher des boutons de contrôle supplémentaires',
  },

  facsimileControlMenuOverflowIcon: {
    description: 'Afficher des boutons de contrôle supplémentaires',
  },

  // MIDI Playback / Lecture MIDI
  titleMidiPlayback: {
    text: 'Lecture MIDI',
    description: 'Paramètres de lecture MIDI',
  },
  showMidiPlaybackContextualBubble: {
    text: 'Afficher le raccourci de lecture',
    description:
      'Fait apparaître un raccourci (bulle dans le coin inférieur gauche ; ' +
      'cliquez pour démarrer immédiatement la lecture) ' +
      'lorsque la barre de contrôle de lecture MIDI est fermée',
  },
  showMidiPlaybackControlBar: {
    text: 'Afficher la barre de contrôle de lecture MIDI',
    description: 'Afficher la barre de contrôle de lecture MIDI',
  },
  scrollFollowMidiPlayback: {
    text: 'Suivi de lecture MIDI par défilement',
    description: 'Fait défiler le panneau de notation pour suivre la lecture MIDI sur la page actuelle',
  },
  pageFollowMidiPlayback: {
    text: 'Suivi de lecture MIDI par page',
    description: 'Fait défiler automatiquement les pages pour suivre la lecture MIDI',
  },
  highlightCurrentlySoundingNotes: {
    text: 'Surligner les notes actuellement en train de sonner',
    description:
      'Surligner visuellement les notes actuellement en train de sonner dans le panneau de notation pendant la lecture MIDI',
  },
  selectMidiExpansion: {
    text: 'Extension de lecture',
    description: "Sélectionnez l'élément d'extension à utiliser pour la lecture MIDI",
  },

  // Transposition // Transposition
  transposeInterval: {
    text: 'Transposer par intervalle',
    description:
      "Transposer l'encodage par intervalle chromatique en utilisant les intervalles les plus courants (Verovio prend en charge le système base-40)",
    labels: [
      'Unisson parfait',
      'Unisson augmenté',
      'Seconde diminuée',
      'Seconde mineure',
      'Seconde majeure',
      'Seconde augmentée',
      'Tierce diminuée',
      'Tierce mineure',
      'Tierce majeure',
      'Tierce augmentée',
      'Quarte diminuée',
      'Quarte juste',
      'Quarte augmentée',
      'Quinte diminuée',
      'Quinte juste',
      'Quinte augmentée',
      'Sixte diminuée',
      'Sixte mineure',
      'Sixte majeure',
      'Sixte augmentée',
      'Septième diminuée',
      'Septième mineure',
      'Septième majeure',
      'Septième augmentée',
      'Octave diminuée',
      'Octave juste',
    ],
  },
  transposeKey: {
    text: 'Transposer vers la tonalité',
    description: 'Transposer vers la tonalité',
    labels: [
      'Ut dièse majeur / La dièse mineur',
      'Fa dièse majeur / Ré dièse mineur',
      'Si majeur / Sol dièse mineur',
      'Mi majeur / Ut dièse mineur',
      'La majeur / Fa dièse mineur',
      'Ré majeur / Si mineur',
      'Sol majeur / Mi mineur',
      'Ut majeur / La mineur',
      'Fa majeur / Ré mineur',
      'Si bémol majeur / Sol mineur',
      'Mi bémol majeur / Ut mineur',
      'La bémol majeur / Fa mineur',
      'Ré bémol majeur / Si bémol mineur',
      'Sol bémol majeur / Mi bémol mineur',
      'Ut bémol majeur / La bémol mineur',
    ],
  },
  transposeDirection: {
    text: 'Direction de transposition',
    description: 'Direction de transposition (vers le haut / vers le bas)',
    labels: ['Vers le haut', 'Vers le bas', 'Le plus proche'],
  },
  transposeButton: {
    text: 'Transposer',
    description: 'Applique la transposition à la notation ; l’encodage reste inchangé.',
  },

  // Renumber measures / Renommer les mesures
  renumberMeasureContinueAcrossIncompleteMeasures: {
    text: 'Continuer à travers les mesures incomplètes',
    description: "Continuer les numéros de mesure à travers les mesures incomplètes (@metcon = 'false')",
  },
  renumberMeasuresUseSuffixAtMeasures: {
    text: 'Suffixe pour les mesures incomplètes',
    description: 'Utiliser un suffixe numérique pour les mesures incomplètes (par exemple, 23-cont)',
    labels: ['aucun', '-cont'],
  },
  renumberMeasuresContinueAcrossEndings: {
    text: 'Continuer à travers les fins',
    description: 'Continuer les numéros de mesure à travers les fins',
  },
  renumberMeasuresUseSuffixAtEndings: {
    text: 'Suffixe pour les fins',
    description: 'Utiliser un suffixe numérique pour les fins (par exemple, 23-a)',
  },

  // Annotations
  titleAnnotations: {
    text: 'Annotations',
    description: "Paramètres d'annotation",
  },
  showAnnotations: {
    text: 'Afficher les annotations',
    description: 'Afficher les annotations dans la notation',
  },
  showAnnotationPanel: {
    text: "Afficher le panneau d'annotation",
    description: "Afficher le panneau d'annotation",
  },
  annotationDisplayLimit: {
    text: "Nombre maximal d'annotations",
    description: "Nombre maximal d'annotations à afficher (les grands nombres peuvent ralentir mei-friend)",
  },

  // Facsimile / Fac-similé
  titleFacsimilePanel: {
    text: 'Panneau de fac-similé',
    description: "Afficher les images de fac-similé de l'édition source, si disponibles",
  },
  showFacsimilePanel: {
    text: 'Afficher le panneau de fac-similé',
    description: "Afficher les images de la partition de l'édition source fournies dans l'élément fac-similé",
  },
  selectFacsimilePanelOrientation: {
    text: 'Position du panneau de fac-similé',
    description: 'Sélectionner la position du panneau de fac-similé par rapport à la notation',
    labels: ['gauche', 'droite', 'haut', 'bas'],
  },
  facsimileZoomInput: {
    text: "Zoom de l'image de fac-similé (%)",
    description: "Niveau de zoom de l'image de fac-similé (en pourcentage)",
  },
  showFacsimileFullPage: {
    text: 'Afficher la page complète',
    description: "Afficher l'image de fac-similé sur une page complète",
  },
  showFacsimileZones: {
    text: 'Afficher les zones de fac-similé',
    description: 'Afficher les zones de délimitation de fac-similé',
  },
  editFacsimileZones: {
    text: 'Modifier les zones de fac-similé',
    description: 'Modifier les zones de fac-similé (liera les zones de délimitation aux zones de fac-similé)',
  },
  showFacsimileTitles: {
    text: 'Afficher les titres de fac-similé',
    description: 'Afficher les titres de fac-similé au-dessus des images sources',
  },
  titleMeiToolbox: {
    text: 'Boîte à outils MEI',
    description: 'Vérifications et manipulations de l’encodage, dans un panneau à côté de l’éditeur',
  },
  showMeiToolbox: {
    text: 'Afficher la boîte à outils MEI',
    description: 'Afficher la boîte à outils MEI avec les onglets Vérifier, Convertir, Renuméroter, Ids, Fac-similé et Régénérer',
  },
  selectMeiToolboxOrientation: {
    text: 'Position de la boîte à outils MEI',
    description: 'Choisir la position de la boîte à outils MEI par rapport à l’éditeur',
    labels: ['gauche', 'droite', 'haut', 'bas'],
  },

  // Supplied element / Élément fourni
  titleSupplied: {
    text: 'Gérer le contenu éditorial',
    description: 'Contrôler la gestion de la mise en forme éditoriale',
  },
  showMarkup: {
    text: 'Afficher les éléments de mise en forme éditoriale',
    description: 'Surligner tous les éléments contenus dans les éléments de mise en forme éditoriale',
  },
  markupToPDF: {
    text: 'Afficher les éléments de mise en forme éditoriale dans le PDF',
    description: 'Afficher les éléments de mise en forme éditoriale dans le PDF généré',
  },
  alternativeVersionContent: {
    text: 'Contenu par défaut pour les encodages alternatifs',
    description:
      'Choisir si les encodages alternatifs nouvellement créés sont vides ou des copies de la lecture originale',
    labels: ['vide', 'copie'],
  },
  suppliedColor: {
    text: 'Sélectionner la couleur de mise en évidence <supplied>',
    description: 'Sélectionner la couleur de mise en évidence <supplied>',
  },
  unclearColor: {
    text: 'Sélectionner la couleur de mise en évidence <unclear>',
    description: 'Sélectionner la couleur de mise en évidence <unclear>',
  },
  sicColor: {
    text: 'Sélectionner la couleur de mise en évidence <sic>',
    description: 'Sélectionner la couleur de mise en évidence <sic>',
  },
  corrColor: {
    text: 'Sélectionner la couleur de mise en évidence <corr>',
    description: 'Sélectionner la couleur de mise en évidence <corr>',
  },
  origColor: {
    text: 'Sélectionner la couleur de mise en évidence <orig>',
    description: 'Sélectionner la couleur de mise en évidence <orig>',
  },
  regColor: {
    text: 'Sélectionner la couleur de mise en évidence <reg>',
    description: 'Sélectionner la couleur de mise en évidence <reg>',
  },
  addColor: {
    text: 'Sélectionner la couleur de mise en évidence <add>',
    description: 'Sélectionner la couleur de mise en évidence <add>',
  },
  delColor: {
    text: 'Sélectionner la couleur de mise en évidence <del>',
    description: 'Sélectionner la couleur de mise en évidence <del>',
  },

  //  EDITOR SETTINGS / CODEMIRROR SETTINGS / PARAMÈTRES DE L'ÉDITEUR / PARAMÈTRES DE CODEMIRROR
  editorSettingsHeader: {
    text: "Paramètres de l'éditeur",
  },
  cmReset: {
    text: 'Défaut',
    description: 'Réinitialiser aux valeurs par défaut de mei-friend',
  },
  titleAppearance: {
    text: "Apparence de l'éditeur",
    description: "Contrôle l'apparence de l'éditeur",
  },
  zoomFont: {
    text: 'Taille de police (%)',
    description: "Modifier la taille de la police de l'éditeur (en pourcentage)",
  },
  theme: {
    text: 'Thème',
    description: "Sélectionnez le thème de l'éditeur",
  },
  matchTheme: {
    text: 'La notation correspond au thème',
    description: "Fait correspondre la notation au thème de couleur de l'éditeur",
  },
  tabSize: {
    text: "Taille de l'indentation",
    description: "Nombre de caractères d'espace pour chaque niveau d'indentation",
  },
  lineWrapping: {
    text: 'Retour automatique à la ligne',
    description: 'Indique si les lignes sont ou non renvoyées à la fin du panneau',
  },
  lineNumbers: {
    text: 'Numéros de ligne',
    description: 'Affiche les numéros de ligne',
  },
  firstLineNumber: {
    text: 'Numéro de la première ligne',
    description: 'Définir le numéro de la première ligne',
  },
  foldGutter: {
    text: 'Pliage de code',
    description: 'Activer le pliage de code via les plis de la gouttière',
  },
  titleEditorOptions: {
    text: "Comportement de l'éditeur",
    description: "Contrôle le comportement de l'éditeur",
  },
  autoValidate: {
    text: 'Validation automatique',
    description:
      'Valider l’encodage automatiquement après chaque modification. Lorsqu’elle est désactivée, valider avec le bouton Valider de la boîte à outils MEI ou en cliquant sur l’icône d’état de validation.',
  },
  schemaValidate: {
    text: 'Validation du schéma',
    description:
      'Valider l’encodage par rapport à son schéma RelaxNG : éléments, attributs et valeurs, tels que les définit le schéma indiqué dans l’encodage (xml-model) ou sa version de MEI',
  },
  schematronValidate: {
    text: 'Validation Schematron',
    description:
      'Valider aussi par rapport aux règles Schematron intégrées au schéma, après la validation du schéma. Démarre dès que l’éditeur est resté inactif deux secondes et recommence après chaque modification ; lente pour les encodages volumineux. Activée par défaut pour les schémas de MEI 4.0.1, 5.0 et 5.1 ; pour les autres schémas, elle prend quelques secondes de plus.',
  },
  validatorEngine: {
    text: 'Validateur de schéma',
    description:
      "Bibliothèque utilisée pour valider l'encodage par rapport à son schéma RelaxNG : " +
      'libxml2 (build WebAssembly fourni par Verovio) ou ' +
      "salve (JavaScript), qui donne un message par erreur en nommant l'élément et l'attribut concernés",
  },
  autoCloseBrackets: {
    text: 'Fermeture automatique des crochets',
    description: "Ferme automatiquement les crochets à l'entrée",
  },
  autoCloseTags: {
    text: 'Fermeture automatique des balises',
    description: "Ferme automatiquement les balises à l'entrée",
    type: 'bool',
  },
  matchTags: {
    text: 'Correspondance des balises',
    description: "Surligne les balises correspondantes autour du curseur de l'éditeur",
  },
  showLinkedElements: {
    text: 'Afficher les éléments liés',
    description: "Mettre en évidence les éléments référencés par l'élément sélectionné (p. ex. startid/endid/plist) dans l'éditeur et la notation",
  },
  showTrailingSpace: {
    text: 'Mettre en évidence les espaces en fin de ligne',
    description: 'Met en évidence les espaces inutiles en fin de ligne',
  },
  keyMap: {
    text: 'Carte des touches',
    description: 'Sélectionnez la carte des touches',
  },

  // Verovio settings / Paramètres Verovio
  verovioSettingsHeader: {
    text: 'Paramètres Verovio',
  },
  vrvReset: {
    text: 'Défaut',
    description: 'Réinitialise Verovio aux valeurs par défaut de mei-friend',
  },
  safariAutoValidateWarning: {
    text:
      "Sur Safari, mei-friend doit valider dans la fenêtre du navigateur elle-même, " +
      "car la validation n'y fonctionne pas dans un worker. Avec la validation automatique " +
      "activée, l'interface se fige donc brièvement après chaque modification, d'autant plus " +
      "longtemps que l'encodage est volumineux. Désactivez-la pour valider à la demande, " +
      "en cliquant sur l'icône d'état de validation.",
  },

  // main.js alert messages / Messages d'alerte main.js
  githubLoggedOutWarning: {
    text: `Vous vous êtes déconnecté de l'intégration GitHub de mei-friend, 
  mais votre navigateur est toujours connecté à GitHub! 
  <a href="https://github.com/logout" target="_blank">Cliquez ici pour vous déconnecter de GitHub</a>.`,
  },
  generateUrlError: {
    text: "Impossible de générer l'URL pour le fichier local ",
  },
  generateUrlSuccess: {
    text: 'URL copiée avec succès dans le presse-papiers',
  },
  generateUrlNotCopied: {
    text: 'URL non copiée dans le presse-papiers, veuillez réessayer !',
  },
  errorCode: { text: "Code d'erreur" },
  submitBugReport: { text: 'Soumettre un rapport de bogue' },
  loadingSchema: { text: 'Chargement du schéma' },
  schemaLoaded: { text: 'Schéma chargé' },
  noSchemaFound: { text: 'Aucune information de schéma trouvée dans MEI.' },
  schemaNotFound: { text: 'Schéma introuvable' },
  errorLoadingSchema: { text: 'Erreur lors du chargement du schéma' },
  notValidated: { text: 'Non validé. Appuyez ici pour valider.' },
  validatingAgainst: { text: 'Validation par rapport à' },
  validatedAgainst: { text: 'Validé par rapport à' },
  validationMessages: { text: 'messages de validation' },
  schemaValidation: { text: 'Validation du schéma' },
  schematronValidation: { text: 'Validation Schematron' },
  schematronValidationRunning: { text: 'en cours…' },
  validationSwitchedOff: { text: 'désactivée' },
  schematronValidationNoRules: { text: 'aucune règle Schematron dans le schéma' },
  validationComplete: { text: 'Validation terminée' },
  validationFailed: { text: 'Validation échouée' },
  noErrors: { text: "pas d'erreurs" },
  errorsFound: { text: 'erreurs trouvées' }, // 5 erreurs trouvées / 5 errors found

  // github-menu.js // github-menu.js
  githubRepository: { text: 'Répertoire' },
  githubBranch: { text: 'Branche' },
  githubFilepath: { text: 'Chemin' },
  githubCommit: { text: 'Commit' },
  githubCommitButton: {
    classes: { commitAsNewFile: { value: 'Valider en tant que nouveau fichier' } },
    value: 'Validation',
  },
  // Let's Encode! campaign mode (see lib/lets-encode.js)
  splashLetsEncode: {
    html:
      "<p>Vous arrivez de <strong>Let's\u00a0Encode!</strong> pour travailler sur une tâche d'encodage. mei-friend est l'un des éditeurs que «\u00a0Let's\u00a0Encode!\u00a0» propose pour ce travail. Utilisez <strong>Enregistrer</strong> dans le menu <strong>Gestion de la tâche</strong> (en haut à gauche) pour sauvegarder votre progression au fur et à mesure, puis <strong>Terminer la tâche</strong> lorsque vous avez fini, pour apporter votre contribution à la campagne.</p>",
  },
  letsEncodeCompleteTaskButton: { text: 'Terminer la tâche' },
  letsEncodeMenuLabel: { text: 'Gestion de la tâche' },
  letsEncodeLoggedInAs: { text: 'Connecté en tant que' },
  letsEncodeSaveButton: { text: 'Enregistrer' },
  letsEncodeSaving: { text: 'Enregistrement de votre travail…' },
  letsEncodeSaveFailed: { text: "Votre travail n'a pas pu être enregistré." },
  letsEncodeDismiss: { value: 'Fermer' },
  letsEncodeLastSave: { text: 'Dernier enregistrement :' },
  letsEncodeLastAutosave: { text: 'Enregistré automatiquement :' },
  letsEncodeSavedAt: { text: 'Enregistré le' },
  letsEncodeExpiresAt: { text: 'Expire le' },
  letsEncodeTimeRemaining: { text: 'pour terminer la tâche' },
  letsEncodeHoursShort: { text: 'h' },
  letsEncodeMinutesShort: { text: 'min' },
  letsEncodeDaysShort: { text: 'j' },
  letsEncodeAgo: { text: 'il y a {n}' },
  letsEncodeJustNow: { text: "à l'instant" },
  letsEncodeTimeExpired: { text: 'Le temps imparti pour cette tâche est écoulé' },
  letsEncodeAutosaveMinutes: {
    title: "Intervalle d'enregistrement automatique (minutes)",
    description:
      "Fréquence, en minutes, à laquelle votre travail est enregistré automatiquement pendant que vous éditez. L'enregistrement n'a lieu que si vous avez fait des modifications ; 0 désactive l'enregistrement automatique.",
  },
  titleLetsEncode: {
    title: 'Let\'s\u00a0Encode!',
    description: "Paramètres de la tâche «\u00a0Let's\u00a0Encode!\u00a0» sur laquelle vous travaillez",
  },
  letsEncodeAbandonTaskButton: { text: 'Abandonner la tâche' },
  letsEncodeKeepWorking: { value: 'Continuer à travailler' },
  letsEncodeCompleteAnyway: { value: 'Terminer quand même la tâche' },
  letsEncodeAbandonConfirm: { value: 'Abandonner la tâche' },
  letsEncodeNoChangesPrompt: {
    text:
      "Vous n'avez pas modifié cet encodage. Cela compte aussi : terminer la tâche indique qu'elle ne nécessitait aucune modification. Vous pouvez aussi continuer à y travailler.",
  },
  letsEncodeConfirmCompletePrompt: {
    text:
      "Voulez-vous terminer cette tâche ? Votre travail sera enregistré et transmis à «\u00a0Let's\u00a0Encode!\u00a0», et la tâche sera clôturée.",
  },
  letsEncodeValidating: { text: 'Vérification de votre encodage…' },
  letsEncodeInvalidPrompt: {
    text: "Votre encodage n'est pas encore du MEI valide, et une tâche ne peut être terminée qu'une fois qu'il l'est. Le rapport de validation énumère les problèmes et leur emplacement. Vous pouvez continuer à enregistrer votre travail entre-temps.",
  },
  letsEncodeCannotValidatePrompt: {
    text: "Votre encodage ne peut pas être vérifié pour le moment, et une tâche ne peut être terminée que lorsqu'il est reconnu comme du MEI valide. Veuillez enregistrer votre travail et réessayer plus tard.",
  },
  letsEncodeAbandonPrompt: {
    text:
      "Abandonner cette tâche ? Votre travail sera perdu, y compris ce que vous avez déjà enregistré, et «\u00a0Let's\u00a0Encode!\u00a0» sera informé que vous n'avez pas terminé la tâche.",
  },
  letsEncodeLoading: { text: "Chargement de votre tâche depuis «\u00a0Let's\u00a0Encode!\u00a0»…" },
  letsEncodeLogoLinkTitle: {
    text: "Ouvrir votre campagne «\u00a0Let's\u00a0Encode!\u00a0» dans un nouvel onglet (votre tâche reste ouverte ici)",
  },
  letsEncodeDragOverlayText: { text: "Impossible d'ouvrir d'autres fichiers pendant une tâche «\u00a0Let's\u00a0Encode!\u00a0»." },
  letsEncodeCommitting: { text: 'Finalisation de votre tâche…' },
  letsEncodeCompleted: { text: "Tâche terminée — retour vers «\u00a0Let's\u00a0Encode!\u00a0»…" },
  letsEncodeCommitFailed: { text: "Votre tâche n'a pas pu être terminée." },
  letsEncodeRetryButton: { value: 'Réessayer' },
  letsEncodeAbandonButton: { value: "Retourner à «\u00a0Let's\u00a0Encode!\u00a0»" },
  letsEncodeNoCampaignError: {
    text:
      "Ce lien «\u00a0Let's\u00a0Encode!\u00a0» est incomplet : il ne nomme aucune campagne, il n'y a donc nulle part où transmettre le résultat. Veuillez retourner sur «\u00a0Let's\u00a0Encode!\u00a0» et rouvrir la tâche.",
  },
  letsEncodeMissingParameterError: { text: "Il manquait un paramètre requis lors du transfert depuis «\u00a0Let's\u00a0Encode!\u00a0» :" },
  letsEncodeFileError: { text: "Le fichier transmis n'a pas pu être ouvert sur GitHub." },
  letsEncodeCloneError: { text: "Votre tâche n'a pas pu être chargée depuis GitHub." },
  letsEncodeRemoteChangedError: {
    text:
      "Le fichier a été modifié sur GitHub pendant que vous travailliez ; votre travail n'a donc pas pu être enregistré.",
  },
  commitLog: { text: 'Journal des validations' },
  githubDate: { text: 'Date' },
  githubAuthor: { text: 'Auteur' },
  githubMessage: { text: 'Message' },
  none: { text: 'Aucun' },
  commitFileNameText: { text: 'Nom du fichier' },
  cloneError: { text: 'Erreur lors du clonage du dépôt. ' },
  repoTooLargeError: { text: 'Le dépôt est trop volumineux pour être cloné : ' },
  repoSizeWarning: {
    text: "Pour ouvrir le fichier demandé depuis GitHub, mei-friend doit cloner ce dépôt plutôt volumineux. Voulez-vous vraiment continuer ? Volume de données à télécharger : ",
  },
  repoSizeWarningCancel: {
    text: 'Annuler',
  },
  repoSizeWarningProceed: {
    text: 'Continuer',
  },
  forkRepository: { text: 'Créer une copie du répertoire' },
  forkError: { text: 'Désolé, impossible de créer une copie du répertoire' },
  forkBranchMissingError: {
    text: "Désolé, votre copie existante du répertoire ne contient pas la branche demandée, et celle-ci n'a pas pu y être créée. Veuillez mettre à jour ou supprimer votre copie et réessayer. Branche",
  },
  loadingFile: { text: 'Chargement du fichier' },
  loadFileError: { text: 'Désolé, impossible de lire le fichier depuis le répertoire' },
  loadingFromGithub: { text: 'Chargement depuis Github' },
  logOut: { text: 'Déconnexion' },
  githubLogout: { text: 'Déconnexion de Github' },
  selectRepository: { text: 'Sélectionner le répertoire' },
  selectBranch: { text: 'Sélectionner la branche' },
  commitMessageInput: { placeholder: 'Mis à jour avec mei-friend en ligne' },
  reportIssueWithEncoding: { value: "Signaler un problème d'encodage" },
  clickToOpenInMeiFriend: { text: 'Cliquez pour ouvrir dans mei-friend' },
  repoAccessError: {
    text: "Désolé, impossible d'accéder aux répertoires pour l'utilisateur ou l'organisation fourni(e)",
  },
  allComposers: { text: 'Tous les compositeurs' }, // fork-repository.js

  // utils renumber measures
  renumberMeasuresModalText: { text: 'Renommer les mesures' },

  // Code checker panel (accid.ges)
  accidGesCodeCheckerTitle: {
    text: 'Vérifiez les attributs @accid.ges (par rapport à la signature de clé, les accid. par mesure et les liaisons).',
  },
  metConCodeCheckerTitle: {
    text: 'Vérification de la conformité au mètre (au moins une couche par portée doit avoir un numéro de temps correspondant à l’indication de mesure).',
  },
  codeCheckerFix: { text: 'Corriger' },
  codeCheckerFixAll: { text: 'Tout corriger' },
  codeCheckerIgnore: { text: 'Ignorer' },
  codeCheckerIgnoreAll: { text: 'Tout ignorer' },
  codeCheckerStop: { text: 'Arrêter' },
  codeCheckerStopped: { text: 'Vérification arrêtée.' },
  codeCheckerCheckingCode: { text: 'Vérification du code en cours...' },
  codeCheckerNoAccidMessagesFound: { text: 'Tous les attributs accid.ges semblent corrects.' },
  codeCheckerMeterConformanceMessage: { text: 'Toutes les mesures sont conformes à leur indication de mesure.' },
  codeCheckerMeasure: { text: 'Mesure' },
  codeCheckerStaff: { text: 'Portée' },
  codeCheckerNote: { text: 'Note' },
  codeCheckerHasBoth: { text: 'possède les deux' },
  codeCheckerHasMultiple: { text: 'possède plusieurs' },
  codeCheckerKeepOne: { text: 'Conserver un seul' },
  codeCheckerAnd: { text: 'et' },
  codeCheckerHasADurationOf: { text: 'a une durée de' },
  codeCheckerInsteadOf: { text: 'au lieu de' },
  codeCheckerRemove: { text: 'Retirer' },
  codeCheckerFixTo: { text: 'Corriger à' },
  codeCheckerAdd: { text: 'Ajouter' },
  codeCheckerWithContradictingContent: { text: 'avec un contenu contradictoire' },
  codeCheckerWithAgreeingContent: { text: 'au contenu concordant' },
  codeCheckerTiedNote: { text: 'Note liée' },
  codeCheckerNotSamePitchAs: { text: 'pas la même hauteur que' },
  codeCheckerNotSameOctaveAs: { text: 'pas le même octave que' },
  codeCheckerNotSameAsStartingNote: { text: 'pas identique à la note de départ' },
  codeCheckerExtra: { text: 'supplémentaire' },
  codeCheckerHasExtra: { text: 'possède un élément supplémentaire' },
  codeCheckerLacksAn: { text: "manque d'un" },
  codeCheckerBecauseAlreadyDefined: { text: 'car il a été défini plus tôt dans la mesure' },
  linkedElementsCodeCheckerTitle: {
    text: 'Vérification des éléments liés (références via startid, endid, plist et autres attributs de liaison).',
  },
  codeCheckerNoLinkedElementsIssues: {
    text: "Toutes les références d'éléments liés ont été trouvées dans l'encodage.",
  },
  codeCheckerLinkedElementNotFound: { text: "— cible introuvable dans l'encodage" },
  codeCheckerLinkingAttrEmpty: { text: '— attribut de liaison sans valeur' },
  codeCheckerPlistMultipleBlanks: { text: '— contient des espaces multiples ou superflus entre les entrées' },

  // Lyrics entry in the notation
  lyricsEntryNoNote: { text: 'Sélectionnez une note, un accord ou une syllabe pour saisir des paroles.' },
  lyricsEntryMarkup: { text: 'Cette syllabe contient du balisage ; veuillez la modifier dans l’encodage.' },
  lyricsEntrySeveralSyllables: {
    text: 'Cette note porte plusieurs syllabes dans une même strophe ; veuillez les modifier dans l’encodage.',
  },
  lyricsEntryEndOfLine: { text: 'La dernière note est atteinte ; syllabes collées restantes : {n}.' },
  lyricsEntryNotWritten: { text: 'La syllabe n’a pas pu être écrite dans l’encodage.' },
  lyricsEntryNotShown: {
    text: 'La saisie des paroles a pris fin, car sa note n’a pas pu être affichée dans la notation.',
  },
  lyricsEntryPull: {
    text: 'Tirer : cliquez ou faites glisser pour déplacer cette syllabe et les suivantes vers une note antérieure',
  },
  lyricsEntryPush: {
    text: 'Pousser : cliquez ou faites glisser pour déplacer cette syllabe et les suivantes vers une note ultérieure',
  },
  lyricsEntryNoPull: {
    text: 'Les paroles ne peuvent être tirées que vers une note sans syllabe située juste avant elles.',
  },
  lyricsEntryNoPush: {
    text: 'Les paroles ne peuvent être poussées que si une note sans syllabe suit avant le prochain silence.',
  },
  lyricsEntryNothingToMove: { text: 'Il n’y a ici aucune syllabe à pousser ou à tirer.' },

  // Warning for missing ids
  missingIdsWarningAlert: {
    text: "mei-friend n'arrive pas à faire défiler les éléments sélectionnés dans l'encodage. Veuillez ajouter des identifiants à l'encodage.",
  },
};
