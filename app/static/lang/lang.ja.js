/**
 * Language file for English
 */

import * as att from '../lib/attribute-classes.js';
import { heart } from '../css/icons.js';
import { getChangelogUrl, getDocsUrl } from '../lib/utils.js';

export const lang = {
  // スプラッシュ画面
  aboutMeiFriend: { text: 'mei-friendについて' },
  showSplashScreen: {
    text: 'アプリケーションの読み込み時にスプラッシュ画面を表示',
    description: 'mei-friendの読み込み時にスプラッシュ画面を表示します',
  },
  splashUpdateIndicator: {
    html: `
      前回スプラッシュ画面を確認した時から、以下のテキストが更新されました。詳細については、<a href="${getChangelogUrl()}" target="_blank">変更履歴</a>をご覧ください。`,
  },
  splashLastUpdated: { text: 'テキストの最終更新日: ' },
  splashBody: {
    html: `
   <p>
      mei-friendは、<a href="https://music-encoding.org" target="_blank">Music Encoding Initiative</a>で記述された楽譜ファイルの編集を目的に開発された楽譜データエディタです。現在、<a href="https://mdw.ac.at" target="_blank">ウィーン国立音楽大学</a>がホストしています。
      詳細な情報は<a href="${getDocsUrl()}" target="_blank">こちら</a>をご覧ください。
      </p>
      <p>
        mei-friendはブラウザベースのアプリケーションですが、個人データ（編集しているエンコーディングやアプリケーション設定など）はブラウザの<a href="https://developer.mozilla.org/en-US/docs/Web/API/Window/localStorage" target="_blank">ローカルストレージ</a>に保存され、ホストのサーバーには保存されません。GitHubアクセス資格情報を保護するため、GitHubログインセッション（アクセストークンを含む）はブラウザではなくmei-friendサーバー上に保持され、ブラウザには不透明なセッション識別子のみが保存されます。
      </p>
      <p>
        データは、ユーザーが明示的に要求した場合にのみGitHubに送信されます（例：GitHubにログインする、GitHubリポジトリからエンコーディングを読み込む、コミットする、またはGitHubアクションワークフローを実行するように要求する場合）。同様に、データはユーザーが明示的に要求した場合にのみ選択したSolidプロバイダーに送信されます（例：Solidにログインする、スタンドオフ注釈を読み込むまたは保存する場合）。アクセス資格情報を安全に保つため、GitHubとのすべてのやり取りは、ウィーン国立音楽大学（mdw）がホストするプロキシサーバーを経由して行われ、このサーバーがログインセッションからの資格情報をこれらのリクエストに付加します。このサーバーはブラウザとGitHubの間の仲介役として機能し、通過するコンテンツは保存されません。ただし、他のWebサーバーと同様に、リクエストのメタデータ（アクセスしたリポジトリやファイルの名前など）が技術ログに記録されることがあります。
      </p>
      <p>

      mei-friendは<a href="https://matomo.org/" target="_blank">Matomo</a>を使用して匿名の使用統計情報を収集しています。これには省略されたIPアドレス
      （国のレベルでの地理的位置情報を許可しますが、それ以上の識別情報は含まれません）、ブラウザ、オペレーティングシステム、参照元ウェブサイト、訪問の時間と期間、
      および訪問したページが含まれます。この情報はウィーン国立音楽大学のサーバーで実行されているMatomoインスタンスに保存され、第三者とは共有されることはありません。
      </p>
      <p>

      リュートのタブラチュアは、ポール・オベレルによって開発された<a href="https://bitbucket.org/bayleaf/luteconv/" target="_blank">luteconv</a>を使用してMEIに変換され、
      ステファン・スゼープによって開発された<a href="https://codeberg.org/mdwRepository/luteconv-webui" target="_blank">luteconv-webuiサービス</a>を介して、
      <a href="https://luteconv.mdw.ac.at" target="_blank">mdwによってホストされています</a>。このサービスは、変換プロセスの一部としてエンコーディングのWebアクセス可能なコピーを作成しますが、
      これらは一意のリンクハッシュ値を介してのみアクセス可能で、定期的に削除されます。
      
      </p>
      <p>

      Verovioツールキットは<a href="https://verovio.org" target="_blank">https://verovio.org</a>からロードされ、<a href="https://rism.digital/" target="_blank">RISM Digital Switzerland</a>
      がホストしています。これにより、最新のツールキットバージョンを使用できるだけでなく、設定パネルを介してすべてのサポートされている任意のバージョンを選択できます。mei-friendを使用する際には、
      IPアドレスがRISM Digitalに表示されることに留意してください。
      </p>
      <p>

      MIDI再生にはGoogle Magentaが提供するSGM_plusサウンドフォントが使用され、googleapis.comを介して提供されます。そのため、MIDI再生を開始する際にはGoogleに対してIPアドレスが表示されます。
      これを避ける場合は、MIDI再生機能の使用を控えてください。

      </p>
      <p>

        mei-friendは、ウィーン国立音楽大学音楽音響学部 Wiener Klangstil (IWK)で<a href="https://iwk.mdw.ac.at/werner-goebl" target="_blank">Werner Goebl</a>および
        <a href="https://iwk.mdw.ac.at/david-weigl" target="_blank">David M. Weigl</a>によって開発され、<a href="https://spdx.org/licenses/AGPL-3.0-or-later.html" target="_blank">GNU Affero General Public License v3.0</a>
        の下でライセンスされています。貢献者やプロジェクト内で再利用されているオープンソースコンポーネントの詳細については、<a href="${getDocsUrl('about/')}" target="_blank">謝辞</a>をご覧ください。
        コミュニティから寄せられる大いなる貢献と助言に感謝します。
      </p>
      <p>
        mei-friend Webアプリケーションの開発は、<a href="https://fwf.ac.at" target="_blank">オーストリア科学振興基金（FWF）</a>
        のプロジェクト<a href="https://iwk.mdw.ac.at/signature-sound-vienna/" target="_blank">P 34664-G（Signature Sound Vienna）</a>、<a href="https://e-laute.info" target="_blank">I 6019（E-LAUTE）</a>、および<a href="https://lets-encode.mdw.ac.at" target="_blank">PAT 2277625（Let's\u00a0Encode!）</a>によって資金提供されています。
        </p>
    `,
  },
  splashGotItButtonText: { text: 'わかりました' },
  splashVersionText: { text: 'バージョン' },
  splashAlwaysShow: {
    text: '常にこの画面を表示',
    description: 'アプリケーションの読み込み時に常にこの画面を表示',
  },
  splashAlwaysShowLabel: {
    text: '常にこの画面を表示',
    description: 'アプリケーションの読み込み時に常にこの画面を表示',
  },

  // Main menu bar
  githubLoginLink: { text: 'ログイン' },

  month: {
    jan: '1月',
    feb: '2月',
    mar: '3月',
    apr: '4月',
    may: '5月',
    jun: '6月',
    jul: '7月',
    aug: '8月',
    sep: '9月',
    oct: '10月',
    nov: '11月',
    dec: '12月',
  },

  // FILE MENU ITEM
  fileMenuTitle: { text: 'ファイル' },
  openMeiText: { text: 'ファイルを開く' },
  openUrlText: { text: 'URLを開く' },
  openExample: {
    text: 'パブリックレパートリー',
    description: 'パブリックドメインのレパートリーのリストを開く',
  },
  importMusicXml: { text: 'MusicXMLをインポート' },
  importHumdrum: { text: 'Humdrumをインポート' },
  importPae: { text: 'PAE、ABCをインポート' },
  saveMeiText: { text: 'MEIを保存' },
  saveMeiBasicText: { text: 'MEI Basicで保存' },
  saveMusicXml: { text: 'MusicXMLで保存' },
  musicXmlExportFailed: { text: 'MusicXMLのエクスポートに失敗しました' },
  saveSvg: { text: 'SVGを保存' },
  saveMidi: { text: 'MIDIを保存' },
  printPreviewText: { text: 'PDFプレビュー' },
  generateUrlText: { text: 'mei-friend URLを生成' },

  // EDIT/CODE MENU ITEM
  editMenuTitle: { text: 'コード' },
  undoMenuText: { text: '元に戻す' },
  redoMenuText: { text: 'やり直し' },
  startSearchText: { text: '検索' },
  findNextText: { text: '次を検索' },
  findPreviousText: { text: '前を検索' },
  replaceMenuText: { text: '置換' },

  // search panel of the editor
  searchPanelFind: { text: '検索' },
  searchPanelReplace: { text: '置換' },
  searchPanelMatchCase: { text: '大文字と小文字を区別' },
  searchPanelWholeWord: { text: '単語単位で検索' },
  searchPanelRegex: { text: '正規表現を使用' },
  searchPanelPrevious: { text: '前の結果 (Shift+Enter)' },
  searchPanelNext: { text: '次の結果 (Enter)' },
  searchPanelClose: { text: '閉じる (Escape)' },
  searchPanelToggleReplace: { text: '置換の表示／非表示' },
  searchPanelReplaceOne: { text: '置換' },
  searchPanelReplaceAll: { text: 'すべて置換' },
  searchPanelNoResults: { text: '結果なし' },
  searchPanelOf: { text: '/' },
  searchPanelInvalidRegex: { text: '無効な式' },

  // compare view of the editor (differences to the last commit)
  compareWithLastCommitText: { text: '最後のコミットと比較' },
  githubCompareButton: { value: '変更を表示' },
  compareViewLastCommit: { text: '最後のコミット' },
  compareViewCurrent: { text: '現在のエンコーディング' },
  compareViewChanges: { text: '変更' },
  compareViewNoChanges: { text: '変更なし' },
  compareViewPrevious: { text: '前の変更' },
  compareViewNext: { text: '次の変更' },
  compareViewIgnoreWhitespace: { text: 'スペースとタブの変更を無視（インデントなど）' },
  compareViewMaximize: { text: '比較ビューを最大化または元に戻す' },
  compareViewClose: { text: '閉じる (Escape)' },
  compareViewRevert: { text: 'この変更を最後のコミットの状態に戻す' },
  compareViewCollapsed: { text: '同一のテキストを折りたたんでいます。クリックして展開します。' },
  compareViewNotAvailable: { text: 'このファイルには、比較できる最後のコミットのバージョンがありません。' },
  compareViewShowChanges: { text: '最後のコミット以降の変更を表示' },
  compareViewUnchanged: { text: '利用できません: 最後のコミット以降、エンコーディングに変更はありません。' },
  compareViewNotFromGithub: { text: '利用できません: GitHub から開いたエンコーディングでのみ使用できます。' },

  indentSelectionText: { text: '選択範囲をインデント' },
  reformatEncodingText: {
    text: 'XML パーサーで再フォーマット',
    description:
      'エンコーディング全体を XML パーサーで再フォーマットします: 属性を並べ替え（xml:id を先頭、その他はアルファベット順）、XML のシリアル化を正規化（例: 二重引用符、空要素を自己終了タグに、文字参照を文字に）、すべての行をインデントします。',
  },
  reformatEncodingDone: { text: 'XML パーサーでエンコーディングを再フォーマットしました（{lines} 行）。' },
  reformatEncodingParseError: { text: '再フォーマットできません: エンコーディングが整形式の XML ではありません。' },
  surroundWithTagsText: { text: 'タグで囲む' },
  surroundWithLastTagText: { text: '前のタグで囲む' },
  jumpToLineText: { text: '行にジャンプ' },
  toMatchingTagText: { text: '一致するタグに移動' },
  manualValidateText: { text: '検証' },

  // VIEW MENU ITEM
  viewMenuTitle: { text: '表示' },
  notationTop: { text: 'プレビューを上に表示' },
  notationBottom: { text: 'プレビューを下に表示' },
  notationLeft: { text: 'プレビューを左に表示' },
  notationRight: { text: 'プレビューを右に表示' },
  showSettingsMenuText: { text: '設定パネル' },
  showAnnotationMenuText: { text: 'アノテーションパネル' },
  showFacsimileMenuText: { text: 'ファクシミリパネル' },
  showPlaybackControlsText: { text: '再生コントロール' },
  showMeiToolboxMenuText: { text: 'MEI ツールボックス' },
  facsimileTop: { text: 'ファクシミリを上に表示' },
  facsimileBottom: { text: 'ファクシミリを下に表示' },
  facsimileLeft: { text: 'ファクシミリを左に表示' },
  facsimileRight: { text: 'ファクシミリを右に表示' },
  meiToolboxTop: { text: 'MEI ツールボックスを上に' },
  meiToolboxBottom: { text: 'MEI ツールボックスを下に' },
  meiToolboxLeft: { text: 'MEI ツールボックスを左に' },
  meiToolboxRight: { text: 'MEI ツールボックスを右に' },

  // MANIPULATE MENU ITEM
  manipulateMenuTitle: { text: '操作' },
  invertPlacementText: { text: '配置を反転' },
  betweenPlacementText: { text: '配置を中間に' },
  addVerticalGroupText: { text: '垂直グループを追加' },
  deleteText: { text: '要素を削除' },
  pitchChromUpText: { text: '半音上げる' },
  pitchChromDownText: { text: '半音下げる' },
  pitchUpDiatText: { text: '全音階的に上げる' },
  pitchDownDiatText: { text: '全音階的に下げる' },
  pitchOctaveUpText: { text: '1オクターブ上げる' },
  pitchOctaveDownText: { text: '1オクターブ下げる' },
  staffUpText: { text: '要素を1つ上の譜表へ' },
  staffDownText: { text: '要素を1つ下の譜表へ' },
  increaseDurText: { text: '音価を増やす' },
  decreaseDurText: { text: '音価を減らす' },
  toggleDotsText: { text: '付点の切り替え' },
  increaseHorizontalOffsetText: { text: '水平オフセットを増やす' },
  decreaseHorizontalOffsetText: { text: '水平オフセットを減らす' },
  increaseVerticalOffsetText: { text: '垂直オフセットを増やす' },
  decreaseVerticalOffsetText: { text: '垂直オフセットを減らす' },
  cleanAccidText: { text: '@accid.gesを確認' },
  meterConformanceText: { text: '@metconを確認' },
  checkLinkedElementsText: { text: 'リンクされた要素をチェック' },
  renumberMeasuresTestText: { text: '小節を再番号付け（テスト）' },
  renumberMeasuresExecText: { text: '小節を再番号付け（実行）' },
  convertAttributesToElementsText: {
    text: '属性を要素に変換',
    description:
      '要素としても表現できる属性をその要素に変換します（例：音符や和音の @accid、@artic、@syl、@fermata、@tie、@slur、@gliss、staffDef や scoreDef の音部記号・調号・拍子の属性）。',
  },
  convertAttributesToElementsSummary: { text: '属性を {list} に変換しました。' },
  convertAttributesToElementsNone: { text: '要素に変換できる属性は見つかりませんでした。' },
  convertAttributesToElementsProblems: { text: '{count} 個の属性を変換できませんでした。' },
  // CHECKER PANEL
  meiToolboxTabCheck: {
    text: 'チェック',
    description:
      'エンコーディング内の実音の臨時記号 (@accid.ges)、小節の長さ (@metcon)、要素間のリンク (@startid, @endid, @plist, …) を検査し、見つかった問題を一覧表示します。可能な場合は修正案も示します。',
  },
  meiToolboxTabConvert: {
    text: '変換',
    description:
      '選択した属性を同等の要素に変換します（例：@accid を <accid> に）。また、情報が失われない場合は要素を属性に戻します。',
  },
  meiToolboxTabRenumber: {
    text: '番号振り直し',
    description:
      '小節 (@n) を連番で振り直します。前の小節の続きとなる小節や、反復の括弧 (ending) 内の小節には、設定可能な接尾辞を付けます。',
  },
  meiToolboxCheckButton: { text: 'チェック' },
  meiToolboxTestButton: { text: 'テスト', description: 'エンコーディングを変更せずに、変更される内容を一覧表示します' },
  meiToolboxRenumberButton: { text: '番号を振り直す' },
  meiToolboxAttrToElButton: { text: '属性 → 要素' },
  meiToolboxElToAttrButton: { text: '要素 → 属性', description: '情報が失われない場合に要素を属性に変換します。その他の要素は保持され、一覧表示されます。' },
  meiToolboxAll: { text: 'すべて' },
  meiToolboxNone: { text: 'なし' },
  meiToolboxFilter: { text: '結果を絞り込む' },
  meiToolboxRunAgain: { text: '再実行' },
  meiToolboxHideOptions: { text: 'オプションを隠す' },
  meiToolboxOutdated: { text: '（その後エンコーディングが変更されたため、結果が古い可能性があります）' },
  meiToolboxNoResults: { text: 'まだ結果はありません。オプションを選んで実行してください。' },
  meiToolboxGroupsSelected: { text: '{total} 個中 {n} 個の属性グループ' },
  meiToolboxCheckAccidGes: { text: '臨時記号 (@accid.ges)' },
  meiToolboxCheckMetcon: { text: '小節の長さ (@metcon)' },
  meiToolboxCheckLinked: { text: 'リンクされた要素 (@startid, @endid, @plist, …)' },
  meiToolboxClose: { text: 'MEI ツールボックスを閉じる' },
  meiToolboxMoreTabs: { text: 'その他のタブ' },
  meiToolboxTabValidate: {
    text: '検証',
    description:
      'エンコーディングを2段階で検証します。まず、許可される要素と属性を定めるスキーマ (RelaxNG) に対して、次に、スキーマに埋め込まれ、さらなる条件 (例えば、スラーには終わりが必要であること) を定める Schematron ルールに対して検証します。メッセージはエディター内に表示され、メッセージをクリックするとその行に移動します。エディターの隅にある検証ステータスアイコンは結果を示し、このタブを開きます。',
  },
  meiToolboxValidateButton: {
    text: '検証',
    description:
      '下のオプションに従って、エンコーディングを今すぐ検証します。自動検証が有効な間は不要です。',
  },
  meiToolboxValidateLine: { text: '行' },
  meiToolboxValidateNothing: { text: '検証は無効' },
  meiToolboxValidateAutomatic: { text: '自動' },
  meiToolboxValidateOnDemand: { text: '手動' },
  meiToolboxTabIds: {
    text: 'ID',
    description:
      'xml:id のない要素に追加する、すべての要素に新しい xml:id を付ける、または参照されているもの以外を削除します。エンコーディング内の参照は更新されます。',
  },
  meiToolboxTabFacsimile: {
    text: 'ファクシミリ',
    description:
      'エンコーディングをページ画像に結び付けます。別のファイルからファクシミリを取り込むか、不足している surface を改ページごとに 1 つ追加します。',
  },
  meiToolboxTabReformat: {
    text: '再フォーマット',
    description:
      'Verovio または XML パーサーを使ってエンコーディング全体を書き直し、mei-friend が要素を書き戻す際の属性の順序を設定します。',
  },
  meiToolboxTabTranspose: {
    text: '移調',
    description:
      '楽譜を別の調へ、または音程の分だけ移調します。移調されるのは楽譜だけで、エンコーディングはそのままです。',
  },
  meiToolboxIdsAdd: { text: 'xml:id を追加（持たない要素に）' },
  meiToolboxIdsChange: {
    text: 'xml:id を変更（全要素に新しい ID）',
    description: 'すべての要素に新しい xml:id を割り当てます。このエンコーディング内の参照は更新されますが、他のファイル、注釈、ファクシミリツール、URL から古い xml:id を指しているリンクは機能しなくなります。',
  },
  meiToolboxIdsRemove: { text: 'xml:id を削除（参照されているものを除く）' },
  meiToolboxIdsButton: { text: '実行' },
  meiToolboxIdsAdded: { text: '{n} 件追加' },
  meiToolboxIdsChanged: { text: '{n} 件変更' },
  meiToolboxIdsRemoved: { text: '{n} 件削除' },
  meiToolboxIdsKept: { text: '{n} 件保持' },
  meiToolboxIdsReferences: { text: '{n} 件の参照を更新' },
  meiToolboxIdsKeptReason: { text: 'エンコーディング内で参照されています' },
  meiToolboxIdsNothing: { text: '処理は不要でした: xml:id の追加・変更・削除はありません。' },
  meiToolboxIdsCancelled: { text: 'キャンセルしました。エンコーディングは変更されていません。' },
  meiToolboxFacsimileInfo: {
    text: 'エンコーディングをページ画像に結び付けます: 他のファイルからファクシミリを取り込むか、まだ足りない surface を改ページごとに 1 つ追加します。',
  },
  meiToolboxFacsimileIngest: { text: 'ファクシミリを取り込む…' },
  meiToolboxFacsimileAddMissing: {
    text: '不足している surface を追加',
    description: '足りないものだけを追加します: ファクシミリがなければ作成し、まだ surface のないページごとにプレースホルダーの graphic を持つ surface を追加し、pb@facs でそれを指します。ページは既存の surface に対応付けられ、それらは変更されません。',
  },
  meiToolboxFacsimileAdded: { text: '追加した surface: {n}' },
  meiToolboxFacsimileLinked: { text: '既存の surface に結び付けたページ: {n}' },
  meiToolboxFacsimileCreated: { text: 'ファクシミリを追加しました。' },
  meiToolboxFacsimileUpToDate: { text: 'すべてのページに既に surface があります。追加はありません。' },
  meiToolboxFacsimileZones: { text: 'ゾーン {n} 個' },
  meiToolboxFacsimileSummary: { text: 'surface {surfaces} 個、ゾーン {zones} 個' },
  meiToolboxFacsimileNone: { text: 'このエンコーディングにはファクシミリがありません。' },
  meiToolboxReformatVerovio: { text: 'Verovio 経由', description: 'Verovio が自身の内部表現からエンコーディングを書き直します。' },
  meiToolboxReformatVerovioNote: {
    text: 'Verovio は自身の内部表現からエンコーディングを書き出します。書式と属性の順序も Verovio のものになります。',
  },
  meiToolboxReformatXml: { text: 'XML パーサー経由', description: 'XML パーサーでエンコーディングを整形し直します: 内容はそのままで、書式と属性の順序だけが変わります。' },
  meiToolboxReformatUnchanged: { text: 'エンコーディングは変更されていません。' },
  meiToolboxReformatDone: { text: '{lines} 行' },
  meiToolboxAttributeOrder: {
    text: '属性の順序',
    description: 'mei-friend が要素を書き戻すたびに属性を書き出す順序です。',
    labels: ['エンコードされたまま', 'アルファベット順', 'xml:id が先、その後アルファベット順', 'カスタム…'],
  },
  meiToolboxAttributeOrderPattern: {
    text: '順序パターン',
    description: '属性名を空白またはコンマで区切り、希望する順に並べます（例: 「xml:id n label *」）。* で終わる名前はその接頭辞を持つすべての属性に一致します（clef.*）。単独の * は名前を挙げていないすべての属性をアルファベット順で表します。* がない場合、それらは末尾で元の順序を保ちます。名前空間宣言は常に先頭に来ます。',
  },

  // MEI TOOLBOX: Transpose tab
  meiToolboxTransposeInfo: {
    text: '移調されるのは楽譜だけで、エンコーディングは下の注記を除いてそのままです。エンコーディング自体も移調するには、ここで移調してから「再フォーマット」タブの「Verovio 経由」で書き直してください。',
  },
  meiToolboxTransposeReset: {
    text: 'リセット',
    description: '移調を取り消し、楽譜を再びエンコードされた音高で表示します。',
  },
  meiToolboxTransposeDone: { text: '楽譜を移調しました（{what}）。' },
  meiToolboxTransposeRemoved: { text: '移調を取り消しました。' },
  meiToolboxTransposeNone: { text: '何もすることはありません。移調は適用されていません。' },
  meiToolboxTransposeAddDirective: {
    text: '移調の注記を追加',
    description:
      '移調先の調とエンコーディングの調を記した行を楽譜の pgHead に書き込みます。移調をリセットすると取り除かれます。',
  },
  meiToolboxTransposeDirectiveText: { text: '{new} へ移調\n原調: {original}' },
  meiToolboxTransposeDirectiveUnknown: { text: '移調: {what}' },
  meiToolboxTransposeDirectiveAdded: { text: '移調の注記を pgHead に書き込みました。' },
  meiToolboxTransposeDirectiveRemoved: { text: '移調の注記を pgHead から取り除きました。' },
  // MEI toolbox: Lyrics tab
  meiToolboxTabLyrics: {
    text: '歌詞',
    description:
      '1 つの譜表の、歌詞 1 番分をプレーンテキストで表します。テキスト欄には開始音符以降の歌詞が表示されます。そこで編集、入力、または貼り付けを行い、「適用」で音符に書き込みます。',
  },
  meiToolboxLyricsInfo: {
    text: '音符 1 つにつき 1 音節で書きます（例: In ei-nem Bäch-lein hel-le, da schoss in fro--her__ Eil）。ハイフンは単語の音節をつなぎ、アンダースコアは単語の後に延長線を引きます。ハイフンまたはアンダースコアを 1 つ増やすごとに、音節がさらに 1 つの音符に延びます（間のスペースの有無は問いません）。アスタリスクは音符を音節なしにします。波括弧内の音節はマークアップまたはエリジオンを含み、そのまま保たれます。',
  },
  meiToolboxLyricsPlaceholder: { text: 'In ei-nem Bäch-lein hel-le,\nda schoss in fro--her__ Eil\ndie lau-ni-sche Fo-rel-le\nvor-ü-ber__ wie ein Pfeil.' },
  meiToolboxLyricsSetStart: {
    text: '選択した音符から開始',
    description:
      '楽譜で選択した音符、和音、または音節をテキストの始まる位置とし、そこから譜表の終わりまでの歌詞を表示します。同じ譜表の音符を複数選択している場合、テキストはその最初から最後までの範囲を表します。',
  },
  meiToolboxLyricsNoStart: {
    text: '開始音符がまだありません。楽譜で音符を選択してから「選択した音符から開始」をクリックしてください。',
  },
  meiToolboxLyricsStartLost: { text: '開始音符 {id} はエンコーディング内にもうありません。設定し直してください。' },
  meiToolboxLyricsEndLost: {
    text: '範囲の最後の音符がこの譜表にもうありません。開始音符を設定し直してください。',
  },
  meiToolboxLyricsMeasure: { text: '第 {n} 小節' },
  meiToolboxLyricsScopeStaff: { text: '譜表 {n}' },
  meiToolboxLyricsScopeLayer: { text: 'レイヤー {n}' },
  meiToolboxLyricsScopeVerse: { text: '歌詞 {n} 番' },
  meiToolboxLyricsScopeFrom: { text: '{note} から' },
  meiToolboxLyricsScopeTo: { text: '{note} まで' },
  meiToolboxLyricsScopeToEnd: { text: '譜表の終わりまで' },
  meiToolboxLyricsVerse: {
    text: '歌詞の番',
    description: '表示および書き込みの対象となる歌詞の番号（1 番、2 番…）です。',
  },
  meiToolboxLyricsPerSlur: {
    text: 'スラーごとに 1 音節',
    description:
      'スラー内の音符はまとめて 1 つの音節を受け持つため、スラーで示されたメリスマにアンダースコアは不要です。このオプションを切り替えると、テキストは音符の下に割り付け直されます。その結果、音節が別の音符に移る場合は「適用」で書き込まれます。「エンコーディングから再読み込み」は、このオプションの読み方に従って歌詞を表示します。エンコーディングでスラー内の音符に付いている音節は、テキストに表示されます。オプションがオンの場合、「適用」は歌詞をスラーごとに 1 音節へ移します。',
  },
  meiToolboxLyricsCountText: { text: 'テキスト: {notes} 個の音符に {syllables} 音節' },
  meiToolboxLyricsCountNotes: { text: 'エンコーディング: 音節を置ける音符 {notes} 個' },
  meiToolboxLyricsInSync: { text: 'エンコーディングと一致' },
  meiToolboxLyricsNotApplied: { text: '未適用の変更 {n} 件' },
  meiToolboxLyricsNotAppliedOne: { text: '未適用の変更 1 件' },
  meiToolboxLyricsNotWritten: { text: 'まだエンコーディングにありません: 開始音符を設定してから適用してください' },
  meiToolboxLyricsTabDirty: { text: 'このタブのテキストには、エンコーディングに適用されていない変更があります。' },
  meiToolboxLyricsApplyButton: {
    text: '適用',
    description:
      'テキストを開始音符から順に音符へ書き込みます。全体を 1 回の操作として元に戻せます。その範囲ではテキストがすべてです: テキストで音節のない音符は、元の音節を失います。',
  },
  meiToolboxLyricsReload: {
    text: 'エンコーディングから再読み込み',
    description: 'テキスト欄での変更を破棄し、エンコーディングにあるとおりの歌詞を表示します。',
  },
  meiToolboxLyricsHyphenate: {
    text: '音節に分ける',
    description:
      '選択した言語のハイフネーション規則に従って、単語の音節の間にハイフンを入れます。選択範囲があればその中の単語、なければテキスト全体が対象です。すでにハイフンのある単語はそのまま残るので、もう一度実行しても自分で直した箇所は保たれます。変わるのはテキストだけで、音符への書き込みは「適用」で行います。結果は必ず確認してください。規則は印刷用の文章のためのもので、ときどき音節を見落とします。',
  },
  meiToolboxLyricsLanguage: {
    labels: ['言語…', '言語を検出', '英語', 'フランス語', 'ドイツ語', 'イタリア語', 'ラテン語'],
  },
  meiToolboxLyricsLanguageInfo: {
    text: '単語を分けるハイフネーション規則の言語です。エンコーディングの歌詞に xml:lang があればそこから設定され、なければ最後に選んだ言語になります。「言語を検出」はテキスト中の短い語から言語を判定します。1、2 行分のテキストが必要です。判定できない場合や誤っている場合は、言語を自分で選んでください。',
  },
  meiToolboxLyricsLanguageDetected: { text: '検出: {language}' },
  meiToolboxLyricsHyphenated: { text: '分割した単語 {n} 個' },
  meiToolboxLyricsHyphenatedOne: { text: '分割した単語 1 個' },
  meiToolboxLyricsHyphenatedNone: { text: '分割した単語なし' },
  meiToolboxLyricsHyphenatedKept: { text: 'ハイフン入力済み {n} 個' },
  meiToolboxLyricsHyphenateFailed: { text: '{language}のハイフネーション規則を読み込めませんでした。' },
  meiToolboxLyricsApplied: { text: '適用済み' },
  meiToolboxLyricsUnderneath: {
    text: 'テキスト欄を編集した後に、エンコーディング内の歌詞が変更されました。「適用」すると、一覧のとおりに上書きされます。',
  },
  meiToolboxLyricsReadProtected: {
    text: '{n} 個の音節が波括弧で書かれています。これらはマークアップまたはエリジオンを含むため、ここでは編集できず、元の音符に残す必要があります。',
  },
  meiToolboxLyricsNothing: { text: '上の歌詞は現在、エンコーディングの歌詞と一致しています。変更すると、エンコーディングへの影響がここに一覧表示されます。' },
  meiToolboxLyricsMore: { text: '… ほか {n} 件' },
  meiToolboxLyricsSummary: { text: '{syllables} 音節' },
  meiToolboxLyricsUnchanged: { text: '{n} 件変更なし' },
  meiToolboxLyricsAdded: { text: '{n} 件追加' },
  meiToolboxLyricsChanged: { text: '{n} 件変更' },
  meiToolboxLyricsRemoved: { text: '{n} 件削除' },
  meiToolboxLyricsExtenders: { text: '延長線: {added} 本追加、{dropped} 本削除' },
  meiToolboxLyricsProblemsTest: { text: '{n} 件の問題: 「適用」しても何も書き込まれません' },
  meiToolboxLyricsProblems: { text: '{n} 件の問題: 何も書き込まれませんでした' },
  meiToolboxLyricsLeftOver: { text: '音符のない音節 {n} 個' },
  meiToolboxLyricsDropped: { text: '音符不足で破棄された音節 {n} 個' },
  meiToolboxLyricsSurplus: { text: '{n} 個の音節は対応する音符がなく、適用すると破棄されます: {text}' },
  meiToolboxLyricsSurplusDropped: { text: '音符不足のため {n} 個の音節が破棄されました: {text}' },
  meiToolboxLyricsProtected: {
    text: '{syllable} が付いていますが、ここでは編集できません。テキストでは、波括弧付きのままこの音符に残す必要があります。',
  },
  meiToolboxLyricsMisplaced: {
    text: '{syllable} はこの音符に付いているものと異なります。波括弧内の音節は、ここでは変更も移動もできません。',
  },
  meiToolboxLyricsNoId: { text: 'xml:id がないため書き込めません。先に「ID」タブで xml:id を追加してください。' },
  meiToolboxLyricsUnderSlur: {
    text: 'スラー内の音符のうち音節を持つもの: {n} 個。「スラーごとに 1 音節」がオンの場合、「適用」は歌詞をスラーごとに 1 音節へ割り付け直します。今の位置のままにするには、このオプションをオフにしてください。',
  },
  meiToolboxLyricsUnderSlurNote: { text: 'スラー内' },
  meiToolboxLyricsSlurSwitchedOff: {
    text: 'このエンコーディングにはスラー内の音符に音節があるため（{n} 個）、「スラーごとに 1 音節」はオフになっています。歌詞をスラーごとに 1 音節へ割り付け直すには、オンにしてください。',
  },
  meiToolboxLyricsSlursNotRead: {
    text: '{n} 本のスラーには開始音符と終了音符 (@startid, @endid) がなく、メリスマとして読み取られませんでした。',
  },

  codeCheckerFixShown: { text: '表示中の {n} 件を修正' },
  codeCheckerIgnoreShown: { text: '表示中の {n} 件を無視' },
  convertGroupAccid: { text: '記譜上の臨時記号 (@accid)' },
  convertGroupAccidGes: { text: '実音の臨時記号 (@accid.ges)' },
  convertGroupArtic: { text: 'アーティキュレーション (@artic, @artic.ges)' },
  convertGroupSyl: { text: '歌詞 (@syl)' },
  convertGroupFermata: { text: 'フェルマータ (@fermata)' },
  convertGroupTie: { text: 'タイ (@tie)' },
  convertGroupSlur: { text: 'スラー (@slur)' },
  convertGroupGliss: { text: 'グリッサンド (@gliss)' },
  convertGroupDefinitions: { text: '音部記号・調号・拍子・計量記号 (staffDef, scoreDef)' },
  convertGroupLabels: { text: 'グループ記号とラベル (staffGrp, staffDef)' },
  convertAttributesToElementsTestSummary: { text: '属性は {list} に変換されます。' },
  convertElementsToAttributesSummary: { text: '要素を属性に変換しました: {list}。' },
  convertElementsToAttributesTestSummary: { text: '要素は属性に変換されます: {list}。' },
  convertElementsToAttributesProblems: { text: '{count} 個の要素を変換できませんでした。' },
  convertElementsToAttributesNone: { text: '属性に変換できる要素は見つかりませんでした。' },
  elementsToAttributesConfirmation: { text: '<b>要素 → 属性</b>\n\n注意: この操作により外部リンクが切れる可能性があります。\n\n変換される要素のうち {count} 個に xml:id があり、要素とともに削除されます。このファイル内で参照されている要素は変換されません。\n\n他のファイル、このファイルの外に保存された注釈、ファクシミリツール、またはこれらの xml:id を指す URL からのリンクは機能しなくなります。' },
  elementsToAttributesProceed: { text: '変換' },
  elementsToAttributesCancel: { text: 'キャンセル' },
  convertScopeAll: { text: '範囲: エンコーディング全体（変換を限定するにはエディタでテキストを選択してください）' },
  convertScopeSelection: { text: '範囲: 選択範囲、{from}–{to} 行' },
  convertSelectionSuffix: { text: '選択範囲' },
  renumberMeasuresStartNumber: {
    text: '開始番号',
    description:
      '最初の完全な小節に付ける番号で、以降の小節はこの番号から順に振られます。最初の小節が不完全な場合（@metcon="false"、例：弱起）はそれより 1 少ない番号となり、開始番号が 1 なら 0 になります（「不完全な小節を振り直し続ける」がオンの場合を除く）。',
  },
  renumberMeasuresRestartAtMdiv: {
    text: 'mdiv ごとに振り直す',
    description:
      'mdiv（楽章）ごとに開始番号から番号を振り直します。オフの場合はエンコーディング全体で通し番号になります。',
  },
  renumberMeasuresUnchanged: { text: '変更なし' },
  renumberMeasuresSummary: { text: '{total} 小節、{changed} 小節の番号を振り直しました。' },
  renumberMeasuresSummaryTest: { text: '{total} 小節、{changed} 小節の番号が振り直されます。' },
  renumberMeasuresNoMeasures: { text: '小節が見つかりません。' },
  addIdsText: { text: 'MEIにIDを追加' },
  removeIdsText: { text: 'MEIからIDを削除' },
  changeIdsText: {
    text: 'MEIのIDを変更（外部リンクが無効になります）',
    description:
      'すべての要素（または選択した要素）に新しいxml:idを割り当てます。このファイル内の参照は更新されますが、古いxml:idを指す他のファイル、注釈、ファクシミリツール、URLからのリンクは機能しなくなります。',
  },
  changeIdsConfirmation: {
    text: '<b>MEIのIDを変更</b>\n\n注意：この操作により外部リンクが無効になります。\n\n{changed}個のxml:idが変更され、{added}個の新しいxml:idが追加されます。このファイル内の{references}個の参照が更新されます。\n\n古いxml:idを指す他のファイル、注釈、ファクシミリツール、URLからのリンクは機能しなくなります。',
  },
  changeIdsProceed: { text: 'IDを変更' },
  changeIdsCancel: { text: 'キャンセル' },
  reRenderMeiVerovio: { text: 'Verovioで再レンダリング' },
  addFacsimile: { text: 'ファクシミリを追加' },
  ingestFacsimileText: { text: 'ファクシミリ取り込み' },
  ingestFacsimileTitle: { text: 'ファクシミリを取り込み中' },
  ingestFacsimileProgress: { text: '{file}: {total} 個中 {done} 個のゾーンを処理しました。' },
  ingestFacsimileDoneTitle: { text: 'ファクシミリを取り込みました' },
  ingestFacsimileStoppedTitle: { text: 'ファクシミリの取り込みを停止しました' },
  ingestFacsimileSummary: {
    text: '{file} のファクシミリ（{surfaces} 個の surface、{zones} 個のゾーン）を body の前に挿入し、{added} 個の要素に @facs 属性を追加しました。',
  },
  ingestFacsimileStopped: {
    text: '{total} 個中 {done} 個のゾーンで停止しました。これまでの変更は一度に元に戻せます。',
  },
  ingestFacsimileProblems: { text: '{count} 件の問題が発生しました：' },
  ingestFacsimileNotFound: { text: 'n="{n}" の {type} が見つかりません。' },
  ingestFacsimileNotUnique: { text: 'n="{n}" の {type} が一意ではありません。' },
  ingestFacsimileNoId: { text: 'n="{n}" の {type} に xml:id がないため、@facs を追加しませんでした。' },
  ingestFacsimileNotInEditor: {
    text: 'n="{n}" の {type} がエディターで見つからないため、@facs を追加しませんでした。',
  },
  ingestFacsimileNoFacsimile: {
    text: 'ファクシミリの取り込みに失敗しました：{file} に facsimile 要素が見つかりません。',
  },
  ingestFacsimileNoBody: {
    text: 'ファクシミリの取り込みに失敗しました：エンコーディングに body 要素が見つかりません。',
  },
  ingestFacsimileNoBodyInEditor: {
    text: 'エディターに body 要素が見つからないため、facsimile 要素を挿入しませんでした。',
  },

  // INSERT MENU
  insertMenuTitle: { text: '挿入' },
  addNoteText: { text: '音符を追加' },
  convertNoteToRestText: { text: '音符 <=> 休符' },
  toggleChordText: { text: '音符 <=> 和音' },
  addDoubleSharpText: { html: 'ダブルシャープ &#119082;' },
  addSharpText: { html: 'シャープ &#9839;' },
  addNaturalText: { html: 'ナチュラル &#9838;' },
  addFlatText: { html: 'フラット &#9837;' },
  addDoubleFlatText: { html: 'ダブルフラット &#119083;' },
  addTempoText: { text: 'テンポ' },
  addDirectiveText: { text: '指示' },
  addDynamicsText: { text: 'ダイナミクス' },
  addLyricsText: { text: '歌詞' },
  addSlurText: { text: 'スラー' },
  addTieText: { text: 'タイ' },
  addCrescendoHairpinText: { text: 'クレッシェンド' },
  addDiminuendoHairpinText: { text: 'ディミヌエンド' },
  addBeamText: { text: '連桁' },
  addBeamSpanText: { text: '小節をまたぐ連桁' },
  addArpeggioText: { text: 'アルペジオ' },
  addFermataText: { text: 'フェルマータ' },
  addGlissandoText: { text: 'グリッサンド' },
  addPedalDownText: { text: 'ペダルダウン' },
  addPedalUpText: { text: 'ペダルアップ' },
  addTrillText: { text: 'トリル' },
  addTurnText: { text: 'ターン' },
  addTurnLowerText: { text: '転回ターン' },
  addMordentText: { text: 'モルデント' },
  addMordentUpperText: { text: 'プラルトリラー' },
  addOctave8AboveText: { text: 'オクターブ（上8度）' },
  addOctave15AboveText: { text: 'オクターブ（上15度）' },
  addOctave8BelowText: { text: 'オクターブ（下8度）' },
  addOctave15BelowText: { text: 'オクターブ（下15度）' },
  addGClefChangeBeforeText: { text: '要素の前にト音記号' },
  addGClefChangeAfterText: { text: '要素の後にト音記号' },
  addFClefChangeBeforeText: { text: '要素の前にヘ音記号' },
  addFClefChangeAfterText: { text: '要素の後にヘ音記号' },
  addCClefChangeBeforeText: { text: '要素の前にハ音記号' },
  addCClefChangeAfterText: { text: '要素の後にハ音記号' },
  toggleStaccText: { text: 'スタッカート' },
  toggleAccentText: { text: 'アクセント' },
  toggleTenutoText: { text: 'テヌート' },
  toggleMarcatoText: { text: 'マルカート' },
  toggleStaccissText: { text: 'スタッカーティシモ' },
  toggleSpiccText: { text: 'スピカート' },
  // HELP MENU ITEM
  helpMenuTitle: { text: 'ヘルプ' },
  goToHelpPageText: { text: 'mei-friendヘルプページ' },
  goToCheatSheet: { text: 'mei-friendチートシート' },
  showChangelog: { text: 'mei-friend変更履歴' },
  goToGuidelines: { text: 'MEIガイドライン' },
  consultGuidelinesForElementText: { text: '現在の要素に対するガイドラインの項目' },
  provideFeedback: { text: 'フィードバックを提供' },
  resetDefault: { text: 'デフォルトにリセット' },

  // panel icons
  showMidiPlaybackControlBarButton: { description: 'MIDI再生コントロールバーの表示/非表示' },
  showFacsimileButton: { description: 'ファクシミリパネルの表示/非表示' },
  showAnnotationsButton: { description: 'アノテーションパネルの表示/非表示' },
  showSettingsButton: { description: '設定パネルの表示/非表示' },

  // Footer texts
  leftFooter: {
    // No translation needed for HTML links, 'heart', and place names
    html:
      'Hosted by <a href="https://iwk.mdw.ac.at" target="_blank">IWK</a> ' +
      'at <a href="https://mdw.ac.at" target="_blank">mdw</a>, with ' +
      heart +
      ' from Vienna. ' +
      '<a href="https://iwk.mdw.ac.at/impressum" target="_blank">Imprint</a>.',
  },
  loadingVerovio: { text: 'Verovioを読み込む' },
  verovioLoaded: { text: '読み込み完了' },
  convertedToPdf: { text: 'PDFに変換' },
  statusBarCompute: { text: '計算' },
  notationStaleXmlInvalid: { text: '描画を一時停止中 — 有効なXMLを待っています' },
  notationErrorBadgeLabel: { text: 'Verovioエラー:' },
  notationErrorBadgeLabelPlural: { text: 'Verovioエラー:' },
  notationWarningBadgeLabel: { text: 'Verovio警告:' },
  notationWarningBadgeLabelPlural: { text: 'Verovio警告:' },
  notationBadgeClickToExpand: { text: 'クリックで展開' },
  notationBadgeClickToContract: { text: 'クリックで折りたたむ' },
  middleFooterPage: { text: 'ページ' },
  middleFooterOf: { text: '全' },
  middleFooterLoaded: { text: '読み込み完了' },

  // コントロールメニュー
  verovioIcon: {
    description: `mei-friendのワーカー活動：
        時計回りの回転はVerovioの活動を示し、
        反時計回りの回転速度はワーカーの活動を示します`,
  },
  decreaseScaleButton: { description: '楽譜を縮小' },
  verovioZoom: { description: '楽譜のサイズを調整' },
  increaseScaleButton: { description: '楽譜を拡大' },
  pagination1: { html: 'ページ&nbsp;' },
  pagination3: { html: '&nbsp;の' },
  sectionSelect: { description: 'エンコードされたセクション/エンディング構造へ移動' },
  firstPageButton: { description: '最初のページに移動' },
  previousPageButton: { description: '前のページに移動' },
  paginationLabel: { description: 'ページナビゲーション：表示するページ番号を手動で入力するにはクリックしてください' },
  nextPageButton: { description: '次のページに移動' },
  lastPageButton: { description: '最後のページに移動' },
  flipCheckbox: { description: 'エンコードカーソル位置に自動的にページ移動' },
  flipButton: { description: 'エンコードカーソル位置にページを手動で移動' },
  breaksSelect: { description: '楽譜のシステム/ページ区切りの動作を定義' },
  breaksSelectNone: { text: 'なし' },
  breaksSelectAuto: { text: '自動' },
  breaksSelectMeasure: { text: '小節' },
  breaksSelectLine: { text: 'システム' },
  breaksSelectEncoded: { text: 'システムとページ' },
  breaksSelectSmart: { text: 'スマート' },
  choiceSelect: { description: '選択要素の表示コンテンツを選択します' },
  choiceDefault: { text: '(デフォルトの選択)' },
  noChoice: { text: '(利用可能な選択肢なし)' },
  updateControlsLabel: { text: '更新', description: 'エンコード変更後の楽譜の制御更新動作' },
  liveUpdateCheckbox: { description: 'エンコード変更後に楽譜を自動的に更新' },
  codeManualUpdateButton: { description: '楽譜を手動で更新' },
  engravingFontSelect: { description: '楽譜フォントの選択' },
  textFontSelect: { description: 'テキストフォントの選択' },
  backwardsButton: { description: '楽譜内を左に移動' },
  forwardsButton: { description: '楽譜内を右に移動' },
  upwardsButton: { description: '楽譜内を上に移動' },
  downwardsButton: { description: '楽譜内を下に移動' },
  speedLabel: {
    text: 'スピードモード',
    description: '大きなファイルのレンダリング時間を短縮するため、現在のページのみがVerovioに送信されます',
  },

  // PDF/印刷プレビューパネル
  pdfSaveButton: { text: 'PDFを保存', description: 'PDFとして保存' },
  pdfCloseButton: { description: '印刷ビューを閉じる' },
  pagesLegendLabel: { text: 'ページ範囲', singlePage: 'ページ', multiplePages: 'ページ' },
  selectAllPagesLabel: { text: 'すべて' },
  selectCurrentPageLabel: { text: '現在のページ' },
  selectFromLabel: { text: '開始:' },
  selectToLabel: { text: '終了:' },
  selectPageRangeLabel: { text: 'ページ範囲指定:' },
  pdfPreviewSpeedModeWarning: {
    text:
      'スピードモードがアクティブ化されているため、現在のページのみがPDFにレンダリングされます。' +
      'すべてのページから印刷範囲を選択するにはスピードモードのチェックを外してください。',
  },
  pdfPreviewNormalModeTitle: { text: 'PDFに保存するページ範囲を選択してください。' },

  // ファクシミリパネル
  facsimileIcon: { description: 'ファクシミリパネル' },
  facsimileDecreaseZoomButton: { description: '画像を縮小' },
  facsimileZoom: { description: '画像のサイズを調整' },
  facsimileIncreaseZoomButton: { description: '画像を拡大' },
  facsimileFullPageLabel: { text: '全体表示', description: 'ファクシミリ画像の全体表示' },
  facsimileFullPageCheckbox: { description: 'ファクシミリ画像の全体表示' },
  facsimileShowZonesLabel: { text: 'ゾーンボックスを表示', description: 'ファクシミリのゾーンボックスを表示' },
  facsimileShowZonesCheckbox: { description: 'ファクシミリのゾーンボックスを表示' },
  facsimileEditZonesCheckbox: { description: 'ファクシミリのゾーンを編集' },
  facsimileEditZonesLabel: { text: 'ゾーンを編集', description: 'ファクシミリのゾーンを編集' },
  facsimileCloseButton: { description: 'ファクシミリパネルを閉じる' },
  facsimileDefaultWarning: { text: '表示するファクシミリコンテンツはありません。' },
  facsimileNoSurfaceWarning: {
    text: 'このページにはsurface要素が見つかりません。\n(最初ののpb要素がない可能性があります。)',
  },
  facsimileNoZonesFullPageWarning: { text: 'ゾーンのないファクシミリは全体表示モードでのみ表示されます。' },
  facsimileImgeNotLoadedWarning: { text: '画像を読み込めませんでした' },

  // Drag'n'drop
  dragOverlayText: { text: 'ここに入力ファイルをドラッグしてください。' },

  // Public repertoire
  openUrlHeading: { text: 'URLで公開されたエンコーディングを開く' },
  openUrlInstructions: {
    text: '公開されたレパートリーから選択するか、下記にWebホストされた楽譜エンコーディングのURLを入力してください。注意: ホストサーバーはオリジン間リソース共有（CORS）をサポートしている必要があります。',
  },
  publicRepertoireSummary: { text: '公開レパートリー' },
  sampleEncodingsComposerLabel: { text: '作曲者:' },
  sampleEncodingsEncodingLabel: { text: 'エンコーディング:' },
  sampleEncodingsOptionLabel: { text: 'エンコーディングを選択...' },
  openUrlButton: { text: 'URLを開く' },
  openUrlCancel: { text: 'キャンセル' },
  proposePublicRepertoire: {
    html:
      '公開レパートリーへの ' +
      '<a href="https://github.com/mei-friend/mei-friend/issues/new?template=public_repertoire.md" target="_blank" >' +
      '追加提案' +
      '</a> を歓迎します。',
  },
  openUrlChooseEncodingText: { text: 'エンコーディングを選択...' },
  openUrlChooseComposerText: { text: '作曲者を選択...' },
  openUrlOpenEncodingByUrlText: { text: 'URLでWebホストされたエンコーディングを開く' },

  // GitHub actions modal
  githubActionsHeadingText: { text: 'GitHubアクションワークフローをリクエスト:' },
  githubActionStatusMsgWaiting: { text: 'GitHubがワークフローを処理している間お待ちください...' },
  githubActionStatusMsgFailure: { text: 'ワークフローの実行に失敗しました - GitHubステータス' },
  githubActionsRunCompletedMsg: { text: 'ワークフローの実行が完了しました：' },
  githubActionsRunFailedMsg: { text: 'ワークフローの実行を完了できませんでした：' },
  githubActionsGitHubStatusLink: { text: 'GitHub ステータス' },
  githubActionsRunButton: { text: 'ワークフローを実行' },
  githubActionsSupplyWorkpackageDefinition: { text: 'ワークパッケージ定義を指定' },
  githubActionsRequiresWorkpackageDefinition: {
    text: 'この GitHub Action にはワークパッケージ定義が必要です。mei-friend 設定で定義（定義 JSON オブジェクトの URL）を指定してください。',
  },
  githubActionsRunButtonReload: { text: 'MEIファイルを再読み込み' },
  githubActionsCancelButton: { text: 'キャンセル' },
  githubActionsInputSetterFilepath: { text: '現在のファイルパスを入力にコピー' },
  githubActionsInputSetterSelection: { text: '現在のMEI選択範囲を入力にコピー' },
  githubActionsNoSummaryProvided: {
    text: '要約はありません。詳細については上記の GitHub ステータスリンクを参照してください。',
  },
  githubActionsWaitingOpenLink: { text: 'GitHub でワークフローの状態を確認' },
  githubActionsDisabledTooltip: {
    text: 'このリポジトリのエンコーディングを開いて GitHub Actions のワークフローを実行してください。',
  },
  githubActionsDisabledDirtyTooltip: {
    text: 'GitHub Actions のワークフローを実行するにはローカルの変更をコミットしてください。',
  },
  githubActionsWorkpackageConfigInvalidResponse: {
    text: '指定された JSON 設定ファイルは予期されるスキーマに準拠していません。詳細はドキュメントをご確認ください。',
  },
  titleGithubActions: {
    text: 'GitHub Actions を使用',
    description: 'リポジトリで利用可能な場合に GitHub Actions と連携する',
  },
  enableGithubActions: {
    text: '利用可能な GitHub Actions を表示',
    description: 'GitHub メニューでリポジトリ内をナビゲートする際に利用可能な GitHub Actions を一覧表示',
  },
  supplyWorkpackageGithubActionsConfiguration: {
    text: 'ワークパッケージ定義',
    description: 'GitHub Actions ワークパッケージ定義ファイルを使用',
  },

  // Fork modals
  forkRepoGithubText: { text: 'GitHubリポジトリをフォーク' },
  forkRepoGithubExplanation: {
    text: '以下のリンクをクリックすると、次のリポジトリがmei-friendで編集用にGitHubでフォークされます:',
  },
  forkRepoGithubConfirm: { text: 'よろしいですか？' },
  forkRepositoryInstructions: {
    text: '公開レパートリーから選択するか、下記にGitHubでホストされたリポジトリのGitHub（ユーザーまたは組織）名とリポジトリ名を入力してください。フォークされたリポジトリはGitHubメニューから利用できるようになります。',
  },
  forkRepositoryGithubText: { text: 'GitHubリポジトリをフォーク' },
  forkRepertoireSummary: { text: '公開レパートリー' },
  forkRepertoireComposerLabel: { text: '作曲者:' },
  forkRepertoireOrganizationLabel: { text: '組織:' },
  forkRepertoireOrganizationOption: { text: 'GitHub組織を選択...' },
  forkRepertoireRepositoryLabel: { text: 'リポジトリ:' },
  forkRepertoireRepositoryOption: { text: 'エンコーディングを選択...' },
  forkRepositoryInputName: { placeholder: 'GitHubユーザーまたは組織' },
  forkRepositoryInputRepoOption: { text: 'リポジトリを選択' },
  forkRepositoryToSelectorText: { text: 'フォーク先: ' },
  forkRepositoryButton: { text: 'リポジトリをフォーク' },
  forkRepositoryCancel: { text: 'キャンセル' },
  forkProposePublicRepertoire: {
    html:
      '公開レパートリーへの ' +
      '<a target="_blank" href="https://github.com/mei-friend/mei-friend/issues/new?template=public_repertoire.md">' +
      '追加提案' +
      '</a> を歓迎します。',
  },

  // CodeMirror editor
  selectTagNameForEnclosure: { text: 'タグ名で囲む' },
  selectTagNameForEnclosureOkButton: { value: 'OK' },
  selectTagNameForEnclosureCancelButton: { value: 'キャンセル' },

  // Restore Solid session overlay
  solidExplanation: {
    description:
      'Solidはリンクトデータ（RDF）を使用してスタンドオフ注釈を作成するための分散型プラットフォームです。Solidにログインしてリンクトデータアノテーションを作成できるようになります。',
  },
  solidProvider: { description: 'Solid Identity Provider (IdP)を選択または独自のIdPを指定してください。' },
  solidLoginBtn: { text: 'ログイン' },
  solidOverlayCancel: { html: 'Solidセッションを復元中 - <span>esc</span>を押すか、こちらをクリックしてキャンセル' },
  solidWelcomeMsg: { text: 'ようこそ、' },
  solidLogout: { text: 'ログアウト' },
  solidLoggedOutWarning: {
    html: `mei-friendのSolid統合からログアウトしましたが、ブラウザはまだSolidにログインしています！
        <a id="solidIdPLogoutLink" target="_blank">ここをクリックしてSolidからログアウト</a>してください。`,
  },

  // Annotation panel
  annotationCloseButtonText: { text: '注釈パネルを閉じる' },
  hideAnnotationPanelButton: { description: '注釈パネルを閉じる' },
  closeAnnotationPanelButton: { description: '注釈パネルを閉じる' },
  markupToolsButton: { description: 'マークアップツール' },
  annotationToolsButton: { description: '注釈ツール' },
  annotationListButton: { description: '注釈リスト' },
  writeAnnotStandoffText: { text: 'Web注釈' },
  annotationToolDomainSelectorLegend: { text: '注釈の保存先を選択' },
  annotationToolTargetTypeSelectorLegend: {
    text: '対象の種類',
    description: '注釈の対象の種類を選択',
  },
  annotationToolTargetTypeElements: {
    description: '@plistを用いて選択したMEI要素に注釈を付けます。',
  },
  annotationToolTargetTypeElementsLabel: {
    text: '要素の列挙',
    description: '@plistを用いて選択したMEI要素に注釈を付けます。',
  },
  annotationToolTargetTypeRange: {
    description: '@startidと@endidを用いて選択したMEI要素の範囲に注釈を付けます',
  },
  annotationToolTargetTypeRangeLabel: {
    text: '要素の範囲',
    description: '@startidと@endidを用いて選択したMEI要素の範囲に注釈を付けます',
  },
  annotationToolTargetTypeInterval: {
    description: '@tstampと@tstamp2を用いて選択したMEI要素に対応する時間区間に注釈を付けます',
  },
  annotationToolTargetTypeIntervalLabel: {
    text: '拍の範囲',
    description: '@tstampと@tstamp2を用いて選択したMEI要素に対応する時間区間に注釈を付けます',
  },
  insertInlineAnnotationLegend: { text: '注釈を挿入' },
  insertStandoffAnnotationLegend: { text: 'スタンドオフ注釈を挿入' },
  annotationToolsIdentifyTitle: { text: '識別' },
  annotationToolsIdentifySpan: { text: '音楽オブジェクトを識別' },
  annotationToolsHighlightTitle: { text: 'ハイライト' },
  annotationToolsHighlightSpan: { text: 'ハイライト' },
  annotationToolsDescribeTitle: { text: '説明' },
  annotationToolsDescribeSpan: { text: '説明' },
  annotationToolsLinkTitle: { text: 'リンク' },
  annotationToolsLinkSpan: { text: 'リンク' },
  listAnnotations: { text: '注釈はありません。' },
  addWebAnnotation: { text: 'Web注釈を読み込む' },
  loadWebAnnotationMessage: { text: 'Web注釈またはWeb注釈コンテナのURLを入力してください' },
  loadWebAnnotationMessage1: { text: '提供されたURLを読み込むことができませんでした' },
  loadWebAnnotationMessage2: { text: 'もう一度お試しください' },
  noAnnotationsToDisplay: { text: '表示する注釈がありません' },
  flipPageToAnnotationText: { description: 'この注釈にページをめくる' },
  describeMarkup: { description: 'このマークアップを説明する' },
  deleteMarkup: { description: 'このマークアップを削除する' },
  deleteMarkupConfirmation: { text: 'このマークアップを削除してもよろしいですか？' },
  deleteAnnotation: { description: 'この注釈を削除' },
  deleteAnnotationConfirmation: { text: 'この注釈を削除してもよろしいですか？' },
  makeStandOffAnnotation: {
    description: 'スタンドオフステータス（RDF）',
    descriptionSolid: 'RDFとしてSolidに書き込む',
    descriptionToLocal: '新しいタブでスタンドオフ（RDF）注釈を開く',
  },
  makeInlineAnnotation: {
    description: 'インライン注釈をクリック',
    descriptionCopy: 'クリップボードに<annot> xml:idをコピー',
  },
  pageAbbreviation: { text: 'ページ' },
  elementsPlural: { text: '要素' },
  askForLinkUrl: { text: 'リンクするURLを入力してください' },
  drawLinkUrl: { text: '新しいタブで開く' },
  askForDescription: { text: '適用するテキストの説明を入力してください' },
  maxNumberOfAnnotationAlert: {
    text1: 'annot要素の数が設定可能な「注釈の最大数」を超えています',
    text2: '「注釈を表示」が設定されている場合、新しい注釈が生成され、表示されます。',
  },
  annotationsOutsideScoreWarning: {
    text: '&lt;score&gt;の外に配置された注釈を書き込むことはできません。',
  },
  rangedAnnotationInvalidSelection: {
    text1: '選択範囲の少なくとも1つの要素にxml:idがないため、注釈を書き込めません。',
    text2: '「編集」->「MEIにIDを追加」で識別子を付与してから、もう一度お試しください。',
  },
  annotationWithoutIdWarning: {
    text1: 'MEIアンカーポイントにxml:idがないため、注釈を書き込むことができません。',
    text2: '「操作」->「MEIの再レンダリング（ID付き）」を選択して識別子を割り当て、もう一度お試しください。',
  },
  // Markup menu マークアップメニュー
  respSelect: {
    text: 'マークアップの責任を選択',
    description: '責任のIDを選択',
  },
  selectionSelect: {
    text: 'マークアップのデフォルト選択',
    description:
      '新しく作成されたマークアップが選択された要素、アーティキュレーション、またはアクシデンタルを囲むかどうかを選択してください',
    labels: ['選択された要素', 'アーティキュレーション', 'アクシデンタル'],
    valuesDescriptions: [
      '選択された要素にマークアップを追加します。',
      '選択範囲内のアーティキュレーションにマークアップを追加します。',
      '選択範囲内のアクシデンタルにマークアップを追加します。',
    ],
  },
  alternativeEncodingsGrp: {
    text: '代替エンコーディング',
    description: '複数のバージョンを含むマークアップ要素。',
  },
  addChoiceText: {
    text: '<choice>',
    description: 'テキスト内の同じポイントの複数の代替エンコーディングをグループ化します。',
  },
  choiceSicCorr: {
    description: '<sic> に選択を入れて <corr> を追加します。',
  },
  choiceCorrSic: {
    description: '<corr> に選択を入れて <sic> を追加します。',
  },
  choiceOrigReg: {
    description: '<orig> に選択を入れて <reg> を追加します。',
  },
  choiceRegOrig: {
    description: '<reg> に選択を入れて <orig> を追加します。',
  },
  choiceContentTarget: {
    description: '<choice> の上にホバーしてこの要素のためにコンテンツを選択します。',
  },
  addSubstText: {
    text: '<subst>',
    description: '(置換) - テキスト内での組み合わせが単一の介入と見なされる場合に、転写要素をグループ化します。',
  },
  substAddDel: {
    description: '<add> に選択を入れて <del> を追加します。',
  },
  substDelAdd: {
    description: '<del> に選択を入れて <add> を追加します。',
  },
  substContentTarget: {
    description: '<subst> の上にホバーしてこの要素のためにコンテンツを選択します。',
  },
  editInterventionsGrp: {
    text: '編集介入',
    description: '編集介入をエンコードするために使用されるマークアップ要素。',
  },
  addSuppliedText: {
    text: '<supplied>',
    description: '転写者または編集者によって供給された素材を含みます。',
  },
  addUnclearText: {
    text: '<unclear>',
    description: '原文で確実に転写できない素材を含みます（読めないか聞き取れない）。',
  },
  addSicText: { text: '<sic>', description: '明らかに不正確または誤った素材を含みます。' },
  addCorrText: {
    text: '<corr>',
    description: '(訂正) - 明らかに誤った部分の正しい形を含みます。',
  },
  addOrigText: {
    text: '<orig>',
    description: '(原文) - 正規化または訂正されるのではなく、元の形に従っている素材を含みます。',
  },
  addRegText: {
    text: '<reg>',
    description: '(正規化) - ある意味で正規化または規格化された素材を含みます。',
  },
  descMarkupGrp: {
    text: '記述的なマークアップ',
    description: 'ソース素材への介入をエンコードするために使用されるマークアップ要素。',
  },
  addAddText: { text: '<add>', description: '(追加) - テキストへの追加をマークします。' },
  addDelText: {
    text: '<del>',
    description:
      '(削除) - 著者、書記、注釈者、または校正者によって削除された情報、削除されたもの、またはコピーテキストで不要または誤って指定されたものを含みます。',
  },
  missingParentIdWarning: {
    text: 'この操作は親要素にxml:idがある場合にのみ実行できます。まず文書にxml:idを追加してください。',
  },
  handleMissingParentIdAbort: {
    text: 'キャンセル',
  },
  handleMissingParentIdProceed: {
    text: 'MEIにIDを追加',
  },

  // MIDI
  midiSpeedmodeIndicator: {
    text: 'スピードモード',
    description:
      'スピードモードがアクティブです。現在のページのMIDIのみ再生します。エンコーディング全体を再生するには、このチェックボックスをオフにしてください。',
  },
  midiExpansionSelectorTitle: {
    text: 'MIDI再生用の展開要素を選択',
  },
  midiExpansionSelectorDisabledTitle: {
    text: 'スピードモードでは無効です（現在のページのみがレンダリングされます）。',
  },
  noExpansionOption: {
    text: '展開なし',
  },
  closeMidiPlaybackControlBarButton: { description: 'MIDI再生コントロールバーを非表示' },
  // mei-friend SETTINGS MENU
  meiFriendSettingsHeader: {
    text: 'mei-friend設定',
    description: 'mei-friend設定',
  },
  mfReset: {
    text: 'デフォルト',
    description: 'mei-friendのデフォルトにリセット',
  },
  filterSettings: {
    placeholder: '設定をフィルター',
    description: 'ここに入力して設定をフィルタリング',
  },
  closeSettingsButton: {
    description: '設定パネルを閉じる',
  },
  hideSettingsButton: {
    description: '設定パネルを閉じる',
  },
  titleGeneral: {
    text: '一般',
    description: '一般的なmei-friend設定',
  },
  selectToolkitVersion: {
    text: 'Verovioバージョン',
    description:
      'Verovioツールキットバージョンを選択' +
      '（3.11.0以前の古いバージョンに切り替える場合は、メモリの問題のためリフレッシュが必要です）',
  },
  toggleSpeedMode: {
    text: 'スピードモード',
    description:
      'Verovioスピードモードを切り替えます。' +
      'スピードモードでは、現在のページのみが' +
      '大きなファイルのレンダリング時間を短縮するためにVerovioに送信されます。',
  },
  selectIdStyle: {
    text: '生成されたxml:idsのスタイル',
    description:
      '新しく生成されたxml:idsのスタイル（既存のxml:idsは変更されません）' +
      '例：Verovioオリジナル："note-0000001318117900"、' +
      'Verovioベース36："nophl5o"、' +
      'mei-friendスタイル："note-ophl5o"',
  },
  addApplicationNote: {
    text: 'アプリケーションステートメントを挿入',
    description:
      'エンコーディングのMEIヘッダーの説明にアプリケーションステートメントを挿入し、' +
      'アプリケーション名、バージョン、最初の編集日、最後の編集日を識別します。',
  },
  selectLanguage: {
    text: '言語',
    description: 'mei-friendインターフェースの言語を選択します。',
  },

  // Drag select
  dragSelection: {
    text: 'ドラッグ選択',
    description: 'マウスドラッグで音符の要素を選択',
  },
  dragSelectNotes: {
    text: '音符を選択',
    description: '音符を選択',
  },
  dragSelectRests: {
    text: '休符を選択',
    description: '休符とリピート（rest、mRest、beatRpt、halfmRpt、mRpt）を選択',
  },
  dragSelectControlElements: {
    text: '配置要素を選択',
    description: '配置要素を選択（@placement属性を持つ要素: ' + att.attPlacement.join(', ') + '）',
  },
  dragSelectSlurs: {
    text: 'スラーを選択',
    description: 'スラーを選択（@curvature属性を持つ要素: ' + att.attCurvature.join(', ') + '）',
  },
  dragSelectMeasures: {
    text: '小節を選択',
    description: '小節を選択',
  },
  // Control menu
  controlMenuSettings: {
    text: '楽譜操作メニュー',
    description: '楽譜上部に表示される操作メニューの項目を定義します',
  },
  controlMenuFlipToPageControls: {
    text: 'ページめくりコントロールを表示',
    description: '楽譜操作メニューにページめくりコントロールを表示',
  },
  controlMenuUpdateNotation: {
    text: '楽譜更新コントロールを表示',
    description: '楽譜操作メニューに楽譜更新動作コントロールを表示',
  },
  controlMenuFontSelector: {
    text: '楽譜フォントセレクタを表示',
    description: '楽譜操作メニューに楽譜フォント（SMuFL）セレクタを表示',
  },
  controlMenuNavigateArrows: {
    text: 'ナビゲーション矢印を表示',
    description: '楽譜操作メニューに楽譜ナビゲーション矢印を表示',
  },
  controlMenuSpeedmodeCheckbox: {
    text: 'スピードモードチェックボックスを表示',
    description: '楽譜操作メニューにスピードモードチェックボックスを表示',
  },
  notationControlMenuOverflowIcon: {
    description: '追加の操作ボタンを表示',
  },

  facsimileControlMenuOverflowIcon: {
    description: '追加の操作ボタンを表示',
  },

  // MIDI Playback
  titleMidiPlayback: {
    text: 'MIDI再生',
    description: 'MIDI再生設定',
  },
  showMidiPlaybackContextualBubble: {
    text: '再生ショートカットを表示',
    description:
      'MIDI再生コントロールバーが閉じられたときに、ショートカット（左下隅にバブルが表示され、クリックしてすぐに再生を開始できます）を表示させます',
  },
  showMidiPlaybackControlBar: {
    text: 'MIDI再生コントロールバーを表示',
    description: 'MIDI再生コントロールバーを表示',
  },
  scrollFollowMidiPlayback: {
    text: 'MIDI再生に合わせてスクロール',
    description: '現在のページのMIDI再生に合わせて楽譜パネルをスクロール',
  },
  pageFollowMidiPlayback: {
    text: 'ページに合わせてMIDI再生',
    description: 'MIDI再生に合わせて自動的にページをめくります',
  },
  highlightCurrentlySoundingNotes: {
    text: '現在の演奏中の音符を強調表示',
    description: 'MIDI再生中に楽譜パネルで現在演奏中の音符を視覚的に強調表示します',
  },
  selectMidiExpansion: {
    text: '再生拡張',
    description: 'MIDI再生に使用される拡張要素を選択',
  },

  // Transposition
  transposeInterval: {
    text: '音程で移調',
    description: '最も一般的な音程（Verovioはベース40システムをサポート）による音程でエンコードを移調',
    labels: [
      '完全一度',
      '増四度',
      '減二度',
      '短2度',
      '長2度',
      '増2度',
      '減3度',
      '短3度',
      '長3度',
      '増3度',
      '減4度',
      '完全4度',
      '増4度',
      '減5度',
      '完全5度',
      '増5度',
      '減6度',
      '短6度',
      '長6度',
      '増6度',
      '減7度',
      '短7度',
      '長7度',
      '増7度',
      '減8度',
      '完全8度',
    ],
  },
  // Transposition
  transposeKey: {
    text: 'キーに移調',
    description: 'キーに移調',
    labels: [
      'C#メジャー / A#マイナー',
      'F#メジャー / D#マイナー',
      'Bメジャー / G#マイナー',
      'Eメジャー / C#マイナー',
      'Aメジャー / F#マイナー',
      'Dメジャー / Bマイナー',
      'Gメジャー / Eマイナー',
      'Cメジャー / Aマイナー',
      'Fメジャー / Dマイナー',
      'B♭メジャー / Gマイナー',
      'E♭メジャー / Cマイナー',
      'A♭メジャー / Fマイナー',
      'D♭メジャー / B♭マイナー',
      'G♭メジャー / E♭マイナー',
      'C♭メジャー / A♭マイナー',
    ],
  },
  transposeDirection: {
    text: '音高の方向',
    description: '移調の音高の方向（上/下）',
    labels: ['上', '下', '最も近い'],
  },
  transposeButton: {
    text: '移調',
    description: '移調を楽譜に適用します。エンコーディングは変更されません。',
  },

  // Renumber measures
  renumberMeasureContinueAcrossIncompleteMeasures: {
    text: '不完全な小節を振り直し続ける',
    description: '不完全な小節（@metcon="false"の場合）を振り直し続ける',
  },
  renumberMeasuresUseSuffixAtMeasures: {
    text: '不完全な小節に接尾辞を使用',
    description: '不完全な小節に番号の接尾辞を使用（例：23-cont）',
    labels: ['なし', '-cont'],
  },
  renumberMeasuresContinueAcrossEndings: {
    text: 'エンディングを振り直し続ける',
    description: 'エンディングを振り直し続ける',
  },
  renumberMeasuresUseSuffixAtEndings: {
    text: 'エンディングに接尾辞を使用',
    description: 'エンディングに番号の接尾辞を使用（例：23-a）',
  },

  // Annotations
  titleAnnotations: {
    text: '注釈',
    description: '注釈設定',
  },
  showAnnotations: {
    text: '注釈を表示',
    description: '楽譜に注釈を表示',
  },
  showAnnotationPanel: {
    text: '注釈パネルを表示',
    description: '注釈パネルを表示',
  },
  annotationDisplayLimit: {
    text: '注釈の最大数',
    description: '表示する注釈の最大数（大きな数値はmei-friendを遅くする可能性があります）',
  },

  // Facsimile
  titleFacsimilePanel: {
    text: 'ファクシミリパネル',
    description: 'ソース版のファクシミリ画像を表示します（利用可能な場合）',
  },
  showFacsimilePanel: {
    text: 'ファクシミリパネルを表示',
    description: 'ファクシミリパネルで提供されたソース版のスコアイメージを表示',
  },
  selectFacsimilePanelOrientation: {
    text: 'ファクシミリパネルの位置',
    description: '楽譜に対するファクシミリパネルの位置を選択',
    labels: ['左', '右', '上', '下'],
  },
  facsimileZoomInput: {
    text: 'ファクシミリのズーム（％）',
    description: 'ファクシミリのズームレベル（パーセント単位）',
  },
  showFacsimileFullPage: {
    text: 'フルページを表示',
    description: 'フルページでファクシミリを表示',
  },
  showFacsimileZones: {
    text: 'ファクシミリゾーンボックスを表示',
    description: 'ファクシミリゾーンの境界ボックスを表示',
  },
  editFacsimileZones: {
    text: 'ファクシミリゾーンを編集',
    description: 'ファクシミリゾーンを編集（境界ボックスをファクシミリゾーンにリンクします）',
  },
  showFacsimileTitles: {
    text: 'ファクシミリのタイトルを表示',
    description: 'ソース画像の上にファクシミリのタイトルを表示',
  },
  titleMeiToolbox: { text: 'MEI ツールボックス', description: 'エディターの横のパネルで行うエンコーディングのチェックと操作' },
  showMeiToolbox: { text: 'MEI ツールボックスを表示', description: 'チェック、変換、番号付け直し、ID、ファクシミリ、再生成の各タブを持つ MEI ツールボックスを表示します' },
  selectMeiToolboxOrientation: {
    text: 'MEI ツールボックスの位置',
    description: 'エディターに対する MEI ツールボックスの位置を選択します',
    labels: ['左', '右', '上', '下'],
  },

  // Supplied element
  titleSupplied: {
    text: '編集コンテンツの処理',
    description: '編集マークアップの処理を制御',
  },
  showMarkup: {
    text: '編集マークアップ要素を表示',
    description: '編集マークアップ要素に含まれるすべての要素を強調表示',
  },
  markupToPDF: {
    text: 'PDFにマークアップを含める',
    description: 'PDFに編集マークアップ要素を含める',
  },
  alternativeVersionContent: {
    text: '代替エンコーディングのデフォルトコンテンツを選択',
    description: '新しく作成された代替エンコーディングが空であるか、元の読み物のコピーであるかを選択',
    labels: ['空', 'コピー'],
  },
  suppliedColor: {
    text: '<supplied>のハイライトカラーを選択',
    description: '<supplied>のハイライトカラーを選択',
  },
  unclearColor: {
    text: '<unclear>のハイライトカラーを選択',
    description: '<unclear>のハイライトカラーを選択',
  },
  sicColor: {
    text: '<sic>のハイライトカラーを選択',
    description: '<sic>のハイライトカラーを選択',
  },
  corrColor: {
    text: '<corr>のハイライトカラーを選択',
    description: '<corr>のハイライトカラーを選択',
  },
  origColor: {
    text: '<orig>のハイライトカラーを選択',
    description: '<orig>のハイライトカラーを選択',
  },
  regColor: {
    text: '<reg>のハイライトカラーを選択',
    description: '<reg>のハイライトカラーを選択',
  },
  addColor: {
    text: '<add>のハイライトカラーを選択',
    description: '<add>のハイライトカラーを選択',
  },
  delColor: {
    text: '<del>のハイライトカラーを選択',
    description: '<del>のハイライトカラーを選択',
  },

  // EDITOR SETTINGS / CODEMIRROR SETTINGS
  editorSettingsHeader: {
    text: 'エディタ設定',
  },
  cmReset: {
    text: 'デフォルト',
    description: 'mei-friendのデフォルトにリセット',
  },
  titleAppearance: {
    text: 'エディタの外観',
    description: 'エディタの外観を制御します',
  },
  zoomFont: {
    text: 'フォントサイズ（％）',
    description: 'エディタのフォントサイズを変更します（パーセント単位）',
  },
  theme: {
    text: 'テーマ',
    description: 'エディタのテーマを選択',
  },
  matchTheme: {
    text: '楽譜がテーマに一致',
    description: '楽譜をエディタのカラーテーマに合わせる',
  },
  tabSize: {
    text: 'インデントサイズ',
    description: '各インデントレベルに対するスペース文字の数',
  },
  lineWrapping: {
    text: '行の折り返し',
    description: 'パネルの末尾で行が折り返されるかどうか',
  },
  lineNumbers: {
    text: '行番号',
    description: '行番号を表示',
  },
  firstLineNumber: {
    text: '最初の行番号',
    description: '最初の行番号を設定',
  },
  foldGutter: {
    text: 'コードの折りたたみ',
    description: '折りたたみガターを介したコードの折りたたみを有効にする',
  },
  titleEditorOptions: {
    text: 'エディタの動作',
    description: 'エディタの動作を制御します',
  },
  autoValidate: {
    text: '自動検証',
    description:
      '各編集後にエンコーディングを自動的に検証します。無効の場合は、MEI ツールボックスの「検証」ボタンを使うか、検証ステータスアイコンをクリックして検証します。',
  },
  schemaValidate: {
    text: 'スキーマ検証',
    description:
      'エンコーディングをその RelaxNG スキーマに対して検証します。対象は、エンコーディングで指定されたスキーマ (xml-model) またはその MEI バージョンが定める要素、属性、値です',
  },
  schematronValidate: {
    text: 'Schematron検証',
    description:
      'スキーマ検証の後、スキーマに埋め込まれたSchematronルールに対しても検証します。エディターが2秒間操作されないと開始し、変更のたびに最初からやり直します。大きなエンコーディングでは時間がかかります。MEI 4.0.1、5.0および5.1のスキーマでは既定で有効です。その他のスキーマでは数秒長くかかります。',
  },
  validatorEngine: {
    text: 'スキーマ検証エンジン',
    description:
      'RelaxNGスキーマに対して符号化を検証するためのライブラリ: ' +
      'libxml2（Verovioが提供するWebAssemblyビルド）、または ' +
      'salve（JavaScript）。salveはエラーごとに1件のメッセージを出し、該当する要素と属性を示します',
  },
  autoCloseBrackets: {
    text: '自動的に括弧を閉じる',
    description: '入力時に自動的に括弧を閉じる',
  },
  autoCloseTags: {
    text: '自動的にタグを閉じる',
    description: '入力時に自動的にタグを閉じる',
    type: 'bool',
  },
  matchTags: {
    text: 'タグの一致',
    description: 'エディタカーソル周りの一致したタグを強調表示',
  },
  showLinkedElements: {
    text: 'リンク要素を表示',
    description: '選択された要素から参照される要素（startid/endid/plistなど）をエディタと楽譜でハイライト表示する',
  },
  showTrailingSpace: {
    text: 'トレーリングスペースを強調表示',
    description: '行末の不要なトレーリングスペースを強調表示',
  },
  keyMap: {
    text: 'キーマップ',
    description: 'キーマップを選択',
  },

  // Verovio settings
  verovioSettingsHeader: {
    text: 'Verovio設定',
  },
  vrvReset: {
    text: 'デフォルト',
    description: 'mei-friendのデフォルトにVerovioをリセット',
  },
  safariAutoValidateWarning: {
    text:
      'Safariではワーカー内で検証を実行できないため、' +
      'mei-friendはブラウザーのウィンドウ自体で検証を行います。' +
      '自動検証を有効にしていると、変更のたびに画面が短時間停止し、' +
      '符号化が大きいほど長くなります。検証状態のアイコンをクリックして' +
      '必要なときだけ検証するには、自動検証をオフにしてください。',
  },

  // main.js alert messages
  githubLoggedOutWarning: {
    text: `mei-friendのGitHub統合からログアウトしましたが、お使いのブラウザはまだGitHubにログインしています！
          <a href="https://github.com/logout" target="_blank">こちらをクリックしてGitHubからログアウト</a>してください。`,
  },
  generateUrlError: {
    text: 'ローカルファイルのURLを生成できません',
  },
  generateUrlSuccess: {
    text: 'URLがクリップボードに正常にコピーされました',
  },
  generateUrlNotCopied: {
    text: 'URLがクリップボードにコピーされませんでした。もう一度お試しください。',
  },
  errorCode: { text: 'エラーコード' },
  submitBugReport: { text: 'バグ報告を提出' },
  loadingSchema: { text: 'スキーマを読み込み中' },
  schemaLoaded: { text: 'スキーマが読み込まれました' },
  noSchemaFound: { text: 'MEI内でスキーマ情報が見つかりません' },
  schemaNotFound: { text: 'スキーマが見つかりません' },
  errorLoadingSchema: { text: 'スキーマの読み込み中にエラーが発生しました' },
  notValidated: { text: '検証されていません。ここをクリックして検証してください。' },
  validatingAgainst: { text: '検証中' },
  validatedAgainst: { text: '検証済み' },
  validationMessages: { text: '検証メッセージ' },
  schemaValidation: { text: 'スキーマ検証' },
  schematronValidation: { text: 'Schematron検証' },
  schematronValidationRunning: { text: '実行中…' },
  validationSwitchedOff: { text: '無効' },
  schematronValidationNoRules: { text: 'スキーマにSchematronルールがありません' },
  validationComplete: { text: '検証完了' },
  validationFailed: { text: '検証に失敗しました' },
  noErrors: { text: 'エラーなし' },
  errorsFound: { text: 'エラーが見つかりました（エラー数：5）' },

  // GitHub-menu.js
  githubRepository: { text: 'リポジトリ' },
  githubBranch: { text: 'ブランチ' },
  githubFilepath: { text: 'ファイルパス' },
  githubCommit: { text: 'コミット' },
  githubCommitButton: { classes: { commitAsNewFile: { value: '新しいファイルとしてコミット' } }, value: 'コミット' },
  // Let's Encode! campaign mode (see lib/lets-encode.js)
  splashLetsEncode: {
    html:
      "<p><strong>Let's\u00a0Encode!</strong>からエンコード作業のためにお越しいただきました。mei-friendは、「Let's\u00a0Encode!」がこの作業のために提供しているエディタの一つです。作業中は<strong>タスク管理</strong>メニュー（左上）の<strong>保存</strong>で進捗を随時保存し、終わったら<strong>タスクを完了</strong>を選んで、成果をキャンペーンに提供してください。</p>",
  },
  letsEncodeCompleteTaskButton: { text: 'タスクを完了' },
  letsEncodeMenuLabel: { text: 'タスク管理' },
  letsEncodeLoggedInAs: { text: 'ログイン中:' },
  letsEncodeSaveButton: { text: '保存' },
  letsEncodeSaving: { text: '作業内容を保存しています…' },
  letsEncodeSaveFailed: { text: '作業内容を保存できませんでした。' },
  letsEncodeDismiss: { value: '閉じる' },
  letsEncodeLastSave: { text: '最終保存:' },
  letsEncodeLastAutosave: { text: '自動保存:' },
  letsEncodeSavedAt: { text: '保存日時:' },
  letsEncodeExpiresAt: { text: '期限:' },
  letsEncodeTimeRemaining: { text: '以内にタスクを完了してください' },
  letsEncodeHoursShort: { text: '時間' },
  letsEncodeMinutesShort: { text: '分' },
  letsEncodeDaysShort: { text: '日' },
  letsEncodeAgo: { text: '{n}前' },
  letsEncodeJustNow: { text: 'たった今' },
  letsEncodeTimeExpired: { text: 'このタスクの期限が過ぎました' },
  letsEncodeAutosaveMinutes: {
    title: '自動保存の間隔（分）',
    description: '編集中に作業内容を自動保存する間隔（分）です。変更がある場合にのみ保存されます。0にすると自動保存はオフになります。',
  },
  titleLetsEncode: { title: 'Let\'s\u00a0Encode!', description: "作業中の「Let's\u00a0Encode!」タスクの設定" },
  letsEncodeAbandonTaskButton: { text: 'タスクを中止' },
  letsEncodeKeepWorking: { value: '作業を続ける' },
  letsEncodeCompleteAnyway: { value: 'このままタスクを完了' },
  letsEncodeAbandonConfirm: { value: 'タスクを中止' },
  letsEncodeNoChangesPrompt: { text: 'このエンコードは変更されていません。それも貢献になります。タスクを完了すると、変更が不要だったことが記録されます。作業を続けることもできます。' },
  letsEncodeConfirmCompletePrompt: { text: "このタスクを完了しますか？作業内容は保存されて「Let's\u00a0Encode!」に渡され、タスクは終了します。" },
  letsEncodeValidating: { text: '符号化をチェックしています…' },
  letsEncodeInvalidPrompt: {
    text: 'あなたの符号化はまだ有効なMEIではありません。タスクは有効になってはじめて完了できます。検証レポートに問題とその箇所が示されています。その間も作業の保存は続けられます。',
  },
  letsEncodeCannotValidatePrompt: {
    text: '現在、符号化をチェックできません。タスクは有効なMEIと確認されてはじめて完了できます。作業を保存して、後ほどもう一度お試しください。',
  },
  letsEncodeAbandonPrompt: { text: "このタスクを中止しますか？すでに保存した内容も含め、このタスクでの作業は失われます。また、タスクが完了しなかったことが「Let's\u00a0Encode!」に通知されます。" },
  letsEncodeLoading: { text: "「Let's\u00a0Encode!」からタスクを読み込んでいます…" },
  letsEncodeLogoLinkTitle: { text: "「Let's\u00a0Encode!」のキャンペーンを新しいタブで開く（タスクはここで開いたままです）" },
  letsEncodeDragOverlayText: { text: "「Let's\u00a0Encode!」のタスク中は、他のファイルを開くことはできません。" },
  letsEncodeCommitting: { text: 'タスクを完了しています…' },
  letsEncodeCompleted: { text: "タスクが完了しました。「Let's\u00a0Encode!」に戻ります…" },
  letsEncodeCommitFailed: { text: 'タスクを完了できませんでした。' },
  letsEncodeRetryButton: { value: '再試行' },
  letsEncodeAbandonButton: { value: "「Let's\u00a0Encode!」に戻る" },
  letsEncodeNoCampaignError: {
    text: "この「Let's\u00a0Encode!」のリンクは不完全です。キャンペーンが指定されていないため、結果を報告する先がありません。「Let's\u00a0Encode!」に戻り、もう一度タスクを開いてください。",
  },
  letsEncodeMissingParameterError: { text: "「Let's\u00a0Encode!」からの引き渡しに必要なパラメータがありません:" },
  letsEncodeFileError: { text: '引き渡されたファイルをGitHubで開けませんでした。' },
  letsEncodeCloneError: { text: 'GitHubからタスクを読み込めませんでした。' },
  letsEncodeRemoteChangedError: { text: '作業中にGitHub上でファイルが変更されたため、作業内容を保存できませんでした。' },
  commitLog: { text: 'コミットログ' },
  githubDate: { text: '日付' },
  githubAuthor: { text: '著者' },
  githubMessage: { text: 'メッセージ' },
  none: { text: 'なし' },
  commitFileNameText: { text: 'ファイル名' },
  cloneError: { text: 'リポジトリのクローン中にエラーが発生しました。' },
  repoTooLargeError: { text: 'リポジトリが大きすぎてクローンできません: ' },
  repoSizeWarning: {
    text: 'GitHubから要求されたファイルを開くには、mei-friendはこのかなり大きなリポジトリをクローンする必要があります。本当に続行しますか？ ダウンロードされるデータ量: ',
  },
  repoSizeWarningCancel: {
    text: 'キャンセル',
  },
  repoSizeWarningProceed: {
    text: '続行',
  },
  forkRepository: { text: 'リポジトリをフォーク' },
  forkError: { text: '申し訳ありません、リポジトリをフォークできませんでした' },
  forkBranchMissingError: {
    text: '申し訳ありません、既存のフォークにはリクエストされたブランチが含まれておらず、そこに作成することもできませんでした。フォークを更新または削除して、もう一度お試しください。ブランチ',
  },
  loadingFile: { text: 'ファイルを読み込み中' },
  loadFileError: { text: '申し訳ありません、リポジトリからファイルを読み込めませんでした' },
  loadingFromGithub: { text: 'GitHubから読み込み中' },
  logOut: { text: 'ログアウト' },
  githubLogout: { text: 'ログアウト' },
  selectRepository: { text: 'リポジトリを選択' },
  selectBranch: { text: 'ブランチを選択' },
  commitMessageInput: { placeholder: 'mei-friendオンラインで更新' },
  reportIssueWithEncoding: { value: 'エンコーディングの問題を報告' },
  clickToOpenInMeiFriend: { text: 'mei-friendで開くにはクリックしてください' },
  repoAccessError: { text: '申し訳ありません、指定されたユーザーまたは組織のリポジトリにアクセスできません' },
  allComposers: { text: 'すべての作曲家' },

  // Utils renumber measures
  renumberMeasuresModalText: { text: '小節番号を更新' },

  // Code checker @accid.ges
  accidGesCodeCheckerTitle: { text: '@accid.ges属性をチェック（調号、小節ごとのaccids、タイ）' },
  metConCodeCheckerTitle: {
    text: '拍子との整合性をチェック（各譜表で少なくとも1つのレイヤーが拍子記号の示す拍数を持つこと）。',
  },
  codeCheckerFix: { text: '修正' },
  codeCheckerFixAll: { text: 'すべて修正' },
  codeCheckerIgnore: { text: '無視' },
  codeCheckerIgnoreAll: { text: 'すべて無視' },
  codeCheckerStop: { text: '停止' },
  codeCheckerStopped: { text: 'チェックを停止しました。' },
  codeCheckerCheckingCode: { text: 'コードをチェック中...' },
  codeCheckerNoAccidMessagesFound: { text: 'すべてのaccid.ges属性が正しいようです' },
  codeCheckerMeterConformanceMessage: { text: 'すべての小節が拍子記号に合致しています。' },
  codeCheckerMeasure: { text: '小節' },
  codeCheckerStaff: { text: '譜表' },
  codeCheckerNote: { text: '音符' },
  codeCheckerHasBoth: { text: '両方を持つ' },
  codeCheckerHasMultiple: { text: '複数を持つ' },
  codeCheckerKeepOne: { text: '1つを残す' },
  codeCheckerAnd: { text: 'および' },
  codeCheckerHasADurationOf: { text: 'の長さは' },
  codeCheckerInsteadOf: { text: 'ではなく' },
  codeCheckerRemove: { text: '削除' },
  codeCheckerFixTo: { text: '次に修正' },
  codeCheckerAdd: { text: '追加' },
  codeCheckerWithContradictingContent: { text: '矛盾するコンテンツを持つ' },
  codeCheckerWithAgreeingContent: { text: '内容は一致' },
  codeCheckerTiedNote: { text: 'タイした音符' },
  codeCheckerNotSamePitchAs: { text: '同じ音高ではありません' },
  codeCheckerNotSameOctaveAs: { text: '同じオクターブではありません' },
  codeCheckerNotSameAsStartingNote: { text: '開始音符と同じではありません' },
  codeCheckerExtra: { text: '余分な' }, // 余分な
  codeCheckerHasExtra: { text: '余分な' }, // 余分な
  codeCheckerLacksAn: { text: '持っていません' },
  codeCheckerBecauseAlreadyDefined: { text: '以前に同じ要素が定義されているため' },
  linkedElementsCodeCheckerTitle: {
    text: 'リンクされた要素のチェック（startid、endid、plistおよびその他のリンク属性による参照）。',
  },
  codeCheckerNoLinkedElementsIssues: {
    text: 'リンクされた要素への参照はすべて符号化内に見つかりました。',
  },
  codeCheckerLinkedElementNotFound: { text: '— 参照先が符号化内に見つかりません' },
  codeCheckerLinkingAttrEmpty: { text: '— リンク属性に値がありません' },
  codeCheckerPlistMultipleBlanks: { text: '— 項目間に余分な空白または連続した空白があります' },

  // Lyrics entry in the notation
  lyricsEntryNoNote: { text: '歌詞を入力するには、音符、和音、または音節を選択してください。' },
  lyricsEntryMarkup: { text: 'この音節にはマークアップが含まれています。エンコーディングで編集してください。' },
  lyricsEntrySeveralSyllables: {
    text: 'この音符には、歌詞の同じ番に複数の音節があります。エンコーディングで編集してください。',
  },
  lyricsEntryEndOfLine: { text: '最後の音符に達しました。貼り付けた音節が {n} 個残っています。' },
  lyricsEntryNotWritten: { text: '音節をエンコーディングに書き込めませんでした。' },
  lyricsEntryNotShown: { text: '音符を楽譜に表示できなかったため、歌詞入力を終了しました。' },
  lyricsEntryPull: { text: '前へ引く: クリックまたはドラッグで、この音節とそれ以降の音節を前の音符へ移動します' },
  lyricsEntryPush: { text: '後ろへ送る: クリックまたはドラッグで、この音節とそれ以降の音節を後ろの音符へ移動します' },
  lyricsEntryNoPull: { text: '歌詞を前へ引けるのは、直前に音節のない音符がある場合だけです。' },
  lyricsEntryNoPush: {
    text: '歌詞を後ろへ送れるのは、次の休符までの間に音節のない音符が続く場合だけです。',
  },
  lyricsEntryNothingToMove: { text: 'ここには、前へ引いたり後ろへ送ったりできる音節がありません。' },

  // Warning for missing ids
  missingIdsWarningAlert: {
    text: '「XML内の選択された要素にスクロールできません。要素にIDを追加してください。',
  },
};
