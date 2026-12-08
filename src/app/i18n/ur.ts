import { Content } from './types';

export const ur: Content = {
  punct: { colon: ': ', listSep: '، ', period: '۔' },

  meta: {
    homeTitle: 'Victor Vento | سافٹ ویئر ڈیولپر',
    descriptions: {
      home: 'Victor Vento میلبورن، فلوریڈا میں سافٹ ویئر ڈیولپر ہیں جو Google Cloud پر Angular، TypeScript اور Node.js سے تیز رفتار ایپس بناتے ہیں۔ کام کا تجربہ، اوپن سورس پروجیکٹس اور مزید۔',
      experience:
        'Victor Vento کا کام کا تجربہ: Google Cloud پر سرورلیس مائیکرو سروسز، Angular SSR ایپس، Stripe ادائیگیاں اور CI/CD پائپ لائنز، WELS Systems Foundation سے فری لانس کام تک۔',
      projects:
        'Victor Vento کے پروجیکٹس: MyPetLogger، پالتو جانوروں کی صحت کی نیٹو iOS اور Android ایپ؛ Angular SSR ویب ایپس؛ 15 زبانوں کی اسٹیٹک سائٹ؛ اور C#، Java اور C++ میں ڈیسک ٹاپ ٹولز۔',
      skills:
        'Victor Vento کا ٹیک اسٹیک: Angular، TypeScript، RxJS، Node.js، Google Cloud، Swift، Kotlin، سرورلیس مائیکرو سروسز، NoSQL، SQL، Docker اور GitHub Actions۔',
      travel:
        'وہ تمام جگہیں جہاں Victor Vento جا چکے ہیں: امریکا کی 41 ریاستیں اور ڈی سی، میکسیکو، کینیڈا، وسطی امریکا اور کیریبین۔',
      links: 'Victor Vento کی پسندیدہ ویب سائٹس: ذاتی سائٹس، آن لائن کمیونٹیز، ویب ڈیولپمنٹ کے کام آنے والے ٹولز اور روزانہ کی ٹیک خبریں۔',
      contact: 'میلبورن، فلوریڈا کے سافٹ ویئر ڈیولپر Victor Vento سے رابطہ کریں: ای میل، GitHub، LinkedIn اور مزید۔ ہر ای میل پڑھی جاتی ہے۔',
      notFound: 'یہ صفحہ victorvento.net پر موجود نہیں ہے۔ پتا دوبارہ دیکھ لیں، یا ہوم پیج سے Victor Vento کی سائٹ پر باقی سب کچھ دیکھیں۔',
    },
  },

  nav: {
    home: 'ہوم',
    experience: 'تجربہ',
    projects: 'پروجیکٹس',
    skills: 'مہارتیں',
    travel: 'سفر',
    links: 'لنکس',
    contact: 'رابطہ',
  },
  navLabel: 'مرکزی',
  languagesLabel: 'زبانیں',
  moreLanguages: 'مزید زبانیں',

  home: {
    bio: [
      'میں Victor ہوں، میلبورن، فلوریڈا میں سافٹ ویئر ڈیولپر۔',
      'WELS Systems Foundation میں، میں PreK.Club بناتا ہوں: Angular فرنٹ اینڈ، اس کے پیچھے Google Cloud پر چلنے والی Node.js سروسز، اور ان دونوں کے بیچ Stripe کی ادائیگیاں۔',
      'اس کے ساتھ ساتھ میں MyPetLogger کا شریک بانی ہوں۔ یہ iPhone اور Android کے لیے پالتو جانوروں کی صحت کی ایپ ہے جس میں سب کچھ آپ کے فون ہی پر رہتا ہے۔',
      'اس سے پہلے میں فری لانس کام کرتا تھا، اور اس سے بھی پہلے کیوبا کی فون کمپنی ETECSA میں انٹرن تھا۔ کیوبا ہی میں میری پیدائش ہوئی۔',
    ],
    onThisSite: 'اس سائٹ پر',
    siteLinks: {
      experience: 'جہاں جہاں میں نے کام کیا ہے۔',
      projects: 'MyPetLogger اور میری بنائی ہوئی دوسری چیزیں۔',
      skills: 'زبانیں، فریم ورکس اور ٹولز۔',
      travel: 'جہاں جہاں میں گیا ہوں۔',
      links: 'دیکھنے لائق سائٹس۔',
      contact: 'ای میل اور پروفائلز۔',
    },
    facts: 'مختصر تعارف',
    basedIn: 'رہائش',
    location: 'میلبورن، فلوریڈا',
    availableFor: 'دستیاب برائے',
    availability: 'فل ٹائم اور فری لانس کام',
    email: 'ای میل',
    resume: 'ریزیومے',
    resumeLink: 'PDF (انگریزی میں)',
    code: 'کوڈ',
  },

  experience: {
    intro: 'تازہ ترین سب سے پہلے۔',
    present: 'تاحال',
    jobs: {
      wels: {
        role: 'سافٹ ویئر ڈیولپر',
        company: 'WELS Systems Foundation',
        city: 'میامی، فلوریڈا',
        description:
          'PreK.Club پلیٹ فارم کے لیے Google Cloud پر سرورلیس مائیکرو سروسز کا آرکیٹیکچر تیار اور ڈیپلائے کیا، اور NoSQL ڈیٹا بیس کی کارکردگی اور اسکیل ایبلٹی کو بہتر بنایا۔ سرور سائیڈ رینڈرنگ (SSR) کے ذریعے اعلیٰ کارکردگی والی Angular ایپلیکیشنز تیار کیں جنہوں نے SEO میٹرکس اور Core Web Vitals میں بہترین نتائج دیے۔ TypeScript میں Stripe API اور webhooks کے ذریعے محفوظ ادائیگی کے ورک فلو بنائے۔ GitHub Actions اور Azure Pipelines کے ساتھ خودکار CI/CD پائپ لائنز نافذ کر کے ڈیولپمنٹ کے عمل کو منظم کیا۔',
      },
      freelance: {
        role: 'فری لانس سافٹ ویئر ڈیولپر',
        company: 'فری لانس',
        city: 'میامی، فلوریڈا',
        description:
          'مختلف کلائنٹس کے لیے کسٹم فل اسٹیک حل فراہم کیے، جن میں ریسپانسو ویب ایپلیکیشنز اور کارکردگی کی بہتری پر خاص توجہ رہی۔ TypeScript، Angular اور Node.js سے اسکیل ایبل MVPs بنائے اور اضافی فعالیت کے لیے تھرڈ پارٹی APIs انٹیگریٹ کیں۔ سافٹ ویئر ڈیولپمنٹ کا پورا لائف سائیکل سنبھالا، جس میں UI/UX ڈیزائن، GCP/AWS پر کلاؤڈ ڈیپلائمنٹ، اور سافٹ ویئر آرکیٹیکچر کو کاروباری اہداف سے ہم آہنگ کرنے کے لیے تکنیکی مشاورت شامل تھی۔',
      },
      etecsa: {
        role: 'سافٹ ویئر ڈیولپر انٹرن',
        company: 'ETECSA',
        city: 'پینار دیل ریو، کیوبا',
        description:
          'Node.js اور MongoDB کی مدد سے لینڈ لائن کی مرمت کے انتظام کا ایک فل اسٹیک سسٹم بنایا، جس سے اندرونی ورک فلو نمایاں طور پر آسان ہوئے اور کسٹمر سروس کی کارکردگی بہتر ہوئی۔ عملے کی بہتر تقسیم کے لیے کسٹم آٹومیشن اسکرپٹس لکھیں جو پورے پینار دیل ریو میں نیٹ ورک مرمت کی ٹیموں کے لیے ریئل ٹائم ڈیپلائمنٹ فہرستیں تیار کرتی تھیں۔ ٹیلی کمیونیکیشن کی پرانی دیکھ بھال کے نظام کو جدید بنانے کے لیے ڈیٹا بیس کی کارکردگی اور پروسیس آٹومیشن پر توجہ دی۔',
      },
    },
  },

  projects: {
    introBefore:
      'پروڈکشن ویب سائٹس سے لے کر یونیورسٹی کے ان پروجیکٹس تک جہاں سے سب کچھ شروع ہوا۔ MyPetLogger کے علاوہ سب کچھ ',
    githubLinkText: 'GitHub',
    introAfter: ' پر اوپن سورس ہے۔',
    website: 'ویب سائٹ',
    appStore: 'App Store',
    source: 'سورس کوڈ',
    status: { live: 'لائیو', wip: 'کام جاری ہے', archived: 'آرکائیو شدہ' },
    items: {
      mypetlogger: {
        name: 'MyPetLogger',
        description:
          'iOS اور Android کے لیے پالتو جانوروں کی صحت کا ایک نجی، آف لائن فرسٹ جرنل، جسے LC&V Systems LLC نے شائع کیا ہے، جہاں میں شریک بانی اور لیڈ ڈیولپر ہوں۔ ہر پالتو جانور کے لیے ایک ٹائم لائن جس میں ویٹرنری ڈاکٹر کے پاس جانا، ویکسینیشن، دوائیں، وزن، چہل قدمی، خوراک اور دستاویزات درج ہوتی ہیں۔ سب کچھ ڈیوائس پر ہی محفوظ رہتا ہے، نہ کوئی اکاؤنٹ، نہ کوئی ٹریکنگ۔',
        highlights: [
          'نیٹو ایپس: iOS پر Swift اور SwiftUI، Android پر Kotlin اور Jetpack Compose',
          'آف لائن فرسٹ ڈیزائن: ہر ریکارڈ ڈیوائس پر رہتا ہے، نہ سائن اپ، نہ اینالیٹکس',
          'طبی ریکارڈ، دواؤں کی یاد دہانیاں، وزن کے چارٹس، GPS سے ٹریک کی گئی چہل قدمی، دیکھ بھال کے شیڈول اور دستاویزات',
          'اپریل 2026 میں App Store پر جاری ہوئی',
        ],
      },
      victorvento: {
        name: 'victorvento.net',
        description:
          'یہی سائٹ: 33 زبانوں میں ایک سادہ، تحریر پر مبنی ذاتی سائٹ۔ standalone کمپوننٹس اور signals کے ساتھ Angular 21، بلڈ کے وقت اسٹیٹک HTML میں پری رینڈر کی گئی اور Netlify سے پیش کی جاتی ہے۔',
        highlights: [
          'ہر روٹ پری رینڈر ہوتا ہے، اس لیے صفحات سادہ HTML کی طرح لوڈ ہوتے ہیں اور سرچ انجن انہیں مکمل طور پر انڈیکس کر سکتے ہیں',
          'ہر صفحے کا اپنا ٹائٹل، تفصیل، canonical URL، hreflang لنکس اور اسٹرکچرڈ ڈیٹا؛ ہر بلڈ کے بعد sitemap بنتا ہے',
          '60 لائنوں سے کم کی ایک ہی اسٹائل شیٹ، صرف سسٹم فونٹس، کوئی تھرڈ پارٹی اسکرپٹ نہیں',
        ],
      },
      devideas: {
        name: 'Developer Website Ideas',
        description:
          '240 سے زیادہ ڈیولپر پورٹ فولیوز کی ایک اوپن سورس، کمیونٹی کی مدد سے چلنے والی گیلری۔ کوئی بھی ایک لائن کی pull request سے اپنی سائٹ شامل کر سکتا ہے۔ ایپ Angular میں بنی ہے اور رفتار اور SEO کے لیے سرور سائیڈ رینڈرنگ استعمال کرتی ہے۔',
        highlights: [
          'GitHub Actions ہر pull request کی جانچ کرتے ہیں (فیلڈز کا فارمیٹ، صرف https والے URLs، ڈپلیکیٹ کی نشاندہی) اور یونٹ ٹیسٹس چلاتے ہیں',
          'standalone Angular کمپوننٹس سے بنا UI جس میں سرچ اور فلٹر کیا جا سکتا ہے',
          'سارا مواد ایک ہی Markdown فائل میں ہے، اس لیے پوری سائٹ بغیر ڈیٹا بیس کے چلتی ہے',
        ],
      },
      mypetloggerWeb: {
        name: 'MyPetLogger ویب سائٹ',
        description:
          'MyPetLogger کی مارکیٹنگ سائٹ، جو iOS اور Android کے لیے پرائیویسی کو اولیت دینے والی پالتو جانوروں کی جرنل ایپ ہے۔ کسی فریم ورک کے بغیر HTML، CSS اور JavaScript، جسے ایک کسٹم Python سائٹ جنریٹر کے ذریعے 15 زبانوں میں لوکلائز کیا گیا ہے۔',
        highlights: [
          'Python بلڈ اسکرپٹ ہر لوکیل کے لیے تمام صفحات بناتی ہے، دائیں سے بائیں لکھی جانے والی عربی سمیت',
          'بین الاقوامی SEO کے لیے ہر لوکیل کا الگ Open Graph میٹا ڈیٹا، sitemap اور robots.txt',
          'کسٹم سکیورٹی ہیڈرز اور ری ڈائریکٹس کے ساتھ Netlify پر ڈیپلائے کی گئی',
        ],
      },
      airport: {
        name: 'ہوائی اڈے کا انتظامی نظام',
        description:
          'ہوائی اڈے کے روزمرہ کاموں کے لیے ڈیسک ٹاپ ایپلیکیشن: پروازوں کا شیڈول بنانا، ٹکٹیں بیچنا، مسافروں کا انتظام اور آمدنی کی رپورٹس۔ .NET پر C# WinForms اور SQLite ڈیٹا بیس سے بنی۔',
        highlights: [
          'اِن میموری ڈیٹا لیئر کے طور پر ایک جنیرک لنکڈ لسٹ (ILista<E>) شروع سے خود بنائی',
          'ہر پرواز اور تاریخوں کی ہر مدت کے حساب سے آمدنی کی رپورٹس، فارم کے اندر ہی ویلیڈیشن کے ساتھ',
          'ورژن شدہ ریلیزز اور دستاویزی changelog کے ساتھ جاری کی گئی',
        ],
      },
      karnaugh: {
        name: 'کارنو میپ سولور',
        description:
          'بولین فنکشنز کو سادہ کرنے والا ڈیسک ٹاپ ٹول: 2، 3 یا 4 متغیرات والا کارنو میپ بھریں اور یہ مختصر ترین ایکسپریشن بتا دیتا ہے۔ Swing انٹرفیس کے ساتھ Java میں بنا۔',
        highlights: [
          'سادہ ترین ایکسپریشن کے لیے گروپنگ الگورتھم پہلے سب سے بڑے درست گروپ تلاش کرتا ہے (16، 8، 4، پھر 2 خانے)',
          'ہر میپ سائز کے لیے الگ سولور، ایک ہی انٹرایکٹو GUI کے پیچھے',
        ],
      },
      statistics: {
        name: 'شماریاتی متغیرات کیلکولیٹر',
        description:
          'کمانڈ لائن ٹول جو خام ڈیٹا سے گروپ شدہ تعدد کے جدول بناتا ہے اور مرکزی رجحان (اوسط، وسطانیہ، عادہ) اور انتشار کی پیمائشیں نکالتا ہے۔ یونیورسٹی کا C++ ٹیم پروجیکٹ۔',
        highlights: [
          'غیر مسلسل اور مسلسل دونوں طرح کے متغیرات، مطلق، اضافی اور مجموعی تعدد کے ساتھ',
          'تعدد کا جدول ہاتھ سے لکھی گئی ڈبلی لنکڈ لسٹ میں رکھا جاتا ہے',
        ],
      },
    },
    terms: { Algorithms: 'الگورتھمز', 'Data structures': 'ڈیٹا اسٹرکچرز', Statistics: 'شماریات' },
  },

  skills: {
    groups: [
      {
        category: 'فرنٹ اینڈ',
        skills: ['Angular', 'TypeScript', 'JavaScript (ES6+)', 'SSR (سرور سائیڈ رینڈرنگ)', 'RxJS', 'HTML5 / CSS3', 'SCSS / Bootstrap', 'Material Design'],
      },
      {
        category: 'موبائل',
        skills: ['Swift', 'SwiftUI', 'Kotlin', 'Jetpack Compose', 'iOS', 'Android', 'آف لائن فرسٹ ایپس'],
      },
      {
        category: 'بیک اینڈ اور کلاؤڈ',
        skills: ['Node.js', 'Google Cloud Platform (GCP)', 'سرورلیس آرکیٹیکچر', 'مائیکرو سروسز', 'RESTful APIs', 'Stripe انٹیگریشن / Webhooks'],
      },
      {
        category: 'مصنوعی ذہانت',
        skills: ['پرامپٹ انجینئرنگ', 'AI کوڈنگ اسسٹنٹس', 'LLM APIs کا انضمام', 'اسٹرکچرڈ آؤٹ پٹ اور function calling', 'AI ایجنٹس اور MCP', 'LLM کی جانچ (evals)', 'Google Vertex AI / Gemini', 'AI کی مدد سے لوکلائزیشن'],
      },
      {
        category: 'ڈیٹا بیس اور DevOps',
        skills: ['NoSQL (MongoDB / Firestore)', 'SQL', 'GitHub Actions', 'Azure Pipelines', 'Git / GitHub', 'YAML', 'Docker', 'Linux'],
      },
      {
        category: 'سافٹ ویئر انجینئرنگ',
        skills: ['SEO آپٹیمائزیشن', 'Core Web Vitals', 'CI/CD ورک فلوز', 'Agile / Scrum', 'یونٹ ٹیسٹنگ', 'مسائل کا حل'],
      },
    ],
  },

  travel: {
    intro: 'وہ جگہیں جہاں میں جا چکا ہوں۔ پیدائش کیوبا میں ہوئی، اب میلبورن، فلوریڈا میں رہتا ہوں۔',
    summary: (n) =>
      `اب تک: ${n.countries} ${n.countries === 1 ? 'ملک' : 'ممالک'}، امریکا کی 50 ریاستوں میں سے ${n.usStates} اور ڈی سی، میکسیکو کی 32 ریاستوں میں سے ${n.mxStates}، اور کینیڈا کے 13 صوبوں اور علاقوں میں سے ${n.caProvinces}۔`,
    unitedStates: 'ریاستہائے متحدہ امریکا',
    mexico: 'میکسیکو',
    canada: 'کینیڈا',
    caribbean: 'کیریبین اور وسطی امریکا',
    withCities: (region, cities) => `${region} (${cities})`,
    places: {
      // US states
      Texas: 'ٹیکساس',
      Florida: 'فلوریڈا',
      Georgia: 'جارجیا',
      Maryland: 'میری لینڈ',
      Virginia: 'ورجینیا',
      'West Virginia': 'مغربی ورجینیا',
      Pennsylvania: 'پنسلوانیا',
      'North Carolina': 'شمالی کیرولائنا',
      'New Jersey': 'نیو جرسی',
      Delaware: 'ڈیلاویئر',
      'New York': 'نیو یارک',
      Connecticut: 'کنیکٹیکٹ',
      'South Carolina': 'جنوبی کیرولائنا',
      Alabama: 'الاباما',
      Mississippi: 'مسیسپی',
      Louisiana: 'لوزیانا',
      Oklahoma: 'اوکلاہوما',
      Tennessee: 'ٹینیسی',
      Kentucky: 'کینٹکی',
      Massachusetts: 'میساچوسٹس',
      'New Hampshire': 'نیو ہیمپشائر',
      Maine: 'مین',
      'Rhode Island': 'روڈ آئلینڈ',
      Vermont: 'ورمونٹ',
      Minnesota: 'مینیسوٹا',
      Wisconsin: 'وسکونسن',
      Indiana: 'انڈیانا',
      Illinois: 'الینوائے',
      Missouri: 'میزوری',
      Kansas: 'کنساس',
      Colorado: 'کولوراڈو',
      'New Mexico': 'نیو میکسیکو',
      Arkansas: 'آرکنساس',
      Nevada: 'نیواڈا',
      Arizona: 'ایریزونا',
      California: 'کیلیفورنیا',
      Oregon: 'اوریگون',
      Washington: 'واشنگٹن',
      Idaho: 'آئیڈاہو',
      Montana: 'مونٹانا',
      Utah: 'یوٹاہ',
      'District of Columbia': 'واشنگٹن ڈی سی',
      // Canada
      Ontario: 'اونٹاریو',
      // Mexico
      'Quintana Roo': 'کینتانا رو',
      'Cancún': 'کانکون',
      Chiapas: 'چیاپاس',
      Tapachula: 'تاپاچولا',
      Oaxaca: 'اوخاکا',
      'Ciudad de México': 'میکسیکو سٹی',
      'Mexico City': 'میکسیکو سٹی',
      'Nuevo León': 'نوئیوو لیون',
      Monterrey: 'مونٹیرے',
      Tamaulipas: 'تاماولیپاس',
      Reynosa: 'رینوسا',
    },
  },

  links: {
    intro: 'انٹرنیٹ کے کچھ گوشے جو دیکھنے لائق ہیں۔',
    items: {
      'https://dimden.dev/': 'وہ ذاتی سائٹ جس سے اس سائٹ کے ایک پچھلے ورژن کو تحریک ملی۔',
      'https://neocities.org/': 'ذاتی ویب کے لیے مفت ہوسٹنگ، جو پرانے انٹرنیٹ کو زندہ رکھے ہوئے ہے۔',
      'https://32bit.cafe/': 'ذاتی ویب سائٹس کے شوقین افراد کی ایک کمیونٹی۔',
      'https://angular.dev/': 'وہ فریم ورک جس سے یہ سائٹ بنی ہے۔',
      'https://news.ycombinator.com/': 'روزانہ کی ٹیک خبروں کے لیے میرا ٹھکانہ۔',
    },
  },

  contact: {
    beforeEmail: 'کوئی سوال ہے، کوئی موقع ہے، یا بس سلام کہنا چاہتے ہیں؟ مجھے ',
    afterEmail: ' پر ای میل کریں۔ میں ہر ای میل پڑھتا ہوں۔',
    elsewhere: 'دیگر جگہوں پر',
    resumeHeading: 'ریزیومے',
    resumeLink: 'میرا ریزیومے ڈاؤن لوڈ کریں (PDF، انگریزی میں)',
  },

  notFound: {
    title: 'صفحہ نہیں ملا',
    beforeLink: 'اس پتے پر کچھ نہیں ہے۔ ',
    homeLink: 'ہوم پیج',
    afterLink: ' پر جا کر دیکھیں۔',
  },
};
