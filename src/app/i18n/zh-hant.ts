import { Content } from './types';

export const zhHant: Content = {
  punct: { colon: '：', listSep: '、', period: '。' },

  meta: {
    homeTitle: 'Victor Vento | 軟體工程師',
    descriptions: {
      home: 'Victor Vento 是住在佛羅里達州墨爾本的軟體工程師，用 Angular、TypeScript 和 Node.js 在 Google Cloud 上打造高效能的應用程式。這裡有他的工作經歷、開源專案等。',
      experience:
        'Victor Vento 的工作經歷：從 WELS Systems Foundation 到接案，涵蓋 Google Cloud 無伺服器微服務、Angular SSR 應用程式、Stripe 金流與 CI/CD 流程。',
      projects:
        'Victor Vento 的專案：iOS 與 Android 原生寵物健康 App MyPetLogger、Angular SSR 網頁應用程式、支援 15 種語言的靜態網站，以及用 C#、Java、C++ 寫的桌面工具。',
      skills:
        'Victor Vento 的技術棧：Angular、TypeScript、RxJS、Node.js、Google Cloud、Swift、Kotlin、無伺服器微服務、NoSQL、SQL、Docker 和 GitHub Actions。',
      travel:
        'Victor Vento 去過的地方：美國 41 個州加上哥倫比亞特區，還有墨西哥、加拿大、中美洲和加勒比海地區。',
      links: 'Victor Vento 推薦的網站：個人網站、社群和實用工具，都是網路上值得一逛的角落。',
      contact: '聯絡 Victor Vento，佛羅里達州墨爾本的軟體工程師：Email、GitHub、LinkedIn 等管道都找得到他。',
      notFound: 'Victor Vento 的個人網站 victorvento.net 上找不到這個頁面。',
    },
  },

  nav: {
    home: '首頁',
    experience: '經歷',
    projects: '專案',
    skills: '技能',
    travel: '旅行',
    links: '連結',
    contact: '聯絡',
  },
  navLabel: '主選單',
  languagesLabel: '語言',
  moreLanguages: '更多語言',

  home: {
    bio: [
      '我是 Victor，住在佛羅里達州墨爾本的軟體工程師。',
      '我在 WELS Systems Foundation 開發 PreK.Club：Angular 前端、在 Google Cloud 上跑的 Node.js 後端服務，以及串接兩者的 Stripe 金流。',
      '工作之餘，我共同創辦了 MyPetLogger，一款 iPhone 和 Android 都能用的寵物健康 App，所有資料都只存在你自己的手機裡。',
      '在那之前我是自由接案者；再更早，我在古巴的電信公司 ETECSA 實習。古巴是我出生的地方。',
    ],
    onThisSite: '網站內容',
    siteLinks: {
      experience: '我待過的公司。',
      projects: 'MyPetLogger 和我做過的其他東西。',
      skills: '程式語言、框架和工具。',
      travel: '我去過的地方。',
      links: '值得一逛的網站。',
      contact: 'Email 和各平台帳號。',
    },
    facts: '基本資料',
    basedIn: '所在地',
    location: '佛羅里達州墨爾本',
    availableFor: '求職意向',
    availability: '全職或接案皆可',
    email: 'Email',
    resume: '履歷',
    resumeLink: 'PDF（英文）',
    code: '程式碼',
  },

  experience: {
    intro: '由新到舊排列。',
    present: '至今',
    jobs: {
      wels: {
        role: '軟體工程師',
        company: 'WELS Systems Foundation',
        city: '佛羅里達州邁阿密',
        description:
          '為 PreK.Club 平台在 Google Cloud 上設計並部署無伺服器微服務，提升 NoSQL 資料庫的效能與擴充性。以伺服器端渲染（SSR）開發高效能的 Angular 應用程式，在 SEO 指標與 Core Web Vitals 上取得優異成績。使用 TypeScript 串接 Stripe API 與 Webhook，建立安全的金流流程。導入 GitHub Actions 與 Azure Pipelines 自動化 CI/CD 流程，讓開發週期更順暢。',
      },
      freelance: {
        role: '自由接案軟體工程師',
        company: '自由接案',
        city: '佛羅里達州邁阿密',
        description:
          '為各類客戶交付客製化的全端解決方案，著重於響應式網頁應用程式與效能優化。運用 TypeScript、Angular 和 Node.js 打造可擴充的 MVP，並整合第三方 API 強化功能。負責完整的軟體開發生命週期，包括 UI/UX 設計、在 GCP/AWS 上的雲端部署，以及技術諮詢，讓軟體架構與商業目標一致。',
      },
      etecsa: {
        role: '軟體工程實習生',
        company: 'ETECSA',
        city: '古巴比那爾德里奧',
        description:
          '使用 Node.js 和 MongoDB 開發全端市話報修管理系統，大幅簡化內部作業流程，提升客服效率。撰寫客製化自動化腳本來優化人力調度，為比那爾德里奧各地的網路維修團隊即時產生派工清單。專注於資料庫效能與流程自動化，讓傳統電信維運作業走向現代化。',
      },
    },
  },

  projects: {
    introBefore: '從正式上線的網站，到一切起點的大學專題。除了 MyPetLogger 以外，其他專案都在 ',
    githubLinkText: 'GitHub',
    introAfter: ' 上開源。',
    website: '網站',
    appStore: 'App Store',
    source: '原始碼',
    status: { live: '已上線', wip: '開發中', archived: '已封存' },
    items: {
      mypetlogger: {
        name: 'MyPetLogger',
        description:
          '一款重視隱私、離線優先的寵物健康日誌 App，支援 iOS 與 Android，由 LC&V Systems LLC 發行，我是這家公司的共同創辦人兼首席開發者。每隻寵物一條時間軸，記錄看獸醫、疫苗、用藥、體重、散步、餵食和各種文件，所有資料都存在裝置上，不需要帳號，也沒有任何追蹤。',
        highlights: [
          '原生 App：iOS 使用 Swift 與 SwiftUI，Android 使用 Kotlin 與 Jetpack Compose',
          '離線優先設計：所有紀錄都存在裝置上，不用註冊，也不做任何數據分析',
          '涵蓋病歷、用藥提醒、體重圖表、GPS 記錄的散步路線、照護排程和文件',
          '2026 年 4 月於 App Store 上架',
        ],
      },
      victorvento: {
        name: 'victorvento.net',
        description:
          '也就是這個網站：一個簡潔、以文字為主的個人網站，提供 33 種語言。使用 Angular 21 的獨立元件（standalone components）與 Signals 開發，建置時預先渲染成靜態 HTML，部署在 Netlify 上。',
        highlights: [
          '所有路由都經過預先渲染，頁面以純 HTML 載入，搜尋引擎可以完整索引',
          '每個頁面都有自己的標題、描述、標準網址（canonical URL）、hreflang 連結和結構化資料；每次建置後自動產生 Sitemap',
          '只有一個不到 60 行的樣式表，只用系統字型，沒有任何第三方腳本',
        ],
      },
      devideas: {
        name: 'Developer Website Ideas',
        description:
          '一個開源、由社群共同維護的開發者作品集網站，收錄了超過 240 個個人網站。任何人只要發一個改一行的 Pull Request，就能把自己的網站加進來；網站以 Angular 開發，採用伺服器端渲染，兼顧速度與 SEO。',
        highlights: [
          '用 GitHub Actions 檢查每個 Pull Request（欄位格式、只允許 https 網址、重複偵測），並執行單元測試',
          '以 Angular 獨立元件打造可搜尋、可篩選的介面',
          '所有內容都放在一個 Markdown 檔案裡，整個網站不需要資料庫',
        ],
      },
      mypetloggerWeb: {
        name: 'MyPetLogger 官網',
        description:
          'MyPetLogger 的官方行銷網站，這是一款重視隱私的 iOS 與 Android 寵物日誌 App。網站不使用任何框架，以純 HTML、CSS 和 JavaScript 撰寫，並透過自製的 Python 網站產生器在地化成 15 種語言。',
        highlights: [
          'Python 建置腳本為每個語系產生所有頁面，包括由右至左書寫的阿拉伯文',
          '每個語系都有各自的 Open Graph 中繼資料、Sitemap 和 robots.txt，做好國際 SEO',
          '部署在 Netlify 上，設定了自訂的安全性標頭與重新導向',
        ],
      },
      airport: {
        name: '機場管理系統',
        description:
          '處理機場日常營運的桌面應用程式：航班排程、售票、旅客管理和營收報表。以 .NET 上的 C# WinForms 搭配 SQLite 資料庫開發。',
        highlights: [
          '從零實作泛型鏈結串列（ILista<E>）作為記憶體中的資料層',
          '可依航班和日期區間產生營收報表，表單內建即時驗證',
          '以版本化的方式發布，並附有完整的更新紀錄',
        ],
      },
      karnaugh: {
        name: '卡諾圖化簡工具',
        description:
          '化簡布林函數的桌面工具：填好 2、3 或 4 個變數的卡諾圖，就會算出最簡式。以 Java 開發，介面使用 Swing。',
        highlights: [
          '分組演算法會先找最大的有效分組（依序為 16、8、4、2 格），藉此得到最簡單的式子',
          '每種大小的卡諾圖各有獨立的求解器，整合在同一個互動式圖形介面中',
        ],
      },
      statistics: {
        name: '統計變數計算器',
        description:
          '一個命令列工具，可以把原始資料整理成分組次數分配表，並計算集中趨勢（平均數、中位數、眾數）與離散程度的各項量數。這是大學時用 C++ 完成的團隊專題。',
        highlights: [
          '支援離散型與連續型變數，可計算絕對次數、相對次數與累積次數',
          '次數分配表存放在手寫的雙向鏈結串列中',
        ],
      },
    },
    terms: { Algorithms: '演算法', 'Data structures': '資料結構', Statistics: '統計學' },
  },

  skills: {
    groups: [
      {
        category: '前端',
        skills: ['Angular', 'TypeScript', 'JavaScript (ES6+)', 'SSR（伺服器端渲染）', 'RxJS', 'HTML5 / CSS3', 'SCSS / Bootstrap', 'Material Design'],
      },
      {
        category: '行動裝置',
        skills: ['Swift', 'SwiftUI', 'Kotlin', 'Jetpack Compose', 'iOS', 'Android', '離線優先 App'],
      },
      {
        category: '後端與雲端',
        skills: ['Node.js', 'Google Cloud Platform (GCP)', '無伺服器架構', '微服務', 'RESTful API', 'Stripe 串接 / Webhook'],
      },
      {
        category: 'AI',
        skills: ['提示工程', 'AI 程式設計助理', 'LLM API 串接', '結構化輸出與函式呼叫', 'AI 代理與 MCP', 'LLM 評測', 'Google Vertex AI / Gemini', 'AI 輔助在地化'],
      },
      {
        category: '資料庫與 DevOps',
        skills: ['NoSQL (MongoDB / Firestore)', 'SQL', 'GitHub Actions', 'Azure Pipelines', 'Git / GitHub', 'YAML', 'Docker', 'Linux'],
      },
      {
        category: '軟體工程',
        skills: ['SEO 優化', 'Core Web Vitals', 'CI/CD 流程', '敏捷開發 / Scrum', '單元測試', '解決問題'],
      },
    ],
  },

  travel: {
    intro: '我去過的地方。我在古巴出生，現在住在佛羅里達州墨爾本。',
    summary: (n) =>
      `目前為止：${n.countries} 個國家；美國 50 州中的 ${n.usStates} 州，再加上哥倫比亞特區；墨西哥 32 個州級行政區中的 ${n.mxStates} 個；加拿大 13 個省和地區中的 ${n.caProvinces} 個。`,
    unitedStates: '美國',
    mexico: '墨西哥',
    canada: '加拿大',
    caribbean: '加勒比海地區與中美洲',
    withCities: (region, cities) => `${region}（${cities}）`,
    places: {
      // US states (Chinese Wikipedia, zh-tw variant)
      Texas: '德克薩斯州',
      Florida: '佛羅里達州',
      Georgia: '喬治亞州',
      Maryland: '馬里蘭州',
      Virginia: '維吉尼亞州',
      'West Virginia': '西維吉尼亞州',
      Pennsylvania: '賓夕法尼亞州',
      'North Carolina': '北卡羅來納州',
      'New Jersey': '紐澤西州',
      Delaware: '德拉瓦州',
      'New York': '紐約州',
      Connecticut: '康乃狄克州',
      'South Carolina': '南卡羅來納州',
      Alabama: '阿拉巴馬州',
      Mississippi: '密西西比州',
      Louisiana: '路易斯安那州',
      Oklahoma: '奧克拉荷馬州',
      Tennessee: '田納西州',
      Kentucky: '肯塔基州',
      Massachusetts: '麻薩諸塞州',
      'New Hampshire': '新罕布夏州',
      Maine: '緬因州',
      'Rhode Island': '羅德島州',
      Vermont: '佛蒙特州',
      Minnesota: '明尼蘇達州',
      Wisconsin: '威斯康辛州',
      Indiana: '印第安納州',
      Illinois: '伊利諾州',
      Missouri: '密蘇里州',
      Kansas: '堪薩斯州',
      Colorado: '科羅拉多州',
      'New Mexico': '新墨西哥州',
      Arkansas: '阿肯色州',
      Nevada: '內華達州',
      Arizona: '亞利桑那州',
      California: '加利福尼亞州',
      Oregon: '奧勒岡州',
      Washington: '華盛頓州',
      Idaho: '愛達荷州',
      Montana: '蒙大拿州',
      Utah: '猶他州',
      'District of Columbia': '哥倫比亞特區',
      // Canada
      Ontario: '安大略省',
      // Mexico: states
      'Quintana Roo': '金塔納羅奧州',
      Chiapas: '恰帕斯州',
      Oaxaca: '瓦哈卡州',
      'Ciudad de México': '墨西哥城',
      'Nuevo León': '新萊昂州',
      Tamaulipas: '塔毛利帕斯州',
      // Mexico: cities ('Oaxaca' is both state and city; the travel page shows it once)
      'Cancún': '坎昆',
      Tapachula: '塔帕丘拉',
      'Mexico City': '墨西哥城',
      Monterrey: '蒙特雷',
      Reynosa: '雷諾薩',
    },
  },

  links: {
    intro: '網路上值得一逛的角落。',
    items: {
      'https://dimden.dev/': '啟發了本站早期版本的個人網站。',
      'https://neocities.org/': '替個人網站提供免費空間，讓老派網路繼續活下去。',
      'https://32bit.cafe/': '個人網站愛好者的社群。',
      'https://angular.dev/': '這個網站使用的框架。',
      'https://news.ycombinator.com/': '我每天看科技新聞的地方。',
    },
  },

  contact: {
    beforeEmail: '有問題想問、有工作機會，或只是想打聲招呼？歡迎寄信到 ',
    afterEmail: '。每一封信我都會看。',
    elsewhere: '其他平台',
    resumeHeading: '履歷',
    resumeLink: '下載我的履歷（PDF，英文）',
  },

  notFound: {
    title: '找不到頁面',
    beforeLink: '這個網址什麼都沒有。回',
    homeLink: '首頁',
    afterLink: '看看吧。',
  },
};
