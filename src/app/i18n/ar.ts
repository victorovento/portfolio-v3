import { Content } from './types';

/** "N countries" with Arabic number agreement (one, two, 3–10, 11+). */
const countries = (n: number): string => {
  switch (new Intl.PluralRules('ar').select(n)) {
    case 'one':
      return 'دولة واحدة';
    case 'two':
      return 'دولتان';
    case 'few':
      return `${n} دول`;
    default:
      return `${n} دولة`;
  }
};

export const ar: Content = {
  punct: { colon: ': ', listSep: '، ', period: '.' },

  meta: {
    homeTitle: 'Victor Vento | مطوّر برمجيات',
    descriptions: {
      home: 'Victor Vento مطوّر برمجيات في ملبورن بولاية فلوريدا، يبني تطبيقات سريعة باستخدام Angular وTypeScript وNode.js على Google Cloud. خبراته العملية ومشاريعه مفتوحة المصدر والمزيد.',
      experience:
        'الخبرة العملية لـVictor Vento: خدمات مصغّرة serverless على Google Cloud، وتطبيقات Angular مع SSR، ومدفوعات Stripe، وخطوط CI/CD، من WELS Systems Foundation إلى العمل المستقل.',
      projects:
        'مشاريع Victor Vento: تطبيق MyPetLogger الأصلي لصحة الحيوانات الأليفة على iOS وAndroid، وتطبيقات ويب Angular مع SSR، وموقع ثابت بـ15 لغة، وأدوات سطح مكتب بلغات C#‎ وJava وC++‎.',
      skills:
        'التقنيات التي يستخدمها Victor Vento: Angular وTypeScript وRxJS وNode.js وGoogle Cloud وSwift وKotlin، والخدمات المصغّرة serverless، وNoSQL وSQL وDocker وGitHub Actions.',
      links: 'Victor Vento خارج العمل: رحلاته على Flightradar24، وألعاب الكمبيوتر على Steam، وكؤوس PlayStation على PSNProfiles، والأفلام على IMDb.',
      contact:
        'تواصل مع Victor Vento، مطوّر البرمجيات في ملبورن بولاية فلوريدا: البريد الإلكتروني وGitHub وLinkedIn وغيرها.',
      notFound: 'هذه الصفحة غير موجودة على victorvento.net.',
    },
  },

  nav: {
    home: 'الرئيسية',
    experience: 'الخبرة',
    projects: 'المشاريع',
    skills: 'المهارات',
    links: 'روابط',
    contact: 'تواصل',
  },
  navLabel: 'القائمة الرئيسية',
  languagesLabel: 'اللغات',
  moreLanguages: 'لغات أخرى',

  home: {
    bio: [
      'أنا Victor، مطوّر برمجيات أعيش في ملبورن بولاية فلوريدا.',
      'في WELS Systems Foundation أبني منصة PreK.Club: واجهتها الأمامية بـAngular، وخدمات Node.js التي تعمل خلفها على Google Cloud، ومدفوعات Stripe التي تربط بينهما.',
      'وإلى جانب عملي، شاركت في تأسيس MyPetLogger، وهو تطبيق لصحة الحيوانات الأليفة على iPhone وAndroid يحفظ كل بياناتك على هاتفك.',
      'وقبل ذلك عملت مستقلًا، وقبلها كنت متدربًا في ETECSA، شركة الاتصالات في كوبا، البلد الذي وُلدت فيه.',
    ],
    onThisSite: 'في هذا الموقع',
    siteLinks: {
      experience: 'الأماكن التي عملت فيها.',
      projects: 'MyPetLogger وأشياء أخرى صنعتها.',
      skills: 'لغات البرمجة وأطر العمل والأدوات.',
      links: 'رحلاتي وألعابي وأفلامي.',
      contact: 'البريد الإلكتروني والحسابات.',
    },
    facts: 'معلومات سريعة',
    basedIn: 'مقيم في',
    location: 'ملبورن، فلوريدا',
    availableFor: 'متاح للعمل',
    availability: 'وظائف بدوام كامل وعمل مستقل',
    email: 'البريد الإلكتروني',
    resume: 'السيرة الذاتية',
    resumeLink: 'PDF (بالإنجليزية)',
    code: 'الكود',
  },

  experience: {
    intro: 'الأحدث أولًا.',
    present: 'حتى الآن',
    jobs: {
      wels: {
        role: 'مطوّر برمجيات',
        company: 'WELS Systems Foundation',
        city: 'ميامي، فلوريدا',
        description:
          'صمّمتُ ونشرتُ خدمات مصغّرة serverless على Google Cloud لمنصة PreK.Club، مع تحسين أداء قاعدة بيانات NoSQL وقابليتها للتوسّع. طوّرتُ تطبيقات Angular عالية الأداء تعتمد العرض من جهة الخادم (SSR) لتحقيق نتائج ممتازة في مقاييس SEO وCore Web Vitals. بنيتُ مسارات دفع آمنة عبر Stripe API وwebhooks باستخدام TypeScript. سرّعتُ دورة التطوير بإنشاء خطوط CI/CD مؤتمتة باستخدام GitHub Actions وAzure Pipelines.',
      },
      freelance: {
        role: 'مطوّر برمجيات مستقل',
        company: 'عمل مستقل',
        city: 'ميامي، فلوريدا',
        description:
          'قدّمتُ حلولًا متكاملة (full-stack) مخصّصة لعملاء متنوّعين، مع التركيز على تطبيقات الويب المتجاوبة وتحسين الأداء. استخدمتُ TypeScript وAngular وNode.js لبناء منتجات أولية (MVP) قابلة للتوسّع، ودمجتُ واجهات برمجية (APIs) من جهات خارجية لإضافة وظائف جديدة. أدرتُ دورة تطوير البرمجيات كاملةً، بما في ذلك تصميم UI/UX والنشر السحابي على GCP/AWS والاستشارات التقنية لمواءمة بنية البرمجيات مع أهداف العمل.',
      },
      etecsa: {
        role: 'مطوّر برمجيات متدرّب',
        company: 'ETECSA',
        city: 'بينار دل ريو، كوبا',
        description:
          'بنيتُ نظامًا متكاملًا (full-stack) لإدارة إصلاح خطوط الهاتف الأرضية باستخدام Node.js وMongoDB، ما بسّط سير العمل الداخلي بشكل ملحوظ وحسّن كفاءة خدمة العملاء. طوّرتُ سكربتات أتمتة مخصّصة لتحسين توزيع العاملين، تُنشئ قوائم توزيع فورية لفرق إصلاح الشبكة في أنحاء بينار دل ريو. ركّزتُ على أداء قواعد البيانات وأتمتة العمليات لتحديث أعمال الصيانة القديمة في قطاع الاتصالات.',
      },
    },
  },

  projects: {
    introBefore:
      'من مواقع تعمل فعليًا إلى المشاريع الجامعية التي بدأ منها كل شيء. كل المشاريع مفتوحة المصدر على ',
    githubLinkText: 'GitHub',
    introAfter: '، ما عدا MyPetLogger.',
    website: 'الموقع',
    appStore: 'App Store',
    source: 'الكود المصدري',
    status: { live: 'متاح', wip: 'قيد التطوير', archived: 'مؤرشف' },
    items: {
      mypetlogger: {
        name: 'MyPetLogger',
        description:
          'مفكرة خاصة لصحة الحيوانات الأليفة تعمل دون إنترنت (offline-first) على iOS وAndroid، تنشرها LC&V Systems LLC حيث أنا شريك مؤسس والمطوّر الرئيسي. خط زمني واحد لكل حيوان يضم زيارات الطبيب البيطري والتطعيمات والأدوية والوزن والنزهات والتغذية والمستندات، وكلها محفوظة على الجهاز، دون حسابات ودون تتبّع.',
        highlights: [
          'تطبيقات أصلية: Swift وSwiftUI على iOS، وKotlin وJetpack Compose على Android',
          'تصميم offline-first: كل السجلات تبقى على الجهاز، دون تسجيل حساب ودون أدوات تحليلات',
          'يشمل السجلات الطبية وتذكيرات الأدوية ومخططات الوزن والنزهات المتتبَّعة عبر GPS وجداول الرعاية والمستندات',
          'صدر على App Store في أبريل 2026',
        ],
      },
      victorvento: {
        name: 'victorvento.net',
        description:
          'هذا الموقع: موقع شخصي بسيط يقوم على النص، بـ33 لغة. مبني بـAngular 21 مع المكوّنات المستقلة (standalone components) والـsignals، وتُولَّد صفحاته مسبقًا كـHTML ثابت أثناء البناء (prerendering)، ويُستضاف على Netlify.',
        highlights: [
          'كل المسارات مولَّدة مسبقًا، فتُحمَّل الصفحات كـHTML عادي وتستطيع محركات البحث فهرستها بالكامل',
          'عنوان ووصف ورابط canonical وروابط hreflang وبيانات منظَّمة لكل صفحة، وخريطة موقع (sitemap) تُولَّد بعد كل عملية بناء',
          'ملف أنماط واحد أقل من 60 سطرًا، وخطوط النظام فقط، دون أي سكربتات خارجية',
        ],
      },
      devideas: {
        name: 'Developer Website Ideas',
        description:
          'معرض مفتوح المصدر يديره المجتمع، يضم أكثر من 240 موقعًا لعرض أعمال المطوّرين. يمكن لأي شخص إضافة موقعه بطلب سحب (pull request) من سطر واحد؛ والتطبيق مبني بـAngular مع العرض من جهة الخادم من أجل السرعة وSEO.',
        highlights: [
          'تتحقق GitHub Actions من كل pull request (صيغة الحقول، وروابط https فقط، واكتشاف التكرار) وتشغّل اختبارات الوحدات',
          'واجهة قابلة للبحث والتصفية مبنية بمكوّنات Angular مستقلة (standalone)',
          'المحتوى كله في ملف Markdown واحد، لذا يعمل الموقع بأكمله دون قاعدة بيانات',
        ],
      },
      mypetloggerWeb: {
        name: 'موقع MyPetLogger',
        description:
          'الموقع التعريفي لتطبيق MyPetLogger، مفكرة الحيوانات الأليفة التي تضع الخصوصية أولًا على iOS وAndroid. مكتوب بـHTML وCSS وJavaScript دون أي إطار عمل، ومترجم إلى 15 لغة عبر مولّد مواقع مخصّص بلغة Python.',
        highlights: [
          'سكربت بناء بلغة Python يولّد كل الصفحات لكل لغة، بما فيها العربية من اليمين إلى اليسار',
          'بيانات Open Graph وخريطة موقع وملف robots.txt لكل لغة لتحسين الظهور في محركات البحث دوليًا',
          'منشور على Netlify مع ترويسات أمان (security headers) وعمليات إعادة توجيه مخصّصة',
        ],
      },
      airport: {
        name: 'نظام إدارة المطار',
        description:
          'تطبيق سطح مكتب للعمليات اليومية في المطار: جدولة الرحلات وبيع التذاكر وإدارة المسافرين وتقارير الإيرادات. مبني بـC#‎ WinForms على ‎.NET مع قاعدة بيانات SQLite.',
        highlights: [
          'نفّذتُ من الصفر قائمة مترابطة عامة (ILista<E>) لتكون طبقة البيانات في الذاكرة',
          'تقارير إيرادات لكل رحلة ولكل فترة زمنية، مع التحقق من صحة المدخلات داخل النماذج',
          'صدر بإصدارات مرقّمة مع سجل تغييرات موثّق',
        ],
      },
      karnaugh: {
        name: 'حلّال خرائط كارنو',
        description:
          'أداة سطح مكتب لتبسيط الدوال المنطقية (البوليانية): املأ خريطة كارنو بمتغيرين أو ثلاثة أو أربعة لتحصل على التعبير المبسّط. مكتوبة بـJava مع واجهة Swing.',
        highlights: [
          'تبحث خوارزمية التجميع أولًا عن أكبر المجموعات الصالحة (16 خلية، ثم 8، ثم 4، ثم 2) لإنتاج أبسط تعبير',
          'حلّال منفصل لكل حجم خريطة خلف واجهة رسومية تفاعلية واحدة',
        ],
      },
      statistics: {
        name: 'حاسبة المتغيرات الإحصائية',
        description:
          'أداة سطر أوامر تحوّل البيانات الخام إلى جداول تكرارية مبوّبة، وتحسب مقاييس النزعة المركزية (المتوسط والوسيط والمنوال) ومقاييس التشتت. مشروع جامعي جماعي بلغة C++‎.',
        highlights: [
          'تتعامل مع المتغيرات المنفصلة والمتصلة، مع التكرارات المطلقة والنسبية والتراكمية',
          'يُخزَّن الجدول التكراري في قائمة مترابطة مزدوجة مكتوبة يدويًا',
        ],
      },
    },
    terms: { Algorithms: 'الخوارزميات', 'Data structures': 'هياكل البيانات', Statistics: 'الإحصاء' },
  },

  skills: {
    groups: [
      {
        category: 'الواجهة الأمامية (Frontend)',
        skills: ['Angular', 'TypeScript', 'JavaScript (ES6+)', 'SSR (العرض من جهة الخادم)', 'RxJS', 'HTML5 / CSS3', 'SCSS / Bootstrap', 'Material Design'],
      },
      {
        category: 'تطبيقات الجوال',
        skills: ['Swift', 'SwiftUI', 'Kotlin', 'Jetpack Compose', 'iOS', 'Android', 'تطبيقات تعمل دون إنترنت (offline-first)'],
      },
      {
        category: 'الواجهة الخلفية والسحابة',
        skills: ['Node.js', 'Google Cloud Platform (GCP)', 'البنية دون خوادم (serverless)', 'الخدمات المصغّرة (microservices)', 'واجهات RESTful API', 'تكامل Stripe / Webhooks'],
      },
      {
        category: 'الذكاء الاصطناعي',
        skills: ['هندسة الأوامر (Prompt engineering)', 'مساعدو البرمجة بالذكاء الاصطناعي', 'دمج واجهات LLM البرمجية', 'المخرجات المنظَّمة واستدعاء الدوال', 'وكلاء الذكاء الاصطناعي وMCP', 'تقييم نماذج LLM', 'Google Vertex AI / Gemini', 'التوطين بمساعدة الذكاء الاصطناعي'],
      },
      {
        category: 'قواعد البيانات وDevOps',
        skills: ['NoSQL (MongoDB / Firestore)', 'SQL', 'GitHub Actions', 'Azure Pipelines', 'Git / GitHub', 'YAML', 'Docker', 'Linux'],
      },
      {
        category: 'هندسة البرمجيات',
        skills: ['تحسين محركات البحث (SEO)', 'Core Web Vitals', 'سير عمل CI/CD', 'Agile / Scrum', 'اختبارات الوحدات', 'حل المشكلات'],
      },
    ],
  },

  links: {
    intro: 'أين تجدني خارج العمل.',
    items: {
      'https://my.flightradar24.com/victorvento': 'كل رحلاتي الجوية مسجّلة على خريطة.',
      'https://steamcommunity.com/id/victorvento/': 'ألعاب الكمبيوتر التي ألعبها على Steam.',
      'https://psnprofiles.com/victorvento': 'ألعابي وكؤوسي على PlayStation.',
      'https://www.imdb.com/user/p.mwhtjf36uta2lxbdggx6yiv7a4/': 'الأفلام والمسلسلات التي شاهدتها.',
    },
  },
  contact: {
    beforeEmail: 'لديك سؤال أو فرصة عمل، أو تريد فقط إلقاء التحية؟ راسلني على ',
    afterEmail: '. أقرأ كل رسالة.',
    elsewhere: 'حساباتي الأخرى',
    resumeHeading: 'السيرة الذاتية',
    resumeLink: 'تنزيل سيرتي الذاتية (PDF، بالإنجليزية)',
  },

  notFound: {
    title: 'الصفحة غير موجودة',
    beforeLink: 'لا يوجد شيء على هذا العنوان. يمكنك العودة إلى ',
    homeLink: 'الصفحة الرئيسية',
    afterLink: '.',
  },
};
