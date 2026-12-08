import { Content } from './types';

export const zh: Content = {
  punct: { colon: '：', listSep: '、', period: '。' },

  meta: {
    homeTitle: 'Victor Vento | 软件开发工程师',
    descriptions: {
      home: 'Victor Vento 是一名在佛罗里达州墨尔本工作的软件开发工程师，用 Angular、TypeScript 和 Node.js 在 Google Cloud 上构建高性能应用。这里有他的工作经历、开源项目等内容。',
      experience:
        'Victor Vento 的工作经历：从 WELS Systems Foundation 到自由职业，涵盖 Google Cloud 无服务器微服务、Angular SSR 应用、Stripe 支付和 CI/CD 流水线。',
      projects:
        'Victor Vento 的项目：原生 iOS 和 Android 宠物健康 App MyPetLogger、Angular SSR Web 应用、支持 15 种语言的静态网站，以及用 C#、Java 和 C++ 编写的桌面工具。',
      skills:
        'Victor Vento 的技术栈：Angular、TypeScript、RxJS、Node.js、Google Cloud、Swift、Kotlin、无服务器微服务、NoSQL、SQL、Docker 和 GitHub Actions。',
      travel:
        'Victor Vento 的旅行足迹：美国 41 个州及哥伦比亚特区，还有墨西哥、加拿大、中美洲和加勒比地区。他出生于古巴，现居佛罗里达州。',
      links: 'Victor Vento 推荐的网站：个人网站、社区和实用工具，都是互联网上值得一逛的角落。',
      contact:
        '联系 Victor Vento——佛罗里达州墨尔本的软件开发工程师。可以通过邮件、GitHub、LinkedIn 等方式找到他。',
      notFound: 'Victor Vento 的个人网站 victorvento.net 上没有这个页面。',
    },
  },

  nav: {
    home: '首页',
    experience: '工作经历',
    projects: '项目',
    skills: '技能',
    travel: '旅行',
    links: '链接',
    contact: '联系',
  },
  navLabel: '主导航',
  languagesLabel: '语言',
  moreLanguages: '更多语言',

  home: {
    bio: [
      '我是 Victor，一名软件开发工程师，住在佛罗里达州的墨尔本。',
      '我在 WELS Systems Foundation 负责开发 PreK.Club：Angular 前端、跑在 Google Cloud 上的 Node.js 后端服务，还有连接两者的 Stripe 支付。',
      '工作之余，我联合创办了 MyPetLogger，一款 iPhone 和 Android 上的宠物健康 App，所有数据都只存在你自己的手机里。',
      '在这之前我做过自由职业；再往前，我在古巴电信公司 ETECSA 实习。古巴是我出生的地方。',
    ],
    onThisSite: '本站内容',
    siteLinks: {
      experience: '我工作过的地方。',
      projects: 'MyPetLogger 和我做过的其他东西。',
      skills: '编程语言、框架和工具。',
      travel: '我去过的地方。',
      links: '值得一逛的网站。',
      contact: '邮箱和各平台主页。',
    },
    facts: '基本信息',
    basedIn: '所在地',
    location: '佛罗里达州墨尔本',
    availableFor: '工作意向',
    availability: '全职或自由职业均可',
    email: '邮箱',
    resume: '简历',
    resumeLink: 'PDF（英文）',
    code: '代码',
  },

  experience: {
    intro: '按时间倒序排列。',
    present: '至今',
    jobs: {
      wels: {
        role: '软件开发工程师',
        company: 'WELS Systems Foundation',
        city: '佛罗里达州迈阿密',
        description:
          '为 PreK.Club 平台在 Google Cloud 上设计并部署无服务器微服务，优化 NoSQL 数据库的性能与可扩展性。采用服务端渲染（SSR）开发高性能 Angular 应用，在 SEO 指标和 Core Web Vitals 上表现优异。使用 TypeScript 基于 Stripe API 和 Webhook 实现安全的支付流程。通过 GitHub Actions 和 Azure Pipelines 搭建自动化 CI/CD 流水线，提升开发效率。',
      },
      freelance: {
        role: '自由职业软件开发工程师',
        company: '自由职业',
        city: '佛罗里达州迈阿密',
        description:
          '为各类客户交付定制化全栈解决方案，专注于响应式 Web 应用和性能优化。使用 TypeScript、Angular 和 Node.js 构建可扩展的 MVP，并集成第三方 API 以扩展功能。负责软件开发全流程，包括 UI/UX 设计、在 GCP/AWS 上的云端部署，以及技术咨询，确保软件架构与业务目标一致。',
      },
      etecsa: {
        role: '软件开发实习生',
        company: 'ETECSA',
        city: '古巴比那尔德里奥',
        description:
          '使用 Node.js 和 MongoDB 开发了一套全栈固话报修管理系统，大幅简化内部工作流程，提升客户服务效率。编写自动化脚本优化人员调配，为比那尔德里奥各地的网络维修队实时生成派工名单。重点关注数据库性能和流程自动化，推动传统电信维护业务的现代化。',
      },
    },
  },

  projects: {
    introBefore: '从正式上线的网站，到一切开始的大学课程项目。除 MyPetLogger 外，其余项目都在 ',
    githubLinkText: 'GitHub',
    introAfter: ' 上开源。',
    website: '网站',
    appStore: 'App Store',
    source: '源代码',
    status: { live: '已上线', wip: '开发中', archived: '已归档' },
    items: {
      mypetlogger: {
        name: 'MyPetLogger',
        description:
          '一款注重隐私、离线优先的宠物健康日志 App，支持 iOS 和 Android，由 LC&V Systems LLC 发布，我是这家公司的联合创始人兼首席开发者。每只宠物一条时间线，记录看兽医、疫苗、用药、体重、散步、喂食和各类文档，所有数据都保存在设备上，不用注册账号，也没有任何追踪。',
        highlights: [
          '原生开发：iOS 端用 Swift 和 SwiftUI，Android 端用 Kotlin 和 Jetpack Compose',
          '离线优先：所有记录都保存在设备上，无需注册，不做任何数据统计',
          '涵盖病历、用药提醒、体重曲线、GPS 记录的散步轨迹、护理日程和文档',
          '2026 年 4 月在 App Store 上架',
        ],
      },
      victorvento: {
        name: 'victorvento.net',
        description:
          '也就是本站：一个简洁、以文字为主的个人网站，提供 33 种语言。基于 Angular 21，使用独立组件（standalone components）和 Signals，构建时预渲染为静态 HTML，托管在 Netlify 上。',
        highlights: [
          '所有路由都经过预渲染，页面以纯 HTML 加载，可被搜索引擎完整索引',
          '每个页面都有独立的标题、描述、规范链接（canonical URL）、hreflang 链接和结构化数据；每次构建后自动生成站点地图',
          '只有一个不到 60 行的样式表，只用系统字体，不加载任何第三方脚本',
        ],
      },
      devideas: {
        name: 'Developer Website Ideas',
        description:
          '一个开源、由社区共同维护的开发者作品集展示站，收录了 240 多个个人网站。任何人只要提交一个只改一行的 Pull Request，就能把自己的网站加进来；应用基于 Angular，采用服务端渲染，兼顾速度和 SEO。',
        highlights: [
          '用 GitHub Actions 校验每个 Pull Request（字段格式、仅允许 https 链接、重复检测），并运行单元测试',
          '界面由 Angular 独立组件构建，支持搜索和筛选',
          '所有内容都放在一个 Markdown 文件里，整个网站不需要数据库',
        ],
      },
      mypetloggerWeb: {
        name: 'MyPetLogger 官网',
        description:
          'MyPetLogger 的官方宣传网站，这是一款注重隐私的 iOS 和 Android 宠物日志 App。网站不使用任何框架，纯 HTML、CSS 和 JavaScript 编写，通过自己开发的 Python 站点生成器本地化为 15 种语言。',
        highlights: [
          'Python 构建脚本为每种语言生成全部页面，包括从右到左书写的阿拉伯语',
          '每种语言都有独立的 Open Graph 元数据、站点地图和 robots.txt，服务于国际化 SEO',
          '部署在 Netlify 上，配置了自定义安全响应头和重定向规则',
        ],
      },
      airport: {
        name: '机场管理系统',
        description:
          '一款用于机场日常运营的桌面应用：航班排期、售票、旅客管理和营收报表。基于 .NET，使用 C# WinForms 和 SQLite 数据库开发。',
        highlights: [
          '从零实现了一个泛型链表（ILista<E>），作为内存数据层',
          '可按航班和日期范围生成营收报表，表单带即时校验',
          '以带版本号的形式发布，并附有更新日志',
        ],
      },
      karnaugh: {
        name: '卡诺图化简工具',
        description:
          '一款化简布尔函数的桌面工具：填好 2、3 或 4 变量的卡诺图，就能得到最简表达式。使用 Java 开发，界面基于 Swing。',
        highlights: [
          '分组算法优先寻找最大的有效分组（依次为 16、8、4、2 个格子），从而得到最简表达式',
          '每种尺寸的卡诺图都有独立的求解器，统一在同一个交互式图形界面中',
        ],
      },
      statistics: {
        name: '统计变量计算器',
        description:
          '一个命令行工具，可以把原始数据整理成分组频数表，并计算集中趋势（平均数、中位数、众数）和离散程度的各项指标。这是大学期间用 C++ 完成的团队项目。',
        highlights: [
          '支持离散型和连续型变量，可计算绝对频数、相对频数和累积频数',
          '频数表存储在手写的双向链表中',
        ],
      },
    },
    terms: { Algorithms: '算法', 'Data structures': '数据结构', Statistics: '统计学' },
  },

  skills: {
    groups: [
      {
        category: '前端',
        skills: ['Angular', 'TypeScript', 'JavaScript (ES6+)', 'SSR（服务端渲染）', 'RxJS', 'HTML5 / CSS3', 'SCSS / Bootstrap', 'Material Design'],
      },
      {
        category: '移动端',
        skills: ['Swift', 'SwiftUI', 'Kotlin', 'Jetpack Compose', 'iOS', 'Android', '离线优先应用'],
      },
      {
        category: '后端与云服务',
        skills: ['Node.js', 'Google Cloud Platform (GCP)', '无服务器架构', '微服务', 'RESTful API', 'Stripe 集成 / Webhook'],
      },
      {
        category: '人工智能',
        skills: ['提示词工程', 'AI 编程助手', 'LLM API 集成', '结构化输出与函数调用', 'AI 智能体与 MCP', 'LLM 评测', 'Google Vertex AI / Gemini', 'AI 辅助本地化'],
      },
      {
        category: '数据库与 DevOps',
        skills: ['NoSQL (MongoDB / Firestore)', 'SQL', 'GitHub Actions', 'Azure Pipelines', 'Git / GitHub', 'YAML', 'Docker', 'Linux'],
      },
      {
        category: '软件工程',
        skills: ['SEO 优化', 'Core Web Vitals', 'CI/CD 工作流', '敏捷开发 / Scrum', '单元测试', '解决问题'],
      },
    ],
  },

  travel: {
    intro: '我去过的地方。我出生在古巴，现在住在佛罗里达州墨尔本。',
    summary: (n) =>
      `到目前为止：${n.countries} 个国家；美国 50 个州中的 ${n.usStates} 个，外加哥伦比亚特区；墨西哥 32 个州级行政区中的 ${n.mxStates} 个；加拿大 13 个省和地区中的 ${n.caProvinces} 个。`,
    unitedStates: '美国',
    mexico: '墨西哥',
    canada: '加拿大',
    caribbean: '加勒比地区和中美洲',
    withCities: (region, cities) => `${region}（${cities}）`,
    places: {
      // US states
      Texas: '得克萨斯州',
      Florida: '佛罗里达州',
      Georgia: '佐治亚州',
      Maryland: '马里兰州',
      Virginia: '弗吉尼亚州',
      'West Virginia': '西弗吉尼亚州',
      Pennsylvania: '宾夕法尼亚州',
      'North Carolina': '北卡罗来纳州',
      'New Jersey': '新泽西州',
      Delaware: '特拉华州',
      'New York': '纽约州',
      Connecticut: '康涅狄格州',
      'South Carolina': '南卡罗来纳州',
      Alabama: '亚拉巴马州',
      Mississippi: '密西西比州',
      Louisiana: '路易斯安那州',
      Oklahoma: '俄克拉何马州',
      Tennessee: '田纳西州',
      Kentucky: '肯塔基州',
      Massachusetts: '马萨诸塞州',
      'New Hampshire': '新罕布什尔州',
      Maine: '缅因州',
      'Rhode Island': '罗得岛州',
      Vermont: '佛蒙特州',
      Minnesota: '明尼苏达州',
      Wisconsin: '威斯康星州',
      Indiana: '印第安纳州',
      Illinois: '伊利诺伊州',
      Missouri: '密苏里州',
      Kansas: '堪萨斯州',
      Colorado: '科罗拉多州',
      'New Mexico': '新墨西哥州',
      Arkansas: '阿肯色州',
      Nevada: '内华达州',
      Arizona: '亚利桑那州',
      California: '加利福尼亚州',
      Oregon: '俄勒冈州',
      Washington: '华盛顿州',
      Idaho: '爱达荷州',
      Montana: '蒙大拿州',
      Utah: '犹他州',
      'District of Columbia': '哥伦比亚特区',
      // Canada
      Ontario: '安大略省',
      // Mexico: states
      'Quintana Roo': '金塔纳罗奥州',
      Chiapas: '恰帕斯州',
      Oaxaca: '瓦哈卡州',
      'Ciudad de México': '墨西哥城',
      'Nuevo León': '新莱昂州',
      Tamaulipas: '塔毛利帕斯州',
      // Mexico: cities ('Oaxaca' is both state and city; the travel page shows it once)
      'Cancún': '坎昆',
      Tapachula: '塔帕丘拉',
      'Mexico City': '墨西哥城',
      Monterrey: '蒙特雷',
      Reynosa: '雷诺萨',
    },
  },

  links: {
    intro: '互联网上值得一逛的角落。',
    items: {
      'https://dimden.dev/': '启发了本站早期版本的个人网站。',
      'https://neocities.org/': '为个人网站提供免费托管，让老派互联网延续下去。',
      'https://32bit.cafe/': '一个个人网站爱好者的社区。',
      'https://angular.dev/': '本站用的就是这个框架。',
      'https://news.ycombinator.com/': '我每天看科技新闻的地方。',
    },
  },

  contact: {
    beforeEmail: '有问题想问、有工作机会，或者只是想打个招呼？欢迎发邮件到 ',
    afterEmail: '。每封邮件我都会看。',
    elsewhere: '其他平台',
    resumeHeading: '简历',
    resumeLink: '下载我的简历（PDF，英文）',
  },

  notFound: {
    title: '页面不存在',
    beforeLink: '这个地址什么也没有。去',
    homeLink: '首页',
    afterLink: '看看吧。',
  },
};
