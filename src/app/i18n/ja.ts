import { Content } from './types';

export const ja: Content = {
  punct: { colon: '：', listSep: '、', period: '。' },

  meta: {
    homeTitle: 'Victor Vento | ソフトウェアエンジニア',
    descriptions: {
      home: 'フロリダ州メルボルンのソフトウェアエンジニア、Victor Ventoのサイト。Angular、TypeScript、Node.jsとGoogle Cloudで高速なWebアプリを作っています。職歴やプロジェクトも紹介。',
      experience:
        'Victor Ventoの職歴。Google Cloud上のサーバーレスなマイクロサービス、AngularのSSRアプリ、Stripe決済、CI/CDパイプラインの構築など。',
      projects:
        'Victor Ventoのプロジェクト。ペット健康管理アプリMyPetLogger、AngularのSSR Webアプリ、15言語対応の静的サイト、C#・Java・C++のデスクトップツールなど。',
      skills:
        'Victor Ventoの技術スタック：Angular、TypeScript、RxJS、Node.js、Google Cloud、Swift、Kotlin、NoSQL、SQL、Docker、GitHub Actionsなど。',
      travel: 'Victor Ventoがこれまでに訪れた場所。アメリカ41州とワシントンD.C.、メキシコ、カナダ、中米、カリブ海の国々。',
      links: 'Victor Ventoがおすすめするサイトの一覧。個人サイトやそのコミュニティ、Web開発に役立つツール、毎日読んでいる技術ニュースなど。',
      contact: 'フロリダ州メルボルンのソフトウェアエンジニア、Victor Ventoへの連絡先。メール、GitHub、LinkedInなど。',
      notFound: 'お探しのページは、Victor Ventoのサイト（victorvento.net）には存在しません。URLを確認するか、トップページからお探しください。',
    },
  },

  nav: {
    home: 'ホーム',
    experience: '職歴',
    projects: 'プロジェクト',
    skills: 'スキル',
    travel: '旅行',
    links: 'リンク',
    contact: '連絡先',
  },
  navLabel: 'メイン',
  languagesLabel: '言語',
  moreLanguages: 'その他の言語',

  home: {
    bio: [
      'Victor（ビクター）です。フロリダ州メルボルンでソフトウェアエンジニアをしています。',
      'WELS Systems FoundationでPreK.Clubの開発を担当しています。Angularのフロントエンドから、それを支えるGoogle Cloud上のNode.jsのサービス、その間をつなぐStripeの決済まで手がけています。',
      '仕事とは別に、MyPetLoggerを共同で立ち上げました。iPhoneとAndroid向けのペットの健康管理アプリで、データはすべてスマートフォンの中に保存されます。',
      'その前はフリーランスとして働き、さらにその前は、生まれ故郷キューバの電話会社ETECSAでインターンをしていました。',
    ],
    onThisSite: 'このサイトの内容',
    siteLinks: {
      experience: 'これまでの職歴。',
      projects: 'MyPetLoggerなど、これまでに作ったもの。',
      skills: '使っている言語、フレームワーク、ツール。',
      travel: '訪れた場所。',
      links: '訪れる価値のあるサイト。',
      contact: 'メールアドレスと各種プロフィール。',
    },
    facts: '基本情報',
    basedIn: '拠点',
    location: 'フロリダ州メルボルン',
    availableFor: '対応可能な仕事',
    availability: '正社員・フリーランス',
    email: 'メール',
    resume: 'レジュメ',
    resumeLink: 'PDF（英語）',
    code: 'コード',
  },

  experience: {
    intro: '新しい順に掲載しています。',
    present: '現在',
    jobs: {
      wels: {
        role: 'ソフトウェアエンジニア',
        company: 'WELS Systems Foundation',
        city: 'フロリダ州マイアミ',
        description:
          'PreK.Clubプラットフォーム向けに、Google Cloud上でサーバーレスなマイクロサービスを設計・デプロイし、NoSQLデータベースのパフォーマンスとスケーラビリティを改善。サーバーサイドレンダリング（SSR）を用いた高速なAngularアプリケーションを開発し、SEO指標とCore Web Vitalsで高い水準を達成。TypeScriptでStripe APIとWebhookを使った安全な決済フローを構築。GitHub ActionsとAzure PipelinesによるCI/CDパイプラインを導入し、開発サイクルを効率化。',
      },
      freelance: {
        role: 'フリーランスソフトウェアエンジニア',
        company: 'フリーランス',
        city: 'フロリダ州マイアミ',
        description:
          'さまざまなクライアント向けに、レスポンシブなWebアプリケーションとパフォーマンス最適化を中心としたフルスタック開発を担当。TypeScript、Angular、Node.jsでスケーラブルなMVPを構築し、外部APIとの連携で機能を拡充。UI/UXデザイン、GCP/AWSへのクラウドデプロイ、ソフトウェアアーキテクチャをビジネス目標に沿わせるための技術コンサルティングまで、開発ライフサイクル全体を一貫して担当。',
      },
      etecsa: {
        role: 'ソフトウェアエンジニア（インターン）',
        company: 'ETECSA',
        city: 'ピナール・デル・リオ（キューバ）',
        description:
          'Node.jsとMongoDBで固定電話の修理を管理するフルスタックのシステムを開発し、社内業務を大幅に効率化して顧客対応の改善に貢献。作業員の割り当てを最適化する自動化スクリプトを作成し、ピナール・デル・リオ各地の回線修理チーム向けに出動リストをリアルタイムで生成。データベースのパフォーマンス改善と業務の自動化を通じて、旧来の通信設備保守業務の近代化に注力。',
      },
    },
  },

  projects: {
    introBefore:
      '本番運用中のWebサイトから、すべての始まりとなった大学時代の課題まで。MyPetLogger以外はすべて',
    githubLinkText: 'GitHub',
    introAfter: 'でソースコードを公開しています。',
    website: 'Webサイト',
    appStore: 'App Store',
    source: 'ソースコード',
    status: { live: '公開中', wip: '開発中', archived: 'アーカイブ' },
    items: {
      mypetlogger: {
        name: 'MyPetLogger',
        description:
          'iOS・Android向けの、プライバシーを重視したオフラインファーストのペット健康手帳アプリ。私が共同創業者兼リード開発者を務めるLC&V Systems LLCから配信。通院、ワクチン接種、投薬、体重、散歩、食事、書類をペットごとに1本のタイムラインで記録でき、データはすべて端末内に保存。アカウント登録もトラッキングも一切なし。',
        highlights: [
          'ネイティブアプリ：iOSはSwiftとSwiftUI、AndroidはKotlinとJetpack Composeで開発',
          'オフラインファースト設計：すべての記録は端末内に保存し、ユーザー登録もアクセス解析もなし',
          '診療記録、投薬リマインダー、体重グラフ、GPSで記録する散歩、お世話のスケジュール、書類の管理に対応',
          '2026年4月にApp Storeでリリース',
        ],
      },
      victorvento: {
        name: 'victorvento.net',
        description:
          'このサイト。33言語に対応した、テキスト中心のシンプルな個人サイト。スタンドアロンコンポーネントとSignalsを使ったAngular 21で構築し、ビルド時に静的HTMLとしてプリレンダリングしてNetlifyから配信。',
        highlights: [
          '全ルートをプリレンダリングしているため、ページはプレーンなHTMLとして読み込まれ、検索エンジンにも完全にインデックスされる',
          'ページごとにタイトル、description、canonical URL、hreflangリンク、構造化データを設定。サイトマップはビルドのたびに生成',
          'スタイルシートは60行未満の1ファイルのみ。フォントはシステムフォントだけで、サードパーティのスクリプトはなし',
        ],
      },
      devideas: {
        name: 'Developer Website Ideas',
        description:
          '240件以上の開発者ポートフォリオを集めた、コミュニティ主導のオープンソースのギャラリー。1行のプルリクエストで誰でも自分のサイトを追加できる。速度とSEOのため、アプリはサーバーサイドレンダリングを用いたAngularで構築。',
        highlights: [
          'GitHub Actionsですべてのプルリクエストを検証（項目の形式、HTTPSのみのURL、重複チェック）し、単体テストも実行',
          'スタンドアロンなAngularコンポーネントで作った、検索・絞り込みが可能なUI',
          'コンテンツは1つのMarkdownファイルにまとめてあり、データベースなしでサイト全体を公開',
        ],
      },
      mypetloggerWeb: {
        name: 'MyPetLoggerのWebサイト',
        description:
          'プライバシーを重視したiOS・Android向けペット手帳アプリ、MyPetLoggerの紹介サイト。フレームワークを使わずにHTML、CSS、JavaScriptで構築し、自作のPython製サイトジェネレーターで15言語にローカライズ。',
        highlights: [
          'Pythonのビルドスクリプトで、右から左に書くアラビア語を含む全ロケールの全ページを生成',
          '国際SEOのため、ロケールごとにOpen Graphメタデータ、サイトマップ、robots.txtを用意',
          '独自のセキュリティヘッダーとリダイレクトを設定し、Netlifyにデプロイ',
        ],
      },
      airport: {
        name: '空港管理システム',
        description:
          'フライトのスケジュール管理、航空券の販売、乗客の管理、売上レポートなど、空港の日常業務を扱うデスクトップアプリ。.NET上のC# WinFormsとSQLiteデータベースで構築。',
        highlights: [
          'インメモリのデータ層として、ジェネリックな連結リスト（ILista<E>）をゼロから実装',
          'フライト別・期間別の売上レポートと、フォーム上での入力チェック',
          '変更履歴をドキュメント化し、バージョンごとにリリース',
        ],
      },
      karnaugh: {
        name: 'カルノー図ソルバー',
        description:
          '論理関数を簡単化するデスクトップツール。2〜4変数のカルノー図を埋めると、最小化された論理式を返す。JavaとSwingのGUIで作成。',
        highlights: [
          '有効なグループを大きいものから順に（16、8、4、2セル）探索し、最も簡潔な式を導くグルーピングアルゴリズム',
          '1つの対話的なGUIの裏で、図のサイズごとに別々のソルバーが動作',
        ],
      },
      statistics: {
        name: '統計変数計算機',
        description:
          '生データから階級別の度数分布表を作成し、代表値（平均値・中央値・最頻値）と散布度を計算するコマンドラインツール。C++による大学のチームプロジェクト。',
        highlights: [
          '離散変数・連続変数の両方に対応し、度数・相対度数・累積度数を算出',
          '度数分布表は自作の双方向連結リストで保持',
        ],
      },
    },
    terms: { Algorithms: 'アルゴリズム', 'Data structures': 'データ構造', Statistics: '統計' },
  },

  skills: {
    groups: [
      {
        category: 'フロントエンド',
        skills: ['Angular', 'TypeScript', 'JavaScript (ES6+)', 'SSR（サーバーサイドレンダリング）', 'RxJS', 'HTML5 / CSS3', 'SCSS / Bootstrap', 'Material Design'],
      },
      {
        category: 'モバイル',
        skills: ['Swift', 'SwiftUI', 'Kotlin', 'Jetpack Compose', 'iOS', 'Android', 'オフラインファーストなアプリ'],
      },
      {
        category: 'バックエンド・クラウド',
        skills: ['Node.js', 'Google Cloud Platform (GCP)', 'サーバーレスアーキテクチャ', 'マイクロサービス', 'RESTful API', 'Stripe連携 / Webhook'],
      },
      {
        category: 'AI',
        skills: ['プロンプトエンジニアリング', 'AIコーディングアシスタント', 'LLM APIの組み込み', '構造化出力・Function Calling', 'AIエージェント・MCP', 'LLMの評価', 'Google Vertex AI / Gemini', 'AIを活用したローカライズ'],
      },
      {
        category: 'データベース・DevOps',
        skills: ['NoSQL (MongoDB / Firestore)', 'SQL', 'GitHub Actions', 'Azure Pipelines', 'Git / GitHub', 'YAML', 'Docker', 'Linux'],
      },
      {
        category: 'ソフトウェアエンジニアリング',
        skills: ['SEO対策', 'Core Web Vitals', 'CI/CDワークフロー', 'アジャイル / スクラム', '単体テスト', '問題解決'],
      },
    ],
  },

  travel: {
    intro: 'これまでに訪れた場所です。キューバで生まれ、今はフロリダ州メルボルンに住んでいます。',
    summary: (n) =>
      `これまでに${n.countries}か国、アメリカは50州のうち${n.usStates}州とワシントンD.C.、メキシコは32州のうち${n.mxStates}州、カナダは13の州・準州のうち${n.caProvinces}州を訪れました。`,
    unitedStates: 'アメリカ合衆国',
    mexico: 'メキシコ',
    canada: 'カナダ',
    caribbean: '中米・カリブ海',
    // 州名と都市名が同じ場合（オアハカ州のオアハカ、メキシコシティ）は重複を避ける。
    withCities: (region, cities) => {
      if (cities !== region) return `${region}（${cities}）`;
      return region.endsWith('州') ? `${region}（${region.slice(0, -1)}）` : region;
    },
    places: {
      // アメリカ合衆国
      Texas: 'テキサス州',
      Florida: 'フロリダ州',
      Georgia: 'ジョージア州',
      Maryland: 'メリーランド州',
      Virginia: 'バージニア州',
      'West Virginia': 'ウェストバージニア州',
      Pennsylvania: 'ペンシルベニア州',
      'North Carolina': 'ノースカロライナ州',
      'New Jersey': 'ニュージャージー州',
      Delaware: 'デラウェア州',
      'New York': 'ニューヨーク州',
      Connecticut: 'コネチカット州',
      'South Carolina': 'サウスカロライナ州',
      Alabama: 'アラバマ州',
      Mississippi: 'ミシシッピ州',
      Louisiana: 'ルイジアナ州',
      Oklahoma: 'オクラホマ州',
      Tennessee: 'テネシー州',
      Kentucky: 'ケンタッキー州',
      Massachusetts: 'マサチューセッツ州',
      'New Hampshire': 'ニューハンプシャー州',
      Maine: 'メイン州',
      'Rhode Island': 'ロードアイランド州',
      Vermont: 'バーモント州',
      Minnesota: 'ミネソタ州',
      Wisconsin: 'ウィスコンシン州',
      Indiana: 'インディアナ州',
      Illinois: 'イリノイ州',
      Missouri: 'ミズーリ州',
      Kansas: 'カンザス州',
      Colorado: 'コロラド州',
      'New Mexico': 'ニューメキシコ州',
      Arkansas: 'アーカンソー州',
      Nevada: 'ネバダ州',
      Arizona: 'アリゾナ州',
      California: 'カリフォルニア州',
      Oregon: 'オレゴン州',
      Washington: 'ワシントン州',
      Idaho: 'アイダホ州',
      Montana: 'モンタナ州',
      Utah: 'ユタ州',
      'District of Columbia': 'ワシントンD.C.',
      // カナダ
      Ontario: 'オンタリオ州',
      // メキシコ
      'Quintana Roo': 'キンタナ・ロー州',
      Chiapas: 'チアパス州',
      Oaxaca: 'オアハカ州',
      'Ciudad de México': 'メキシコシティ',
      'Nuevo León': 'ヌエボ・レオン州',
      Tamaulipas: 'タマウリパス州',
      Cancún: 'カンクン',
      Tapachula: 'タパチュラ',
      'Mexico City': 'メキシコシティ',
      Monterrey: 'モンテレイ',
      Reynosa: 'レイノサ',
    },
  },

  links: {
    intro: 'ぜひ訪れてほしい、インターネットの片隅です。',
    items: {
      'https://dimden.dev/': 'このサイトの以前のバージョンを作るきっかけになった個人サイト。',
      'https://neocities.org/': '個人サイトのための無料ホスティング。古き良きインターネットを今に残す場所。',
      'https://32bit.cafe/': '個人サイト好きが集まるコミュニティ。',
      'https://angular.dev/': 'このサイトで使っているフレームワーク。',
      'https://news.ycombinator.com/': '毎日チェックしている技術ニュース。',
    },
  },

  contact: {
    beforeEmail: 'ご質問やお仕事のご相談、ちょっとしたご挨拶など、お気軽に',
    afterEmail: 'までメールをお送りください。いただいたメールにはすべて目を通しています。',
    elsewhere: 'その他のアカウント',
    resumeHeading: 'レジュメ',
    resumeLink: 'レジュメをダウンロード（PDF・英語）',
  },

  notFound: {
    title: 'ページが見つかりません',
    beforeLink: 'このアドレスには何もありません。',
    homeLink: 'トップページ',
    afterLink: 'へお戻りください。',
  },
};
