import { Content } from './types';

/** "N countries": Hebrew uses special forms for one and two. */
const countries = (n: number): string => (n === 1 ? 'מדינה אחת' : n === 2 ? 'שתי מדינות' : `${n} מדינות`);

export const he: Content = {
  punct: { colon: ': ', listSep: ', ', period: '.' },

  meta: {
    homeTitle: 'Victor Vento | מפתח תוכנה',
    descriptions: {
      home: 'Victor Vento הוא מפתח תוכנה ממלבורן, פלורידה, שבונה אפליקציות מהירות ב־Angular, ב־TypeScript וב־Node.js על Google Cloud. ניסיון תעסוקתי, פרויקטים בקוד פתוח ועוד.',
      experience:
        'הניסיון התעסוקתי של Victor Vento: מיקרו־שירותים מסוג serverless ב־Google Cloud, אפליקציות Angular עם SSR, תשלומי Stripe ו־CI/CD, מ־WELS Systems Foundation ועד עבודה כפרילנסר.',
      projects:
        'הפרויקטים של Victor Vento: ‏MyPetLogger, אפליקציית נייטיב לבריאות חיות מחמד ל־iOS ול־Android; אפליקציות ווב ב־Angular עם SSR; אתר סטטי ב־15 שפות; וכלים שולחניים ב־C#‎, ב־Java וב־C++‎.',
      skills:
        'הסטאק של Victor Vento: ‏Angular, TypeScript, RxJS, Node.js, Google Cloud, Swift, Kotlin, מיקרו־שירותים מסוג serverless, ‏NoSQL, SQL, Docker ו־GitHub Actions.',
      travel:
        'כל המקומות ש־Victor Vento ביקר בהם: 41 מדינות בארה״ב ועוד וושינגטון די. סי., מקסיקו, קנדה, מרכז אמריקה והקריביים.',
      links: 'אתרים ש־Victor Vento ממליץ עליהם: אתרים אישיים, קהילות וכלים ששווה להכיר.',
      contact: 'צרו קשר עם Victor Vento, מפתח תוכנה ממלבורן, פלורידה: אימייל, GitHub, LinkedIn ועוד.',
      notFound: 'הדף הזה לא קיים ב־victorvento.net.',
    },
  },

  nav: {
    home: 'בית',
    experience: 'ניסיון',
    projects: 'פרויקטים',
    skills: 'כישורים',
    travel: 'טיולים',
    links: 'קישורים',
    contact: 'יצירת קשר',
  },
  navLabel: 'ראשי',
  languagesLabel: 'שפות',
  moreLanguages: 'שפות נוספות',

  home: {
    bio: [
      'אני Victor, מפתח תוכנה ממלבורן שבפלורידה.',
      'ב־WELS Systems Foundation אני בונה את PreK.Club: את הפרונטאנד ב־Angular, את שירותי ה־Node.js שמאחוריו ב־Google Cloud ואת תשלומי ה־Stripe שביניהם.',
      'במקביל, אני אחד המייסדים של MyPetLogger, אפליקציה לבריאות חיות מחמד ל־iPhone ול־Android ששומרת הכול בטלפון שלך.',
      'לפני כן עבדתי כפרילנסר, ועוד קודם הייתי מתמחה ב־ETECSA, חברת הטלפונים של קובה, הארץ שבה נולדתי.',
    ],
    onThisSite: 'באתר',
    siteLinks: {
      experience: 'איפה עבדתי.',
      projects: 'MyPetLogger ודברים נוספים שבניתי.',
      skills: 'שפות, פריימוורקים וכלים.',
      travel: 'מקומות שביקרתי בהם.',
      links: 'אתרים ששווה לבקר בהם.',
      contact: 'אימייל ופרופילים.',
    },
    facts: 'בקצרה',
    basedIn: 'מיקום',
    location: 'מלבורן, פלורידה',
    availableFor: 'זמינות',
    availability: 'משרה מלאה ופרילנס',
    email: 'אימייל',
    resume: 'קורות חיים',
    resumeLink: 'PDF (באנגלית)',
    code: 'קוד',
  },

  experience: {
    intro: 'מהחדש לישן.',
    present: 'היום',
    jobs: {
      wels: {
        role: 'מפתח תוכנה',
        company: 'WELS Systems Foundation',
        city: 'מיאמי, פלורידה',
        description:
          'תכננתי ופרסתי מיקרו־שירותים מסוג serverless ב־Google Cloud עבור פלטפורמת PreK.Club, ושיפרתי את הביצועים ואת יכולת ההרחבה של מסד הנתונים NoSQL. פיתחתי אפליקציות Angular בעלות ביצועים גבוהים עם רינדור בצד השרת (SSR), שהשיגו תוצאות מצוינות במדדי SEO וב־Core Web Vitals. בניתי תהליכי תשלום מאובטחים באמצעות Stripe API ו־webhooks ב־TypeScript. ייעלתי את מחזור הפיתוח באמצעות הטמעת פייפליינים אוטומטיים של CI/CD עם GitHub Actions ו־Azure Pipelines.',
      },
      freelance: {
        role: 'מפתח תוכנה עצמאי',
        company: 'פרילנס',
        city: 'מיאמי, פלורידה',
        description:
          'סיפקתי פתרונות Full Stack מותאמים אישית ללקוחות מגוונים, עם דגש על אפליקציות ווב רספונסיביות ועל אופטימיזציה של ביצועים. השתמשתי ב־TypeScript, ב־Angular וב־Node.js כדי לבנות מוצרי MVP סקיילביליים, ושילבתי ממשקי API של צד שלישי להרחבת הפונקציונליות. ניהלתי את מחזור החיים המלא של פיתוח התוכנה, כולל עיצוב UI/UX, פריסה בענן ב־GCP/AWS וייעוץ טכני להתאמת ארכיטקטורת התוכנה ליעדים העסקיים.',
      },
      etecsa: {
        role: 'מתמחה בפיתוח תוכנה',
        company: 'ETECSA',
        city: 'פינאר דל ריו, קובה',
        description:
          'פיתחתי מערכת Full Stack לניהול תיקוני קווי טלפון נייחים ב־Node.js וב־MongoDB, שייעלה משמעותית את תהליכי העבודה הפנימיים ושיפרה את יעילות שירות הלקוחות. כתבתי סקריפטים ייעודיים לאוטומציה כדי לייעל את הקצאת כוח האדם, שהפיקו בזמן אמת רשימות שיבוץ לצוותי תיקון הרשת ברחבי פינאר דל ריו. התמקדתי בביצועי מסדי נתונים ובאוטומציה של תהליכים כדי לחדש את תהליכי התחזוקה הישנים בתחום התקשורת.',
      },
    },
  },

  projects: {
    introBefore:
      'מאתרים שרצים בפרודקשן ועד פרויקטי האוניברסיטה שבהם הכול התחיל. כל הפרויקטים מלבד MyPetLogger הם קוד פתוח ב־',
    githubLinkText: 'GitHub',
    introAfter: '.',
    website: 'אתר',
    appStore: 'App Store',
    source: 'קוד מקור',
    status: { live: 'באוויר', wip: 'בעבודה', archived: 'בארכיון' },
    items: {
      mypetlogger: {
        name: 'MyPetLogger',
        description:
          'יומן בריאות פרטי לחיות מחמד ל־iOS ול־Android שעובד קודם כול אופליין (offline-first). האפליקציה יוצאת לאור על ידי LC&V Systems LLC, שבה אני שותף־מייסד ומפתח ראשי. ציר זמן אחד לכל חיה: ביקורים אצל הווטרינר, חיסונים, תרופות, משקל, טיולים, האכלה ומסמכים, והכול נשמר במכשיר, בלי חשבונות ובלי מעקב.',
        highlights: [
          'אפליקציות נייטיב: Swift ו־SwiftUI ב־iOS, ו־Kotlin ו־Jetpack Compose ב־Android',
          'עיצוב offline-first: כל רשומה נשמרת במכשיר, בלי הרשמה ובלי אנליטיקס',
          'כוללת רשומות רפואיות, תזכורות לתרופות, גרפים של משקל, טיולים עם מעקב GPS, לוחות זמנים לטיפול ומסמכים',
          'יצאה ב־App Store באפריל 2026',
        ],
      },
      victorvento: {
        name: 'victorvento.net',
        description:
          'האתר הזה: אתר אישי פשוט, טקסט לפני הכול, ב־33 שפות. Angular 21 עם standalone components ו־signals, עם prerendering ל־HTML סטטי בזמן ה־build, ומוגש מ־Netlify.',
        highlights: [
          'כל נתיב עובר prerendering, כך שהדפים נטענים כ־HTML פשוט ומנועי חיפוש יכולים לאנדקס אותם במלואם',
          'כותרת, תיאור, כתובת canonical, קישורי hreflang ונתונים מובנים לכל דף; sitemap נוצר אחרי כל build',
          'גיליון סגנונות אחד של פחות מ־60 שורות, גופני מערכת בלבד, בלי סקריפטים של צד שלישי',
        ],
      },
      devideas: {
        name: 'Developer Website Ideas',
        description:
          'גלריה בקוד פתוח, שמנוהלת בידי הקהילה, של יותר מ־240 אתרי פורטפוליו של מפתחים. כל אחד יכול להוסיף את האתר שלו ב־pull request של שורה אחת; האפליקציה כתובה ב־Angular עם רינדור בצד השרת, לטובת מהירות ו־SEO.',
        highlights: [
          'GitHub Actions בודקים כל pull request (פורמט השדות, כתובות https בלבד, זיהוי כפילויות) ומריצים את בדיקות היחידה',
          'ממשק עם חיפוש וסינון, בנוי מקומפוננטות standalone של Angular',
          'כל התוכן נמצא בקובץ Markdown אחד, כך שהאתר כולו עובד בלי מסד נתונים',
        ],
      },
      mypetloggerWeb: {
        name: 'האתר של MyPetLogger',
        description:
          'אתר השיווק של MyPetLogger, אפליקציית יומן לחיות מחמד ל־iOS ול־Android ששמה את הפרטיות במקום הראשון. HTML, CSS ו־JavaScript בלי פריימוורק, מתורגם ל־15 שפות באמצעות מחולל אתרים ייעודי שכתוב ב־Python.',
        highlights: [
          'סקריפט build ב־Python מייצר כל דף בכל שפה, כולל ערבית מימין לשמאל',
          'מטא־דאטה של Open Graph, ‏sitemap ו־robots.txt לכל שפה, ל־SEO בינלאומי',
          'פרוס ב־Netlify עם כותרות אבטחה והפניות מותאמות',
        ],
      },
      airport: {
        name: 'מערכת לניהול נמל תעופה',
        description:
          'אפליקציה שולחנית לתפעול היומיומי של נמל תעופה: תזמון טיסות, מכירת כרטיסים, ניהול נוסעים ודוחות הכנסות. נבנתה ב־C#‎ WinForms על ‎.NET עם מסד נתונים SQLite.',
        highlights: [
          'מימשתי מאפס רשימה מקושרת גנרית (ILista<E>) ששימשה כשכבת הנתונים בזיכרון',
          'דוחות הכנסות לפי טיסה ולפי טווח תאריכים, עם אימות קלט בתוך הטפסים',
          'שוחררה בגרסאות ממוספרות עם changelog מתועד',
        ],
      },
      karnaugh: {
        name: 'פותר מפות קרנו',
        description:
          'כלי שולחני לפישוט פונקציות בוליאניות: ממלאים מפת קרנו של 2, 3 או 4 משתנים ומקבלים את הביטוי המצומצם. Java עם ממשק Swing.',
        highlights: [
          'אלגוריתם הקיבוץ מחפש קודם את הקבוצות התקפות הגדולות ביותר (16, 8, 4 ואז 2 תאים) כדי להגיע לביטוי הפשוט ביותר',
          'פותר נפרד לכל גודל מפה, מאחורי ממשק גרפי אינטראקטיבי אחד',
        ],
      },
      statistics: {
        name: 'מחשבון משתנים סטטיסטיים',
        description:
          'כלי שורת פקודה שהופך נתונים גולמיים לטבלאות שכיחויות מקובצות ומחשב מדדי מרכז (ממוצע, חציון, שכיח) ומדדי פיזור. פרויקט צוות באוניברסיטה ב־C++‎.',
        highlights: [
          'תומך במשתנים בדידים ורציפים, עם שכיחויות מוחלטות, יחסיות ומצטברות',
          'טבלת השכיחויות נשמרת ברשימה מקושרת דו־כיוונית שנכתבה ידנית',
        ],
      },
    },
    terms: { Algorithms: 'אלגוריתמים', 'Data structures': 'מבני נתונים', Statistics: 'סטטיסטיקה' },
  },

  skills: {
    groups: [
      {
        category: 'פרונטאנד',
        skills: ['Angular', 'TypeScript', 'JavaScript (ES6+)', 'SSR (רינדור בצד השרת)', 'RxJS', 'HTML5 / CSS3', 'SCSS / Bootstrap', 'Material Design'],
      },
      {
        category: 'מובייל',
        skills: ['Swift', 'SwiftUI', 'Kotlin', 'Jetpack Compose', 'iOS', 'Android', 'אפליקציות offline-first'],
      },
      {
        category: 'בקאנד וענן',
        skills: ['Node.js', 'Google Cloud Platform (GCP)', 'ארכיטקטורת serverless', 'מיקרו־שירותים', 'ממשקי RESTful API', 'אינטגרציה עם Stripe / Webhooks'],
      },
      {
        category: 'בינה מלאכותית',
        skills: ['הנדסת פרומפטים', 'עוזרי קוד מבוססי AI', 'אינטגרציה עם ממשקי API של LLM', 'פלט מובנה ו־function calling', 'סוכני AI ו־MCP', 'הערכת מודלי LLM', 'Google Vertex AI / Gemini', 'לוקליזציה בעזרת AI'],
      },
      {
        category: 'מסדי נתונים ו־DevOps',
        skills: ['NoSQL (MongoDB / Firestore)', 'SQL', 'GitHub Actions', 'Azure Pipelines', 'Git / GitHub', 'YAML', 'Docker', 'Linux'],
      },
      {
        category: 'הנדסת תוכנה',
        skills: ['קידום אתרים (SEO)', 'Core Web Vitals', 'תהליכי CI/CD', 'Agile / Scrum', 'בדיקות יחידה', 'פתרון בעיות'],
      },
    ],
  },

  travel: {
    intro: 'מקומות שביקרתי בהם. נולדתי בקובה, ואני גר במלבורן שבפלורידה.',
    summary: (n) =>
      `עד עכשיו: ${countries(n.countries)}, ${n.usStates} מתוך 50 המדינות של ארה״ב ועוד וושינגטון די. סי., ${n.mxStates} מתוך 32 המדינות של מקסיקו ו־${n.caProvinces} מתוך 13 הפרובינציות והטריטוריות של קנדה.`,
    unitedStates: 'ארצות הברית',
    mexico: 'מקסיקו',
    canada: 'קנדה',
    caribbean: 'הקריביים ומרכז אמריקה',
    withCities: (region, cities) => `${region} (${cities})`,
    places: {
      // מדינות ארצות הברית
      Texas: 'טקסס',
      Florida: 'פלורידה',
      Georgia: 'ג׳ורג׳יה',
      Maryland: 'מרילנד',
      Virginia: 'וירג׳יניה',
      'West Virginia': 'וירג׳יניה המערבית',
      Pennsylvania: 'פנסילבניה',
      'North Carolina': 'קרוליינה הצפונית',
      'New Jersey': 'ניו ג׳רזי',
      Delaware: 'דלאוור',
      'New York': 'ניו יורק',
      Connecticut: 'קונטיקט',
      'South Carolina': 'קרוליינה הדרומית',
      Alabama: 'אלבמה',
      Mississippi: 'מיסיסיפי',
      Louisiana: 'לואיזיאנה',
      Oklahoma: 'אוקלהומה',
      Tennessee: 'טנסי',
      Kentucky: 'קנטקי',
      Massachusetts: 'מסצ׳וסטס',
      'New Hampshire': 'ניו המפשייר',
      Maine: 'מיין',
      'Rhode Island': 'רוד איילנד',
      Vermont: 'ורמונט',
      Minnesota: 'מינסוטה',
      Wisconsin: 'ויסקונסין',
      Indiana: 'אינדיאנה',
      Illinois: 'אילינוי',
      Missouri: 'מיזורי',
      Kansas: 'קנזס',
      Colorado: 'קולורדו',
      'New Mexico': 'ניו מקסיקו',
      Arkansas: 'ארקנסו',
      Nevada: 'נבדה',
      Arizona: 'אריזונה',
      California: 'קליפורניה',
      Oregon: 'אורגון',
      Washington: 'וושינגטון',
      Idaho: 'איידהו',
      Montana: 'מונטנה',
      Utah: 'יוטה',
      'District of Columbia': 'וושינגטון די. סי.',
      // קנדה
      Ontario: 'אונטריו',
      // מקסיקו
      'Quintana Roo': 'קינטנה רו',
      Chiapas: 'צ׳יאפס',
      Oaxaca: 'אואחקה',
      'Ciudad de México': 'מקסיקו סיטי',
      'Nuevo León': 'נואבו לאון',
      Tamaulipas: 'טמאוליפס',
      Cancún: 'קנקון',
      Tapachula: 'טפצ׳ולה',
      'Mexico City': 'מקסיקו סיטי',
      Monterrey: 'מונטריי',
      Reynosa: 'ריינוסה',
    },
  },

  links: {
    intro: 'פינות באינטרנט ששווה לבקר בהן.',
    items: {
      'https://dimden.dev/': 'האתר האישי שהיה ההשראה לגרסה קודמת של האתר הזה.',
      'https://neocities.org/': 'אחסון חינמי לאתרים אישיים. שומרים על האינטרנט של פעם בחיים.',
      'https://32bit.cafe/': 'קהילה של חובבי אתרים אישיים.',
      'https://angular.dev/': 'הפריימוורק שעליו בנוי האתר הזה.',
      'https://news.ycombinator.com/': 'מנת חדשות הטק היומית שלי.',
    },
  },

  contact: {
    beforeEmail: 'יש לכם שאלה, הצעה, או שסתם בא לכם להגיד שלום? כתבו לי ל־',
    afterEmail: '. אני קורא כל מייל.',
    elsewhere: 'ברשת',
    resumeHeading: 'קורות חיים',
    resumeLink: 'להורדת קורות החיים שלי (PDF, באנגלית)',
  },

  notFound: {
    title: 'הדף לא נמצא',
    beforeLink: 'אין כלום בכתובת הזאת. אפשר לחזור ל',
    homeLink: 'דף הבית',
    afterLink: '.',
  },
};
