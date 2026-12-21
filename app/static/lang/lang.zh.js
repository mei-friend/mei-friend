/**
 * Language file for Chinese (zh)
 * Thanks to Jian Jiang for proofreading and substantial corrections.
 */

import * as att from '../lib/attribute-classes.js';
import { heart } from '../css/icons.js';
import { getChangelogUrl, getDocsUrl } from '../lib/utils.js';

export const lang = {
  // Splash screen
  aboutMeiFriend: { text: '关于 mei-friend' },
  showSplashScreen: {
    text: '加载时显示启动画面',
    description: '当应用程序加载时显示 mei-friend 启动画面',
  },
  splashUpdateIndicator: {
    html: `
      自您上次确认启动画面以来，以下文本已更新。有关详细信息，请<a href="${getChangelogUrl()}" target="_blank">查阅更新日志</a>。`,
  },
  splashLastUpdated: { text: '文本最后更新于：' },
  splashBody: {
    html: `
      <p>
        mei-friend 是一个 <a href="https://music-encoding.org" target="_blank">音乐编码</a> 编辑器，托管在
        <a href="https://mdw.ac.at" target="_blank">维也纳音乐与表演艺术大学</a>。
        请查阅我们的<a href="${getDocsUrl()}" target="_blank">详细文档</a>以获取更多信息。
      </p>
      <p>
        尽管 mei-friend 是一个基于浏览器的应用程序，但您的个人数据（包括您正在编辑的编码和应用程序设置）存储在您浏览器的<a href="https://developer.mozilla.org/en-US/docs/Web/API/Window/localStorage" target="_blank">本地存储</a>中，并未存储在我们的服务器上。为保护您的 GitHub 访问凭据，您的 GitHub 登录会话（包括您的访问令牌）保存在 mei-friend 服务器上，而不是您的浏览器中；您的浏览器仅保存一个不透明的会话标识符。
      </p>
      <p>
        仅当您明确请求时（例如，当您登录 GitHub，从 GitHub 仓库加载您的编码或提交到 GitHub 仓库，或当您请求运行 GitHub Action 工作流时），数据才会传输到 GitHub。同样，仅当您明确请求时（例如，当您登录 Solid，或加载或保存独立注释时），数据才会传输到您选择的 Solid 提供商。为确保您的访问凭据安全，与 GitHub 的所有交互都通过由维也纳音乐与表演艺术大学托管的代理服务器进行路由，该服务器会将您登录会话中的凭据附加到这些请求上。该服务器充当您的浏览器和 GitHub 之间的中介，不会存储通过它传输的内容；与任何 Web 服务器一样，请求元数据（例如您访问的仓库和文件的名称）可能会出现在其技术日志中。
      </p>
      <p>
        我们使用 <a href="https://matomo.org/" target="_blank">Matomo</a>
        收集匿名使用统计信息。这些信息包括您的截断 IP 地址（允许国家级地理位置但不能进一步识别）、您的浏览器和操作系统、您从哪里到达（即，引用网站）、访问的时间和持续时间以及访问的页面。
        这些信息存储在运行在维也纳音乐与表演艺术大学服务器上的 Matomo 实例中，不会与任何第三方共享。
      </p>
      <p>
        鲁特类指法谱使用由 Paul Overell 开发的 
        <a href="https://bitbucket.org/bayleaf/luteconv/" target="_blank">luteconv</a>转换为 MEI，通过由 Stefan Szepe 开发的
        <a href="https://codeberg.org/mdwRepository/luteconv-webui" target="_blank">luteconv-webui 服务</a> 托管于
        <a href="https://luteconv.mdw.ac.at" target="_blank">维也纳音乐与表演艺术大学</a> 。
        该服务在转换过程中创建您编码的 Web 可访问副本，但这些副本仅通过唯一的链接哈希值可访问，并会定期删除。
      </p>
      <p>
        Verovio 工具包从 <a href="https://verovio.org" target="_blank">https://verovio.org</a> 加载，由
        <a href="https://rism.digital/" target="_blank">瑞士 RISM 数字</a> 托管。
        这使得 mei-friend 能够保持最新的工具包版本，并通过设置面板提供所有支持版本的选择。
        因此，当使用 mei-friend 时，您的 IP 地址将对 RISM 数字可见。
      </p>
      <p>
        MIDI 回放使用 Google Magenta 提供的 SGM_plus 音色，并通过 googleapis.com 提供。
        当启动 MIDI 回放时，您的 IP 地址将对 Google 可见。如果您不希望这样，请不要使用 MIDI 回放功能。
      </p>
      <p>
        mei-friend 由
        <a href="https://iwk.mdw.ac.at/werner-goebl" target="_blank">Werner Goebl</a> 和
        <a href="https://iwk.mdw.ac.at/david-weigl" target="_blank">David M. Weigl</a> 在
        维也纳音乐与表演艺术大学的音乐声学系开发，
        并根据
        <a href="https://spdx.org/licenses/AGPL-3.0-or-later.html" target="_blank">GNU Affero 通用公共许可证第3版</a>
        许可。请查阅我们的
        <a href="${getDocsUrl('about/')}" target="_blank">致谢页面</a>以获取有关贡献者和我们项目中重用的开源组件的更多信息。感谢我们的同事们的贡献和指导。
      </p>
      <p>
        mei-friend Web 应用程序的开发由
        <a href="https://fwf.ac.at" target="_blank">奥地利科学基金会（FWF）</a> 项目
        <a href="https://iwk.mdw.ac.at/signature-sound-vienna/" target="_blank">P 34664-G（维也纳签名声音）</a>、<a href="https://e-laute.info" target="_blank">I 6019（E-LAUTE）</a> 和 <a href="https://lets-encode.mdw.ac.at" target="_blank">PAT 2277625（Let's\u00a0Encode!）</a> 资助。
      </p>`,
  },
  splashGotItButtonText: { text: '知道了！' },
  splashVersionText: { text: '版本' },
  splashAlwaysShow: {
    text: '始终显示此启动画面',
    description: '应用程序加载时始终显示此启动画面',
  },
  splashAlwaysShowLabel: {
    text: '始终显示此启动画面',
    description: '应用程序加载时始终显示此启动画面',
  },

  // Main menu bar
  githubLoginLink: { text: '登录' },

  month: {
    jan: '一月',
    feb: '二月',
    mar: '三月',
    apr: '四月',
    may: '五月',
    jun: '六月',
    jul: '七月',
    aug: '八月',
    sep: '九月',
    oct: '十月',
    nov: '十一月',
    dec: '十二月',
  },

  // FILE MENU ITEM
  fileMenuTitle: { text: '文件' },
  openMeiText: { text: '打开文件' },
  openUrlText: { text: '打开 URL' },
  openExample: {
    text: '公共曲目',
    description: '打开公共领域曲目列表',
  },
  importMusicXml: { text: '导入 MusicXML' },
  importHumdrum: { text: '导入 Humdrum' },
  importPae: { text: '导入 PAE，ABC' },
  saveMeiText: { text: '保存 MEI' },
  saveMeiBasicText: { text: '另存为 MEI 基本版' },
  saveMusicXml: { text: '另存为 MusicXML' },
  musicXmlExportFailed: { text: 'MusicXML 导出失败' },
  saveSvg: { text: '保存 SVG' },
  saveMidi: { text: '保存 MIDI' },
  printPreviewText: { text: '预览 PDF' },
  generateUrlText: { text: '生成 mei-friend URL' },

  // EDIT/CODE MENU ITEM
  editMenuTitle: { text: '代码' },
  undoMenuText: { text: '撤销' },
  redoMenuText: { text: '重做' },
  startSearchText: { text: '搜索' },
  findNextText: { text: '查找下一个' },
  findPreviousText: { text: '查找上一个' },
  replaceMenuText: { text: '替换' },

  // search panel of the editor
  searchPanelFind: { text: '查找' },
  searchPanelReplace: { text: '替换' },
  searchPanelMatchCase: { text: '区分大小写' },
  searchPanelWholeWord: { text: '全字匹配' },
  searchPanelRegex: { text: '使用正则表达式' },
  searchPanelPrevious: { text: '上一个结果 (Shift+Enter)' },
  searchPanelNext: { text: '下一个结果 (Enter)' },
  searchPanelClose: { text: '关闭 (Escape)' },
  searchPanelToggleReplace: { text: '显示或隐藏替换' },
  searchPanelReplaceOne: { text: '替换' },
  searchPanelReplaceAll: { text: '全部替换' },
  searchPanelNoResults: { text: '无结果' },
  searchPanelOf: { text: '/' },
  searchPanelInvalidRegex: { text: '无效的表达式' },

  // compare view of the editor (differences to the last commit)
  compareWithLastCommitText: { text: '与上次提交比较' },
  githubCompareButton: { value: '显示更改' },
  compareViewLastCommit: { text: '上次提交' },
  compareViewCurrent: { text: '当前编码' },
  compareViewChanges: { text: '更改' },
  compareViewNoChanges: { text: '无更改' },
  compareViewPrevious: { text: '上一处更改' },
  compareViewNext: { text: '下一处更改' },
  compareViewIgnoreWhitespace: { text: '忽略空格和制表符的更改（例如缩进）' },
  compareViewMaximize: { text: '最大化或还原比较视图' },
  compareViewClose: { text: '关闭 (Escape)' },
  compareViewRevert: { text: '将此更改还原为上次提交的状态' },
  compareViewCollapsed: { text: '相同的文本已折叠。点击展开。' },
  compareViewNotAvailable: { text: '此文件在上次提交中没有可供比较的版本。' },
  compareViewShowChanges: { text: '显示自上次提交以来的更改' },
  compareViewUnchanged: { text: '不可用：自上次提交以来编码没有更改。' },
  compareViewNotFromGithub: { text: '不可用：仅适用于从 GitHub 打开的编码。' },

  indentSelectionText: { text: '缩进选择' },
  reformatEncodingText: {
    text: '通过 XML 解析器重新格式化',
    description:
      '通过 XML 解析器重新格式化整个编码：属性排序（xml:id 在前，其余按字母顺序），规范化的 XML 序列化（例如双引号、空元素为自闭合标签、字符引用转为字符），所有行缩进。',
  },
  reformatEncodingDone: { text: '已通过 XML 解析器重新格式化编码（{lines} 行）。' },
  reformatEncodingParseError: { text: '无法重新格式化：编码不是格式良好的 XML。' },
  surroundWithTagsText: { text: '用标签包围' },
  surroundWithLastTagText: { text: '用上一个标签包围' },
  jumpToLineText: { text: '跳到行' },
  toMatchingTagText: { text: '转到匹配标签' },
  manualValidateText: { text: '验证' },

  // VIEW MENU ITEM
  viewMenuTitle: { text: '视图' },
  notationTop: { text: '乐谱顶部' },
  notationBottom: { text: '乐谱底部' },
  notationLeft: { text: '乐谱左侧' },
  notationRight: { text: '乐谱右侧' },
  showSettingsMenuText: { text: '设置面板' },
  showAnnotationMenuText: { text: '注释面板' },
  showFacsimileMenuText: { text: '摹本面板' },
  showPlaybackControlsText: { text: '播放控制' },
  showMeiToolboxMenuText: { text: 'MEI 工具箱' },
  facsimileTop: { text: '摹本顶部' },
  facsimileBottom: { text: '摹本底部' },
  facsimileLeft: { text: '摹本左侧' },
  facsimileRight: { text: '摹本右侧' },
  meiToolboxTop: { text: 'MEI 工具箱置顶' },
  meiToolboxBottom: { text: 'MEI 工具箱置底' },
  meiToolboxLeft: { text: 'MEI 工具箱居左' },
  meiToolboxRight: { text: 'MEI 工具箱居右' },

  // MANIPULATE MENU ITEM
  manipulateMenuTitle: { text: '操作' },
  invertPlacementText: { text: '反转布局' },
  betweenPlacementText: { text: '在布局之间' },
  addVerticalGroupText: { text: '添加纵向组' },
  deleteText: { text: '删除元素' },
  pitchChromUpText: { text: '半音升高' },
  pitchChromDownText: { text: '半音降低' },
  pitchUpDiatText: { text: '自然音升高' },
  pitchDownDiatText: { text: '自然音降低' },
  pitchOctaveUpText: { text: '升高一个八度' },
  pitchOctaveDownText: { text: '降低一个八度' },
  staffUpText: { text: '元素上移一个谱表' },
  staffDownText: { text: '元素下移一个谱表' },
  increaseDurText: { text: '增加时值' },
  decreaseDurText: { text: '减少时值' },
  toggleDotsText: { text: '切换附点' },
  increaseHorizontalOffsetText: { text: '增加水平偏移' },
  decreaseHorizontalOffsetText: { text: '减小水平偏移' },
  increaseVerticalOffsetText: { text: '增加垂直偏移' },
  decreaseVerticalOffsetText: { text: '减小垂直偏移' },
  cleanAccidText: { text: '检查 @accid.ges' },
  meterConformanceText: { text: '检查 @metcon' },
  checkLinkedElementsText: { text: '检查关联元素' },
  renumberMeasuresTestText: { text: '重编号小节（测试）' },
  renumberMeasuresExecText: { text: '重编号小节（执行）' },
  convertAttributesToElementsText: {
    text: '将属性转换为元素',
    description:
      '将也可以用元素表示的属性转换为相应元素，例如音符和和弦上的 @accid、@artic、@syl、@fermata、@tie、@slur、@gliss，或 staffDef 和 scoreDef 上的谱号、调号和拍号属性。',
  },
  convertAttributesToElementsSummary: { text: '属性已转换为 {list}。' },
  convertAttributesToElementsNone: { text: '未找到可转换为元素的属性。' },
  convertAttributesToElementsProblems: { text: '{count} 个属性无法转换。' },
  // CHECKER PANEL
  meiToolboxTabCheck: {
    text: '检查',
    description:
      '检查编码中的实际变音记号 (@accid.ges)、小节时值 (@metcon) 以及元素之间的链接 (@startid, @endid, @plist, …)，列出发现的每个问题，并在可能时给出修正。',
  },
  meiToolboxTabConvert: {
    text: '转换',
    description:
      '将选定的属性转换为等价的元素（例如将 @accid 转换为 <accid>），或在不丢失信息时将元素转换回属性。',
  },
  meiToolboxTabRenumber: {
    text: '重新编号',
    description:
      '按顺序重新编号小节 (@n)，并可为延续前一小节的小节以及反复结尾 (ending) 中的小节设置后缀。',
  },
  meiToolboxCheckButton: { text: '检查' },
  meiToolboxTestButton: { text: '测试', description: '列出将更改的内容，而不更改编码' },
  meiToolboxRenumberButton: { text: '重新编号' },
  meiToolboxAttrToElButton: { text: '属性 → 元素' },
  meiToolboxElToAttrButton: { text: '元素 → 属性', description: '在不丢失信息的情况下将元素转换为属性；其他元素保持不变并列出。' },
  meiToolboxAll: { text: '全部' },
  meiToolboxNone: { text: '无' },
  meiToolboxFilter: { text: '筛选结果' },
  meiToolboxRunAgain: { text: '重新运行' },
  meiToolboxHideOptions: { text: '隐藏选项' },
  meiToolboxOutdated: { text: '（编码此后已更改，结果可能已过时）' },
  meiToolboxNoResults: { text: '尚无结果。请选择选项并运行。' },
  meiToolboxGroupsSelected: { text: '{total} 个属性组中的 {n} 个' },
  meiToolboxCheckAccidGes: { text: '变音记号 (@accid.ges)' },
  meiToolboxCheckMetcon: { text: '小节时值 (@metcon)' },
  meiToolboxCheckLinked: { text: '链接元素 (@startid, @endid, @plist, …)' },
  meiToolboxClose: { text: '关闭 MEI 工具箱' },
  meiToolboxMoreTabs: { text: '更多标签页' },
  meiToolboxTabValidate: {
    text: '验证',
    description:
      '分两步验证编码：先依据其模式 (RelaxNG)，它规定允许的元素和属性；再依据嵌入模式中的 Schematron 规则，它们提出进一步的条件（例如，圆滑线必须有结尾）。消息会在编辑器中标出；点击消息可跳转到相应行。编辑器角落的验证状态图标显示结果，并打开此选项卡。',
  },
  meiToolboxValidateButton: {
    text: '验证',
    description:
      '按下方选项立即验证编码。开启自动验证时无需使用。',
  },
  meiToolboxValidateLine: { text: '行' },
  meiToolboxValidateNothing: { text: '验证已关闭' },
  meiToolboxValidateAutomatic: { text: '自动' },
  meiToolboxValidateOnDemand: { text: '按需' },
  meiToolboxTabIds: {
    text: 'ID',
    description:
      '为没有 xml:id 的元素添加 xml:id、为每个元素分配新的 xml:id，或删除被引用者以外的 xml:id。编码中的引用会随之更新。',
  },
  meiToolboxTabFacsimile: {
    text: '摹本',
    description:
      '将编码与页面图像关联：从另一个文件导入摹本，或按每个分页符添加一个缺失的 surface。',
  },
  meiToolboxTabReformat: {
    text: '重新格式化',
    description:
      '通过 Verovio 或 XML 解析器重写整个编码，并设置 mei-friend 写回元素时使用的属性顺序。',
  },
  meiToolboxTabTranspose: {
    text: '移调',
    description:
      '将乐谱移调到另一个调，或按音程移调。只有乐谱被移调，编码保持不变。',
  },
  meiToolboxIdsAdd: { text: '添加 xml:id（给没有的元素）' },
  meiToolboxIdsChange: {
    text: '更改 xml:id（为每个元素生成新 ID）',
    description: '为每个元素分配新的 xml:id。本编码内部的引用会被更新，但来自其他文件、注释、摹本工具或 URL 的指向旧 xml:id 的链接将失效。',
  },
  meiToolboxIdsRemove: { text: '删除 xml:id（被引用的除外）' },
  meiToolboxIdsButton: { text: '应用' },
  meiToolboxIdsAdded: { text: '已添加 {n} 个' },
  meiToolboxIdsChanged: { text: '已更改 {n} 个' },
  meiToolboxIdsRemoved: { text: '已删除 {n} 个' },
  meiToolboxIdsKept: { text: '保留 {n} 个' },
  meiToolboxIdsReferences: { text: '已更新 {n} 处引用' },
  meiToolboxIdsKeptReason: { text: '在编码内被引用' },
  meiToolboxIdsNothing: { text: '无需处理：没有添加、更改或删除任何 xml:id。' },
  meiToolboxIdsCancelled: { text: '已取消，编码未改变。' },
  meiToolboxFacsimileInfo: { text: '将编码与页面图像关联：从其他文件导入摹本，或添加每个分页一个 surface 的空摹本。' },
  meiToolboxFacsimileIngest: { text: '导入摹本…' },
  meiToolboxFacsimileAddMissing: {
    text: '添加缺少的 surface',
    description: '只补上缺少的部分：没有摹本时创建一个，为每个尚无 surface 的页面添加带占位 graphic 的 surface，并用 pb@facs 指向它。页面会与已有的 surface 对应，这些 surface 保持不变。',
  },
  meiToolboxFacsimileAdded: { text: '新增 surface：{n}' },
  meiToolboxFacsimileLinked: { text: '关联到已有 surface 的页面：{n}' },
  meiToolboxFacsimileCreated: { text: '已添加摹本。' },
  meiToolboxFacsimileUpToDate: { text: '每一页都已有对应的 surface，未添加任何内容。' },
  meiToolboxFacsimileZones: { text: '{n} 个区域' },
  meiToolboxFacsimileSummary: { text: '{surfaces} 个 surface，{zones} 个区域' },
  meiToolboxFacsimileNone: { text: '此编码没有摹本。' },
  meiToolboxReformatVerovio: { text: '通过 Verovio', description: '让 Verovio 依据其内部表示重新写出编码。' },
  meiToolboxReformatVerovioNote: {
    text: 'Verovio 依据其内部表示写出编码，格式与属性顺序均由 Verovio 决定。',
  },
  meiToolboxReformatXml: { text: '通过 XML 解析器', description: '通过 XML 解析器重新格式化编码：内容保持不变，只改变格式与属性顺序。' },
  meiToolboxReformatUnchanged: { text: '编码未改变。' },
  meiToolboxReformatDone: { text: '{lines} 行' },
  meiToolboxAttributeOrder: {
    text: '属性顺序',
    description: 'mei-friend 每次写回元素时写出属性所用的顺序。',
    labels: ['保持编码中的顺序', '按字母顺序', 'xml:id 在前，其余按字母顺序', '自定义…'],
  },
  meiToolboxAttributeOrderPattern: {
    text: '顺序模式',
    description: '以空格或逗号分隔的属性名，按你希望的顺序排列，例如“xml:id n label *”。以 * 结尾的名称匹配具有该前缀的所有属性（clef.*）。单独的 * 代表所有未列出的属性，按字母顺序排列；没有它时，这些属性保留原有顺序并置于末尾。命名空间声明始终排在最前。',
  },

  // MEI TOOLBOX: Transpose tab
  meiToolboxTransposeInfo: {
    text: '只移调乐谱，编码除下面的说明外保持不变。若要同时移调编码，请在此移调，然后在“重新格式化”选项卡中用“通过 Verovio”重新写出编码。',
  },
  meiToolboxTransposeReset: {
    text: '重置',
    description: '取消移调，使乐谱重新按编码中的音高显示。',
  },
  meiToolboxTransposeDone: { text: '乐谱已移调（{what}）。' },
  meiToolboxTransposeRemoved: { text: '移调已取消。' },
  meiToolboxTransposeNone: { text: '无需操作：未应用任何移调。' },
  meiToolboxTransposeAddDirective: {
    text: '添加移调说明',
    description:
      '在乐谱的 pgHead 中写入一行，注明移调后的调与编码中的调。重置移调时会再次移除。',
  },
  meiToolboxTransposeDirectiveText: { text: '移调至 {new}\n原调：{original}' },
  meiToolboxTransposeDirectiveUnknown: { text: '移调：{what}' },
  meiToolboxTransposeDirectiveAdded: { text: '移调说明已写入 pgHead。' },
  meiToolboxTransposeDirectiveRemoved: { text: '移调说明已从 pgHead 中移除。' },
  // MEI toolbox: Lyrics tab
  meiToolboxTabLyrics: {
    text: '歌词',
    description:
      '以纯文本呈现一个谱表的一段歌词。文本框显示从起始音符开始的歌词；可在其中编辑、输入或粘贴，“应用”会将其写入音符。',
  },
  meiToolboxLyricsInfo: {
    text: '每个音符一个音节，例如：In ei-nem Bäch-lein hel-le, da schoss in fro--her__ Eil。连字符连接同一个词的各个音节，下划线在词后画一条延长线；每多一个连字符或下划线，音节就再延续一个音符，中间有无空格均可。星号让音符不带音节。花括号中的音节含有标记或省音，保持原样。',
  },
  meiToolboxLyricsPlaceholder: { text: 'In ei-nem Bäch-lein hel-le,\nda schoss in fro--her__ Eil\ndie lau-ni-sche Fo-rel-le\nvor-ü-ber__ wie ein Pfeil.' },
  meiToolboxLyricsSetStart: {
    text: '从所选音符开始',
    description:
      '以乐谱中所选的音符、和弦或音节作为文本的起点，并显示从该处到谱表末尾的歌词。若选中了同一谱表的多个音符，文本即对应从其中第一个到最后一个的范围。',
  },
  meiToolboxLyricsNoStart: {
    text: '尚无起始音符：请在乐谱中选择一个音符，然后点击“从所选音符开始”。',
  },
  meiToolboxLyricsStartLost: { text: '起始音符 {id} 已不在编码中；请重新设置。' },
  meiToolboxLyricsEndLost: {
    text: '范围末尾的音符已不在此谱表上；请重新设置起始音符。',
  },
  meiToolboxLyricsMeasure: { text: '第 {n} 小节' },
  meiToolboxLyricsScopeStaff: { text: '谱表 {n}' },
  meiToolboxLyricsScopeLayer: { text: '声部 {n}' },
  meiToolboxLyricsScopeVerse: { text: '第 {n} 段歌词' },
  meiToolboxLyricsScopeFrom: { text: '从{note}' },
  meiToolboxLyricsScopeTo: { text: '到{note}' },
  meiToolboxLyricsScopeToEnd: { text: '到谱表末尾' },
  meiToolboxLyricsVerse: {
    text: '歌词段',
    description: '所显示和写入的歌词段的编号。',
  },
  meiToolboxLyricsPerSlur: {
    text: '每条圆滑线一个音节',
    description:
      '圆滑线下的音符共用一个音节，因此用圆滑线标出的花唱无需下划线。切换此选项会把文本重新排到音符下：若音节因此落到其他音符上，“应用”会将其写入；“从编码重新加载”则按此选项的读法显示歌词。编码中位于圆滑线下音符上的音节会显示在文本中；选项开启时，“应用”会把歌词改为每条圆滑线一个音节。',
  },
  meiToolboxLyricsCountText: { text: '文本：{syllables} 个音节，占 {notes} 个音符' },
  meiToolboxLyricsCountNotes: { text: '编码：可承载音节的音符 {notes} 个' },
  meiToolboxLyricsInSync: { text: '与编码一致' },
  meiToolboxLyricsNotApplied: { text: '{n} 处更改未应用' },
  meiToolboxLyricsNotAppliedOne: { text: '1 处更改未应用' },
  meiToolboxLyricsNotWritten: { text: '尚未写入编码：请先设置起始音符，再应用' },
  meiToolboxLyricsTabDirty: { text: '此选项卡中的文本有尚未应用到编码的更改。' },
  meiToolboxLyricsApplyButton: {
    text: '应用',
    description:
      '从起始音符开始把文本写入音符，整个操作可一步撤销。在其范围内以文本为准：文本中不带音节的音符会失去原有的音节。',
  },
  meiToolboxLyricsReload: {
    text: '从编码重新加载',
    description: '放弃文本框中的更改，按编码中的内容显示歌词。',
  },
  meiToolboxLyricsHyphenate: {
    text: '划分音节',
    description:
      '按所选语言的断字规则，在词的音节之间加上连字符：有选中的文本时只处理选中部分，否则处理全部文本。已有连字符的词保持原样，因此再次运行不会改动已做的修正。只有文本发生变化；“应用”才会把它写入音符。请务必检查结果：这些规则是为印刷文本制定的，偶尔会漏掉音节。',
  },
  meiToolboxLyricsLanguage: {
    labels: ['语言…', '检测语言', '英语', '法语', '德语', '意大利语', '拉丁语'],
  },
  meiToolboxLyricsLanguageInfo: {
    text: '用其断字规则来划分词的语言。如果编码在歌词上标有 xml:lang，就按它设置；否则沿用上次选择的语言。“检测语言”根据文本中的常用小词判断语言，需要一两行文本；如果判断不出或判断错误，请自行选择语言。',
  },
  meiToolboxLyricsLanguageDetected: { text: '检测到：{language}' },
  meiToolboxLyricsHyphenated: { text: '已划分 {n} 个词' },
  meiToolboxLyricsHyphenatedOne: { text: '已划分 1 个词' },
  meiToolboxLyricsHyphenatedNone: { text: '没有划分任何词' },
  meiToolboxLyricsHyphenatedKept: { text: '已有连字符：{n} 个' },
  meiToolboxLyricsHyphenateFailed: { text: '无法加载{language}的断字规则。' },
  meiToolboxLyricsApplied: { text: '已应用' },
  meiToolboxLyricsUnderneath: {
    text: '文本框编辑之后，编码中的歌词已发生变化；“应用”将按所列内容覆盖它们。',
  },
  meiToolboxLyricsReadProtected: {
    text: '有 {n} 个音节写在花括号中：它们含有标记或省音，无法在此编辑，且必须留在原来的音符上。',
  },
  meiToolboxLyricsNothing: { text: '上方的歌词目前与编码中的一致。如有更改，其对编码的影响将在此处列出。' },
  meiToolboxLyricsMore: { text: '… 以及另外 {n} 项' },
  meiToolboxLyricsSummary: { text: '{syllables} 个音节' },
  meiToolboxLyricsUnchanged: { text: '未变 {n} 个' },
  meiToolboxLyricsAdded: { text: '新增 {n} 个' },
  meiToolboxLyricsChanged: { text: '更改 {n} 个' },
  meiToolboxLyricsRemoved: { text: '删除 {n} 个' },
  meiToolboxLyricsExtenders: { text: '延长线：新增 {added} 条，删除 {dropped} 条' },
  meiToolboxLyricsProblemsTest: { text: '{n} 个问题：“应用”不会写入任何内容' },
  meiToolboxLyricsProblems: { text: '{n} 个问题：未写入任何内容' },
  meiToolboxLyricsLeftOver: { text: '{n} 个音节没有音符' },
  meiToolboxLyricsDropped: { text: '{n} 个音节因音符不足而被舍弃' },
  meiToolboxLyricsSurplus: { text: '{n} 个音节没有音符，将被舍弃：{text}' },
  meiToolboxLyricsSurplusDropped: { text: '{n} 个音节因音符不足而被舍弃：{text}' },
  meiToolboxLyricsProtected: {
    text: '带有 {syllable}，无法在此编辑；文本必须把它留在这个音符上，并写在花括号中。',
  },
  meiToolboxLyricsMisplaced: {
    text: '{syllable} 与此音符所带的音节不符；花括号中的音节无法在此更改或移动。',
  },
  meiToolboxLyricsNoId: { text: '没有 xml:id，无法写入；请先在“ID”选项卡中添加 xml:id。' },
  meiToolboxLyricsUnderSlur: {
    text: '圆滑线下带有音节的音符：{n} 个。开启“每条圆滑线一个音节”时，“应用”会重新排布歌词，每条圆滑线一个音节；若要让歌词留在原处，请关闭此选项。',
  },
  meiToolboxLyricsUnderSlurNote: { text: '圆滑线下' },
  meiToolboxLyricsSlurSwitchedOff: {
    text: '此编码在圆滑线下的音符上带有音节（{n} 个），因此“每条圆滑线一个音节”已关闭。开启它即可重新排布歌词，每条圆滑线一个音节。',
  },
  meiToolboxLyricsSlursNotRead: {
    text: '{n} 条圆滑线没有起始音符和结束音符 (@startid, @endid)，未被读作花唱。',
  },

  codeCheckerFixShown: { text: '修复显示的 {n} 项' },
  codeCheckerIgnoreShown: { text: '忽略显示的 {n} 项' },
  convertGroupAccid: { text: '记谱变音记号 (@accid)' },
  convertGroupAccidGes: { text: '实际音高变音记号 (@accid.ges)' },
  convertGroupArtic: { text: '演奏法记号 (@artic, @artic.ges)' },
  convertGroupSyl: { text: '歌词 (@syl)' },
  convertGroupFermata: { text: '延长记号 (@fermata)' },
  convertGroupTie: { text: '延音线 (@tie)' },
  convertGroupSlur: { text: '圆滑线 (@slur)' },
  convertGroupGliss: { text: '滑奏 (@gliss)' },
  convertGroupDefinitions: { text: '谱号、调号、拍号、定量记号 (staffDef, scoreDef)' },
  convertGroupLabels: { text: '组记号和标签 (staffGrp, staffDef)' },
  convertAttributesToElementsTestSummary: { text: '属性将被转换为 {list}。' },
  convertElementsToAttributesSummary: { text: '元素已转换为属性：{list}。' },
  convertElementsToAttributesTestSummary: { text: '元素将被转换为属性：{list}。' },
  convertElementsToAttributesProblems: { text: '{count} 个元素无法转换。' },
  convertElementsToAttributesNone: { text: '未找到可转换为属性的元素。' },
  elementsToAttributesConfirmation: { text: '<b>元素 → 属性</b>\n\n警告：此操作可能会破坏外部链接。\n\n要转换的元素中有 {count} 个带有 xml:id，它们会随元素一起被删除。本文件内被引用的元素不会被转换。\n\n来自其他文件、保存在本文件之外的注释、摹本工具或指向这些 xml:id 的 URL 的链接将不再有效。' },
  elementsToAttributesProceed: { text: '转换' },
  elementsToAttributesCancel: { text: '取消' },
  convertScopeAll: { text: '范围：整个编码（在编辑器中选择文本以限制转换）' },
  convertScopeSelection: { text: '范围：所选内容，第 {from}–{to} 行' },
  convertSelectionSuffix: { text: '所选内容' },
  renumberMeasuresStartNumber: {
    text: '起始编号',
    description:
      '第一个完整小节的编号，其后的小节均从此编号开始依次编号。不完整的第一小节（@metcon="false"，例如弱起小节）的编号比它少 1，因此起始编号为 1 时该小节编号为 0（除非开启了“跨不完整小节继续”）。',
  },
  renumberMeasuresRestartAtMdiv: {
    text: '在每个 mdiv 重新开始',
    description:
      '在每个 mdiv（乐章）处从起始编号重新开始编号，而不是在整个编码中连续计数。',
  },
  renumberMeasuresUnchanged: { text: '未更改' },
  renumberMeasuresSummary: { text: '{total} 个小节，{changed} 个已重新编号。' },
  renumberMeasuresSummaryTest: { text: '{total} 个小节，{changed} 个将被重新编号。' },
  renumberMeasuresNoMeasures: { text: '未找到小节。' },
  addIdsText: { text: '为 MEI 添加 id' },
  removeIdsText: { text: '从 MEI 中移除 id' },
  changeIdsText: {
    text: '更改 MEI 中的 id（会使外部链接失效）',
    description:
      '为每个元素（或所选元素）分配新的 xml:id。此文件内的引用会被更新，但来自其他文件、注释、摹本工具或 URL 且指向旧 xml:id 的链接将不再有效。',
  },
  changeIdsConfirmation: {
    text: '<b>更改 MEI 中的 id</b>\n\n警告：此操作会使外部链接失效。\n\n将更改 {changed} 个 xml:id，添加 {added} 个新 xml:id；此文件内的 {references} 个引用将被更新。\n\n来自其他文件、注释、摹本工具或 URL 且指向旧 xml:id 的链接将不再有效。',
  },
  changeIdsProceed: { text: '更改 id' },
  changeIdsCancel: { text: '取消' },
  reRenderMeiVerovio: { text: '通过 Verovio 重新渲染' },
  addFacsimile: { text: '添加摹本元素' },
  ingestFacsimileText: { text: '摄取摹本' },
  ingestFacsimileTitle: { text: '正在摄取摹本' },
  ingestFacsimileProgress: { text: '{file}：已处理 {done}/{total} 个区域。' },
  ingestFacsimileDoneTitle: { text: '摹本已摄取' },
  ingestFacsimileStoppedTitle: { text: '摹本摄取已停止' },
  ingestFacsimileSummary: {
    text: '已将来自 {file} 的摹本（{surfaces} 个 surface，{zones} 个区域）插入到 body 之前；已为 {added} 个元素添加 @facs 属性。',
  },
  ingestFacsimileStopped: { text: '在处理 {done}/{total} 个区域后停止。目前的更改可以一步撤销。' },
  ingestFacsimileProblems: { text: '遇到 {count} 个问题：' },
  ingestFacsimileNotFound: { text: '未找到 n="{n}" 的 {type}。' },
  ingestFacsimileNotUnique: { text: 'n="{n}" 的 {type} 不唯一。' },
  ingestFacsimileNoId: { text: 'n="{n}" 的 {type} 没有 xml:id，未添加 @facs。' },
  ingestFacsimileNotInEditor: { text: '在编辑器中未找到 n="{n}" 的 {type}，未添加 @facs。' },
  ingestFacsimileNoFacsimile: { text: '摄取摹本失败：在 {file} 中未找到 facsimile 元素。' },
  ingestFacsimileNoBody: { text: '摄取摹本失败：在编码中未找到 body 元素。' },
  ingestFacsimileNoBodyInEditor: { text: '在编辑器中未找到 body 元素，未插入 facsimile 元素。' },

  // INSERT MENU ITEM
  insertMenuTitle: { text: '插入' },
  addNoteText: { text: '添加音符' },
  convertNoteToRestText: { text: '音符 <=> 休止符' },
  toggleChordText: { text: '音符 <=> 和弦' },
  addDoubleSharpText: { html: '重升号 &#119082;' },
  addSharpText: { html: '升号 &#9839;' },
  addNaturalText: { html: '还原号 &#9838;' },
  addFlatText: { html: '降号 &#9837;' },
  addDoubleFlatText: { html: '重降号 &#119083;' },
  addTempoText: { text: '速度' },
  addDirectiveText: { text: '指示' },
  addDynamicsText: { text: '力度' },
  addLyricsText: { text: '歌词' },
  addSlurText: { text: '圆滑线' },
  addTieText: { text: '延音线' },
  addCrescendoHairpinText: { text: '渐强' },
  addDiminuendoHairpinText: { text: '渐弱' },
  addBeamText: { text: '符杠' },
  addBeamSpanText: { text: '跨小节符杠' },
  addArpeggioText: { text: '琶音' },
  addFermataText: { text: '延长记号' },
  addGlissandoText: { text: '滑音' },
  addPedalDownText: { text: '踩踏板' },
  addPedalUpText: { text: '放开踏板' },
  addTrillText: { text: '颤音' },
  addTurnText: { text: '回音' },
  addTurnLowerText: { text: '下回音' },
  addMordentText: { text: '波音' },
  addMordentUpperText: { text: '上波音' },
  addOctave8AboveText: { text: '八度（8va 上）' },
  addOctave15AboveText: { text: '八度（15va 上）' },
  addOctave8BelowText: { text: '八度（8va 下）' },
  addOctave15BelowText: { text: '八度（15va 下）' },
  addGClefChangeBeforeText: { text: 'G 谱号在前面' },
  addGClefChangeAfterText: { text: 'G 谱号在后面' },
  addFClefChangeBeforeText: { text: 'F 谱号在前面' },
  addFClefChangeAfterText: { text: 'F 谱号在后面' },
  addCClefChangeBeforeText: { text: 'C 谱号在前面' },
  addCClefChangeAfterText: { text: 'C 谱号在后面' },
  toggleStaccText: { text: '断音Staccato' },
  toggleAccentText: { text: '重音Accent' },
  toggleTenutoText: { text: '保持音Tenuto' },
  toggleMarcatoText: { text: '强调音Marcato' },
  toggleStaccissText: { text: '极断音Staccatissimo' },
  toggleSpiccText: { text: '跳音Spiccato' },

  // HELP MENU ITEM
  helpMenuTitle: { text: '帮助' },
  goToHelpPageText: { text: 'mei-friend 帮助页面' },
  goToCheatSheet: { text: 'mei-friend 备忘单' },
  showChangelog: { text: 'mei-friend 更新日志' },
  goToGuidelines: { text: 'MEI 指南' },
  consultGuidelinesForElementText: { text: '当前元素的指南条目' },
  provideFeedback: { text: '提供反馈' },
  resetDefault: { text: '恢复默认' },

  // panel icons
  showMidiPlaybackControlBarButton: { description: '切换 MIDI 播放控制栏' },
  showFacsimileButton: { description: '切换摹本面板' },
  showAnnotationsButton: { description: '切换注释面板' },
  showSettingsButton: { description: '显示设置面板' },

  // Footer texts
  leftFooter: {
    html:
      '托管于 <a href="https://iwk.mdw.ac.at" target="_blank">IWK</a> ' +
      '在 <a href="https://mdw.ac.at" target="_blank">mdw</a>，来自维也纳的 ' +
      heart +
      '。 ' +
      '<a href="https://iwk.mdw.ac.at/impressum" target="_blank">版权声明</a>。',
  },
  loadingVerovio: { text: '正在加载 Verovio' },
  verovioLoaded: { text: '已加载' },
  convertedToPdf: { text: '转换为 PDF' },
  statusBarCompute: { text: '计算' },
  notationStaleXmlInvalid: { text: '渲染已暂停 — 等待有效的 XML' },
  notationErrorBadgeLabel: { text: 'Verovio 错误：' },
  notationErrorBadgeLabelPlural: { text: 'Verovio 错误：' },
  notationWarningBadgeLabel: { text: 'Verovio 警告：' },
  notationWarningBadgeLabelPlural: { text: 'Verovio 警告：' },
  notationBadgeClickToExpand: { text: '点击展开' },
  notationBadgeClickToContract: { text: '点击收起' },
  middleFooterPage: { text: '第' },
  middleFooterOf: { text: '页，共' },
  middleFooterLoaded: { text: '页已加载' },

  // Control menu
  verovioIcon: {
    description: `mei-friend 工作器活动：
    顺时针旋转表示 Verovio 活动，
    逆时针旋转表示工作器活动速度`,
  },
  decreaseScaleButton: { description: '缩小乐谱' },
  verovioZoom: { description: '调整乐谱大小' },
  increaseScaleButton: { description: '放大乐谱' },
  pagination1: { html: '页&nbsp;' },
  pagination3: { html: '&nbsp;共' },
  sectionSelect: { description: '导航编码部分/结尾结构' },
  firstPageButton: { description: '翻到第一页' },
  previousPageButton: { description: '翻到上一页' },
  paginationLabel: { description: '页面导航：点击手动输入要显示的页码' },
  nextPageButton: { description: '翻到下一页' },
  lastPageButton: { description: '翻到最后一页' },
  flipCheckbox: { description: '自动翻页到编码光标位置' },
  flipButton: { description: '手动翻页到编码光标位置' },
  breaksSelect: { description: '定义乐谱系统/分页符行为' },
  breaksSelectNone: { text: '无' },
  breaksSelectAuto: { text: '自动' },
  breaksSelectMeasure: { text: '小节' },
  breaksSelectLine: { text: '系统' },
  breaksSelectEncoded: { text: '系统和页面' },
  breaksSelectSmart: { text: '智能' },
  choiceSelect: { description: '选择 choice 元素显示哪一种内容' },
  choiceDefault: { text: '（默认选择）' },
  noChoice: { text: '（无可用选择）' },
  updateControlsLabel: { text: '更新', description: '在编码变化后控制乐谱更新行为' },
  liveUpdateCheckbox: { description: '在编码变化后自动更新乐谱' },
  codeManualUpdateButton: { description: '手动更新乐谱' },
  engravingFontSelect: { description: '选择雕刻字体' },
  textFontSelect: { description: '选择文本字体' },
  backwardsButton: { description: '在乐谱中向左导航' },
  forwardsButton: { description: '在乐谱中向右导航' },
  upwardsButton: { description: '在乐谱中向上导航' },
  downwardsButton: { description: '在乐谱中向下导航' },
  speedLabel: {
    text: '速度模式',
    description: '在速度模式下，仅将当前页发送到 Verovio 以减少大文件的渲染时间',
  },

  // PDF/print preview panel
  pdfSaveButton: { text: '保存 PDF', description: '保存为 PDF' },
  pdfCloseButton: { description: '关闭打印预览' },
  pagesLegendLabel: { text: '页码范围', singlePage: '页', multiplePages: '页' },
  selectAllPagesLabel: { text: '全部' },
  selectCurrentPageLabel: { text: '当前页' },
  selectFromLabel: { text: '从：' },
  selectToLabel: { text: '到：' },
  selectPageRangeLabel: { text: '页码范围：' },
  pdfPreviewSpeedModeWarning: {
    text: '由于激活了速度模式，仅将当前页渲染为 PDF。' + '取消选中速度模式以选择所有页面。',
  },
  pdfPreviewNormalModeTitle: { text: '选择要保存为 PDF 的页码范围。' },

  // Facsimile panel
  facsimileIcon: { description: '摹本面板' },
  facsimileDecreaseZoomButton: { description: '缩小摹本' },
  facsimileZoom: { description: '调整摹本大小' },
  facsimileIncreaseZoomButton: { description: '放大摹本' },
  facsimileFullPageLabel: { text: '全页', description: '显示摹本全页' },
  facsimileFullPageCheckbox: { description: '显示摹本全页' },
  facsimileShowZonesLabel: { text: '显示区域框', description: '显示摹本区域框' },
  facsimileShowZonesCheckbox: { description: '显示摹本区域框' },
  facsimileEditZonesCheckbox: { description: '编辑摹本区域' },
  facsimileEditZonesLabel: { text: '编辑区域', description: '编辑摹本区域' },
  facsimileCloseButton: { description: '关闭摹本面板' },
  facsimileDefaultWarning: { text: '没有摹本内容可显示。' },
  facsimileNoSurfaceWarning: {
    text: '未找到此页面的表面元素。\n（可能缺少初始 pb 元素。）',
  },
  facsimileNoZonesFullPageWarning: { text: '没有区域的摹本仅在全页模式下可见。' },
  facsimileImgeNotLoadedWarning: { text: '无法加载图片' },

  // Drag'n'drop
  dragOverlayText: { text: '将输入文件拖到此处。' },

  // Public repertoire
  openUrlHeading: { text: '通过 URL 打开 Web 托管的编码' },
  openUrlInstructions: {
    text: '请选择公共曲目或输入下方的 Web 托管音乐编码的 URL。注意：主机服务器必须支持跨域资源共享（CORS）。',
  },
  publicRepertoireSummary: { text: '公共曲目' },
  sampleEncodingsComposerLabel: { text: '作曲家：' },
  sampleEncodingsEncodingLabel: { text: '编码：' },
  sampleEncodingsOptionLabel: { text: '选择编码...' },
  openUrlButton: { text: '打开 URL' },
  openUrlCancel: { text: '取消' },
  proposePublicRepertoire: {
    html:
      '我们欢迎 ' +
      '<a href="https://github.com/mei-friend/mei-friend/issues/new?template=public_repertoire.md" target="_blank">公共曲目添加建议</a>。',
  },
  openUrlChooseEncodingText: { text: '选择编码...' },
  openUrlChooseComposerText: { text: '选择作曲家...' },
  openUrlOpenEncodingByUrlText: { text: '通过 URL 打开 Web 托管的编码' },

  // GitHub actions modal
  githubActionsHeadingText: { text: '请求 GitHub Action 工作流：' },
  githubActionStatusMsgWaiting: { text: '请耐心等待 GitHub 处理您的工作流...' },
  githubActionStatusMsgFailure: { text: '无法运行工作流 - GitHub 状态' },
  githubActionsRunCompletedMsg: { text: '工作流运行完成：' },
  githubActionsRunFailedMsg: { text: '无法完成工作流运行：' },
  githubActionsGitHubStatusLink: { text: 'GitHub 状态' },
  githubActionsRunButton: { text: '运行工作流' },
  githubActionsSupplyWorkpackageDefinition: { text: '提供工作包定义' },
  githubActionsRequiresWorkpackageDefinition: {
    text: '此 GitHub Action 需要工作包定义。请在 mei-friend 设置中提供一个（定义 JSON 对象的 URL）。',
  },
  githubActionsRunButtonReload: { text: '重新加载 MEI 文件' },
  githubActionsCancelButton: { text: '取消' },
  githubActionsInputSetterFilepath: { text: '复制当前文件路径到输入' },
  githubActionsInputSetterSelection: { text: '复制当前 MEI 选择到输入' },
  githubActionsNoSummaryProvided: { text: '未提供摘要。请参阅上面的 GitHub 状态链接以获取详细信息。' },
  githubActionsWaitingOpenLink: { text: '在 GitHub 上跟踪工作流状态' },
  githubActionsDisabledTooltip: {
    text: '请打开此仓库中的编码以运行 GitHub Actions 工作流。',
  },
  githubActionsDisabledDirtyTooltip: {
    text: '请提交本地更改以运行 GitHub Actions 工作流。',
  },
  githubActionsWorkpackageConfigInvalidResponse: {
    text: '您指定的 JSON 配置文件不符合预期的架构。请查阅文档以了解详细信息。',
  },
  titleGithubActions: {
    text: '使用 GitHub Actions',
    description: '在仓库中可用时使用 GitHub Actions',
  },
  enableGithubActions: {
    text: '显示可用的 GitHub Actions',
    description: '在 GitHub 菜单中浏览仓库时列出可用的 GitHub Actions',
  },
  supplyWorkpackageGithubActionsConfiguration: {
    text: '工作包定义',
    description: '使用 GitHub Actions 工作包定义文件',
  },

  // Fork modals
  forkRepoGithubText: { text: 'Fork Github 仓库' },
  forkRepoGithubExplanation: {
    text: '您跟随的链接将创建以下仓库的 GitHub fork 以便在 mei-friend 中编辑：',
  },
  forkRepoGithubConfirm: { text: '这样可以吗？' },
  forkRepositoryInstructions: {
    text: '请选择公共曲目或输入 Github（用户或组织）名称和 Github 托管仓库的仓库名称。您 fork 的仓库将从 Github 菜单中可用。',
  },
  forkRepositoryGithubText: { text: 'Fork Github 仓库' },
  forkRepertoireSummary: { text: '公共曲目' },
  forkRepertoireComposerLabel: { text: '作曲家：' },
  forkRepertoireOrganizationLabel: { text: '组织：' },
  forkRepertoireOrganizationOption: { text: '选择一个 GitHub 组织...' },
  forkRepertoireRepositoryLabel: { text: '仓库：' },
  forkRepertoireRepositoryOption: { text: '选择编码...' },
  forkRepositoryInputName: { placeholder: 'Github 用户或组织' },
  forkRepositoryInputRepoOption: { text: '选择一个仓库' },
  forkRepositoryToSelectorText: { text: 'Fork 到：' },
  forkRepositoryButton: { text: 'Fork 仓库' },
  forkRepositoryCancel: { text: '取消' },
  forkProposePublicRepertoire: {
    html:
      '我们欢迎 ' +
      '<a target="_blank" href="https://github.com/mei-friend/mei-friend/issues/new?template=public_repertoire.md">公共曲目添加建议</a>。',
  },

  // CodeMirror editor
  selectTagNameForEnclosure: { text: '用标签名包围' },
  selectTagNameForEnclosureOkButton: { value: '确定' },
  selectTagNameForEnclosureCancelButton: { value: '取消' },

  // Restore Solid session overlay
  solidExplanation: {
    description: 'Solid 是一个去中心化的社交链接数据平台。登录 Solid 以使用链接数据（RDF）创建独立注释。',
  },
  solidProvider: { description: '请选择一个 Solid 身份提供商（IdP）或指定您自己的。' },
  solidLoginBtn: { text: '登录' },
  solidOverlayCancel: { html: '正在恢复 Solid 会话 - 按 <span>esc</span> 或点击此处取消' },
  solidWelcomeMsg: { text: '欢迎，' },
  solidLogout: { text: '登出' },
  solidLoggedOutWarning: {
    html: `您已注销 mei-friend 的 Solid 集成，但您的浏览器仍然登录 Solid！
      <a id="solidIdPLogoutLink" target="_blank">点击此处退出 Solid</a>。`,
  },

  // Annotation panel
  annotationCloseButtonText: { text: '关闭注释面板' },
  hideAnnotationPanelButton: { description: '关闭注释面板' },
  closeAnnotationPanelButton: { description: '关闭注释面板' },
  markupToolsButton: { description: '标记工具' },
  annotationToolsButton: { description: '注释工具' },
  annotationListButton: { description: '列出注释' },
  writeAnnotStandoffText: { text: '网络注释' },
  annotationToolDomainSelectorLegend: { text: '选择注释的存储位置' },
  annotationToolTargetTypeSelectorLegend: {
    text: '目标类型',
    description: '选择注释的目标类型',
  },
  annotationToolTargetTypeElements: {
    description: '使用 @plist 注释所选的 MEI 元素。',
  },
  annotationToolTargetTypeElementsLabel: {
    text: '元素枚举',
    description: '使用 @plist 注释所选的 MEI 元素。',
  },
  annotationToolTargetTypeRange: {
    description: '使用 @startid 和 @endid 注释所选 MEI 元素的范围',
  },
  annotationToolTargetTypeRangeLabel: {
    text: '元素范围',
    description: '使用 @startid 和 @endid 注释所选 MEI 元素的范围',
  },
  annotationToolTargetTypeInterval: {
    description: '使用 @tstamp 和 @tstamp2 注释与所选 MEI 元素对应的时间区间',
  },
  annotationToolTargetTypeIntervalLabel: {
    text: '节拍范围',
    description: '使用 @tstamp 和 @tstamp2 注释与所选 MEI 元素对应的时间区间',
  },
  insertInlineAnnotationLegend: { text: '插入注释' },
  insertStandoffAnnotationLegend: { text: '插入独立（stand-off）注释' },
  annotationToolsIdentifyTitle: { text: '识别' },
  annotationToolsIdentifySpan: { text: '识别音乐对象' },
  annotationToolsHighlightTitle: { text: '高亮' },
  annotationToolsHighlightSpan: { text: '高亮' },
  annotationToolsDescribeTitle: { text: '描述' },
  annotationToolsDescribeSpan: { text: '描述' },
  annotationToolsLinkTitle: { text: '链接' },
  annotationToolsLinkSpan: { text: '链接' },
  listAnnotations: { text: '无注释。' },
  addWebAnnotation: { text: '加载网络注释' },
  loadWebAnnotationMessage: { text: '输入网络注释或网络注释容器的 URL' },
  loadWebAnnotationMessage1: { text: '无法加载提供的 URL' },
  loadWebAnnotationMessage2: { text: '请再试一次' },
  noAnnotationsToDisplay: { text: '无注释显示' },
  flipPageToAnnotationText: { description: '翻页到此注释' },
  describeMarkup: { description: '描述此标记' },
  deleteMarkup: { description: '删除此标记' },
  deleteMarkupConfirmation: { text: '确定要删除此标记吗？' },
  deleteAnnotation: { description: '删除此注释' },
  deleteAnnotationConfirmation: { text: '确定要删除此注释吗？' },
  makeStandOffAnnotation: {
    description: '独立状态（RDF）',
    descriptionSolid: '以 RDF 形式写入 Solid',
    descriptionToLocal: '在新标签页中打开独立（RDF）注释',
  },
  makeInlineAnnotation: {
    description: '点击进行内联注释',
    descriptionCopy: '复制 <annot> xml:id 到剪贴板',
  },
  pageAbbreviation: { text: '页。' },
  elementsPlural: { text: '元素' },
  askForLinkUrl: { text: '请输入要链接的 URL' },
  drawLinkUrl: { text: '在新标签页中打开' },
  askForDescription: { text: '请输入要应用的文本描述' },
  maxNumberOfAnnotationAlert: {
    text1: '注释元素的数量超过可配置的“最大注释数量”',
    text2: '如果设置为“显示注释”，仍然可以生成新的注释并显示。',
  },
  annotationsOutsideScoreWarning: {
    text: '抱歉，当前无法在 &lt;score&gt; 之外的地方写注释',
  },
  rangedAnnotationInvalidSelection: {
    text1: '无法写入注释，因为所选内容中至少有一个元素没有 xml:id。',
    text2: '请通过“编辑”->“为 MEI 添加 ID”分配标识符后重试。',
  },
  annotationWithoutIdWarning: {
    text1: '由于 MEI 锚点缺少 xml:id，无法写注释。',
    text2: '请选择“操作” -> “重新渲染 MEI（带 ids）”并重试。',
  },

  // MIDI
  midiSpeedmodeIndicator: {
    text: '速度模式',
    description: '速度模式已激活；仅播放当前页面的 MIDI。要播放整个编码，请取消勾选此复选框。',
  },
  midiExpansionSelectorTitle: {
    text: '选择用于 MIDI 播放的扩展元素',
  },
  midiExpansionSelectorDisabledTitle: {
    text: '速度模式下已禁用（仅渲染当前页面）。',
  },
  noExpansionOption: {
    text: '无展开',
  },
  closeMidiPlaybackControlBarButton: { description: '隐藏 MIDI 播放控制栏' },
  // mei-friend SETTINGS MENU
  meiFriendSettingsHeader: {
    text: 'mei-friend 设置',
    description: 'mei-friend 设置',
  },
  mfReset: {
    text: '默认',
    description: '恢复 mei-friend 默认设置',
  },
  filterSettings: {
    placeholder: '筛选设置',
    description: '在此输入以筛选设置',
  },
  closeSettingsButton: {
    description: '关闭设置面板',
  },
  hideSettingsButton: {
    description: '关闭设置面板',
  },
  titleGeneral: {
    text: '常规',
    description: '常规 mei-friend 设置',
  },
  selectToolkitVersion: {
    text: 'Verovio 版本',
    description: '选择 Verovio 工具包版本 ' + '(* 切换到 3.11.0 之前的旧版本可能需要刷新以解决内存问题。)',
  },
  toggleSpeedMode: {
    text: '速度模式',
    description: '切换 Verovio 速度模式。' + '在速度模式下，仅将当前页' + '发送到 Verovio 以减少大文件的' + '渲染时间',
  },
  selectIdStyle: {
    text: '生成的 xml:ids 样式',
    description:
      '新生成的 xml:ids 样式（现有 xml:ids 不会改变）' +
      '例如，Verovio 原始："note-0000001318117900", ' +
      'Verovio base 36："nophl5o", ' +
      'mei-friend 样式："note-ophl5o"',
  },
  addApplicationNote: {
    text: '插入应用声明',
    description: '在 MEI 头部的编码描述中插入应用声明，标识' + '应用名称、版本、首次' + '和最后编辑日期',
  },
  selectLanguage: {
    text: '语言',
    description: '选择 mei-friend 界面的语言。',
  },

  // Drag select
  dragSelection: {
    text: '拖动选择',
    description: '用鼠标拖动选择乐谱中的元素',
  },
  dragSelectNotes: {
    text: '选择音符',
    description: '选择音符',
  },
  dragSelectRests: {
    text: '选择休止符',
    description: '选择休止符和重复（休止符，mRest，beatRpt，halfmRpt，mRpt）',
  },
  dragSelectControlElements: {
    text: '选择布局元素',
    description: '选择布局元素（即具有 @placement 属性的元素：' + att.attPlacement.join(', ') + '）',
  },
  dragSelectSlurs: {
    text: '选择圆滑线',
    description: '选择圆滑线（即具有 @curvature 属性的元素：' + att.attCurvature.join(', ') + '）',
  },
  dragSelectMeasures: {
    text: '选择小节',
    description: '选择小节',
  },

  // Control menu
  controlMenuSettings: {
    text: '乐谱控制栏',
    description: '定义乐谱上方控制菜单中要显示的项目',
  },
  controlMenuFlipToPageControls: {
    text: '显示翻页控制',
    description: '在乐谱控制菜单中显示翻页控制',
  },
  controlMenuUpdateNotation: {
    text: '显示乐谱更新控制',
    description: '在乐谱控制菜单中显示乐谱更新行为控制',
  },
  controlMenuFontSelector: {
    text: '显示乐谱字体选择器',
    description: '在乐谱控制菜单中显示乐谱字体（SMuFL）选择器',
  },
  controlMenuNavigateArrows: {
    text: '显示导航箭头',
    description: '在乐谱控制菜单中显示乐谱导航箭头',
  },
  controlMenuSpeedmodeCheckbox: {
    text: '显示速度模式复选框',
    description: '在乐谱控制菜单中显示速度模式复选框',
  },
  notationControlMenuOverflowIcon: {
    description: '显示其他控制按钮',
  },

  facsimileControlMenuOverflowIcon: {
    description: '显示其他控制按钮',
  },

  // MIDI Playback
  titleMidiPlayback: {
    text: 'MIDI 回放',
    description: 'MIDI 回放设置',
  },
  showMidiPlaybackContextualBubble: {
    text: '显示播放快捷方式',
    description: '当 MIDI 播放控制栏关闭时，会出现快捷方式（左下角的气泡；点击即可立即开始播放）',
  },
  showMidiPlaybackControlBar: {
    text: '显示 MIDI 播放控制栏',
    description: '显示 MIDI 播放控制栏',
  },
  scrollFollowMidiPlayback: {
    text: '滚动跟随 MIDI 播放',
    description: '滚动乐谱面板以跟随当前页面的 MIDI 播放',
  },
  pageFollowMidiPlayback: {
    text: '分页跟随 MIDI 播放',
    description: '自动翻页以跟随 MIDI 播放',
  },
  highlightCurrentlySoundingNotes: {
    text: '高亮当前发音音符',
    description: '在 MIDI 播放期间在乐谱面板中视觉上高亮当前发音音符',
  },
  selectMidiExpansion: {
    text: '播放扩展',
    description: '选择用于 MIDI 回放的扩展元素',
  },

  // Transposition
  transposeInterval: {
    text: '按音程移调',
    description: '按最常见的音程移调编码（Verovio 支持 base-40 系统）',
    labels: [
      '纯一度',
      '增一度',
      '减二度',
      '小二度',
      '大二度',
      '增二度',
      '减三度',
      '小三度',
      '大三度',
      '增三度',
      '减四度',
      '纯四度',
      '增四度',
      '减五度',
      '纯五度',
      '增五度',
      '减六度',
      '小六度',
      '大六度',
      '增六度',
      '减七度',
      '小七度',
      '大七度',
      '增七度',
      '减八度',
      '纯八度',
    ],
  },
  transposeKey: {
    text: '移调到调',
    description: '移调到调',
    labels: [
      '升 C 大调 / 升 A 小调',
      '升 F 大调 / 升 D 小调',
      'B 大调 / 升 G 小调',
      'E 大调 / 升 C 小调',
      'A 大调 / 升 F 小调',
      'D 大调 / B 小调',
      'G 大调 / E 小调',
      'C 大调 / A 小调',
      'F 大调 / D 小调',
      '降 B 大调 / G 小调',
      '降 E 大调 / C 小调',
      '降 A 大调 / F 小调',
      '降 D 大调 / 降 B 小调',
      '降 G 大调 / 降 E 小调',
      '降 C 大调 / 降 A 小调',
    ],
  },
  transposeDirection: {
    text: '移调方向',
    description: '移调的音高方向（上/下）',
    labels: ['上', '下', '最近'],
  },
  transposeButton: {
    text: '移调',
    description: '将移调应用到乐谱；编码保持不变。',
  },

  // Renumber measures
  renumberMeasureContinueAcrossIncompleteMeasures: {
    text: '跨不完整小节继续',
    description: '跨不完整小节继续编号（@metcon="false"）',
  },
  renumberMeasuresUseSuffixAtMeasures: {
    text: '在不完整小节使用后缀',
    description: '在不完整小节使用编号后缀（例如，23-cont）',
    labels: ['无', '-cont'],
  },
  renumberMeasuresContinueAcrossEndings: {
    text: '跨结尾继续',
    description: '跨结尾继续编号',
  },
  renumberMeasuresUseSuffixAtEndings: {
    text: '在结尾使用后缀',
    description: '在结尾使用编号后缀（例如，23-a）',
  },

  // Annotations
  titleAnnotations: {
    text: '注释',
    description: '注释设置',
  },
  showAnnotations: {
    text: '显示注释',
    description: '在乐谱中显示注释',
  },
  showAnnotationPanel: {
    text: '显示注释面板',
    description: '显示注释面板',
  },
  annotationDisplayLimit: {
    text: '最大注释数量',
    description: '显示的最大注释数量（数量过大会减慢 mei-friend）',
  },

  // Facsimile
  titleFacsimilePanel: {
    text: '摹本面板',
    description: '显示来源版本的摹本（如有）',
  },
  showFacsimilePanel: {
    text: '显示摹本面板',
    description: '显示 facsimile 元素中提供的来源版本的乐谱摹本',
  },
  selectFacsimilePanelOrientation: {
    text: '摹本面板位置',
    description: '选择摹本面板相对于乐谱的位置',
    labels: ['左', '右', '上', '下'],
  },
  facsimileZoomInput: {
    text: '摹本缩放（%）',
    description: '摹本缩放级别（百分比）',
  },
  showFacsimileFullPage: {
    text: '显示全页',
    description: '显示摹本全页',
  },
  showFacsimileZones: {
    text: '显示摹本区域框',
    description: '显示摹本区域边界框',
  },
  editFacsimileZones: {
    text: '编辑摹本区域',
    description: '编辑摹本区域（将边界框链接到摹本区域）',
  },
  showFacsimileTitles: {
    text: '显示摹本标题',
    description: '在来源摹本上方显示摹本标题',
  },
  titleMeiToolbox: { text: 'MEI 工具箱', description: '在编辑器旁的面板中对编码进行检查与处理' },
  showMeiToolbox: { text: '显示 MEI 工具箱', description: '显示带有检查、转换、重新编号、ID、摹本和重新生成标签页的 MEI 工具箱' },
  selectMeiToolboxOrientation: { text: 'MEI 工具箱位置', description: '选择 MEI 工具箱相对于编辑器的位置', labels: ['左', '右', '上', '下'] },

  // Supplied element
  titleSupplied: {
    text: '处理编辑内容',
    description: '控制 <supplied> 元素的处理',
  },
  showMarkup: {
    text: '显示编辑标记元素',
    description: '高亮显示编辑标记元素所包含的全部元素',
  },
  markupToPDF: {
    text: '在 PDF 中显示标记',
    description: '在导出的 PDF 中显示编辑标记',
  },
  alternativeVersionContent: {
    text: '替代编码的内容',
    description: '选择替代编码的默认内容：新建的替代编码为空，或为原读法的副本',
    labels: ['空', '副本'],
  },
  suppliedColor: {
    text: '选择 <supplied> 高亮颜色',
    description: '选择 <supplied> 高亮颜色',
  },
  unclearColor: {
    text: '选择 <unclear> 高亮颜色',
    description: '选择 <unclear> 高亮颜色',
  },
  sicColor: {
    text: '选择 <sic> 高亮颜色',
    description: '选择 <sic> 高亮颜色',
  },
  corrColor: {
    text: '选择 <corr> 高亮颜色',
    description: '选择 <corr> 高亮颜色',
  },
  origColor: {
    text: '选择 <orig> 高亮颜色',
    description: '选择 <orig> 高亮颜色',
  },
  regColor: {
    text: '选择 <reg> 高亮颜色',
    description: '选择 <reg> 高亮颜色',
  },
  addColor: {
    text: '选择 <add> 高亮颜色',
    description: '选择 <add> 高亮颜色',
  },
  delColor: {
    text: '选择 <del> 高亮颜色',
    description: '选择 <del> 高亮颜色',
  },
  respSelect: {
    text: '选择 <supplied> 责任',
    description: '选择责任 id',
  },
  selectionSelect: {
    text: '标记的默认选择范围',
    description: '选择新建的标记应包含所选元素、发音记号还是临时记号',
    labels: ['所选元素', '发音记号', '临时记号'],
    valuesDescriptions: ['为所选元素添加标记。', '为所选范围内的发音记号添加标记。', '为所选范围内的临时记号添加标记。'],
  },
  alternativeEncodingsGrp: {
    text: '添加替代编码',
    description: '插入包含多个版本的标记元素。',
  },
  addChoiceText: {
    text: '<choice>',
    description: '将文本中同一位置的若干替代编码归为一组。',
  },
  choiceSicCorr: {
    description: '把所选内容放入 <sic> 并添加 <corr>。',
  },
  choiceCorrSic: {
    description: '把所选内容放入 <corr> 并添加 <sic>。',
  },
  choiceOrigReg: {
    description: '把所选内容放入 <orig> 并添加 <reg>。',
  },
  choiceRegOrig: {
    description: '把所选内容放入 <reg> 并添加 <orig>。',
  },
  choiceContentTarget: {
    description: '请先将鼠标悬停在 <choice> 上，为该元素选择内容。',
  },
  addSubstText: {
    text: '<subst>',
    description: '（替换）— 当若干转录元素的组合应视为对文本的一次改动时，将它们归为一组。',
  },
  substAddDel: {
    description: '把所选内容放入 <add> 并添加 <del>。',
  },
  substDelAdd: {
    description: '把所选内容放入 <del> 并添加 <add>。',
  },
  substContentTarget: {
    description: '请先将鼠标悬停在 <subst> 上，为该元素选择内容。',
  },
  editInterventionsGrp: {
    text: '添加编辑改动',
    description: '插入用于编码编辑改动的标记元素。',
  },
  addSuppliedText: {
    text: '<supplied>',
    description: '包含转录者或编者出于任何原因补充的内容。',
  },
  addUnclearText: {
    text: '<unclear>',
    description: '包含因在原始资料中难以辨认或听不清而无法确定转录的内容。',
  },
  addSicText: { text: '<sic>', description: '包含明显有误或不准确的内容。' },
  addCorrText: {
    text: '<corr>',
    description: '（更正）— 包含明显有误段落的正确形式。',
  },
  addOrigText: {
    text: '<orig>',
    description: '（原文）— 包含标记为遵循原件、而非经过规范化或更正的内容。',
  },
  addRegText: {
    text: '<reg>',
    description: '（规范化）— 包含在某种意义上已规范化或标准化的内容。',
  },
  descMarkupGrp: {
    text: '添加描述性标记',
    description: '用于编码原始资料中改动的标记元素。',
  },
  addAddText: { text: '<add>', description: '（增补）— 标示对文本的增补。' },
  addDelText: {
    text: '<del>',
    description:
      '（删除）— 包含作者、抄写者、注释者或校订者在底本中删去、标为删除，或以其他方式标示为多余或讹误的内容。',
  },
  missingParentIdWarning: {
    text: '只有当父元素具有 xml:id 时才能执行此操作。请先为文档添加 xml:id。',
  },
  handleMissingParentIdAbort: {
    text: '取消',
  },
  handleMissingParentIdProceed: {
    text: '为 MEI 添加 ID',
  },

  //  EDITOR SETTINGS / CODEMIRROR SETTINGS
  editorSettingsHeader: {
    text: '编辑器设置',
  },
  cmReset: {
    text: '默认',
    description: '恢复 mei-friend 默认设置',
  },
  titleAppearance: {
    text: '编辑器外观',
    description: '控制编辑器的外观',
  },
  zoomFont: {
    text: '字体大小（%）',
    description: '更改编辑器的字体大小（百分比）',
  },
  theme: {
    text: '主题',
    description: '选择编辑器的主题',
  },
  matchTheme: {
    text: '乐谱匹配主题',
    description: '将乐谱与编辑器的颜色主题匹配',
  },
  tabSize: {
    text: '缩进大小',
    description: '每个缩进级别的空格字符数',
  },
  lineWrapping: {
    text: '换行',
    description: '是否在面板末尾换行',
  },
  lineNumbers: {
    text: '显示行号',
    description: '显示行号',
  },
  firstLineNumber: {
    text: '第一行行号',
    description: '设置第一行的行号',
  },
  foldGutter: {
    text: '代码折叠',
    description: '通过折叠边栏启用代码折叠',
  },
  titleEditorOptions: {
    text: '编辑器行为',
    description: '控制编辑器的行为',
  },
  autoValidate: {
    text: '自动验证',
    description:
      '每次编辑后自动验证编码。关闭时，可使用 MEI 工具箱中的“验证”按钮或点击验证状态图标进行验证。',
  },
  schemaValidate: {
    text: '模式验证',
    description:
      '依据其 RelaxNG 模式验证编码：检查元素、属性和值是否符合编码中指定的模式 (xml-model) 或其 MEI 版本的定义',
  },
  schematronValidate: {
    text: 'Schematron 验证',
    description:
      '在模式验证之后，还根据嵌入模式中的 Schematron 规则进行验证。编辑器静止两秒后开始，每次更改后重新开始；对大型编码较慢。对于 MEI 4.0.1、5.0 和 5.1 的模式默认开启；对于其他模式需要多花几秒钟。',
  },
  validatorEngine: {
    text: '模式验证器',
    description:
      '用于依据 RelaxNG 模式验证编码的库：' +
      'libxml2（Verovio 提供的 WebAssembly 版本），或 ' +
      'salve（JavaScript），后者为每个错误给出一条消息，并指明相关的元素和属性',
  },
  autoCloseBrackets: {
    text: '自动闭合括号',
    description: '在输入时自动闭合括号',
  },
  autoCloseTags: {
    text: '自动闭合标签',
    description: '在输入时自动闭合标签',
    type: 'bool',
  },
  matchTags: {
    text: '匹配标签',
    description: '高亮编辑器光标周围的匹配标签',
  },
  showLinkedElements: {
    text: '显示关联元素',
    description: '在编辑器和乐谱中高亮显示所选元素引用的元素（如 startid/endid/plist）',
  },
  showTrailingSpace: {
    text: '高亮尾随空格',
    description: '高亮行尾的不必要尾随空格',
  },
  keyMap: {
    text: '键映射',
    description: '选择键映射',
  },

  // Verovio settings
  verovioSettingsHeader: {
    text: 'Verovio 设置',
  },
  vrvReset: {
    text: '默认',
    description: '恢复 Verovio 为 mei-friend 默认设置',
  },
  safariAutoValidateWarning: {
    text:
      '在 Safari 中，mei-friend 必须在浏览器窗口本身中进行验证，' +
      '因为那里的验证无法在 worker 中运行。开启自动验证后，' +
      '界面会在每次修改后短暂停顿，编码越大停顿越久。' +
      '可将其关闭，改为点击验证状态图标按需验证。',
  },

  // main.js alert messages
  githubLoggedOutWarning: {
    text: `您已注销 mei-friend 的 GitHub 集成，但您的浏览器仍然登录 GitHub！
      <a href="https://github.com/logout" target="_blank">点击此处退出 GitHub</a>。`,
  },
  generateUrlError: {
    text: '无法为本地文件生成 URL',
  },
  generateUrlSuccess: {
    text: 'URL 已成功复制到剪贴板',
  },
  generateUrlNotCopied: {
    text: 'URL 未复制到剪贴板，请再试一次！',
  },
  errorCode: { text: '错误代码' },
  submitBugReport: { text: '提交错误报告' },
  loadingSchema: { text: '正在加载模式' },
  schemaLoaded: { text: '模式已加载' },
  noSchemaFound: { text: '在 MEI 中未找到模式信息。' },
  schemaNotFound: { text: '未找到模式' },
  errorLoadingSchema: { text: '加载模式时出错' },
  notValidated: { text: '未验证。点击此处验证。' },
  validatingAgainst: { text: '验证中，针对' },
  validatedAgainst: { text: '验证通过，针对' },
  validationMessages: { text: '验证消息' },
  schemaValidation: { text: '模式验证' },
  schematronValidation: { text: 'Schematron 验证' },
  schematronValidationRunning: { text: '进行中…' },
  validationSwitchedOff: { text: '已关闭' },
  schematronValidationNoRules: { text: '模式中没有 Schematron 规则' },
  validationComplete: { text: '验证完成' },
  validationFailed: { text: '验证失败' },
  noErrors: { text: '没有错误' },
  errorsFound: { text: '发现错误' }, // 5 errors found

  // GitHub-menu.js
  githubRepository: {
    text: '仓库',
  },
  githubBranch: { text: '分支' },
  githubFilepath: { text: '路径' },
  githubCommit: { text: '提交' },
  githubCommitButton: { classes: { commitAsNewFile: { value: '提交为新文件' } }, value: '提交' },
  // Let's Encode! campaign mode (see lib/lets-encode.js)
  splashLetsEncode: {
    html:
      "<p>您从 <strong>Let's\u00a0Encode!</strong> 来到这里，参与一项编码任务。mei-friend 是 “Let's\u00a0Encode!” 为此项工作提供的编辑器之一。工作过程中，请使用 <strong>任务管理</strong> 菜单（左上角）中的 <strong>保存</strong> 随时保存进度；完成后点击 <strong>完成任务</strong>，将您的成果贡献给本次活动。</p>",
  },
  letsEncodeCompleteTaskButton: { text: '完成任务' },
  letsEncodeMenuLabel: { text: '任务管理' },
  letsEncodeLoggedInAs: { text: '已登录为' },
  letsEncodeSaveButton: { text: '保存' },
  letsEncodeSaving: { text: '正在保存您的工作…' },
  letsEncodeSaveFailed: { text: '无法保存您的工作。' },
  letsEncodeDismiss: { value: '关闭' },
  letsEncodeLastSave: { text: '上次保存：' },
  letsEncodeLastAutosave: { text: '自动保存：' },
  letsEncodeSavedAt: { text: '保存于' },
  letsEncodeExpiresAt: { text: '截止于' },
  letsEncodeTimeRemaining: { text: '后任务到期' },
  letsEncodeHoursShort: { text: '小时' },
  letsEncodeMinutesShort: { text: '分钟' },
  letsEncodeDaysShort: { text: '天' },
  letsEncodeAgo: { text: '{n}前' },
  letsEncodeJustNow: { text: '刚刚' },
  letsEncodeTimeExpired: { text: '完成此任务的时间已到' },
  letsEncodeAutosaveMinutes: { title: '自动保存间隔（分钟）', description: '编辑时自动保存您工作的频率（分钟）。仅在您做出更改时才会保存；设为 0 可关闭自动保存。' },
  titleLetsEncode: { title: 'Let\'s\u00a0Encode!', description: "您正在进行的 “Let's\u00a0Encode!” 任务的设置" },
  letsEncodeAbandonTaskButton: { text: '放弃任务' },
  letsEncodeKeepWorking: { value: '继续工作' },
  letsEncodeCompleteAnyway: { value: '仍然完成任务' },
  letsEncodeAbandonConfirm: { value: '放弃任务' },
  letsEncodeNoChangesPrompt: { text: '您尚未修改此编码。这同样有意义：完成任务会记录下它无需修改。您也可以继续工作。' },
  letsEncodeConfirmCompletePrompt: { text: "确定要完成此任务吗？您的工作将被保存并提交给 “Let's\u00a0Encode!”，任务随即结束。" },
  letsEncodeValidating: { text: '正在检查您的编码…' },
  letsEncodeInvalidPrompt: {
    text: '您的编码还不是有效的 MEI，任务只有在编码有效后才能完成。验证报告列出了问题及其位置。在此期间您仍可继续保存工作。',
  },
  letsEncodeCannotValidatePrompt: {
    text: '目前无法检查您的编码，任务只有在编码被确认为有效的 MEI 后才能完成。请保存工作，稍后再试。',
  },
  letsEncodeAbandonPrompt: { text: "确定要放弃此任务吗？您在此任务上的工作将会丢失，包括已保存的内容，并且 “Let's\u00a0Encode!” 将被告知您未完成该任务。" },
  letsEncodeLoading: { text: "正在从 “Let's\u00a0Encode!” 获取您的任务…" },
  letsEncodeLogoLinkTitle: { text: "在新标签页中打开您的 “Let's\u00a0Encode!” 活动（您的任务仍在此处保持打开）" },
  letsEncodeDragOverlayText: { text: "在“Let's\u00a0Encode!”任务期间无法打开其他文件。" },
  letsEncodeCommitting: { text: '正在完成您的任务…' },
  letsEncodeCompleted: { text: "任务已完成——正在返回 “Let's\u00a0Encode!”…" },
  letsEncodeCommitFailed: { text: '无法完成您的任务。' },
  letsEncodeRetryButton: { value: '重试' },
  letsEncodeAbandonButton: { value: "返回 “Let's\u00a0Encode!”" },
  letsEncodeNoCampaignError: { text: "此 “Let's\u00a0Encode!” 链接不完整：未指定任何活动，因此无法报告结果。请返回 “Let's\u00a0Encode!” 并重新打开任务。" },
  letsEncodeMissingParameterError: { text: "从 “Let's\u00a0Encode!” 转交时缺少必需的参数：" },
  letsEncodeFileError: { text: '无法在 GitHub 上打开转交的文件。' },
  letsEncodeCloneError: { text: '无法从 GitHub 加载您的任务。' },
  letsEncodeRemoteChangedError: { text: '您工作期间该文件在 GitHub 上被修改，因此无法保存您的工作。' },
  commitLog: { text: '提交日志' },
  githubDate: { text: '日期' },
  githubAuthor: { text: '作者' },
  githubMessage: { text: '消息' },
  none: { text: '无' },
  commitFileNameText: { text: '文件名' },
  cloneError: { text: '克隆仓库时出错。' },
  repoTooLargeError: { text: '仓库过大，无法克隆：' },
  repoSizeWarning: {
    text: '要从 GitHub 打开所请求的文件，mei-friend 需要克隆这个相当大的仓库。确定要继续吗？将要下载的数据量：',
  },
  repoSizeWarningCancel: {
    text: '取消',
  },
  repoSizeWarningProceed: {
    text: '继续',
  },
  forkRepository: { text: 'Fork 仓库' },
  forkError: { text: '抱歉，无法 fork 仓库' },
  forkBranchMissingError: {
    text: '抱歉，您现有的 fork 不包含所请求的分支，且无法在其中创建该分支。请更新或删除您的 fork 后重试。分支',
  },
  loadingFile: { text: '正在加载文件' },
  loadFileError: { text: '抱歉，无法从仓库读取文件' },
  loadingFromGithub: { text: '正在从 Github 加载' },
  logOut: { text: '登出' },
  githubLogout: { text: '登出' },
  selectRepository: { text: '选择仓库' },
  selectBranch: { text: '选择分支' },
  commitMessageInput: { placeholder: '使用 mei-friend 在线更新' },
  reportIssueWithEncoding: { value: '报告编码问题' },
  clickToOpenInMeiFriend: { text: '点击在 mei-friend 中打开' },
  repoAccessError: { text: '抱歉，无法访问提供的用户或组织的仓库' },
  allComposers: { text: '所有作曲家' }, // fork-repository.js

  // Utils renumber measures
  renumberMeasuresModalText: { text: '重新编号小节' },

  // Code checker @accid.ges
  accidGesCodeCheckerTitle: { text: '检查 @accid.ges 属性（针对调号、小节内音调和连音）。' },
  metConCodeCheckerTitle: {
    text: '检查拍号一致性（每个谱表至少有一个声部的时值总和符合拍号所给的拍数）。',
  },
  codeCheckerFix: { text: '修复' },
  codeCheckerFixAll: { text: '修复所有' },
  codeCheckerIgnore: { text: '忽略' },
  codeCheckerIgnoreAll: { text: '全部忽略' },
  codeCheckerStop: { text: '停止' },
  codeCheckerStopped: { text: '检查已停止。' },
  codeCheckerCheckingCode: { text: '检查代码...' },
  codeCheckerNoAccidMessagesFound: { text: '所有 accid.ges 属性看起来都是正确的。' },
  codeCheckerMeterConformanceMessage: { text: '所有小节都符合其拍号。' },
  codeCheckerMeasure: { text: '小节' },
  codeCheckerStaff: { text: '谱表' },
  codeCheckerNote: { text: '音符' },
  codeCheckerHasBoth: { text: '都有' },
  codeCheckerHasMultiple: { text: '有多个' },
  codeCheckerKeepOne: { text: '保留一个' },
  codeCheckerAnd: { text: '和' },
  codeCheckerHasADurationOf: { text: '的时值为' },
  codeCheckerInsteadOf: { text: '而非' },
  codeCheckerRemove: { text: '移除' },
  codeCheckerFixTo: { text: '修复为' },
  codeCheckerAdd: { text: '添加' },
  codeCheckerWithContradictingContent: { text: '内容矛盾' },
  codeCheckerWithAgreeingContent: { text: '内容一致' },
  codeCheckerTiedNote: { text: '延音线连接的音符' },
  codeCheckerNotSamePitchAs: { text: '音高不同于' },
  codeCheckerNotSameOctaveAs: { text: '八度不同于' },
  codeCheckerNotSameAsStartingNote: { text: '与起始音符不相同' },
  codeCheckerExtra: { text: '多余' }, // superfluous
  codeCheckerHasExtra: { text: '有多余的' }, // has superfluous
  codeCheckerLacksAn: { text: '缺少' },
  codeCheckerBecauseAlreadyDefined: { text: '因为它在小节中已经定义' },
  linkedElementsCodeCheckerTitle: {
    text: '检查关联元素（通过 startid、endid、plist 及其他关联属性建立的引用）。',
  },
  codeCheckerNoLinkedElementsIssues: {
    text: '所有关联元素的引用都已在编码中找到。',
  },
  codeCheckerLinkedElementNotFound: { text: '— 在编码中找不到目标' },
  codeCheckerLinkingAttrEmpty: { text: '— 关联属性没有值' },
  codeCheckerPlistMultipleBlanks: { text: '— 各项之间含有多余或重复的空格' },

  // Lyrics entry in the notation
  lyricsEntryNoNote: { text: '请选择一个音符、和弦或音节以输入歌词。' },
  lyricsEntryMarkup: { text: '此音节含有标记；请在编码中编辑。' },
  lyricsEntrySeveralSyllables: {
    text: '此音符在同一段歌词中带有多个音节；请在编码中编辑。',
  },
  lyricsEntryEndOfLine: { text: '已到达最后一个音符；粘贴的音节还剩 {n} 个。' },
  lyricsEntryNotWritten: { text: '无法将音节写入编码。' },
  lyricsEntryNotShown: { text: '歌词输入已结束，因为其音符无法在乐谱中显示。' },
  lyricsEntryPull: { text: '前移：点击或拖动，将此音节及其后的音节移到更靠前的音符上' },
  lyricsEntryPush: { text: '后移：点击或拖动，将此音节及其后的音节移到更靠后的音符上' },
  lyricsEntryNoPull: { text: '歌词只能前移到紧邻其前且不带音节的音符上。' },
  lyricsEntryNoPush: {
    text: '只有在下一个休止符之前还有不带音节的音符时，歌词才能后移。',
  },
  lyricsEntryNothingToMove: { text: '此处没有可前移或后移的音节。' },

  // Warning for missing ids
  missingIdsWarningAlert: {
    text: 'mei-friend 无法滚动到编码中的所选元素。请为编码添加 id。',
  },
};
