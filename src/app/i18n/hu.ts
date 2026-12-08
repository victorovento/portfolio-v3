import { Content } from './types';

export const hu: Content = {
  punct: { colon: ': ', listSep: ', ', period: '.' },

  meta: {
    homeTitle: 'Victor Vento | Szoftverfejlesztő',
    descriptions: {
      home: 'Victor Vento szoftverfejlesztő a floridai Melbourne-ben. Gyors Angular-, TypeScript- és Node.js-alkalmazásokat készít Google Cloudon. Tapasztalat és projektek.',
      experience:
        'Victor Vento tapasztalata: serverless mikroszolgáltatások Google Cloudon, Angular SSR-rel, Stripe-fizetések és CI/CD, a WELS Systems Foundationtől a szabadúszásig.',
      projects:
        'Victor Vento projektjei: a MyPetLogger háziállat-egészségügyi app (iOS, Android), Angular SSR-rel, 15 nyelvű weboldal, asztali eszközök C#-ban, Javában és C++-ban.',
      skills:
        'Victor Vento technológiái: Angular, TypeScript, RxJS, Node.js, Google Cloud, Swift, Kotlin, serverless mikroszolgáltatások, NoSQL, SQL, Docker és GitHub Actions.',
      links: 'Victor Vento a munkán kívül: repülőutak a Flightradar24-en, PC-s játékok a Steamen, PlayStation-trófeák a PSNProfilesen és filmek az IMDb-n.',
      contact: 'Vegye fel a kapcsolatot Victor Vento floridai szoftverfejlesztővel: e-mail, GitHub, LinkedIn és további profilok, valamint önéletrajz PDF-ben.',
      notFound: 'Ez az oldal nem létezik a victorvento.net-en. Látogasson el Victor Vento szoftverfejlesztő kezdőlapjára, ahol a projektjeit és a tapasztalatát találja.',
    },
  },

  nav: {
    home: 'Kezdőlap',
    experience: 'Tapasztalat',
    projects: 'Projektek',
    skills: 'Készségek',
    links: 'Linkek',
    contact: 'Kapcsolat',
  },
  navLabel: 'Fő navigáció',
  languagesLabel: 'Nyelvek',
  moreLanguages: 'További nyelvek',

  home: {
    bio: [
      'Victor vagyok, szoftverfejlesztő a floridai Melbourne-ben.',
      'A WELS Systems Foundationnél a PreK.Clubot építem: az Angular-frontendet, a mögötte futó Node.js-szolgáltatásokat a Google Cloudon, és a kettő közötti Stripe-fizetéseket.',
      'Mellékesen társalapítója vagyok a MyPetLoggernek, egy háziállatok egészségét követő iPhone- és Android-alkalmazásnak, amely mindent a telefonon tárol.',
      'Előtte szabadúszó voltam, azelőtt pedig gyakornok az ETECSA-nál, a kubai telefontársaságnál. Kubában születtem.',
    ],
    onThisSite: 'Ezen az oldalon',
    siteLinks: {
      experience: 'hol dolgoztam eddig.',
      projects: 'a MyPetLogger és más dolgok, amelyeket készítettem.',
      skills: 'nyelvek, keretrendszerek és eszközök.',
      links: 'repülőutaim, játékaim és filmjeim.',
      contact: 'e-mail és profilok.',
    },
    facts: 'Röviden',
    basedIn: 'Lakóhely',
    location: 'Melbourne, Florida',
    availableFor: 'Elérhető',
    availability: 'Teljes munkaidős és szabadúszó munkára',
    email: 'E-mail',
    resume: 'Önéletrajz',
    resumeLink: 'PDF, angol nyelvű',
    code: 'Kód',
  },

  experience: {
    intro: 'A legfrissebb elöl.',
    present: 'jelenleg',
    jobs: {
      wels: {
        role: 'Szoftverfejlesztő',
        company: 'WELS Systems Foundation',
        city: 'Miami, Florida',
        description:
          'Serverless mikroszolgáltatások tervezése és üzembe helyezése Google Cloudon a PreK.Club platform számára, a NoSQL-adatbázis teljesítményének és skálázhatóságának optimalizálása. Nagy teljesítményű Angular-alkalmazások fejlesztése szerveroldali rendereléssel (SSR), kiváló SEO-mutatók és Core Web Vitals-eredmények elérése érdekében. Biztonságos fizetési folyamatok kialakítása a Stripe API-val és webhookokkal, TypeScriptben. A fejlesztési folyamat egyszerűsítése automatizált CI/CD-pipeline-okkal GitHub Actions és Azure Pipelines segítségével.',
      },
      freelance: {
        role: 'Szabadúszó szoftverfejlesztő',
        company: 'Szabadúszó',
        city: 'Miami, Florida',
        description:
          'Egyedi full-stack megoldások különböző ügyfeleknek, reszponzív webalkalmazásokra és teljesítményoptimalizálásra összpontosítva. Skálázható MVP-k fejlesztése TypeScripttel, Angularral és Node.js-sel, külső API-k integrálása a funkciók bővítésére. A teljes szoftverfejlesztési életciklus irányítása, beleértve a felhasználói felület és élmény (UI/UX) tervezését, a felhőbe telepítést GCP-n és AWS-en, valamint a technikai tanácsadást, hogy a szoftverarchitektúra az üzleti célokhoz igazodjon.',
      },
      etecsa: {
        role: 'Szoftverfejlesztő gyakornok',
        company: 'ETECSA',
        city: 'Pinar del Río, Kuba',
        description:
          'Full-stack rendszer fejlesztése a vezetékes telefonvonalak javításainak kezelésére Node.js és MongoDB alapon, amely jelentősen egyszerűsítette a belső munkafolyamatokat, és hatékonyabbá tette az ügyfélszolgálatot. Egyedi automatizálási szkriptek a munkaerő-beosztás optimalizálására, amelyek valós időben állították össze a hálózatjavító csapatok bevetési listáit Pinar del Río egész területén. Fókuszban az adatbázis-teljesítmény és a folyamatautomatizálás, a régi távközlési karbantartási folyamatok korszerűsítése érdekében.',
      },
    },
  },

  projects: {
    introBefore:
      'Az éles weboldalaktól az egyetemi projektekig, ahol minden kezdődött. A MyPetLogger kivételével minden nyílt forráskódú, és elérhető a ',
    githubLinkText: 'GitHubon',
    introAfter: '.',
    website: 'Weboldal',
    appStore: 'App Store',
    source: 'Forráskód',
    status: { live: 'élő', wip: 'fejlesztés alatt', archived: 'archivált' },
    items: {
      mypetlogger: {
        name: 'MyPetLogger',
        description:
          'Privát, offline-first egészségnapló háziállatoknak iOS-re és Androidra. Kiadója az LC&V Systems LLC, amelynek társalapítója és vezető fejlesztője vagyok. Minden állatnak saját idővonala van az állatorvosi vizitekhez, oltásokhoz, gyógyszerekhez, testsúlyhoz, sétákhoz, etetéshez és dokumentumokhoz; minden adat az eszközön marad, fiók és követés nélkül.',
        highlights: [
          'Natív alkalmazások: Swift és SwiftUI iOS-en, Kotlin és Jetpack Compose Androidon',
          'Offline-first felépítés: minden bejegyzés az eszközön marad, regisztráció és analitika nélkül',
          'Egészségügyi adatok, gyógyszer-emlékeztetők, testsúlygrafikonok, GPS-szel rögzített séták, gondozási tervek és dokumentumok',
          '2026 áprilisában jelent meg az App Store-ban',
        ],
      },
      victorvento: {
        name: 'victorvento.net',
        description:
          'Ez az oldal: egyszerű, szövegközpontú személyes weboldal 33 nyelven. Angular 21 standalone komponensekkel és signalokkal, buildeléskor statikus HTML-lé előrenderelve, a Netlify-ról kiszolgálva.',
        highlights: [
          'Minden útvonal előre renderelt, így az oldalak sima HTML-ként töltődnek be, és a keresőmotorok teljes egészében indexelni tudják őket',
          'Oldalanként saját cím, leírás, kanonikus URL, hreflang-linkek és strukturált adatok; a sitemap minden build után újragenerálódik',
          'Egyetlen, 60 sornál rövidebb stíluslap, csak rendszerbetűtípusok, külső szkriptek nélkül',
        ],
      },
      devideas: {
        name: 'Developer Website Ideas',
        description:
          'Nyílt forráskódú, közösségi galéria több mint 240 fejlesztői portfólióval. Bárki hozzáadhatja a saját oldalát egy egysoros pull requesttel; az alkalmazás Angularban készült, szerveroldali rendereléssel a sebesség és a SEO érdekében.',
        highlights: [
          'A GitHub Actions minden pull requestet ellenőriz (mezőformátum, csak https-es URL-ek, duplikátumszűrés), és lefuttatja az egységteszteket',
          'Kereshető, szűrhető felület standalone Angular-komponensekből',
          'A tartalom egyetlen Markdown-fájlban van, így az egész oldal adatbázis nélkül működik',
        ],
      },
      mypetloggerWeb: {
        name: 'MyPetLogger weboldal',
        description:
          'Marketingoldal a MyPetLoggerhez, egy adatvédelmet előtérbe helyező háziállatnapló-alkalmazáshoz iOS-re és Androidra. Keretrendszer nélküli HTML, CSS és JavaScript, egy saját Python-oldalgenerátorral 15 nyelvre lokalizálva.',
        highlights: [
          'Egy Python build-szkript minden nyelvhez legenerálja az összes oldalt, beleértve a jobbról balra írt arab változatot is',
          'Nyelvenkénti Open Graph-metaadatok, sitemap és robots.txt a nemzetközi SEO-hoz',
          'Netlify-on fut, egyedi biztonsági fejlécekkel és átirányításokkal',
        ],
      },
      airport: {
        name: 'Repülőtér-kezelő rendszer',
        description:
          'Asztali alkalmazás a repülőtér napi működéséhez: járatok ütemezése, jegyértékesítés, utasok kezelése és bevételi kimutatások. C# WinForms, .NET és SQLite-adatbázis.',
        highlights: [
          'Saját, a nulláról megírt generikus láncolt lista (ILista<E>) mint memóriabeli adatréteg',
          'Bevételi kimutatások járatonként és időszakonként, beépített űrlap-ellenőrzéssel',
          'Verziózott kiadások dokumentált változásnaplóval',
        ],
      },
      karnaugh: {
        name: 'Karnaugh-tábla megoldó',
        description:
          'Asztali eszköz Boole-függvények egyszerűsítésére: kitöltünk egy 2, 3 vagy 4 változós Karnaugh-táblát, és megkapjuk a minimalizált kifejezést. Java, Swing felülettel.',
        highlights: [
          'A csoportosító algoritmus először a legnagyobb érvényes csoportokat keresi (16, 8, 4, majd 2 cella), hogy a lehető legegyszerűbb kifejezést adja',
          'Táblaméretenként külön megoldó, egyetlen interaktív grafikus felület mögött',
        ],
      },
      statistics: {
        name: 'Statisztikai változók kalkulátora',
        description:
          'Parancssoros eszköz, amely a nyers adatokból osztályközös gyakorisági táblázatot készít, és kiszámítja a középértékeket (átlag, medián, módusz) és a szóródási mutatókat. Egyetemi csapatprojekt C++-ban.',
        highlights: [
          'Diszkrét és folytonos változók kezelése abszolút, relatív és kumulált gyakoriságokkal',
          'A gyakorisági táblázatot egy saját kezűleg megírt kétirányú láncolt lista tárolja',
        ],
      },
    },
    terms: { Algorithms: 'Algoritmusok', 'Data structures': 'Adatszerkezetek', Statistics: 'Statisztika' },
  },

  skills: {
    groups: [
      {
        category: 'Frontend',
        skills: ['Angular', 'TypeScript', 'JavaScript (ES6+)', 'SSR (szerveroldali renderelés)', 'RxJS', 'HTML5 / CSS3', 'SCSS / Bootstrap', 'Material Design'],
      },
      {
        category: 'Mobil',
        skills: ['Swift', 'SwiftUI', 'Kotlin', 'Jetpack Compose', 'iOS', 'Android', 'Offline-first alkalmazások'],
      },
      {
        category: 'Backend és felhő',
        skills: ['Node.js', 'Google Cloud Platform (GCP)', 'Serverless architektúra', 'Mikroszolgáltatások', 'REST API-k', 'Stripe-integráció / webhookok'],
      },
      {
        category: 'MI',
        skills: ['Promptmérnökség (prompt engineering)', 'MI-alapú kódolási asszisztensek', 'LLM API-k integrálása', 'Strukturált kimenet és function calling', 'MI-ágensek és MCP', 'LLM-kiértékelés', 'Google Vertex AI / Gemini', 'MI-támogatott lokalizáció'],
      },
      {
        category: 'Adatbázisok és DevOps',
        skills: ['NoSQL (MongoDB / Firestore)', 'SQL', 'GitHub Actions', 'Azure Pipelines', 'Git / GitHub', 'YAML', 'Docker', 'Linux'],
      },
      {
        category: 'Szoftverfejlesztés',
        skills: ['Keresőoptimalizálás (SEO)', 'Core Web Vitals', 'CI/CD-munkafolyamatok', 'Agilis módszertan / Scrum', 'Egységtesztelés', 'Problémamegoldás'],
      },
    ],
  },

  links: {
    intro: 'Hol talál meg a munkán kívül.',
    items: {
      'https://my.flightradar24.com/victorvento': 'Az összes repülőutam egy térképen.',
      'https://steamcommunity.com/id/victorvento/': 'A PC-s játékok, amelyekkel a Steamen játszom.',
      'https://psnprofiles.com/victorvento': 'PlayStation-játékaim és trófeáim.',
      'https://www.imdb.com/user/p.mwhtjf36uta2lxbdggx6yiv7a4/': 'Filmek és sorozatok, amelyeket láttam.',
    },
  },
  contact: {
    beforeEmail: 'Kérdése van, ajánlata, vagy csak köszönne? Írjon nekem a ',
    afterEmail: ' címre. Minden e-mailt elolvasok.',
    elsewhere: 'Máshol',
    resumeHeading: 'Önéletrajz',
    resumeLink: 'Önéletrajz letöltése (PDF, angol nyelvű)',
  },

  notFound: {
    title: 'Az oldal nem található',
    beforeLink: 'Ezen a címen nincs semmi. Próbálja meg a ',
    homeLink: 'kezdőlapot',
    afterLink: '.',
  },
};
