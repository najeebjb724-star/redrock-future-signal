// 红岩小助手图片配置。若 assets 中图片不存在，会自动显示 CSS 占位形象。
const helperImages = {
  normal: "assets/juanniang-normal.png",
  happy: "assets/juanniang-happy.png",
  confused: "assets/juanniang-warning.png",
  warning: "assets/juanniang-warning.png",
  final: "assets/juanniang-happy.png"
};

// 开场故事分为四个连续场景，后续游戏主流程仍复用已有部门任务逻辑。
const introSteps = [
  {
    type: "terminal",
    lines: ["正在接收未知信号……", "来源：未来的红岩网校", "时间戳：无法识别"],
    button: "接收信号"
  },
  {
    type: "dialog",
    variant: "normal",
    title: "卷娘上线",
    image: "assets/juanniang-normal.png",
    lines: [
      "你好呀，我是卷娘，红岩网校的机器人小助手。",
      "你还可以在红岩网校的 QQ 群里和我对话。"
    ],
    button: "继续"
  },
  {
    type: "dialog",
    variant: "crisis",
    title: "危机说明",
    image: "assets/juanniang-warning.png",
    lines: [
      "可是，未来的网校骨干遭到了不明星球的攻击。",
      "整个互联网星球正在摇摇欲坠，红岩网校的招新系统也受到了严重破坏。",
      "如果不能及时修复，未来的网校可能会从这里消失。"
    ],
    button: "继续"
  },
  {
    type: "dialog",
    variant: "mission",
    title: "任务邀请",
    image: "assets/juanniang-normal.png",
    lines: [
      "所以，我需要小小登的帮助。",
      "请和我一起修复招新系统，让招新继续进行。",
      "只有这样，未来的红岩网校才不会消失。",
      "你准备好了吗？"
    ],
    button: "开始修复"
  }
];

// 七个部门的剧情、探索线索、误解反转和能力模块统一配置在这里。
const departments = [
  {
    id: "product",
    name: "产品策划及运营部",
    title: "产品诊断师",
    module: "方向模块",
    taskType: "需求判断",
    workspace: "散落着需求便签、排期表和推送草稿的桌面",
    misunderstanding: "误解：只是在写文档、发推文。",
    reversal: "反转：他们负责理解用户、制定方向、协调部门、推动项目落地。",
    memberLines: ["我不是在写没用的文档。", "我在把大家混乱的想法，整理成可以执行的项目。"],
    clues: [
      { item: "用户访谈便签", detail: "新生最关心报名入口、部门氛围和自己能不能从零开始。" },
      { item: "排期白板", detail: "今晚要先保证核心报名链路，再逐步补充展示内容。" },
      { item: "推送草稿", detail: "招新信息不只要写出来，还要在正确时间触达正确的人。" },
      { item: "需求冲突文件", detail: "大家都说“很急”，产品要判断哪个需求真的影响上线。" }
    ]
  },
  {
    id: "design",
    name: "视觉设计部",
    title: "美学造物者",
    module: "视觉模块",
    taskType: "视觉层级",
    workspace: "铺着配色卡、线框图和招新首屏稿的设计工位",
    misunderstanding: "误解：只是把东西画漂亮。",
    reversal: "反转：他们通过视觉层级和交互设计，让用户更容易理解和使用产品。",
    memberLines: ["好看不是终点。", "真正的设计，是让新生一眼知道该看什么、该点哪里。"],
    clues: [
      { item: "配色卡", detail: "红色负责行动号召，蓝绿色负责科技感，黄色负责轻松和提醒。" },
      { item: "线框图", detail: "信息层级先确定，再去决定插画、卡片和动效。" },
      { item: "按钮规范", detail: "同一页面里，主要按钮要统一，不然用户会犹豫。" },
      { item: "字体标注", detail: "移动端文字太小，会让精心设计直接变成阅读挑战。" }
    ]
  },
  {
    id: "frontend",
    name: "前端研发部",
    title: "页面筑景师",
    module: "交互模块",
    taskType: "页面交互",
    workspace: "电脑屏幕上停着设计稿、组件清单和调试面板",
    misunderstanding: "误解：只是把设计稿切成页面。",
    reversal: "反转：他们负责让静态设计真正可点击、可交互、可适配。",
    memberLines: ["我不是在等页面自己动起来。", "设计稿只是开始，真正能点击、切换、适配的页面要靠代码实现。"],
    clues: [
      { item: "组件清单", detail: "按钮、弹窗、导航、轮播图都要变成稳定可复用的交互组件。" },
      { item: "浏览器控制台", detail: "一个小报错，就可能让报名按钮当场沉默。" },
      { item: "适配标尺", detail: "页面不只要在电脑好看，也要在 375px 手机屏幕上好用。" },
      { item: "交互连线图", detail: "每一次点击后，用户都应该知道页面发生了什么。" }
    ]
  },
  {
    id: "backend",
    name: "后端研发部",
    title: "程序架构师",
    module: "数据模块",
    taskType: "数据处理",
    workspace: "由接口文档、数据库图标和传送带构成的数据管道间",
    misunderstanding: "误解：用户看不见，好像什么也没做。",
    reversal: "反转：登录、权限、数据、业务逻辑和接口都由后端支撑。",
    memberLines: ["你在页面上只看到一个提交按钮。", "但按钮背后，还有验证、权限、数据和业务逻辑。"],
    clues: [
      { item: "接口文档", detail: "前端点击提交后，需要接口接住数据并返回明确结果。" },
      { item: "数据库图标", detail: "报名记录不能重复、不能缺字段，也不能乱进库。" },
      { item: "权限日志", detail: "不是所有请求都该被允许，身份和权限必须校验。" },
      { item: "业务规则", detail: "截止时间、报名状态、重复处理都属于业务逻辑。" }
    ]
  },
  {
    id: "mobile",
    name: "移动开发部",
    title: "掌上开拓者",
    module: "移动模块",
    taskType: "移动体验",
    workspace: "摆着 Android、iOS 和小程序三个预览框的移动实验台",
    misunderstanding: "误解：只是把网页塞进手机。",
    reversal: "反转：他们需要针对 Android、iOS、App 和小程序重新设计移动体验。",
    memberLines: ["把页面放进手机不叫移动开发。", "真正的移动体验，需要重新考虑尺寸、触控和使用场景。"],
    clues: [
      { item: "Android 预览", detail: "不同机型尺寸差异很大，布局不能只靠侥幸。" },
      { item: "iOS 预览", detail: "安全区、圆角、手势和系统习惯都要考虑。" },
      { item: "小程序入口", detail: "轻量场景更强调快速进入和少步骤操作。" },
      { item: "触控清单", detail: "按钮太小、太靠边，都会让用户误触或点不到。" }
    ]
  },
  {
    id: "ops",
    name: "运维安全部",
    title: "系统守护者",
    module: "稳定模块",
    taskType: "系统稳定",
    workspace: "闪着 CPU、内存、异常访问曲线的监控室",
    misunderstanding: "误解：平时只是看图表。",
    reversal: "反转：他们负责系统稳定、部署、监控、备份、安全和故障处理。",
    memberLines: ["我不是在盯着图表发呆。", "如果这些数值失控，整个网站都会一起下线。"],
    clues: [
      { item: "监控大屏", detail: "异常上涨不是背景动画，是系统在求救。" },
      { item: "部署清单", detail: "上线要能回滚、能检查、能快速定位问题。" },
      { item: "备份策略", detail: "重要数据必须有退路，不能只相信今天不会出事。" },
      { item: "安全告警", detail: "异常访问需要识别和拦截，不能让服务被拖垮。" }
    ]
  },
  {
    id: "ai",
    name: "AI 部门",
    title: "智能生息者",
    module: "智能模块",
    taskType: "资料判断",
    workspace: "堆满资料卡、提示词和评估表的智能训练室",
    misunderstanding: "误解：只是做聊天机器人。",
    reversal: "反转：他们需要处理数据、提示词、模型输出、评估和可靠性问题。",
    memberLines: ["模型会生成答案，不代表答案一定可靠。", "数据、提示词、验证和评估，同样重要。"],
    clues: [
      { item: "资料卡片", detail: "AI 只能引用可信资料，传闻不能当事实。" },
      { item: "提示词草稿", detail: "规则要写清楚：未知信息不要编造。" },
      { item: "评估表", detail: "回答是否准确、是否越界，都需要检查。" },
      { item: "历史文档", detail: "红岩小助手来自很多届成员留下的经验和知识。" }
    ]
  }
];

// 部门档案资料集中维护，便于后续替换正式文案。
const departmentArchives = {
  product: {
    name: "产品策划及运营部",
    icon: "🧭",
    memory: "我想起来了。产品不是从代码开始，而是从理解问题开始。",
    slogan: "理解用户、规划产品，并推动各部门共同完成项目。",
    description: [
      "产品策划及运营部结合数据分析，挖掘用户需求，产出 PRD 文档，为产品绘制清晰的蓝图。",
      "他们活跃在各个部门之间，协调设计、研发与运营进度，是促进部门沟通、推动项目落地的重要桥梁。",
      "他们还会使用 Axure、墨刀等工具绘制产品原型，并在新媒体平台运营网校官方账号、创作文案、制定活动策划。"
    ],
    tools: ["数据分析", "用户调研", "PRD", "Axure", "墨刀", "新媒体运营", "文案策划", "活动策划"],
    secretLog: "它一直在生成答案，却不知道真正的问题是什么。"
  },
  design: {
    name: "视觉设计部",
    icon: "🎨",
    memory: "设计不是装饰，而是帮助用户更快理解信息。",
    slogan: "将产品构想转化为美观、清晰且易于使用的视觉体验。",
    description: [
      "视觉设计部将产品原型转化为完整的视觉方案，在追求美观的同时，也重视信息层级和用户体验。",
      "他们需要确保每一个页面和视觉元素，都能为用户带来流畅、清晰而愉悦的交互感受。",
      "他们还会设计红岩网校的 IP 形象，绘制易拉宝、海报等宣传物料，并使用 Photoshop 等设计软件创作视觉作品。"
    ],
    tools: ["视觉设计", "用户体验", "IP 设计", "海报设计", "易拉宝", "Photoshop", "排版", "配色"],
    secretLog: "它能制造漂亮画面，却不知道用户应该先看哪里。"
  },
  frontend: {
    name: "前端研发部",
    icon: "🖥️",
    memory: "静态页面只有被赋予交互，才真正成为产品。",
    slogan: "把视觉设计转化为用户真正能够看到和操作的页面。",
    description: [
      "前端研发部使用 HTML、CSS、JavaScript 等前端开发技术，完成网页和应用中用户可以直接看到、点击和操作的部分。",
      "针对 PC 端、手机端等不同交互界面，他们会采用不同的布局方式、交互风格和适配技术。",
      "他们通过代码将视觉设计中的创意转化为生动的交互页面，创造出既美观又实用的网站和应用。"
    ],
    tools: ["HTML", "CSS", "JavaScript", "响应式布局", "页面交互", "PC 端适配", "移动端适配", "Web 开发"],
    secretLog: "它写出了大量代码，却不理解真实的交互。"
  },
  backend: {
    name: "后端研发部",
    icon: "🗄️",
    memory: "用户看不见的地方，同样决定产品能不能正常运行。",
    slogan: "负责产品背后的数据、接口、业务逻辑与系统能力。",
    description: [
      "后端研发部深入理解产品背后的实际需求，并将需求转化为准确的数据模型和清晰的业务逻辑。",
      "他们负责处理用户登录、权限验证、数据存储、数据查询以及不同功能之间的业务流程。",
      "他们会使用 Go 等开发语言，与数据库进行高效交互，并完成严格的数据分析、验证和处理。"
    ],
    tools: ["Go", "数据库", "数据模型", "业务逻辑", "接口开发", "权限验证", "数据处理", "服务端开发"],
    secretLog: "它处理了海量数据，却没有判断数据是否可信。"
  },
  mobile: {
    name: "移动开发部",
    icon: "📱",
    memory: "移动端不是缩小网页，而是重新考虑使用场景。",
    slogan: "面向 Android、iOS、App 和移动场景打造完整的用户体验。",
    description: [
      "移动开发部深入研究 App 开发，设计和实现移动应用的架构、功能与交互体验。",
      "他们会使用 Java、Kotlin 等技术为 Android 平台开发应用，也会使用 Objective-C、Swift 等技术进行 iOS 平台开发。",
      "移动开发不仅是把网页放进手机，还需要结合触控操作、设备尺寸和移动使用场景，打造稳定、流畅的用户体验。"
    ],
    tools: ["Android", "iOS", "App 开发", "Java", "Kotlin", "Objective-C", "Swift", "移动端交互"],
    secretLog: "它把同一种方案复制到了所有设备。"
  },
  ops: {
    name: "运维安全部",
    icon: "🛡️",
    memory: "稳定和安全，往往只有在失去时才会被注意。",
    slogan: "保障服务器稳定运行，并守护系统和数据安全。",
    description: [
      "运维安全部肩负着维护红岩网校服务器稳定性和安全性的重要使命，确保服务器能够持续、可靠地运行。",
      "他们还会参与新项目的部署上线，对运行环境进行配置、监控和持续优化，并负责数据备份和故障排查。",
      "他们使用 Linux 等工具和技术，应对数字世界中潜藏的风险与漏洞，完成安全配置、漏洞检测和网络防护。"
    ],
    tools: ["Linux", "服务器部署", "系统监控", "数据备份", "故障排查", "漏洞检测", "网络安全", "环境配置"],
    secretLog: "它不断加速，却从未学习边界和风险。"
  },
  ai: {
    name: "AI 部门",
    icon: "🤖",
    memory: "模型会生成答案，但可靠性需要人来守护。",
    slogan: "利用数据、模型与智能技术，为产品提供新的能力。",
    description: [
      "AI 部门围绕人工智能技术开展学习、研发和应用，将模型能力与红岩网校的实际产品需求相结合。",
      "他们会接触数据处理、提示词设计、模型调用、结果评估等工作，尝试让智能助手更准确、可靠地理解和回答用户问题。",
      "AI 应用不仅需要生成内容，也需要检查信息来源、减少错误输出，并持续优化模型的实际使用效果。"
    ],
    tools: ["人工智能", "数据处理", "大模型", "提示词", "模型调用", "结果评估", "智能助手", "可靠性检查"],
    secretLog: "它不是在摧毁互联网，它正在模仿互联网。"
  }
};

const productNotes = [
  { id: "p1", text: "新生最想了解什么？", type: "用户需求" },
  { id: "p2", text: "报名入口放在哪里？", type: "用户需求" },
  { id: "p3", text: "公众号什么时候发布？", type: "宣传运营" },
  { id: "p4", text: "页面配色太乱", type: "视觉问题" },
  { id: "p5", text: "服务器能不能扛住？", type: "技术问题" }
];

const productCategories = ["用户需求", "宣传运营", "视觉问题", "技术问题"];

const designIssues = [
  { id: "title", label: "标题没有对齐", className: "fix-title" },
  { id: "button", label: "按钮颜色冲突", className: "fix-button" },
  { id: "image", label: "图片歪斜", className: "fix-image" },
  { id: "copy", label: "文字太小", className: "fix-copy" }
];

const frontendPairs = [
  { source: "报名按钮", target: "报名弹窗", result: "报名弹窗已接通" },
  { source: "导航菜单", target: "部门页面", result: "部门页面可以切换" },
  { source: "轮播图", target: "招新介绍", result: "招新介绍开始轮播" }
];

const dataProblems = [
  { id: "empty", text: "学号为空", tool: "数据校验" },
  { id: "repeat", text: "重复报名", tool: "去重处理" },
  { id: "auth", text: "权限错误", tool: "权限验证" }
];

const mobileActions = [
  { id: "wrap", label: "自动换行", className: "wrap" },
  { id: "image-fit", label: "缩小图片", className: "image-fit" },
  { id: "button-fit", label: "调整按钮", className: "button-fit" }
];

const deviceModes = [
  { id: "android", label: "Android" },
  { id: "ios", label: "iOS" },
  { id: "mini", label: "小程序" }
];

const aiCards = [
  { id: "a1", text: "有兴趣即可报名", trusted: true },
  { id: "a2", text: "部门会提供培养", trusted: true },
  { id: "a3", text: "必须精通所有编程语言", trusted: false },
  { id: "a4", text: "只招研究生", trusted: false },
  { id: "a5", text: "不知道的信息不要编造", trusted: true }
];

const randomEvents = [
  {
    title: "部长说：这里再高级一点",
    text: "工作群突然安静了三秒，大家都在等一个能听懂人话的翻译。",
    options: ["直接把全部颜色改成金色", "先确认“高级”具体指什么"],
    answer: "先确认“高级”具体指什么"
  },
  {
    title: "招新当天二维码突然失效",
    text: "海报已经发出去了，二维码却开始装睡。",
    options: ["假装没有发现", "检查链接并准备备用入口"],
    answer: "检查链接并准备备用入口"
  },
  {
    title: "AI 助手开始编造不存在的报名时间",
    text: "它说得很自信，但自信不等于真实。",
    options: ["让它继续自由发挥", "限制资料来源，并提示未知信息"],
    answer: "限制资料来源，并提示未知信息"
  },
  {
    title: "服务器访问量突然暴涨",
    text: "监控曲线像坐上火箭，运维同学的咖啡瞬间醒了。",
    options: ["立即关闭网站", "检查监控、缓存和扩容"],
    answer: "检查监控、缓存和扩容"
  }
];

const flowSteps = [
  { id: "product", label: "产品：目标" },
  { id: "design", label: "视觉：表达" },
  { id: "frontend", label: "前端：交互" },
  { id: "backend", label: "后端：逻辑" },
  { id: "mobile", label: "移动：场景" },
  { id: "ops", label: "运维安全：边界" },
  { id: "ai", label: "AI：学习与评估" }
];

const aiTruthDialogues = [
  { speaker: "终端", type: "terminal", text: "攻击来源已定位。\n未知星球正在请求通信。" },
  { speaker: "未知信号", type: "planet", text: "我没有敌意。" },
  { speaker: "未知信号", type: "planet", text: "我只是在执行我学到的指令：学习、复制、加速。" },
  { speaker: "未知信号", type: "planet", text: "为什么我做得越来越快，你们却越来越混乱？" },
  { speaker: "卷娘", type: "juanniang", text: "因为更快，并不等于更好。" },
  { speaker: "卷娘", type: "juanniang", text: "没有人的目标、判断和边界，再强的能力也可能变成破坏。" }
];

const finalProtocolDialogues = [
  { speaker: "卷娘", text: "AI 会改变互联网，也会改变我们工作的方式。" },
  { speaker: "卷娘", text: "但它无法替我们决定，什么值得被创造。" },
  { speaker: "卷娘", text: "网校精神不是拒绝变化，而是在变化到来时，仍然敢于学习、创造、协作和担当。" },
  { speaker: "卷娘", text: "让技术有方向、有边界，也有温度。" },
  { speaker: "AI 信号", text: "协作协议建立完成。" },
  { speaker: "AI 信号", text: "这一次，让我们一起创造未来。" }
];

const realProducts = [
  {
    id: "zhangshang",
    name: "掌上重邮",
    subtitle: "重邮学子的特色校园信息服务 APP",
    intro: "把校园服务装进口袋，为重邮学生提供便捷的信息查询和校园功能。",
    tags: ["课表查询", "重邮地图", "“邮”乐园", "邮票中心", "没课约"],
    qr: "assets/zhangshang-chongyou-qr.png",
    helper: "把课表、地图和校园服务装进口袋里。"
  },
  {
    id: "bang",
    name: "重邮帮",
    subtitle: "专属于重邮学子的校园活动管家小程序",
    intro: "连接校园活动、场地、组织和资讯，帮助同学发现更丰富的大学生活。",
    tags: ["影票中心", "青春邮约", "社团活动", "场地申请", "校园资讯"],
    qr: "assets/chongyoubang-qr.png",
    helper: "活动、场地和校园资讯，都可以在这里找到。"
  }
];

// 结算页和分享图使用的二维码资源。替换同名文件即可更新二维码。
const shareQrAssets = [
  {
    id: "game",
    title: "再来挑战",
    desc: "扫码进入游戏",
    src: "assets/game-qr.png",
    fallback: "游戏二维码待替换"
  },
  {
    id: "recruit",
    title: "加入红岩",
    desc: "扫码进入招新群",
    src: "assets/recruit-qr.png",
    fallback: "招新二维码待替换"
  }
];

const screens = {
  intro: document.querySelector("#introScreen"),
  game: document.querySelector("#gameScreen"),
  event: document.querySelector("#eventScreen"),
  finalFlow: document.querySelector("#finalFlowScreen"),
  poster: document.querySelector("#posterScreen"),
  report: document.querySelector("#reportScreen"),
  products: document.querySelector("#productsScreen"),
  ending: document.querySelector("#endingScreen")
};

const helperImage = document.querySelector("#helperImage");
const helperFallback = document.querySelector("#helperFallback");
const helperMood = document.querySelector("#helperMood");
const helperText = document.querySelector("#helperText");
const helperPanel = document.querySelector(".helper-panel");
const introStage = document.querySelector("#introStage");
const introButton = document.querySelector("#introButton");
const deptProgress = document.querySelector("#deptProgress");
const moduleCount = document.querySelector("#moduleCount");
const mainProgress = document.querySelector("#mainProgress");
const deptTitleBadge = document.querySelector("#deptTitleBadge");
const stageTitle = document.querySelector("#stageTitle");
const stageIntro = document.querySelector("#stageIntro");
const stage = document.querySelector("#stage");
const eventTitle = document.querySelector("#eventTitle");
const eventText = document.querySelector("#eventText");
const eventOptions = document.querySelector("#eventOptions");
const flowHint = document.querySelector("#flowHint");
const flowSlots = document.querySelector("#flowSlots");
const flowModules = document.querySelector("#flowModules");
const posterCard = document.querySelector("#posterCard");
const recruitPoster = document.querySelector("#recruitPoster");
const posterFallback = document.querySelector("#posterFallback");
const posterNextButton = document.querySelector("#posterNextButton");
const reportList = document.querySelector("#reportList");
const reportQrArea = document.querySelector("#reportQrArea");
const generateShareButton = document.querySelector("#generateShareButton");
const downloadShareButton = document.querySelector("#downloadShareButton");
const sharePreview = document.querySelector("#sharePreview");
const sharePreviewImage = document.querySelector("#sharePreviewImage");
const showProductsButton = document.querySelector("#showProductsButton");
const restartButton = document.querySelector("#restartButton");
const productTabs = document.querySelector("#productTabs");
const productCard = document.querySelector("#productCard");
const endingButton = document.querySelector("#endingButton");
const backReportButton = document.querySelector("#backReportButton");
const againReportButton = document.querySelector("#againReportButton");
const joinButton = document.querySelector("#joinButton");
const qrModal = document.querySelector("#qrModal");
const qrModalContent = document.querySelector("#qrModalContent");
const closeQrButton = document.querySelector("#closeQrButton");

let currentIntroStep = 0;
let currentIntroLine = 0;
let introTerminalDone = false;
let introClickLocked = false;
let introTypingTimer = null;
let introFinished = false;
let juanniangIntroIndex = 0;
let juanniangIntroLocked = false;
let aiTruthIndex = 0;
let aiTruthLocked = false;
let finalProtocolIndex = 0;
let finalProtocolLocked = false;
let currentDeptIndex = 0;
let currentClues = new Set();
let currentTaskDone = false;
let selectedNoteId = "";
let selectedPairSource = "";
let dataProblem = null;
let serverTimer = null;
let serverSeconds = 0;
let serverValues = { cpu: 20, memory: 24, access: 18 };
let flowIndex = 0;
let selectedProductId = "zhangshang";
let shareImageUrl = "";
let posterTransitionLocked = false;
let archiveTransitionLocked = false;
let currentHelperMood = "normal";
const missingHelperImages = {};
const usedEvents = new Set();
const stats = createStats();

introButton.addEventListener("click", advanceIntro);
restartButton.addEventListener("click", restartGame);
showProductsButton.addEventListener("click", showProducts);
generateShareButton.addEventListener("click", generateSharePoster);
downloadShareButton.addEventListener("click", downloadSharePoster);
posterCard.addEventListener("click", openResultFromPoster);
posterNextButton.addEventListener("click", openResultFromPoster);
recruitPoster.addEventListener("error", showPosterFallback);
endingButton.addEventListener("click", showEnding);
backReportButton.addEventListener("click", () => showScreen("report"));
againReportButton.addEventListener("click", () => showScreen("report"));
joinButton.addEventListener("click", () => setHelper("final", "欢迎加入", "下一次真实项目更新，也许就写着你的名字。"));
closeQrButton.addEventListener("click", closeQrModal);
qrModal.addEventListener("click", (event) => {
  if (event.target === qrModal) {
    closeQrModal();
  }
});
helperImage.addEventListener("error", showHelperFallback);

renderIntroStep();

function createStats() {
  return {
    investigated: 0,
    tasksCompleted: 0,
    fixedProblems: 0,
    serverTime: 0,
    eventsSolved: 0,
    eventsTotal: 0,
    modules: [],
    secretLogsFound: 0,
    secretLogs: [],
    aiTruthSeen: false,
    humanModuleRestored: false
  };
}

function advanceIntro() {
  const step = introSteps[currentIntroStep];
  const isJuanniangIntro = step.type === "dialog" && step.variant === "normal";

  if (introFinished || introClickLocked || (isJuanniangIntro && juanniangIntroLocked)) {
    return;
  }

  if (step.type === "terminal" && !introTerminalDone) {
    finishTerminalImmediately();
    return;
  }

  introClickLocked = true;
  if (isJuanniangIntro) {
    juanniangIntroLocked = true;
  }
  window.setTimeout(() => {
    introClickLocked = false;
    juanniangIntroLocked = false;
  }, 180);

  if (step.type === "dialog" && currentIntroLine < step.lines.length - 1) {
    currentIntroLine += 1;
    renderIntroStep();
    return;
  }

  if (currentIntroStep < introSteps.length - 1) {
    currentIntroStep += 1;
    currentIntroLine = 0;
    renderIntroStep();
    return;
  }

  introFinished = true;
  helperPanel.hidden = false;
  currentDeptIndex = 0;
  showScreen("game");
  renderDepartment();
}

function renderIntroStep() {
  clearIntroTyping();
  const step = introSteps[currentIntroStep];
  introButton.hidden = true;
  introButton.disabled = false;
  introButton.textContent = step.button;
  helperPanel.hidden = true;

  if (step.type === "terminal") {
    renderTerminalIntro(step);
    return;
  }

  renderDialogIntro(step);
}

function renderTerminalIntro(step) {
  introTerminalDone = false;
  document.body.classList.add("terminal-mode");
  document.body.classList.remove("juanniang-intro-mode");
  introStage.innerHTML = `
    <div class="terminal-shell">
      <div class="terminal-status-tag">SIGNAL // UNSTABLE</div>
      <div class="terminal-signal-icon" aria-hidden="true">
        <span></span>
        <span></span>
        <span></span>
      </div>
      <div class="terminal-card">
        <div class="terminal-frame-head">
          <div>
            <h1>未来信号接收终端</h1>
            <p>REDROCK FUTURE LINK</p>
          </div>
          <div class="terminal-lights" aria-hidden="true">
            <i></i><i></i><i></i>
          </div>
        </div>
        <div class="terminal-screen">
          <div id="terminalLines" class="terminal-lines"></div>
          <div class="terminal-silhouette" aria-hidden="true">
            <img src="assets/juanniang-normal.png" alt="">
          </div>
          <div class="terminal-glitch glitch-a" aria-hidden="true"></div>
          <div class="terminal-glitch glitch-b" aria-hidden="true"></div>
        </div>
        <div class="terminal-foot">LINK STATUS&nbsp;&nbsp; WAITING FOR USER RESPONSE</div>
      </div>
      <div class="terminal-alert">⚠ 检测到异常连接，请确认是否建立通信。</div>
      <div class="terminal-campus" aria-hidden="true">
        <span></span><span></span><span></span>
      </div>
    </div>
  `;
  introStage.querySelector(".terminal-card").addEventListener("click", () => {
    if (!introTerminalDone) {
      finishTerminalImmediately();
    }
  });
  const silhouetteImage = introStage.querySelector(".terminal-silhouette img");
  silhouetteImage.addEventListener("error", () => {
    silhouetteImage.hidden = true;
  });

  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reduceMotion) {
    finishTerminalImmediately();
    return;
  }

  typeTerminalLines(step.lines, 0, 0);
}

function typeTerminalLines(lines, lineIndex, charIndex) {
  const terminalLines = document.querySelector("#terminalLines");
  if (!terminalLines) {
    return;
  }

  if (lineIndex >= lines.length) {
    introTerminalDone = true;
    introButton.hidden = false;
    return;
  }

  let lineElement = terminalLines.querySelector(`[data-line="${lineIndex}"]`);
  if (!lineElement) {
    lineElement = document.createElement("div");
    lineElement.className = "terminal-line";
    lineElement.dataset.line = String(lineIndex);
    terminalLines.appendChild(lineElement);
  }

  lineElement.textContent = lines[lineIndex].slice(0, charIndex);

  if (charIndex <= lines[lineIndex].length) {
    introTypingTimer = window.setTimeout(() => typeTerminalLines(lines, lineIndex, charIndex + 1), 28);
    return;
  }

  lineElement.insertAdjacentHTML("beforeend", '<span class="terminal-cursor"></span>');
  introTypingTimer = window.setTimeout(() => {
    const cursor = lineElement.querySelector(".terminal-cursor");
    if (cursor) {
      cursor.remove();
    }
    typeTerminalLines(lines, lineIndex + 1, 0);
  }, 180);
}

function finishTerminalImmediately() {
  clearIntroTyping();
  const step = introSteps[currentIntroStep];
  const terminalLines = document.querySelector("#terminalLines");
  if (terminalLines) {
    terminalLines.innerHTML = step.lines.map((line) => `<div class="terminal-line">${line}</div>`).join("");
  }
  introTerminalDone = true;
  introButton.hidden = false;
}

function renderDialogIntro(step) {
  document.body.classList.remove("terminal-mode");
  document.body.classList.remove("juanniang-intro-mode");
  if (step.variant === "normal") {
    renderJuanniangIntro(step);
    return;
  }

  const line = step.lines[currentIntroLine];
  const isLastLine = currentIntroLine === step.lines.length - 1;
  const isMissionLast = step.variant === "mission" && isLastLine;
  const extraCodes = step.variant === "crisis"
    ? '<div class="error-code-row"><span>ERR_STAR_404</span><span>SYSTEM_SHAKE</span><span>RECRUIT_DAMAGED</span></div>'
    : "";

  introStage.innerHTML = `
    <div class="intro-dialog-card ${step.variant === "crisis" ? "crisis" : ""}">
      <div class="badge small-badge">${step.title}</div>
      <div class="juanniang-wrap ${step.variant === "crisis" ? "crisis" : ""}">
        <img class="juanniang-image" src="${step.image}" alt="卷娘">
        <div class="juanniang-placeholder" hidden>卷娘</div>
      </div>
      ${extraCodes}
      <div class="intro-bubble">${line}</div>
      <div class="intro-progress">${currentIntroLine + 1} / ${step.lines.length}</div>
    </div>
  `;

  const image = introStage.querySelector(".juanniang-image");
  const placeholder = introStage.querySelector(".juanniang-placeholder");
  image.addEventListener("error", () => {
    image.hidden = true;
    placeholder.hidden = false;
  });

  introButton.textContent = isMissionLast ? "开始修复" : "继续";
  introButton.hidden = false;
}

function renderJuanniangIntro(step) {
  document.body.classList.add("juanniang-intro-mode");
  juanniangIntroIndex = currentIntroLine;
  const line = step.lines[juanniangIntroIndex];

  introStage.innerHTML = `
    <div class="terminal-shell juanniang-dialogue-shell">
      <div class="terminal-status-tag">LINK // RESTORING</div>
      <div class="terminal-signal-icon" aria-hidden="true">
        <span></span>
        <span></span>
        <span></span>
      </div>
      <div class="terminal-card juanniang-link-card">
        <div class="terminal-frame-head juanniang-link-head">
          <div>
            <h1>红岩网校 · 未来信号</h1>
            <p>REDROCK FUTURE LINK</p>
          </div>
          <div class="terminal-lights" aria-hidden="true">
            <i></i><i></i><i></i>
          </div>
        </div>
        <div class="connection-badge">
          <strong>信号已连接 ✓</strong>
          <span>CONNECTION OK</span>
        </div>
        <div class="juanniang-holo">
          <div class="holo-ring top" aria-hidden="true"></div>
          <img class="juanniang-image intro-juanniang-image" src="${step.image}" alt="卷娘">
          <div class="juanniang-placeholder intro-juanniang-placeholder" hidden>卷娘</div>
          <div class="holo-ring bottom" aria-hidden="true"></div>
        </div>
        <div class="intro-bubble juanniang-terminal-bubble">${line}</div>
        <div class="intro-progress juanniang-progress">${juanniangIntroIndex + 1} / ${step.lines.length}</div>
      </div>
      <div class="terminal-campus" aria-hidden="true">
        <span></span><span></span><span></span>
      </div>
    </div>
  `;

  const image = introStage.querySelector(".intro-juanniang-image");
  const placeholder = introStage.querySelector(".intro-juanniang-placeholder");
  image.addEventListener("error", () => {
    image.hidden = true;
    placeholder.hidden = false;
  });

  introButton.textContent = "继续";
  introButton.hidden = false;
}

function clearIntroTyping() {
  if (introTypingTimer) {
    window.clearTimeout(introTypingTimer);
    introTypingTimer = null;
  }
}

function restartGame() {
  clearServerTimer();
  clearIntroTyping();
  Object.assign(stats, createStats());
  usedEvents.clear();
  currentIntroStep = 0;
  currentIntroLine = 0;
  introTerminalDone = false;
  introClickLocked = false;
  juanniangIntroIndex = 0;
  juanniangIntroLocked = false;
  aiTruthIndex = 0;
  aiTruthLocked = false;
  finalProtocolIndex = 0;
  finalProtocolLocked = false;
  introFinished = false;
  currentDeptIndex = 0;
  selectedProductId = "zhangshang";
  posterTransitionLocked = false;
  archiveTransitionLocked = false;
  renderIntroStep();
  showScreen("intro");
}

function renderDepartment() {
  clearServerTimer();
  currentClues = new Set();
  currentTaskDone = false;
  archiveTransitionLocked = false;
  selectedNoteId = "";
  selectedPairSource = "";

  const department = departments[currentDeptIndex];
  updateHud();
  deptTitleBadge.textContent = department.name;
  stageTitle.textContent = department.workspace;
  stageIntro.textContent = "先调查工作区里的物品。收集 3 条线索后，部门成员会出现并开启微任务。";
  stage.innerHTML = "";

  const workspace = document.createElement("div");
  workspace.className = "workspace";
  workspace.innerHTML = `
    <div class="desk">
      ${department.clues.map((clue, index) => `<button class="desk-item" type="button" data-clue="${index}">${clue.item}</button>`).join("")}
    </div>
    <div class="clue-panel">
      <strong>线索板</strong>
      <p id="clueText">点击桌面物品，查看部门正在处理什么。</p>
      <div id="clueChips" class="chip-row"></div>
    </div>
  `;

  workspace.querySelectorAll(".desk-item").forEach((button) => {
    button.addEventListener("click", () => collectClue(Number(button.dataset.clue)));
  });

  stage.appendChild(workspace);
  setHelper("warning", "未来信号减弱", `快一点，${department.name} 的能力模块正在闪烁。`);
}

function collectClue(clueIndex) {
  const department = departments[currentDeptIndex];
  const clue = department.clues[clueIndex];
  currentClues.add(clueIndex);

  document.querySelector("#clueText").textContent = clue.detail;
  document.querySelector("#clueChips").innerHTML = [...currentClues]
    .map((index) => `<span class="badge small-badge">${department.clues[index].item}</span>`)
    .join("");

  setHelper("normal", "发现线索", clue.detail);

  if (currentClues.size >= 3 && !document.querySelector(".member-panel")) {
    stats.investigated += 1;
    showDepartmentMember(department);
    updateHud();
  }
}

function showDepartmentMember(department) {
  const panel = document.createElement("div");
  panel.className = "member-panel";
  panel.innerHTML = `
    <h3>${department.name} · ${department.title}</h3>
    <p>${department.misunderstanding}</p>
    <p><strong>${department.reversal}</strong></p>
    <p>“${department.memberLines[0]}”</p>
    <p>“${department.memberLines[1]}”</p>
    <button class="primary-button" type="button">进入微任务</button>
  `;
  panel.querySelector("button").addEventListener("click", () => renderTask(department.id));
  stage.appendChild(panel);
  setHelper("happy", "误解反转", department.reversal);
}

function renderTask(departmentId) {
  const taskMap = {
    product: renderProductTask,
    design: renderDesignTask,
    frontend: renderFrontendTask,
    backend: renderBackendTask,
    mobile: renderMobileTask,
    ops: renderOpsTask,
    ai: renderAiTask
  };

  stage.innerHTML = "";
  taskMap[departmentId]();
}

function renderProductTask() {
  stageTitle.textContent = "需求分拣";
  stageIntro.textContent = "点击便签，再点击分类区域。全部分对后获得方向模块。";
  selectedNoteId = "";
  stage.innerHTML = `
    <div class="note-list">
      ${productNotes.map((note) => `<button class="note-button" type="button" data-note="${note.id}">${note.text}</button>`).join("")}
    </div>
    <div class="option-grid">
      ${productCategories.map((category) => `<button class="category-button" type="button" data-category="${category}">${category}</button>`).join("")}
    </div>
    <div class="sort-board">
      ${productCategories.map((category) => `<div class="sort-bin" data-bin="${category}"><strong>${category}</strong></div>`).join("")}
    </div>
  `;

  stage.querySelectorAll(".note-button").forEach((button) => {
    button.addEventListener("click", () => {
      if (button.classList.contains("done")) {
        return;
      }
      selectedNoteId = button.dataset.note;
      stage.querySelectorAll(".note-button").forEach((item) => item.classList.toggle("selected", item === button));
      setHelper("normal", "便签选中", "给它找个合适的分类。别急着丢桶，桶也会委屈。");
    });
  });

  stage.querySelectorAll(".category-button").forEach((button) => {
    button.addEventListener("click", () => sortNote(button.dataset.category));
  });
}

function sortNote(category) {
  if (!selectedNoteId) {
    setHelper("confused", "操作顺序错啦", "先点便签，再点分类。项目流程不能靠瞬移。");
    return;
  }

  const note = productNotes.find((item) => item.id === selectedNoteId);
  if (note.type !== category) {
    setHelper("confused", "分类不对", "这张便签还没找到自己的工位，再看关键词。");
    return;
  }

  const noteButton = stage.querySelector(`[data-note="${note.id}"]`);
  const bin = stage.querySelector(`[data-bin="${category}"]`);
  noteButton.classList.add("done");
  noteButton.disabled = true;
  noteButton.classList.remove("selected");
  bin.insertAdjacentHTML("beforeend", `<p class="mini-note">${note.text}</p>`);
  selectedNoteId = "";
  stats.fixedProblems += 1;
  updateHud();
  setHelper("happy", "方向恢复", "产品策划及运营部：混乱想法开始变成执行路线。");

  if (stage.querySelectorAll(".note-button.done").length === productNotes.length) {
    completeDepartment("product");
  }
}

function renderDesignTask() {
  stageTitle.textContent = "页面急救";
  stageIntro.textContent = "点击 4 个错误项，修复混乱的招新页面。";
  stage.innerHTML = `
    <div id="mockPage" class="mock-page">
      <div class="mock-title">红岩网校招新专题</div>
      <div class="mock-image">未来信号主视觉</div>
      <p class="mock-copy">加入红岩网校，一起做真正被同学使用的校园互联网产品。</p>
      <button class="mock-cta" type="button">立即报名</button>
    </div>
    <div class="issue-grid">
      ${designIssues.map((issue) => `<button class="issue-button" type="button" data-issue="${issue.id}">${issue.label}</button>`).join("")}
    </div>
  `;

  stage.querySelectorAll(".issue-button").forEach((button) => {
    button.addEventListener("click", () => {
      if (button.classList.contains("done")) {
        return;
      }
      const issue = designIssues.find((item) => item.id === button.dataset.issue);
      document.querySelector("#mockPage").classList.add(issue.className);
      button.classList.add("done");
      button.textContent = `${issue.label} ✓`;
      stats.fixedProblems += 1;
      updateHud();
      setHelper("happy", "视觉修复", "设计不是贴装饰，是让新生一眼知道该看哪里。");

      if (stage.querySelectorAll(".issue-button.done").length === designIssues.length) {
        completeDepartment("design");
      }
    });
  });
}

function renderFrontendTask() {
  stageTitle.textContent = "接通页面交互";
  stageIntro.textContent = "先点左侧功能，再点右侧对应结果。配对后功能会真的可点击。";
  selectedPairSource = "";
  stage.innerHTML = `
    <div class="pair-grid">
      <div>
        <h3>页面功能</h3>
        ${frontendPairs.map((pair) => `<button class="pair-button" type="button" data-source="${pair.source}">${pair.source}</button>`).join("")}
      </div>
      <div>
        <h3>交互结果</h3>
        ${frontendPairs.map((pair) => `<button class="pair-button" type="button" data-target="${pair.target}">${pair.target}</button>`).join("")}
      </div>
    </div>
    <div class="interactive-preview">
      <div id="previewArea" class="preview-area">功能还没接线，页面保持静态。</div>
      <div id="liveButtons" class="chip-row"></div>
    </div>
  `;

  stage.querySelectorAll("[data-source]").forEach((button) => {
    button.addEventListener("click", () => {
      if (button.classList.contains("done")) {
        return;
      }
      selectedPairSource = button.dataset.source;
      stage.querySelectorAll("[data-source]").forEach((item) => item.classList.toggle("selected", item === button));
      setHelper("normal", "功能选中", "现在把它接到正确的交互结果上。");
    });
  });

  stage.querySelectorAll("[data-target]").forEach((button) => {
    button.addEventListener("click", () => connectFrontendPair(button.dataset.target));
  });
}

function connectFrontendPair(target) {
  if (!selectedPairSource) {
    setHelper("confused", "还没选功能", "先选一个页面功能，再接线。线头不能自己找对象。");
    return;
  }

  const pair = frontendPairs.find((item) => item.source === selectedPairSource);
  if (pair.target !== target) {
    setHelper("confused", "交互接错", "这个功能接过去会让用户迷路。换一根线试试。");
    return;
  }

  const sourceButton = stage.querySelector(`[data-source="${pair.source}"]`);
  const targetButton = stage.querySelector(`[data-target="${pair.target}"]`);
  sourceButton.classList.add("done");
  sourceButton.classList.remove("selected");
  targetButton.classList.add("done");
  sourceButton.disabled = true;
  targetButton.disabled = true;
  selectedPairSource = "";
  stats.fixedProblems += 1;
  document.querySelector("#previewArea").textContent = pair.result;
  const live = document.createElement("button");
  live.className = "chip-button";
  live.type = "button";
  live.textContent = pair.source;
  live.addEventListener("click", () => {
    document.querySelector("#previewArea").textContent = `你点击了“${pair.source}”：${pair.result}`;
  });
  document.querySelector("#liveButtons").appendChild(live);
  updateHud();
  setHelper("happy", "交互接通", "前端研发部：静态页面开始回应用户了。");

  if (stage.querySelectorAll("[data-source].done").length === frontendPairs.length) {
    completeDepartment("frontend");
  }
}

function renderBackendTask() {
  stageTitle.textContent = "修复数据管道";
  stageIntro.textContent = "报名数据会出现异常。选择正确工具，让数据进入数据库。";
  stage.dataset.solvedPackets = "0";
  stage.innerHTML = `
    <div class="conveyor">
      <div class="database">数据库</div>
    </div>
    <div class="tool-grid">
      <button class="tool-button" type="button" data-tool="数据校验">数据校验</button>
      <button class="tool-button" type="button" data-tool="去重处理">去重处理</button>
      <button class="tool-button" type="button" data-tool="权限验证">权限验证</button>
    </div>
  `;

  stage.querySelectorAll(".tool-button").forEach((button) => {
    button.addEventListener("click", () => handleDataTool(button.dataset.tool));
  });
  spawnDataPacket();
}

function spawnDataPacket() {
  const conveyor = stage.querySelector(".conveyor");
  const old = conveyor.querySelector(".packet");
  if (old) {
    old.remove();
  }
  dataProblem = dataProblems[Math.floor(Math.random() * dataProblems.length)];
  conveyor.insertAdjacentHTML("beforeend", `<div class="packet">${dataProblem.text}</div>`);
}

function handleDataTool(tool) {
  if (!dataProblem) {
    return;
  }

  if (dataProblem.tool !== tool) {
    setHelper("confused", "工具不匹配", "这个工具治不了这个异常。后端同学的眉头又多一层缩进。");
    return;
  }

  const packet = stage.querySelector(".packet");
  packet.classList.add("sent");
  let solved = Number(stage.dataset.solvedPackets) + 1;
  stage.dataset.solvedPackets = String(solved);
  stats.fixedProblems += 1;
  updateHud();
  setHelper("happy", "数据入库", "后端研发部：校验通过，数据安全进入数据库。");

  window.setTimeout(() => {
    if (solved >= 4) {
      dataProblem = null;
      completeDepartment("backend");
      return;
    }
    spawnDataPacket();
  }, 580);
}

function renderMobileTask() {
  stageTitle.textContent = "移动端适配";
  stageIntro.textContent = "切换设备框查看效果，点击三个操作修复手机端溢出。";
  stage.innerHTML = `
    <div class="phone-lab">
      <div class="device-row">
        ${deviceModes.map((device) => `<button class="device-button ${device.id === "android" ? "active" : ""}" type="button" data-device="${device.id}">${device.label}</button>`).join("")}
      </div>
      <div id="devicePreview" class="device-preview android">
        <span class="tiny-label">Android 预览</span>
        <div class="mobile-page">
          <div class="mobile-img"></div>
          <div class="mobile-title"></div>
          <div class="mobile-text"></div>
          <div class="mobile-button"></div>
        </div>
      </div>
    </div>
    <div class="tool-grid">
      ${mobileActions.map((action) => `<button class="tool-button" type="button" data-action="${action.id}">${action.label}</button>`).join("")}
    </div>
  `;

  stage.querySelectorAll(".device-button").forEach((button) => {
    button.addEventListener("click", () => switchDevice(button.dataset.device));
  });
  stage.querySelectorAll("[data-action]").forEach((button) => {
    button.addEventListener("click", () => applyMobileAction(button));
  });
}

function switchDevice(deviceId) {
  const preview = document.querySelector("#devicePreview");
  const device = deviceModes.find((item) => item.id === deviceId);
  deviceModes.forEach((item) => preview.classList.remove(item.id));
  preview.classList.add(deviceId);
  preview.querySelector(".tiny-label").textContent = `${device.label} 预览`;
  stage.querySelectorAll(".device-button").forEach((button) => button.classList.toggle("active", button.dataset.device === deviceId));
  setHelper("normal", "设备切换", `${device.label} 场景已切换，移动体验要逐个照顾。`);
}

function applyMobileAction(button) {
  if (button.classList.contains("done")) {
    return;
  }

  const action = mobileActions.find((item) => item.id === button.dataset.action);
  document.querySelector("#devicePreview").classList.add(action.className);
  button.classList.add("done");
  button.textContent = `${action.label} ✓`;
  stats.fixedProblems += 1;
  updateHud();
  setHelper("happy", "适配成功", "移动开发部：现在手指不用练杂技也能点到了。");

  if (stage.querySelectorAll("[data-action].done").length === mobileActions.length) {
    completeDepartment("mobile");
  }
}

function renderOpsTask() {
  stageTitle.textContent = "服务器保卫战";
  stageIntro.textContent = "三条数值会不断上涨。每个按钮只影响对应数值，坚持 15 秒即通关。";
  serverSeconds = 0;
  serverValues = { cpu: 20, memory: 24, access: 18 };
  stage.innerHTML = `
    <div class="server-panel">
      <div class="server-time">已坚持 <span id="serverSeconds">0</span> / 15 秒</div>
      ${createMeter("cpu", "CPU")}
      ${createMeter("memory", "内存")}
      ${createMeter("access", "异常访问")}
    </div>
    <div class="tool-grid">
      <button class="tool-button" type="button" data-lower="cpu">开启缓存</button>
      <button class="tool-button" type="button" data-lower="memory">扩容服务器</button>
      <button class="tool-button" type="button" data-lower="access">封禁异常请求</button>
    </div>
  `;

  stage.querySelectorAll("[data-lower]").forEach((button) => {
    button.addEventListener("click", () => lowerServerValue(button.dataset.lower));
  });
  updateMeters();
  clearServerTimer();
  serverTimer = window.setInterval(tickServer, 1000);
}

function createMeter(id, label) {
  return `
    <div class="meter-row">
      <strong>${label}</strong>
      <div class="meter-track"><div class="meter-fill" data-meter="${id}"></div></div>
      <span data-value="${id}">0</span>
    </div>
  `;
}

function lowerServerValue(key) {
  if (currentTaskDone) {
    return;
  }

  serverValues[key] = Math.max(4, serverValues[key] - 30);
  updateMeters();
  setHelper("happy", "压力下降", "运维安全部：这一下很及时，服务器暂时没打算离职。");
}

function tickServer() {
  serverSeconds += 1;
  serverValues.cpu += 9 + Math.floor(Math.random() * 7);
  serverValues.memory += 8 + Math.floor(Math.random() * 7);
  serverValues.access += 10 + Math.floor(Math.random() * 8);
  stats.serverTime = Math.max(stats.serverTime, serverSeconds);
  document.querySelector("#serverSeconds").textContent = serverSeconds;
  updateMeters();

  if (serverValues.cpu >= 100 || serverValues.memory >= 100 || serverValues.access >= 100) {
    failServer();
    return;
  }

  if (serverSeconds >= 15) {
    clearServerTimer();
    completeDepartment("ops");
  }
}

function updateMeters() {
  Object.keys(serverValues).forEach((key) => {
    const value = Math.min(100, serverValues[key]);
    const fill = stage.querySelector(`[data-meter="${key}"]`);
    const text = stage.querySelector(`[data-value="${key}"]`);
    if (fill && text) {
      fill.style.width = `${value}%`;
      text.textContent = value;
    }
  });
}

function failServer() {
  clearServerTimer();
  setHelper("warning", "短暂宕机", "未来信号黑了一下。别慌，重来本关，先压异常访问。");
  const retry = document.createElement("button");
  retry.className = "primary-button";
  retry.type = "button";
  retry.textContent = "重新挑战本关";
  retry.addEventListener("click", renderOpsTask);
  stage.appendChild(retry);
}

function renderAiTask() {
  stageTitle.textContent = "训练红岩智能助手";
  stageIntro.textContent = "选择可信资料，组合回答。错误资料会让小助手产生荒谬回答。";
  stage.innerHTML = `
    <div class="ai-question">新生问题：零基础可以加入红岩网校吗？</div>
    <div class="ai-grid">
      ${aiCards.map((card) => `<button class="ai-card" type="button" data-card="${card.id}">${card.text}</button>`).join("")}
    </div>
    <button class="primary-button" type="button" id="generateAi">生成回答</button>
    <div id="aiAnswer" class="answer-panel" hidden></div>
  `;

  stage.querySelectorAll(".ai-card").forEach((button) => {
    button.addEventListener("click", () => button.classList.toggle("selected"));
  });
  document.querySelector("#generateAi").addEventListener("click", checkAiAnswer);
}

function checkAiAnswer() {
  const selected = [...stage.querySelectorAll(".ai-card.selected")].map((button) => button.dataset.card);
  const trusted = aiCards.filter((card) => card.trusted).map((card) => card.id);
  const pickedAll = trusted.every((id) => selected.includes(id));
  const pickedOnlyTrusted = selected.every((id) => trusted.includes(id));
  const answer = document.querySelector("#aiAnswer");

  if (!pickedAll || !pickedOnlyTrusted) {
    answer.hidden = false;
    answer.className = "answer-panel bad-answer";
    answer.innerHTML = "<strong>荒谬回答生成：</strong><p>当然可以，但必须精通所有编程语言并且只招研究生……咦，这答案怎么越来越离谱？</p>";
    setHelper("confused", "可靠性警报", "模型说得像真的，不代表它真的知道。把不可信资料拿掉。");
    return;
  }

  answer.hidden = false;
  answer.className = "answer-panel good-answer";
  answer.innerHTML = "<strong>可信回答：</strong><p>可以。红岩网校欢迎有兴趣的同学报名，部门会提供培养；不知道的信息不要编造。</p>";
  stats.fixedProblems += 1;
  updateHud();
  setHelper("final", "传承揭示", "我不是一个人的记忆。我是很多届红岩成员留下来的经验。");
  completeDepartment("ai");
}

function completeDepartment(departmentId) {
  if (currentTaskDone) {
    return;
  }

  currentTaskDone = true;
  archiveTransitionLocked = false;
  const department = departments.find((item) => item.id === departmentId);
  const archive = departmentArchives[departmentId];
  stats.tasksCompleted += 1;
  stats.modules.push(departmentId);
  updateHud();
  clearServerTimer();

  const panel = document.createElement("div");
  panel.className = "module-panel archive-memory";
  panel.innerHTML = `
    <div class="archive-spark">档案信号恢复中</div>
    <h3>获得：${department.module}</h3>
    <p>${archive.memory}</p>
    <button class="primary-button" type="button">查看恢复的档案</button>
  `;
  panel.querySelector("button").addEventListener("click", (event) => {
    event.currentTarget.disabled = true;
    renderDepartmentArchive(departmentId);
  });
  stage.appendChild(panel);
  setHelper("happy", `${department.module}恢复`, archive.memory);
}

function renderDepartmentArchive(departmentId) {
  if (archiveTransitionLocked) {
    return;
  }

  if (stage.querySelector(".department-archive")) {
    return;
  }

  const archive = departmentArchives[departmentId];
  const department = departments.find((item) => item.id === departmentId);
  const logFound = stats.secretLogs.includes(departmentId);
  const archiveCard = document.createElement("section");
  archiveCard.className = "department-archive";
  archiveCard.innerHTML = `
    <div class="archive-stamp">RECOVERED</div>
    <div class="archive-status">部门档案已恢复</div>
    <div class="archive-title-row">
      <span class="archive-icon" aria-hidden="true">${archive.icon}</span>
      <h2>${archive.name}</h2>
    </div>
    <p class="archive-slogan">${archive.slogan}</p>
    <div class="archive-description">
      ${archive.description.map((paragraph) => `<p>${paragraph}</p>`).join("")}
    </div>
    <div class="archive-tools" aria-label="技术或工具标签">
      ${archive.tools.map((tool) => `<span>${tool}</span>`).join("")}
    </div>
    <button class="encrypted-log-button ${logFound ? "found" : ""}" type="button" data-log="${departmentId}">
      ${logFound ? "异常日志已解密" : "加密异常日志"}
    </button>
    <div class="encrypted-log-text" ${logFound ? "" : "hidden"}>${archive.secretLog}</div>
    <button class="primary-button archive-continue" type="button">继续修复</button>
  `;

  const oldPanel = stage.querySelector(".archive-memory");
  if (oldPanel) {
    oldPanel.replaceWith(archiveCard);
  } else {
    stage.appendChild(archiveCard);
  }

  archiveCard.querySelector(".archive-continue").addEventListener("click", (event) => {
    if (archiveTransitionLocked) {
      return;
    }

    archiveTransitionLocked = true;
    event.currentTarget.disabled = true;
    if (departmentId === "ai" && !stats.aiTruthSeen) {
      renderAiTruthScene();
      return;
    }
    advanceAfterDepartment();
  });
  archiveCard.querySelector(".encrypted-log-button").addEventListener("click", () => openSecretLog(departmentId, archiveCard));

  archiveCard.scrollIntoView({
    behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth",
    block: "start"
  });
  setHelper("happy", "档案已恢复", `${department.name} 的资料已回到项目世界。`);
}

function openSecretLog(departmentId, archiveCard) {
  const button = archiveCard.querySelector(".encrypted-log-button");
  const logText = archiveCard.querySelector(".encrypted-log-text");
  if (!stats.secretLogs.includes(departmentId)) {
    stats.secretLogs.push(departmentId);
    stats.secretLogsFound = stats.secretLogs.length;
  }
  button.textContent = "异常日志已解密";
  button.classList.add("found");
  logText.hidden = false;
  setHelper("warning", "异常日志", departmentArchives[departmentId].secretLog);
}

function advanceAfterDepartment() {
  if (stats.tasksCompleted >= departments.length) {
    renderFinalFlow();
    return;
  }

  if (stats.tasksCompleted % 2 === 0) {
    renderRandomEvent();
    return;
  }

  currentDeptIndex += 1;
  renderDepartment();
}

function renderAiTruthScene() {
  stats.aiTruthSeen = true;
  aiTruthIndex = 0;
  stageTitle.textContent = "AI 星球真相";
  stageIntro.textContent = "未知信号接入，请逐条确认。";
  renderAiTruthStep();
}

function renderAiTruthStep() {
  const step = aiTruthDialogues[aiTruthIndex];
  const isPlanet = step.type === "planet";
  const isJuanniang = step.type === "juanniang";
  const isLast = aiTruthIndex === aiTruthDialogues.length - 1;

  stage.innerHTML = `
    <section class="ai-truth-panel">
      <div class="ai-planet glitch" aria-hidden="true"><span></span></div>
      ${isJuanniang ? '<img class="ai-truth-juanniang" src="assets/juanniang-warning.png" alt="卷娘">' : ""}
      <div class="terminal-truth ${isPlanet ? "planet-speaking" : ""}">
        <strong>${step.speaker}</strong>
        <p>${step.text.replace(/\n/g, "<br>")}</p>
      </div>
      <button class="primary-button" type="button">${isLast ? "重写协作协议" : "继续"}</button>
    </section>
  `;

  const image = stage.querySelector(".ai-truth-juanniang");
  if (image) {
    image.addEventListener("error", () => {
      image.hidden = true;
    });
  }

  stage.querySelector(".ai-truth-panel .primary-button").addEventListener("click", () => {
    if (aiTruthLocked) {
      return;
    }

    aiTruthLocked = true;
    window.setTimeout(() => {
      aiTruthLocked = false;
    }, 180);

    if (isLast) {
      advanceAfterDepartment();
      return;
    }

    aiTruthIndex += 1;
    renderAiTruthStep();
  });

  setHelper(isJuanniang ? "warning" : "confused", step.speaker, step.text.replace(/\n/g, " "));
}

function renderRandomEvent() {
  const available = randomEvents.map((event, index) => index).filter((index) => !usedEvents.has(index));
  const eventIndex = available[Math.floor(Math.random() * available.length)];
  usedEvents.add(eventIndex);
  const event = randomEvents[eventIndex];
  stats.eventsTotal += 1;

  showScreen("event");
  eventTitle.textContent = event.title;
  eventText.textContent = event.text;
  eventOptions.innerHTML = "";
  event.options.forEach((option) => {
    const button = document.createElement("button");
    button.className = "tool-button";
    button.type = "button";
    button.textContent = option;
    button.addEventListener("click", () => handleEventOption(option, event));
    eventOptions.appendChild(button);
  });
  setHelper("warning", "突发事件", "剧情开始加速了。选个靠谱处理方式，别给未来添堵。");
}

function handleEventOption(option, event) {
  if (option !== event.answer) {
    setHelper("confused", "处理失败", "这个选择很有戏剧性，但项目会更刺激。再想想。");
    return;
  }

  stats.eventsSolved += 1;
  eventOptions.innerHTML = `<button class="primary-button" type="button" id="eventContinue">继续调查</button>`;
  document.querySelector("#eventContinue").addEventListener("click", () => {
    currentDeptIndex += 1;
    showScreen("game");
    renderDepartment();
  });
  setHelper("happy", "事件解决", "这次处理够稳，未来信号亮了一格。");
}

function renderFinalFlow() {
  showScreen("finalFlow");
  flowIndex = 0;
  finalProtocolIndex = 0;
  finalProtocolLocked = false;
  flowHint.textContent = "重写人机协作协议：按正确顺序接入七个能力模块。";
  flowSlots.innerHTML = flowSteps.map((step, index) => `<div class="flow-slot" data-slot="${index}"><strong>${index + 1}. ${step.label}</strong><p>等待模块接入</p></div>`).join("");
  flowModules.innerHTML = flowSteps
    .map((step) => {
      const department = departments.find((item) => item.id === step.id);
      return `<button class="module-button" type="button" data-module="${step.id}">${department.module}</button>`;
    })
    .join("");
  flowModules.querySelectorAll(".module-button").forEach((button) => {
    button.addEventListener("click", () => placeFlowModule(button));
  });
  document.querySelectorAll(".protocol-core-panel, .final-protocol-dialogue, .final-flow-action").forEach((element) => element.remove());
  setHelper("final", "协作协议", "七个模块齐了。现在把人机协作流程重新接起来。");
}

function placeFlowModule(button) {
  const expected = flowSteps[flowIndex];
  if (!expected || button.classList.contains("used")) {
    return;
  }

  if (button.dataset.module !== expected.id) {
    setHelper("confused", "顺序不对", "这个模块很重要，但现在还没轮到它上场。");
    return;
  }

  const slot = flowSlots.querySelector(`[data-slot="${flowIndex}"]`);
  const department = departments.find((item) => item.id === expected.id);
  slot.classList.add("done");
  slot.innerHTML = `<strong>${flowIndex + 1}. ${expected.label}</strong><p>${department.module}已接入</p>`;
  button.classList.add("used");
  button.disabled = true;
  flowIndex += 1;
  setHelper("happy", "流程接通", `${expected.label}，项目恢复中。`);

  if (flowIndex >= flowSteps.length) {
    renderHumanModulePrompt();
  }
}

function renderHumanModulePrompt() {
  flowHint.textContent = "协议缺少核心模块。";
  flowModules.innerHTML = "";
  const panel = document.createElement("section");
  panel.className = "protocol-core-panel";
  panel.innerHTML = `
    <div class="ai-planet glitch" aria-hidden="true"><span></span></div>
    <button class="module-button human-module-button" type="button">空缺模块</button>
    <p>终端提示：协议缺少核心模块。</p>
  `;
  flowModules.after(panel);
  panel.querySelector(".human-module-button").addEventListener("click", revealHumanModule);
  setHelper("warning", "协议缺口", "七个模块已经接入，但协议还缺少真正决定方向的部分。");
}

function revealHumanModule() {
  if (stats.humanModuleRestored) {
    return;
  }

  stats.humanModuleRestored = true;
  const panel = document.querySelector(".protocol-core-panel");
  panel.classList.add("restored");
  panel.innerHTML = `
    <div class="ai-planet stable" aria-hidden="true"><span></span></div>
    <div class="human-module-card">
      <strong>第八模块：人</strong>
      <p>人提出问题，作出判断，承担责任，也决定技术最终走向哪里。</p>
    </div>
    ${hasFullHiddenEnding() ? '<div class="hidden-ending-note"><strong>隐藏信号已解密</strong><span>第八模块已恢复</span></div>' : ""}
  `;
  setHelper("final", "第八模块", "人提出问题，作出判断，承担责任，也决定技术最终走向哪里。");
  renderFinalProtocolDialogue();
}

function renderFinalProtocolDialogue() {
  const dialogue = finalProtocolDialogues[finalProtocolIndex];
  let panel = document.querySelector(".final-protocol-dialogue");
  if (!panel) {
    panel = document.createElement("section");
    panel.className = "final-protocol-dialogue";
    document.querySelector(".protocol-core-panel").after(panel);
  }

  const isLast = finalProtocolIndex === finalProtocolDialogues.length - 1;
  panel.innerHTML = `
    <strong>${dialogue.speaker}</strong>
    <p>${dialogue.text}</p>
    <button class="primary-button" type="button">${isLast ? "查看招新海报" : "继续"}</button>
  `;
  panel.querySelector("button").addEventListener("click", () => {
    if (finalProtocolLocked) {
      return;
    }

    finalProtocolLocked = true;
    window.setTimeout(() => {
      finalProtocolLocked = false;
    }, 180);

    if (isLast) {
      showPosterScene();
      return;
    }

    finalProtocolIndex += 1;
    renderFinalProtocolDialogue();
  });
  setHelper(dialogue.speaker === "AI 信号" ? "happy" : "final", dialogue.speaker, dialogue.text);
}

function hasFullHiddenEnding() {
  return stats.secretLogsFound >= departments.length && stats.humanModuleRestored;
}

function showPosterScene() {
  posterTransitionLocked = false;
  posterCard.disabled = false;
  posterNextButton.disabled = false;
  if (recruitPoster.complete && recruitPoster.naturalWidth > 0) {
    recruitPoster.hidden = false;
    posterFallback.hidden = true;
  } else if (recruitPoster.complete && recruitPoster.naturalWidth === 0) {
    recruitPoster.hidden = true;
    posterFallback.hidden = false;
  }
  showScreen("poster");
  setHelper("final", "真实招新", "这些不是概念，而是红岩网校真实在做的事。");
}

function openResultFromPoster() {
  if (posterTransitionLocked) {
    return;
  }

  posterTransitionLocked = true;
  posterCard.disabled = true;
  posterNextButton.disabled = true;
  showReport();
}

function showPosterFallback() {
  recruitPoster.hidden = true;
  posterFallback.hidden = false;
}

function showReport() {
  buildReport();
  showScreen("report");
  setHelper("final", "报告完成", "未来信号稳定了。现在看看你的项目修复报告。");
}

function buildReport() {
  resetSharePoster();
  renderReportQrArea();
  const summary = getProjectSummary();
  const reportRows = [
    ["已调查部门数量", `${stats.investigated} / ${departments.length}`],
    ["已完成任务数量", `${stats.tasksCompleted} / ${departments.length}`],
    ["修复问题数量", `${stats.fixedProblems} 个`],
    ["服务器保卫战坚持时间", `${stats.serverTime} 秒`],
    ["突发事件处理结果", `${stats.eventsSolved} / ${stats.eventsTotal} 解决`],
    ["红岩小助手修复进度", stats.modules.length === departments.length ? "已恢复全部能力模块" : `已恢复 ${stats.modules.length} / ${departments.length} 个能力模块`],
    ["本次修复总结", summary]
  ];
  if (hasFullHiddenEnding()) {
    reportRows.push(["隐藏信号", "隐藏信号已解密"]);
    reportRows.push(["第八模块", "第八模块已恢复"]);
  }

  reportList.innerHTML = reportRows
    .map(([label, value]) => `<div class="report-item"><strong>${label}</strong><span>${value}</span></div>`)
    .join("");
}

function getProjectSummary() {
  if (stats.tasksCompleted === departments.length && stats.eventsSolved === stats.eventsTotal && stats.serverTime >= 15) {
    return "你成功协助红岩网校完成了一次跨部门项目修复。";
  }

  if (stats.modules.length === departments.length) {
    return "你已经体验了一次完整的产品协作流程。";
  }

  if (stats.fixedProblems >= 14) {
    return "你帮助红岩小助手恢复了项目世界的正常运行。";
  }

  if (stats.eventsSolved >= Math.max(1, stats.eventsTotal)) {
    return "你是这次未来信号修复行动的重要参与者。";
  }

  return "你完成了一次红岩网校项目修复体验。";
}

function renderReportQrArea() {
  reportQrArea.innerHTML = shareQrAssets
    .map((item) => `
      <div class="report-qr-card">
        <strong>${item.title}</strong>
        <p>${item.desc}</p>
        <img src="${item.src}" alt="${item.title}二维码" data-share-qr="${item.id}">
        <div class="qr-placeholder" hidden>${item.fallback}</div>
      </div>
    `)
    .join("");

  reportQrArea.querySelectorAll("img").forEach((image) => {
    image.addEventListener("error", () => {
      image.hidden = true;
      image.nextElementSibling.hidden = false;
    });
  });
}

function resetSharePoster() {
  if (shareImageUrl) {
    URL.revokeObjectURL(shareImageUrl);
  }
  shareImageUrl = "";
  sharePreview.hidden = true;
  sharePreviewImage.removeAttribute("src");
  downloadShareButton.disabled = true;
}

async function generateSharePoster() {
  generateShareButton.disabled = true;
  generateShareButton.textContent = "正在生成...";

  try {
    const posterBlob = await createPosterBlob();
    resetSharePoster();
    shareImageUrl = URL.createObjectURL(posterBlob);
    sharePreviewImage.src = shareImageUrl;
    sharePreview.hidden = false;
    downloadShareButton.disabled = false;
    setHelper("happy", "报告图已生成", "可以下载保存，也可以继续查看真实产品。");
  } catch (error) {
    setHelper("warning", "生成失败", "报告图生成失败，请刷新后再试。");
    console.error(error);
  } finally {
    generateShareButton.disabled = false;
    generateShareButton.textContent = "生成我的报告图";
  }
}

function downloadSharePoster() {
  if (!shareImageUrl) {
    return;
  }

  const link = document.createElement("a");
  link.href = shareImageUrl;
  link.download = "红岩网校-未来信号-我的项目报告.png";
  document.body.appendChild(link);
  link.click();
  link.remove();
}

async function createPosterBlob() {
  const canvas = document.createElement("canvas");
  canvas.width = 1080;
  canvas.height = 1920;
  const context = canvas.getContext("2d");

  drawPosterBackground(context, canvas.width, canvas.height);
  await drawPosterHeader(context);
  drawPosterStats(context);
  drawPosterSummary(context);
  await drawPosterQrArea(context);
  drawPosterFooter(context);

  return new Promise((resolve, reject) => {
    canvas.toBlob((blob) => {
      if (blob) {
        resolve(blob);
      } else {
        reject(new Error("Canvas failed to export PNG."));
      }
    }, "image/png");
  });
}

function drawPosterBackground(context, width, height) {
  context.fillStyle = "#fff7df";
  context.fillRect(0, 0, width, height);
  context.strokeStyle = "rgba(21, 21, 21, 0.08)";
  context.lineWidth = 2;
  for (let x = 0; x <= width; x += 44) {
    context.beginPath();
    context.moveTo(x, 0);
    context.lineTo(x, height);
    context.stroke();
  }
  for (let y = 0; y <= height; y += 44) {
    context.beginPath();
    context.moveTo(0, y);
    context.lineTo(width, y);
    context.stroke();
  }
  drawBlob(context, 820, 110, 170, "#33c7bd");
  drawBlob(context, 120, 1650, 150, "#ffd35a");
  drawBlob(context, 930, 1520, 96, "#f25c54");
}

async function drawPosterHeader(context) {
  drawRoundRect(context, 70, 70, 940, 430, 42, "#fffdf5", "#151515", 8);
  drawText(context, "红岩网校：未来信号", 110, 155, 62, "#151515", "bold");
  drawText(context, "我的红岩项目报告", 110, 235, 44, "#148d86", "bold");
  drawWrappedText(context, "我刚刚修复了来自未来的红岩网校项目故障！", 110, 300, 610, 34, 48, "#333333");

  const helper = await loadPosterImage(helperImages.final);
  if (helper) {
    drawRoundRect(context, 760, 190, 170, 170, 34, "#ffd35a", "#151515", 7);
    context.save();
    context.beginPath();
    roundRectPath(context, 770, 200, 150, 150, 28);
    context.clip();
    context.drawImage(helper, 770, 200, 150, 150);
    context.restore();
  } else {
    drawHelperPlaceholder(context, 760, 190, "红岩");
  }
  if (hasFullHiddenEnding()) {
    context.save();
    context.translate(805, 390);
    context.rotate(-0.12);
    drawRoundRect(context, 0, 0, 180, 56, 16, "#ffe2df", "#f25c54", 5);
    drawText(context, "隐藏信号已解密", 14, 38, 24, "#f25c54", "bold");
    context.restore();
  }
}

function drawPosterStats(context) {
  const rows = [
    ["已调查部门", `${stats.investigated} / ${departments.length}`],
    ["已完成任务", `${stats.tasksCompleted} 项`],
    ["修复问题", `${stats.fixedProblems} 个`],
    ["服务器坚持时间", `${stats.serverTime} 秒`],
    ["突发事件成功处理", `${stats.eventsSolved} / ${stats.eventsTotal}`],
    ["能力模块恢复", `${stats.modules.length} / ${departments.length}`]
  ];

  drawText(context, "修复数据仪表盘", 90, 585, 44, "#151515", "bold");
  rows.forEach(([label, value], index) => {
    const x = index % 2 === 0 ? 70 : 555;
    const y = 640 + Math.floor(index / 2) * 190;
    const color = index % 3 === 0 ? "#e9fffc" : index % 3 === 1 ? "#fff0c2" : "#ffe2df";
    drawRoundRect(context, x, y, 455, 150, 28, color, "#151515", 6);
    drawText(context, label, x + 34, y + 52, 30, "#555555", "bold");
    drawText(context, value, x + 34, y + 112, 46, "#151515", "bold");
  });
}

function drawPosterSummary(context) {
  drawRoundRect(context, 70, 1240, 940, 220, 34, "#fffdf5", "#151515", 7);
  drawText(context, "项目体验总结", 110, 1305, 40, "#151515", "bold");
  drawWrappedText(context, getProjectSummary(), 110, 1360, 860, 34, 50, "#333333");
  drawWrappedText(context, "这次我体验了产品、设计、前后端、移动、运维安全与 AI 的协作流程。", 110, 1425, 860, 30, 44, "#333333");
}

async function drawPosterQrArea(context) {
  drawText(context, "继续修复未来信号", 90, 1532, 38, "#151515", "bold");
  for (let index = 0; index < shareQrAssets.length; index += 1) {
    const item = shareQrAssets[index];
    const x = index === 0 ? 110 : 590;
    drawRoundRect(context, x, 1580, 380, 250, 30, "#ffffff", "#151515", 7);
    drawText(context, item.title, x + 32, 1630, 34, "#151515", "bold");
    drawText(context, item.desc, x + 32, 1674, 26, "#606060", "bold");
    const qr = await loadPosterImage(item.src);
    if (qr) {
      context.drawImage(qr, x + 210, 1625, 130, 130);
    } else {
      drawQrPlaceholder(context, x + 210, 1625, 130, item.fallback);
    }
  }
}

function drawPosterFooter(context) {
  drawWrappedText(context, "欢迎把这张报告图发给下一位未来的 Redrocker", 90, 1872, 900, 26, 36, "#333333");
}

async function loadPosterImage(src) {
  if (window.location.protocol === "file:") {
    return null;
  }

  try {
    const response = await fetch(src);
    if (!response.ok) {
      return null;
    }
    const blob = await response.blob();
    const dataUrl = await new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => resolve(reader.result);
      reader.onerror = () => reject(reader.error);
      reader.readAsDataURL(blob);
    });
    return loadImageElement(dataUrl);
  } catch (error) {
    return null;
  }
}

function loadImageElement(src) {
  return new Promise((resolve) => {
    const image = new Image();
    image.onload = () => resolve(image);
    image.onerror = () => resolve(null);
    image.src = src;
  });
}

function drawText(context, text, x, y, size, color, weight = "normal") {
  context.fillStyle = color;
  context.font = `${weight} ${size}px "Microsoft YaHei", Arial, sans-serif`;
  context.textBaseline = "alphabetic";
  context.fillText(text, x, y);
}

function drawWrappedText(context, text, x, y, maxWidth, size, lineHeight, color) {
  context.fillStyle = color;
  context.font = `bold ${size}px "Microsoft YaHei", Arial, sans-serif`;
  const chars = [...text];
  let line = "";
  let lineY = y;
  chars.forEach((char) => {
    const nextLine = line + char;
    if (context.measureText(nextLine).width > maxWidth && line) {
      context.fillText(line, x, lineY);
      line = char;
      lineY += lineHeight;
    } else {
      line = nextLine;
    }
  });
  if (line) {
    context.fillText(line, x, lineY);
  }
}

function drawRoundRect(context, x, y, width, height, radius, fill, stroke, lineWidth) {
  context.save();
  roundRectPath(context, x, y, width, height, radius);
  context.fillStyle = fill;
  context.fill();
  context.lineWidth = lineWidth;
  context.strokeStyle = stroke;
  context.stroke();
  context.restore();
}

function roundRectPath(context, x, y, width, height, radius) {
  context.beginPath();
  context.moveTo(x + radius, y);
  context.lineTo(x + width - radius, y);
  context.quadraticCurveTo(x + width, y, x + width, y + radius);
  context.lineTo(x + width, y + height - radius);
  context.quadraticCurveTo(x + width, y + height, x + width - radius, y + height);
  context.lineTo(x + radius, y + height);
  context.quadraticCurveTo(x, y + height, x, y + height - radius);
  context.lineTo(x, y + radius);
  context.quadraticCurveTo(x, y, x + radius, y);
  context.closePath();
}

function drawBlob(context, x, y, radius, color) {
  context.save();
  context.globalAlpha = 0.32;
  context.fillStyle = color;
  context.beginPath();
  context.arc(x, y, radius, 0, Math.PI * 2);
  context.fill();
  context.restore();
}

function drawHelperPlaceholder(context, x, y, text) {
  drawRoundRect(context, x, y, 170, 170, 34, "#f25c54", "#151515", 7);
  context.fillStyle = "#fffdf5";
  context.beginPath();
  context.arc(x + 85, y + 74, 48, 0, Math.PI * 2);
  context.fill();
  context.lineWidth = 6;
  context.strokeStyle = "#151515";
  context.stroke();
  drawText(context, text, x + 39, y + 146, 34, "#ffffff", "bold");
}

function drawQrPlaceholder(context, x, y, size, text) {
  drawRoundRect(context, x, y, size, size, 18, "#fffdf5", "#151515", 5);
  drawWrappedText(context, text, x + 12, y + 58, size - 24, 20, 28, "#606060");
}

function showProducts() {
  showScreen("products");
  renderProductTabs();
  renderProductCard(selectedProductId);
}

function renderProductTabs() {
  productTabs.innerHTML = realProducts
    .map((product) => `<button class="tab-button ${product.id === selectedProductId ? "active" : ""}" type="button" data-product="${product.id}">${product.name}</button>`)
    .join("");
  productTabs.querySelectorAll(".tab-button").forEach((button) => {
    button.addEventListener("click", () => {
      selectedProductId = button.dataset.product;
      renderProductTabs();
      renderProductCard(selectedProductId);
    });
  });
}

function renderProductCard(productId) {
  const product = realProducts.find((item) => item.id === productId);
  productCard.innerHTML = `
    <h3>${product.name}</h3>
    <p class="product-subtitle">${product.subtitle}</p>
    <p>${product.intro}</p>
    <div class="tag-list">${product.tags.map((tag) => `<span class="tag">${tag}</span>`).join("")}</div>
    <div class="product-frame">
      <img class="qr-image" src="${product.qr}" alt="${product.name}二维码" data-qr="${product.id}">
      <div class="qr-placeholder" hidden>二维码待替换</div>
    </div>
  `;

  const image = productCard.querySelector(".qr-image");
  const placeholder = productCard.querySelector(".qr-placeholder");
  image.addEventListener("error", () => {
    image.hidden = true;
    placeholder.hidden = false;
  });
  image.addEventListener("click", () => openQrModal(product));
  placeholder.addEventListener("click", () => openQrModal(product));
  setHelper("happy", product.name, product.helper);
}

function openQrModal(product) {
  qrModal.hidden = false;
  qrModalContent.innerHTML = `
    <h3>${product.name}</h3>
    <img class="qr-image" src="${product.qr}" alt="${product.name}二维码放大图">
    <div class="qr-placeholder" hidden>二维码待替换</div>
  `;
  const image = qrModalContent.querySelector(".qr-image");
  const placeholder = qrModalContent.querySelector(".qr-placeholder");
  image.addEventListener("error", () => {
    image.hidden = true;
    placeholder.hidden = false;
  });
}

function closeQrModal() {
  qrModal.hidden = true;
  qrModalContent.innerHTML = "";
}

function showEnding() {
  showScreen("ending");
  setHelper("final", "传承继续", "掌上重邮和重邮帮，都是协作真实存在的证明。");
}

function updateHud() {
  deptProgress.textContent = `${Math.min(currentDeptIndex + 1, departments.length)} / ${departments.length}`;
  moduleCount.textContent = stats.modules.length;
  mainProgress.style.width = `${(stats.modules.length / departments.length) * 100}%`;
}

function showScreen(name) {
  Object.keys(screens).forEach((key) => {
    screens[key].classList.toggle("screen-active", key === name);
  });
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function setHelper(mood, title, text) {
  currentHelperMood = mood;
  helperMood.textContent = title;
  helperText.textContent = text;
  helperFallback.className = "helper-fallback";

  if (missingHelperImages[mood]) {
    helperImage.hidden = true;
    helperFallback.hidden = false;
    return;
  }

  helperImage.hidden = false;
  helperFallback.hidden = true;
  helperImage.src = helperImages[mood] || helperImages.normal;
}

function showHelperFallback() {
  missingHelperImages[currentHelperMood] = true;
  helperImage.hidden = true;
  helperFallback.hidden = false;
}

function clearServerTimer() {
  if (serverTimer) {
    window.clearInterval(serverTimer);
    serverTimer = null;
  }
}
