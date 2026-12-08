import { Content } from './types';

/** Numbers in Persian digits. Persian nouns stay singular after a number, so no plural forms are needed. */
const num = (n: number): string => n.toLocaleString('fa-IR');

export const fa: Content = {
  punct: { colon: ': ', listSep: '، ', period: '.' },

  meta: {
    homeTitle: 'Victor Vento | توسعه‌دهندهٔ نرم‌افزار',
    descriptions: {
      home: 'Victor Vento توسعه‌دهندهٔ نرم‌افزار در ملبورن فلوریدا است و اپلیکیشن‌های سریع با Angular، TypeScript و Node.js روی Google Cloud می‌سازد. سوابق کاری، پروژه‌های متن‌باز و بیشتر.',
      experience:
        'سوابق کاری Victor Vento: میکروسرویس‌های serverless روی Google Cloud، اپلیکیشن‌های Angular با SSR، پرداخت با Stripe و پایپ‌لاین‌های CI/CD، از WELS Systems Foundation تا کار فریلنس.',
      projects:
        'پروژه‌های Victor Vento: اپلیکیشن نیتیو MyPetLogger برای سلامت حیوانات خانگی روی iOS و Android، وب‌اپلیکیشن‌های Angular با SSR، یک سایت ایستا به ۱۵ زبان و ابزارهای دسکتاپ با C#‎، Java و C++‎.',
      skills:
        'مهارت‌های فنی Victor Vento: Angular، TypeScript، RxJS، Node.js، Google Cloud، Swift، Kotlin، میکروسرویس‌های serverless، NoSQL، SQL، Docker و GitHub Actions.',
      links: 'Victor Vento بیرون از کار: پروازهایش در Flightradar24، بازی‌های کامپیوتری در Steam، تروفی‌های PlayStation در PSNProfiles و فیلم‌ها در IMDb.',
      contact:
        'راه‌های تماس با Victor Vento، توسعه‌دهندهٔ نرم‌افزار در ملبورن فلوریدا: ایمیل، GitHub، LinkedIn و بیشتر.',
      notFound: 'این صفحه در victorvento.net وجود ندارد.',
    },
  },

  nav: {
    home: 'خانه',
    experience: 'سوابق کاری',
    projects: 'پروژه‌ها',
    skills: 'مهارت‌ها',
    links: 'پیوندها',
    contact: 'تماس',
  },
  navLabel: 'منوی اصلی',
  languagesLabel: 'زبان‌ها',
  moreLanguages: 'زبان‌های دیگر',

  home: {
    bio: [
      'من Victor هستم، توسعه‌دهندهٔ نرم‌افزار در ملبورن فلوریدا.',
      'در WELS Systems Foundation، PreK.Club را می‌سازم: فرانت‌اند Angular آن، سرویس‌های Node.js پشتش روی Google Cloud و پرداخت‌های Stripe میان این دو.',
      'در کنار آن، یکی از بنیان‌گذاران MyPetLogger هستم؛ اپلیکیشنی برای سلامت حیوانات خانگی روی iPhone و Android که همه‌چیز را روی گوشی خودتان نگه می‌دارد.',
      'پیش از آن فریلنسر بودم، و قبل‌تر کارآموز ETECSA، شرکت مخابرات کوبا، کشوری که در آن به دنیا آمده‌ام.',
    ],
    onThisSite: 'در این سایت',
    siteLinks: {
      experience: 'جاهایی که کار کرده‌ام.',
      projects: 'MyPetLogger و چیزهای دیگری که ساخته‌ام.',
      skills: 'زبان‌ها، فریم‌ورک‌ها و ابزارها.',
      links: 'پروازها، بازی‌ها و فیلم‌هایم.',
      contact: 'ایمیل و پروفایل‌ها.',
    },
    facts: 'به طور خلاصه',
    basedIn: 'محل زندگی',
    location: 'ملبورن، فلوریدا',
    availableFor: 'آمادهٔ همکاری',
    availability: 'تمام‌وقت و فریلنس',
    email: 'ایمیل',
    resume: 'رزومه',
    resumeLink: 'PDF (به انگلیسی)',
    code: 'کد',
  },

  experience: {
    intro: 'از جدیدترین به قدیمی‌ترین.',
    present: 'اکنون',
    jobs: {
      wels: {
        role: 'توسعه‌دهندهٔ نرم‌افزار',
        company: 'WELS Systems Foundation',
        city: 'میامی، فلوریدا',
        description:
          'طراحی و استقرار میکروسرویس‌های serverless روی Google Cloud برای پلتفرم PreK.Club، همراه با بهینه‌سازی کارایی و مقیاس‌پذیری پایگاه دادهٔ NoSQL. توسعهٔ اپلیکیشن‌های پرسرعت Angular با رندر سمت سرور (SSR) برای دستیابی به نتایج عالی در شاخص‌های SEO و Core Web Vitals. پیاده‌سازی فرایندهای پرداخت امن با Stripe API و وب‌هوک‌ها در TypeScript. بهبود چرخهٔ توسعه با راه‌اندازی پایپ‌لاین‌های خودکار CI/CD با GitHub Actions و Azure Pipelines.',
      },
      freelance: {
        role: 'توسعه‌دهندهٔ نرم‌افزار فریلنس',
        company: 'فریلنس',
        city: 'میامی، فلوریدا',
        description:
          'ارائهٔ راهکارهای فول‌استک سفارشی برای مشتریان گوناگون، با تمرکز بر وب‌اپلیکیشن‌های واکنش‌گرا و بهینه‌سازی کارایی. استفاده از TypeScript، Angular و Node.js برای ساخت MVPهای مقیاس‌پذیر و یکپارچه‌سازی APIهای شخص ثالث برای افزودن قابلیت‌ها. مدیریت کامل چرخهٔ عمر توسعهٔ نرم‌افزار، از جمله طراحی UI/UX، استقرار ابری روی GCP/AWS و مشاورهٔ فنی برای همسو کردن معماری نرم‌افزار با اهداف کسب‌وکار.',
      },
      etecsa: {
        role: 'کارآموز توسعهٔ نرم‌افزار',
        company: 'ETECSA',
        city: 'پینار دل ریو، کوبا',
        description:
          'توسعهٔ یک سامانهٔ فول‌استک برای مدیریت تعمیر خطوط تلفن ثابت با Node.js و MongoDB که گردش کار داخلی را به‌طور چشمگیری ساده‌تر کرد و کارایی خدمات مشتریان را بهبود داد. نوشتن اسکریپت‌های اتوماسیون سفارشی برای بهینه‌سازی تخصیص نیروی کار، که فهرست‌های اعزام را به‌صورت بی‌درنگ برای تیم‌های تعمیر شبکه در سراسر پینار دل ریو تولید می‌کردند. تمرکز بر کارایی پایگاه داده و خودکارسازی فرایندها برای نوسازی عملیات قدیمی نگهداری مخابرات.',
      },
    },
  },

  projects: {
    introBefore:
      'از وب‌سایت‌هایی که واقعاً در حال استفاده‌اند تا پروژه‌های دانشگاهی‌ای که همه‌چیز از آن‌ها شروع شد. همه‌چیز جز MyPetLogger به‌صورت متن‌باز روی ',
    githubLinkText: 'GitHub',
    introAfter: ' است.',
    website: 'وب‌سایت',
    appStore: 'App Store',
    source: 'کد منبع',
    status: { live: 'فعال', wip: 'در حال توسعه', archived: 'بایگانی‌شده' },
    items: {
      mypetlogger: {
        name: 'MyPetLogger',
        description:
          'دفترچهٔ سلامت خصوصی و آفلاین‌محور (offline-first) برای حیوانات خانگی روی iOS و Android، منتشرشده توسط LC&V Systems LLC که هم‌بنیان‌گذار و توسعه‌دهندهٔ اصلی آن هستم. برای هر حیوان یک خط زمانی با مراجعه به دامپزشک، واکسن‌ها، داروها، وزن، پیاده‌روی‌ها، تغذیه و مدارک، که همه روی خود دستگاه ذخیره می‌شوند، بدون حساب کاربری و بدون ردیابی.',
        highlights: [
          'اپلیکیشن‌های نیتیو: Swift و SwiftUI در iOS، و Kotlin و Jetpack Compose در Android',
          'طراحی آفلاین‌محور: همهٔ داده‌ها روی دستگاه می‌ماند، بدون ثبت‌نام و بدون ابزارهای آنالیتیکس',
          'شامل سوابق پزشکی، یادآور دارو، نمودار وزن، پیاده‌روی‌های ثبت‌شده با GPS، برنامه‌های مراقبت و مدارک',
          'انتشار در App Store در آوریل ۲۰۲۶',
        ],
      },
      victorvento: {
        name: 'victorvento.net',
        description:
          'همین سایت: یک سایت شخصی ساده و متن‌محور به ۳۳ زبان. ساخته‌شده با Angular 21، کامپوننت‌های standalone و signalها، که هنگام build به HTML ایستا پیش‌رندر (prerender) و از Netlify ارائه می‌شود.',
        highlights: [
          'همهٔ مسیرها پیش‌رندر می‌شوند، پس صفحه‌ها به‌صورت HTML ساده بارگذاری می‌شوند و موتورهای جست‌وجو می‌توانند کاملاً ایندکسشان کنند',
          'عنوان، توضیحات، URL کانونیکال، پیوندهای hreflang و داده‌های ساختاریافته برای هر صفحه؛ نقشهٔ سایت پس از هر build ساخته می‌شود',
          'یک فایل CSS کمتر از ۶۰ خط، فقط فونت‌های سیستمی، بدون هیچ اسکریپت شخص ثالث',
        ],
      },
      devideas: {
        name: 'Developer Website Ideas',
        description:
          'گالری متن‌باز و جامعه‌محوری از بیش از ۲۴۰ سایت نمونه‌کار توسعه‌دهندگان. هر کسی می‌تواند با یک pull request یک‌خطی سایتش را اضافه کند؛ اپلیکیشن با Angular و رندر سمت سرور ساخته شده تا سریع و سئوپسند باشد.',
        highlights: [
          'GitHub Actions هر pull request را بررسی می‌کند (قالب فیلدها، فقط URLهای https، تشخیص موارد تکراری) و تست‌های واحد را اجرا می‌کند',
          'رابط کاربری با جست‌وجو و فیلتر، ساخته‌شده با کامپوننت‌های standalone در Angular',
          'همهٔ محتوا در یک فایل Markdown است، پس کل سایت بدون پایگاه داده کار می‌کند',
        ],
      },
      mypetloggerWeb: {
        name: 'وب‌سایت MyPetLogger',
        description:
          'سایت معرفی MyPetLogger، اپلیکیشن دفترچهٔ حیوانات خانگی با اولویت حریم خصوصی برای iOS و Android. نوشته‌شده با HTML، CSS و JavaScript بدون فریم‌ورک، و بومی‌سازی‌شده به ۱۵ زبان با یک سایت‌ساز اختصاصی به زبان Python.',
        highlights: [
          'اسکریپت build با Python همهٔ صفحه‌ها را برای هر زبان تولید می‌کند، از جمله عربی راست‌به‌چپ',
          'متادیتای Open Graph، نقشهٔ سایت و robots.txt جداگانه برای هر زبان، برای سئوی بین‌المللی',
          'استقرار روی Netlify با هدرهای امنیتی و ریدایرکت‌های سفارشی',
        ],
      },
      airport: {
        name: 'سامانهٔ مدیریت فرودگاه',
        description:
          'اپلیکیشن دسکتاپ برای عملیات روزانهٔ فرودگاه: زمان‌بندی پروازها، فروش بلیت، مدیریت مسافران و گزارش درآمد. ساخته‌شده با C#‎ WinForms روی ‎.NET و پایگاه دادهٔ SQLite.',
        highlights: [
          'پیاده‌سازی یک لیست پیوندی جنریک (ILista<E>) از صفر به‌عنوان لایهٔ داده در حافظه',
          'گزارش درآمد به تفکیک پرواز و بازهٔ زمانی، با اعتبارسنجی ورودی‌ها درون فرم',
          'انتشار در نسخه‌های شماره‌دار همراه با تغییرنامهٔ مستند',
        ],
      },
      karnaugh: {
        name: 'حل‌کنندهٔ جدول کارنو',
        description:
          'ابزار دسکتاپی برای ساده‌سازی توابع بولی: جدول کارنو دو، سه یا چهار متغیره را پر کنید تا عبارت ساده‌شده را تحویل بگیرید. با Java و رابط Swing.',
        highlights: [
          'الگوریتم گروه‌بندی اول بزرگ‌ترین گروه‌های معتبر را پیدا می‌کند (۱۶، ۸، ۴ و سپس ۲ خانه) تا ساده‌ترین عبارت به دست آید',
          'حل‌کنندهٔ جداگانه برای هر اندازهٔ جدول، پشت یک رابط گرافیکی تعاملی واحد',
        ],
      },
      statistics: {
        name: 'ماشین‌حساب متغیرهای آماری',
        description:
          'ابزار خط فرمانی که داده‌های خام را به جدول‌های فراوانی گروه‌بندی‌شده تبدیل می‌کند و شاخص‌های گرایش مرکزی (میانگین، میانه، مد) و پراکندگی را محاسبه می‌کند. پروژهٔ گروهی دانشگاهی با C++‎.',
        highlights: [
          'پشتیبانی از متغیرهای گسسته و پیوسته، با فراوانی مطلق، نسبی و تجمعی',
          'نگهداری جدول فراوانی در یک لیست پیوندی دوطرفه که از صفر نوشته شده است',
        ],
      },
    },
    terms: { Algorithms: 'الگوریتم‌ها', 'Data structures': 'ساختمان داده‌ها', Statistics: 'آمار' },
  },

  skills: {
    groups: [
      {
        category: 'فرانت‌اند',
        skills: ['Angular', 'TypeScript', 'JavaScript (ES6+)', 'SSR (رندر سمت سرور)', 'RxJS', 'HTML5 / CSS3', 'SCSS / Bootstrap', 'Material Design'],
      },
      {
        category: 'موبایل',
        skills: ['Swift', 'SwiftUI', 'Kotlin', 'Jetpack Compose', 'iOS', 'Android', 'اپلیکیشن‌های آفلاین‌محور'],
      },
      {
        category: 'بک‌اند و ابر',
        skills: ['Node.js', 'Google Cloud Platform (GCP)', 'معماری serverless', 'میکروسرویس‌ها', 'APIهای RESTful', 'یکپارچه‌سازی Stripe / وب‌هوک‌ها'],
      },
      {
        category: 'هوش مصنوعی',
        skills: ['مهندسی پرامپت', 'دستیارهای کدنویسی هوش مصنوعی', 'یکپارچه‌سازی APIهای LLM', 'خروجی ساخت‌یافته و function calling', 'ایجنت‌های هوش مصنوعی و MCP', 'ارزیابی LLMها', 'Google Vertex AI / Gemini', 'بومی‌سازی با کمک هوش مصنوعی'],
      },
      {
        category: 'پایگاه داده و DevOps',
        skills: ['NoSQL (MongoDB / Firestore)', 'SQL', 'GitHub Actions', 'Azure Pipelines', 'Git / GitHub', 'YAML', 'Docker', 'Linux'],
      },
      {
        category: 'مهندسی نرم‌افزار',
        skills: ['بهینه‌سازی برای موتورهای جست‌وجو (SEO)', 'Core Web Vitals', 'گردش کار CI/CD', 'Agile / Scrum', 'تست واحد', 'حل مسئله'],
      },
    ],
  },

  links: {
    intro: 'جاهایی که بیرون از کار می‌توانید مرا پیدا کنید.',
    items: {
      'https://my.flightradar24.com/victorvento': 'همهٔ پروازهایم، ثبت‌شده روی نقشه.',
      'https://steamcommunity.com/id/victorvento/': 'بازی‌های کامپیوتری‌ای که در Steam بازی می‌کنم.',
      'https://psnprofiles.com/victorvento': 'بازی‌ها و تروفی‌های PlayStation من.',
      'https://www.imdb.com/user/p.mwhtjf36uta2lxbdggx6yiv7a4/': 'فیلم‌ها و سریال‌هایی که دیده‌ام.',
    },
  },
  contact: {
    beforeEmail: 'سؤالی دارید، پیشنهاد همکاری دارید یا فقط می‌خواهید سلامی بکنید؟ به این نشانی ایمیل بزنید: ',
    afterEmail: '. همهٔ ایمیل‌ها را می‌خوانم.',
    elsewhere: 'جاهای دیگر',
    resumeHeading: 'رزومه',
    resumeLink: 'دانلود رزومهٔ من (PDF، به انگلیسی)',
  },

  notFound: {
    title: 'صفحه پیدا نشد',
    beforeLink: 'در این نشانی چیزی نیست. به ',
    homeLink: 'صفحهٔ اصلی',
    afterLink: ' بروید.',
  },
};
