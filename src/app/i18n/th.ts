import { Content } from './types';

export const th: Content = {
  punct: { colon: ': ', listSep: ', ', period: '' },

  meta: {
    homeTitle: 'Victor Vento | นักพัฒนาซอฟต์แวร์',
    descriptions: {
      home: 'Victor Vento นักพัฒนาซอฟต์แวร์ในเมลเบิร์น รัฐฟลอริดา สร้างแอปที่รวดเร็วด้วย Angular, TypeScript และ Node.js บน Google Cloud ประสบการณ์ทำงาน โปรเจกต์โอเพนซอร์ส และอื่น ๆ',
      experience:
        'ประสบการณ์ทำงานของ Victor Vento: ไมโครเซอร์วิสแบบ serverless บน Google Cloud, แอป Angular SSR, ระบบชำระเงิน Stripe และ CI/CD ตั้งแต่ WELS Systems Foundation ถึงงานฟรีแลนซ์',
      projects:
        'โปรเจกต์ของ Victor Vento: MyPetLogger แอปสุขภาพสัตว์เลี้ยงแบบเนทีฟบน iOS และ Android, เว็บแอป Angular SSR, เว็บไซต์ 15 ภาษา และโปรแกรมเดสก์ท็อปด้วย C#, Java และ C++',
      skills:
        'เทคโนโลยีที่ Victor Vento ใช้: Angular, TypeScript, RxJS, Node.js, Google Cloud, Swift, Kotlin, ไมโครเซอร์วิสแบบ serverless, NoSQL, SQL, Docker และ GitHub Actions',
      travel: 'ทุกที่ที่ Victor Vento เคยไป: 41 รัฐของสหรัฐฯ และวอชิงตัน ดี.ซี. เม็กซิโก แคนาดา อเมริกากลาง และแคริบเบียน',
      links: 'เว็บไซต์ที่ Victor Vento แนะนำ: เว็บไซต์ส่วนตัว คอมมูนิตี้ และเครื่องมือดี ๆ',
      contact: 'ติดต่อ Victor Vento นักพัฒนาซอฟต์แวร์ในเมลเบิร์น รัฐฟลอริดา ทางอีเมล GitHub LinkedIn และช่องทางอื่น ๆ',
      notFound: 'ไม่พบหน้านี้บน victorvento.net เว็บไซต์ส่วนตัวของ Victor Vento',
    },
  },

  nav: {
    home: 'หน้าแรก',
    experience: 'ประสบการณ์',
    projects: 'โปรเจกต์',
    skills: 'ทักษะ',
    travel: 'การเดินทาง',
    links: 'ลิงก์',
    contact: 'ติดต่อ',
  },
  navLabel: 'เมนูหลัก',
  languagesLabel: 'ภาษา',
  moreLanguages: 'ภาษาอื่น ๆ',

  home: {
    bio: [
      'สวัสดีครับ ผม Victor เป็นนักพัฒนาซอฟต์แวร์ อยู่ที่เมลเบิร์น รัฐฟลอริดา',
      'ที่ WELS Systems Foundation ผมพัฒนา PreK.Club ทั้งส่วน frontend ที่เขียนด้วย Angular, เซอร์วิส Node.js เบื้องหลังที่รันบน Google Cloud และระบบชำระเงิน Stripe ที่เชื่อมสองส่วนนี้เข้าด้วยกัน',
      'นอกเวลางาน ผมร่วมก่อตั้ง MyPetLogger แอปดูแลสุขภาพสัตว์เลี้ยงสำหรับ iPhone และ Android ที่เก็บข้อมูลทุกอย่างไว้ในโทรศัพท์ของคุณเอง',
      'ก่อนหน้านั้นผมทำงานฟรีแลนซ์ และก่อนนั้นอีกก็เคยฝึกงานที่ ETECSA บริษัทโทรศัพท์ของคิวบา ประเทศที่ผมเกิด',
    ],
    onThisSite: 'ในเว็บไซต์นี้',
    siteLinks: {
      experience: 'ที่ที่ผมเคยทำงาน',
      projects: 'MyPetLogger และสิ่งอื่น ๆ ที่ผมสร้าง',
      skills: 'ภาษา เฟรมเวิร์ก และเครื่องมือ',
      travel: 'ที่ที่ผมเคยไป',
      links: 'เว็บไซต์ที่น่าแวะชม',
      contact: 'อีเมลและโปรไฟล์',
    },
    facts: 'ข้อมูลโดยย่อ',
    basedIn: 'ที่อยู่',
    location: 'เมลเบิร์น รัฐฟลอริดา',
    availableFor: 'รูปแบบงานที่สนใจ',
    availability: 'งานประจำและงานฟรีแลนซ์',
    email: 'อีเมล',
    resume: 'เรซูเม่',
    resumeLink: 'PDF (ภาษาอังกฤษ)',
    code: 'โค้ด',
  },

  experience: {
    intro: 'เรียงจากล่าสุด',
    present: 'ปัจจุบัน',
    jobs: {
      wels: {
        role: 'นักพัฒนาซอฟต์แวร์',
        company: 'WELS Systems Foundation',
        city: 'ไมแอมี รัฐฟลอริดา',
        description:
          'ออกแบบสถาปัตยกรรมและ deploy ไมโครเซอร์วิสแบบ serverless บน Google Cloud สำหรับแพลตฟอร์ม PreK.Club พร้อมปรับแต่งประสิทธิภาพและความสามารถในการขยายระบบของฐานข้อมูล NoSQL พัฒนาแอปพลิเคชัน Angular ประสิทธิภาพสูงด้วย Server-Side Rendering (SSR) จนได้ผลยอดเยี่ยมทั้งด้าน SEO และ Core Web Vitals สร้างระบบชำระเงินที่ปลอดภัยผ่าน Stripe API และ webhook ด้วย TypeScript และทำให้วงจรการพัฒนาคล่องตัวขึ้นด้วยไปป์ไลน์ CI/CD อัตโนมัติบน GitHub Actions และ Azure Pipelines',
      },
      freelance: {
        role: 'นักพัฒนาซอฟต์แวร์ฟรีแลนซ์',
        company: 'ฟรีแลนซ์',
        city: 'ไมแอมี รัฐฟลอริดา',
        description:
          'ส่งมอบโซลูชัน full-stack ที่ออกแบบเฉพาะให้ลูกค้าหลากหลายกลุ่ม โดยเน้นเว็บแอปพลิเคชันแบบ responsive และการปรับแต่งประสิทธิภาพ ใช้ TypeScript, Angular และ Node.js สร้าง MVP ที่ขยายระบบได้ และเชื่อมต่อ API ภายนอกเพื่อเพิ่มความสามารถ ดูแลวงจรการพัฒนาซอฟต์แวร์ครบทุกขั้นตอน ตั้งแต่การออกแบบ UI/UX, การ deploy บนคลาวด์ GCP/AWS ไปจนถึงการให้คำปรึกษาด้านเทคนิคเพื่อให้สถาปัตยกรรมซอฟต์แวร์สอดคล้องกับเป้าหมายทางธุรกิจ',
      },
      etecsa: {
        role: 'นักศึกษาฝึกงานด้านพัฒนาซอฟต์แวร์',
        company: 'ETECSA',
        city: 'ปินาร์เดลริโอ คิวบา',
        description:
          'พัฒนาระบบ full-stack สำหรับจัดการงานซ่อมโทรศัพท์บ้านด้วย Node.js และ MongoDB ช่วยให้ขั้นตอนการทำงานภายในกระชับขึ้นอย่างมากและยกระดับประสิทธิภาพการบริการลูกค้า เขียนสคริปต์อัตโนมัติเพื่อจัดสรรกำลังคนให้เหมาะสม โดยสร้างรายการมอบหมายงานแบบเรียลไทม์ให้ทีมซ่อมเครือข่ายทั่วปินาร์เดลริโอ มุ่งเน้นประสิทธิภาพของฐานข้อมูลและการทำงานอัตโนมัติ เพื่อปรับงานบำรุงรักษาระบบโทรคมนาคมแบบเดิมให้ทันสมัย',
      },
    },
  },

  projects: {
    introBefore:
      'ตั้งแต่เว็บไซต์ที่ใช้งานจริงไปจนถึงโปรเจกต์สมัยมหาวิทยาลัยที่เป็นจุดเริ่มต้นของทุกอย่าง ทุกโปรเจกต์ยกเว้น MyPetLogger เป็นโอเพนซอร์สบน ',
    githubLinkText: 'GitHub',
    introAfter: '',
    website: 'เว็บไซต์',
    appStore: 'App Store',
    source: 'ซอร์สโค้ด',
    status: { live: 'ใช้งานจริง', wip: 'กำลังพัฒนา', archived: 'เก็บถาวร' },
    items: {
      mypetlogger: {
        name: 'MyPetLogger',
        description:
          'แอปบันทึกสุขภาพสัตว์เลี้ยงสำหรับ iOS และ Android ที่เน้นความเป็นส่วนตัวและใช้งานแบบออฟไลน์เป็นหลัก เผยแพร่โดย LC&V Systems LLC ซึ่งผมเป็นผู้ร่วมก่อตั้งและหัวหน้านักพัฒนา สัตว์เลี้ยงแต่ละตัวมีไทม์ไลน์ของตัวเองสำหรับการพบสัตวแพทย์ วัคซีน ยา น้ำหนัก การพาเดินเล่น การให้อาหาร และเอกสารต่าง ๆ ทุกอย่างเก็บไว้ในเครื่อง ไม่ต้องสมัครบัญชีและไม่มีการติดตามใด ๆ',
        highlights: [
          'แอปเนทีฟ: Swift และ SwiftUI บน iOS, Kotlin และ Jetpack Compose บน Android',
          'ออกแบบให้ใช้งานออฟไลน์เป็นหลัก: ทุกบันทึกอยู่ในเครื่อง ไม่ต้องสมัครสมาชิก และไม่มีระบบวิเคราะห์ข้อมูลผู้ใช้',
          'ครอบคลุมประวัติการรักษา การแจ้งเตือนให้ยา กราฟน้ำหนัก การบันทึกเส้นทางเดินเล่นด้วย GPS ตารางการดูแล และเอกสาร',
          'เปิดตัวบน App Store ในเดือนเมษายน 2026',
        ],
      },
      victorvento: {
        name: 'victorvento.net',
        description:
          'เว็บไซต์นี้เอง: เว็บไซต์ส่วนตัวเรียบง่ายที่เน้นตัวอักษร มีให้อ่าน 33 ภาษา สร้างด้วย Angular 21 โดยใช้ standalone component และ signal แล้ว prerender เป็น HTML แบบ static ตอน build และให้บริการจาก Netlify',
        highlights: [
          'ทุก route ถูก prerender ไว้ หน้าเว็บจึงโหลดเป็น HTML ธรรมดาและเสิร์ชเอนจินทำดัชนีได้ครบ',
          'มี title, description, canonical URL, ลิงก์ hreflang และ structured data แยกทุกหน้า พร้อมสร้าง sitemap หลัง build ทุกครั้ง',
          'stylesheet ไฟล์เดียวไม่ถึง 60 บรรทัด ใช้แต่ฟอนต์ของระบบ และไม่มีสคริปต์จากภายนอก',
        ],
      },
      devideas: {
        name: 'Developer Website Ideas',
        description:
          'แกลเลอรีพอร์ตโฟลิโอของนักพัฒนากว่า 240 เว็บ เป็นโอเพนซอร์สที่ชุมชนช่วยกันดูแล ใครก็เพิ่มเว็บไซต์ของตัวเองได้ด้วย pull request แค่บรรทัดเดียว ตัวแอปเป็น Angular ที่ใช้ server-side rendering เพื่อความเร็วและ SEO',
        highlights: [
          'GitHub Actions ตรวจทุก pull request (รูปแบบฟิลด์ อนุญาตเฉพาะ URL แบบ https และตรวจหาข้อมูลซ้ำ) และรันชุด unit test',
          'UI ที่ค้นหาและกรองได้ สร้างจาก standalone component ของ Angular',
          'เนื้อหาทั้งหมดอยู่ในไฟล์ Markdown ไฟล์เดียว ทั้งเว็บจึงไม่ต้องใช้ฐานข้อมูล',
        ],
      },
      mypetloggerWeb: {
        name: 'เว็บไซต์ MyPetLogger',
        description:
          'เว็บไซต์ประชาสัมพันธ์ของ MyPetLogger แอปบันทึกข้อมูลสัตว์เลี้ยงสำหรับ iOS และ Android ที่ให้ความสำคัญกับความเป็นส่วนตัว เขียนด้วย HTML, CSS และ JavaScript ล้วนโดยไม่ใช้เฟรมเวิร์ก และแปลเป็น 15 ภาษาด้วยตัวสร้างเว็บไซต์ที่เขียนเองด้วย Python',
        highlights: [
          'สคริปต์ build ภาษา Python สร้างทุกหน้าสำหรับแต่ละภาษา รวมถึงภาษาอาหรับที่เขียนจากขวาไปซ้าย',
          'metadata ของ Open Graph, sitemap และ robots.txt แยกตามภาษาเพื่อ SEO ระดับนานาชาติ',
          'deploy บน Netlify พร้อมตั้งค่า security header และ redirect เอง',
        ],
      },
      airport: {
        name: 'ระบบบริหารจัดการท่าอากาศยาน',
        description:
          'แอปพลิเคชันเดสก์ท็อปสำหรับงานประจำวันของท่าอากาศยาน ทั้งจัดตารางเที่ยวบิน ขายตั๋ว จัดการข้อมูลผู้โดยสาร และออกรายงานรายได้ สร้างด้วย C# WinForms บน .NET และฐานข้อมูล SQLite',
        highlights: [
          'เขียน generic linked list (ILista<E>) ขึ้นเองตั้งแต่ต้นเพื่อใช้เป็นชั้นข้อมูลในหน่วยความจำ',
          'รายงานรายได้แยกตามเที่ยวบินและตามช่วงวันที่ พร้อมตรวจสอบข้อมูลในฟอร์มทันที',
          'ออกเป็นรุ่นที่มีหมายเลขเวอร์ชันพร้อมบันทึกการเปลี่ยนแปลง',
        ],
      },
      karnaugh: {
        name: 'โปรแกรมแก้แผนผังคาร์โนห์',
        description:
          'เครื่องมือเดสก์ท็อปสำหรับลดรูปฟังก์ชันบูลีน: กรอกแผนผังคาร์โนห์แบบ 2, 3 หรือ 4 ตัวแปร แล้วโปรแกรมจะให้นิพจน์ที่ลดรูปแล้ว เขียนด้วย Java และใช้ Swing ทำหน้าจอ',
        highlights: [
          'อัลกอริทึมจัดกลุ่มจะหากลุ่มที่ใหญ่ที่สุดก่อน (16, 8, 4 แล้วจึง 2 ช่อง) เพื่อให้ได้นิพจน์ที่ง่ายที่สุด',
          'มีตัวแก้แยกสำหรับแผนผังแต่ละขนาด รวมอยู่ใน GUI แบบโต้ตอบหน้าเดียว',
        ],
      },
      statistics: {
        name: 'โปรแกรมคำนวณตัวแปรทางสถิติ',
        description:
          'เครื่องมือบรรทัดคำสั่งที่แปลงข้อมูลดิบเป็นตารางแจกแจงความถี่แบบจัดกลุ่ม และคำนวณค่ากลาง (ค่าเฉลี่ย มัธยฐาน ฐานนิยม) กับการกระจายของข้อมูล เป็นโปรเจกต์กลุ่มสมัยมหาวิทยาลัยที่เขียนด้วย C++',
        highlights: [
          'รองรับทั้งตัวแปรไม่ต่อเนื่องและตัวแปรต่อเนื่อง พร้อมความถี่สัมบูรณ์ ความถี่สัมพัทธ์ และความถี่สะสม',
          'เก็บตารางความถี่ไว้ใน doubly linked list ที่เขียนขึ้นเอง',
        ],
      },
    },
    terms: { Algorithms: 'อัลกอริทึม', 'Data structures': 'โครงสร้างข้อมูล', Statistics: 'สถิติ' },
  },

  skills: {
    groups: [
      {
        category: 'Frontend',
        skills: ['Angular', 'TypeScript', 'JavaScript (ES6+)', 'SSR (Server-Side Rendering)', 'RxJS', 'HTML5 / CSS3', 'SCSS / Bootstrap', 'Material Design'],
      },
      {
        category: 'โมบาย',
        skills: ['Swift', 'SwiftUI', 'Kotlin', 'Jetpack Compose', 'iOS', 'Android', 'แอปแบบออฟไลน์เป็นหลัก'],
      },
      {
        category: 'Backend และคลาวด์',
        skills: ['Node.js', 'Google Cloud Platform (GCP)', 'สถาปัตยกรรมแบบ serverless', 'ไมโครเซอร์วิส', 'RESTful API', 'การเชื่อมต่อ Stripe / webhook'],
      },
      {
        category: 'AI',
        skills: ['Prompt engineering', 'ผู้ช่วยเขียนโค้ด AI', 'การเชื่อมต่อ LLM API', 'Structured output และ function calling', 'AI agent และ MCP', 'การประเมิน LLM', 'Google Vertex AI / Gemini', 'การแปลและปรับภาษาด้วย AI'],
      },
      {
        category: 'ฐานข้อมูลและ DevOps',
        skills: ['NoSQL (MongoDB / Firestore)', 'SQL', 'GitHub Actions', 'Azure Pipelines', 'Git / GitHub', 'YAML', 'Docker', 'Linux'],
      },
      {
        category: 'วิศวกรรมซอฟต์แวร์',
        skills: ['การปรับแต่ง SEO', 'Core Web Vitals', 'เวิร์กโฟลว์ CI/CD', 'Agile / Scrum', 'Unit testing', 'การแก้ปัญหา'],
      },
    ],
  },

  travel: {
    intro: 'ที่ที่ผมเคยไป ผมเกิดที่คิวบา และตอนนี้อาศัยอยู่ที่เมลเบิร์น รัฐฟลอริดา',
    summary: (n) =>
      `จนถึงตอนนี้: ${n.countries} ประเทศ, ${n.usStates} จาก 50 รัฐของสหรัฐฯ รวมวอชิงตัน ดี.ซี., ${n.mxStates} จาก 32 รัฐของเม็กซิโก และ ${n.caProvinces} จาก 13 รัฐและดินแดนของแคนาดา`,
    unitedStates: 'สหรัฐอเมริกา',
    mexico: 'เม็กซิโก',
    canada: 'แคนาดา',
    caribbean: 'แคริบเบียนและอเมริกากลาง',
    withCities: (region, cities) => `${region} (${cities})`,
    places: {
      // US states (Thai Wikipedia)
      Texas: 'รัฐเท็กซัส',
      Florida: 'รัฐฟลอริดา',
      Georgia: 'รัฐจอร์เจีย',
      Maryland: 'รัฐแมริแลนด์',
      Virginia: 'รัฐเวอร์จิเนีย',
      'West Virginia': 'รัฐเวสต์เวอร์จิเนีย',
      Pennsylvania: 'รัฐเพนซิลเวเนีย',
      'North Carolina': 'รัฐนอร์ทแคโรไลนา',
      'New Jersey': 'รัฐนิวเจอร์ซีย์',
      Delaware: 'รัฐเดลาแวร์',
      'New York': 'รัฐนิวยอร์ก',
      Connecticut: 'รัฐคอนเนตทิคัต',
      'South Carolina': 'รัฐเซาท์แคโรไลนา',
      Alabama: 'รัฐแอละแบมา',
      Mississippi: 'รัฐมิสซิสซิปปี',
      Louisiana: 'รัฐลุยเซียนา',
      Oklahoma: 'รัฐโอคลาโฮมา',
      Tennessee: 'รัฐเทนเนสซี',
      Kentucky: 'รัฐเคนทักกี',
      Massachusetts: 'รัฐแมสซาชูเซตส์',
      'New Hampshire': 'รัฐนิวแฮมป์เชียร์',
      Maine: 'รัฐเมน',
      'Rhode Island': 'รัฐโรดไอแลนด์',
      Vermont: 'รัฐเวอร์มอนต์',
      Minnesota: 'รัฐมินนิโซตา',
      Wisconsin: 'รัฐวิสคอนซิน',
      Indiana: 'รัฐอินดีแอนา',
      Illinois: 'รัฐอิลลินอย',
      Missouri: 'รัฐมิสซูรี',
      Kansas: 'รัฐแคนซัส',
      Colorado: 'รัฐโคโลราโด',
      'New Mexico': 'รัฐนิวเม็กซิโก',
      Arkansas: 'รัฐอาร์คันซอ',
      Nevada: 'รัฐเนวาดา',
      Arizona: 'รัฐแอริโซนา',
      California: 'รัฐแคลิฟอร์เนีย',
      Oregon: 'รัฐออริกอน',
      Washington: 'รัฐวอชิงตัน',
      Idaho: 'รัฐไอดาโฮ',
      Montana: 'รัฐมอนแทนา',
      Utah: 'รัฐยูทาห์',
      'District of Columbia': 'วอชิงตัน ดี.ซี.',
      // Canada
      Ontario: 'รัฐออนแทรีโอ',
      // Mexico: states
      'Quintana Roo': 'รัฐกินตานาโร',
      Chiapas: 'รัฐเชียปัส',
      Oaxaca: 'รัฐโออาฮากา',
      'Ciudad de México': 'เม็กซิโกซิตี',
      'Nuevo León': 'รัฐนูเอโวเลออน',
      Tamaulipas: 'รัฐตาเมาลีปัส',
      // Mexico: cities ('Oaxaca' is both state and city; the travel page shows it once)
      'Cancún': 'กังกุน',
      Tapachula: 'ตาปาชูลา',
      'Mexico City': 'เม็กซิโกซิตี',
      Monterrey: 'มอนเตร์เรย์',
      Reynosa: 'เรย์โนซา',
    },
  },

  links: {
    intro: 'มุมต่าง ๆ บนอินเทอร์เน็ตที่น่าแวะไปดู',
    items: {
      'https://dimden.dev/': 'เว็บไซต์ส่วนตัวที่เป็นแรงบันดาลใจให้เว็บนี้เวอร์ชันก่อน',
      'https://neocities.org/': 'โฮสติงฟรีสำหรับเว็บไซต์ส่วนตัว ช่วยให้อินเทอร์เน็ตแบบเก่ายังมีชีวิตอยู่',
      'https://32bit.cafe/': 'คอมมูนิตี้ของคนที่รักการทำเว็บไซต์ส่วนตัว',
      'https://angular.dev/': 'เฟรมเวิร์กที่ใช้สร้างเว็บไซต์นี้',
      'https://news.ycombinator.com/': 'ที่ที่ผมอ่านข่าวเทคโนโลยีทุกวัน',
    },
  },

  contact: {
    beforeEmail: 'มีคำถาม มีโอกาสร่วมงาน หรือแค่อยากทักทาย ส่งอีเมลมาได้ที่ ',
    afterEmail: ' ผมอ่านทุกฉบับ',
    elsewhere: 'ช่องทางอื่น',
    resumeHeading: 'เรซูเม่',
    resumeLink: 'ดาวน์โหลดเรซูเม่ (PDF ภาษาอังกฤษ)',
  },

  notFound: {
    title: 'ไม่พบหน้านี้',
    beforeLink: 'ไม่มีอะไรอยู่ที่ที่อยู่นี้ ลองกลับไปที่',
    homeLink: 'หน้าแรก',
    afterLink: '',
  },
};
