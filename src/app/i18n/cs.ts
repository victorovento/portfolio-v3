import { Content } from './types';

const countries = (n: number) => {
  const form = new Intl.PluralRules('cs').select(n);
  return form === 'one' || form === 'few' ? 'země' : 'zemí';
};

export const cs: Content = {
  punct: { colon: ': ', listSep: ', ', period: '.' },

  meta: {
    homeTitle: 'Victor Vento | Vývojář softwaru',
    descriptions: {
      home: 'Victor Vento je vývojář softwaru z Melbourne na Floridě. Tvoří rychlé aplikace v Angularu, TypeScriptu a Node.js na Google Cloudu. Praxe, projekty a další.',
      experience:
        'Praxe Victora Venta: serverless mikroslužby na Google Cloudu, Angular s SSR, platby přes Stripe a CI/CD, od WELS Systems Foundation po práci na volné noze.',
      projects:
        'Projekty Victora Venta: nativní aplikace MyPetLogger pro iOS a Android, weby v Angularu s SSR, statický web v 15 jazycích, desktopové nástroje v C#, Javě a C++.',
      skills:
        'Technologie Victora Venta: Angular, TypeScript, RxJS, Node.js, Google Cloud, Swift, Kotlin, serverless mikroslužby, NoSQL, SQL, Docker a GitHub Actions.',
      travel: 'Všechna místa, kde Victor Vento byl: 41 států USA a k tomu DC, Mexiko, Kanada, Střední Amerika a Karibik, seřazené podle zemí a regionů.',
      links: 'Weby, které Victor Vento doporučuje: osobní stránky, komunity a užitečné nástroje. Kouty internetu, které stojí za návštěvu.',
      contact: 'Jak se spojit s Victorem Ventem, vývojářem softwaru z Melbourne na Floridě: e-mail, GitHub, LinkedIn a další profily. Životopis ke stažení v PDF.',
      notFound: 'Tato stránka na victorvento.net neexistuje. Pokračujte na úvodní stránku Victora Venta, vývojáře softwaru z Melbourne na Floridě.',
    },
  },

  nav: {
    home: 'Úvod',
    experience: 'Praxe',
    projects: 'Projekty',
    skills: 'Dovednosti',
    travel: 'Cestování',
    links: 'Odkazy',
    contact: 'Kontakt',
  },
  navLabel: 'Hlavní navigace',
  languagesLabel: 'Jazyky',
  moreLanguages: 'Další jazyky',

  home: {
    bio: [
      'Jsem Victor, vývojář softwaru z Melbourne na Floridě.',
      'Ve WELS Systems Foundation vyvíjím PreK.Club: frontend v Angularu, služby v Node.js, které za ním běží na Google Cloudu, a mezi nimi platby přes Stripe.',
      'Kromě toho jsem spoluzaložil MyPetLogger, aplikaci pro iPhone a Android o zdraví domácích mazlíčků, která všechno ukládá jen ve vašem telefonu.',
      'Předtím jsem pracoval na volné noze a ještě dřív jsem byl na stáži v ETECSA, telefonní společnosti na Kubě, kde jsem se narodil.',
    ],
    onThisSite: 'Na tomto webu',
    siteLinks: {
      experience: 'kde jsem pracoval.',
      projects: 'MyPetLogger a další věci, které jsem vytvořil.',
      skills: 'jazyky, frameworky a nástroje.',
      travel: 'místa, kde jsem byl.',
      links: 'weby, které stojí za návštěvu.',
      contact: 'e-mail a profily.',
    },
    facts: 'V kostce',
    basedIn: 'Bydliště',
    location: 'Melbourne, Florida',
    availableFor: 'K dispozici pro',
    availability: 'Práci na plný úvazek i spolupráci na volné noze',
    email: 'E-mail',
    resume: 'Životopis',
    resumeLink: 'PDF, anglicky',
    code: 'Kód',
  },

  experience: {
    intro: 'Od nejnovějšího.',
    present: 'dosud',
    jobs: {
      wels: {
        role: 'Vývojář softwaru',
        company: 'WELS Systems Foundation',
        city: 'Miami, Florida',
        description:
          'Návrh a nasazení serverless mikroslužeb na Google Cloudu pro platformu PreK.Club, včetně optimalizace výkonu a škálovatelnosti NoSQL databáze. Vývoj výkonných aplikací v Angularu se Server-Side Renderingem (SSR) s vynikajícími výsledky v SEO metrikách a Core Web Vitals. Implementace bezpečných platebních procesů přes Stripe API a webhooky v TypeScriptu. Zefektivnění vývoje díky automatizovaným CI/CD pipeline v GitHub Actions a Azure Pipelines.',
      },
      freelance: {
        role: 'Vývojář softwaru na volné noze',
        company: 'Na volné noze',
        city: 'Miami, Florida',
        description:
          'Dodávka full-stack řešení na míru pro různorodé klienty se zaměřením na responzivní webové aplikace a optimalizaci výkonu. Vývoj škálovatelných MVP v TypeScriptu, Angularu a Node.js a integrace API třetích stran pro rozšíření funkcí. Řízení celého životního cyklu vývoje softwaru včetně návrhu UI/UX, nasazení do cloudu na GCP/AWS a technického poradenství, aby softwarová architektura odpovídala obchodním cílům.',
      },
      etecsa: {
        role: 'Stážista ve vývoji softwaru',
        company: 'ETECSA',
        city: 'Pinar del Río, Kuba',
        description:
          'Vývoj full-stack systému pro správu oprav pevných linek v Node.js a MongoDB, který výrazně zjednodušil interní procesy a zefektivnil zákaznický servis. Tvorba vlastních automatizačních skriptů pro lepší rozdělování pracovníků, které v reálném čase generovaly výjezdní seznamy pro opravářské týmy sítě v celé provincii Pinar del Río. Důraz na výkon databáze a automatizaci procesů s cílem modernizovat zastaralou údržbu telekomunikační sítě.',
      },
    },
  },

  projects: {
    introBefore:
      'Od webů v ostrém provozu až po univerzitní projekty, kterými to všechno začalo. Vše kromě aplikace MyPetLogger je open source na platformě ',
    githubLinkText: 'GitHub',
    introAfter: '.',
    website: 'Web',
    appStore: 'App Store',
    source: 'Zdrojový kód',
    status: { live: 'v provozu', wip: 'rozpracováno', archived: 'archivováno' },
    items: {
      mypetlogger: {
        name: 'MyPetLogger',
        description:
          'Soukromý zdravotní deník pro domácí mazlíčky na iOS a Androidu, navržený jako offline-first. Vydává ho LC&V Systems LLC, kde jsem spoluzakladatel a hlavní vývojář. Každý mazlíček má vlastní časovou osu pro návštěvy u veterináře, očkování, léky, váhu, procházky, krmení a dokumenty. Vše se ukládá v zařízení, bez účtů a bez sledování.',
        highlights: [
          'Nativní aplikace: Swift a SwiftUI na iOS, Kotlin a Jetpack Compose na Androidu',
          'Offline-first: všechny záznamy zůstávají v zařízení, bez registrace a bez analytiky',
          'Zdravotní záznamy, připomínky léků, grafy váhy, procházky zaznamenané přes GPS, plány péče a dokumenty',
          'Vydáno v App Storu v dubnu 2026',
        ],
      },
      victorvento: {
        name: 'victorvento.net',
        description:
          'Tento web: jednoduchý osobní web postavený na textu, ve 33 jazycích. Angular 21 se standalone komponentami a signály, při buildu předrenderovaný do statického HTML a hostovaný na Netlify.',
        highlights: [
          'Všechny routy jsou předrenderované, takže se stránky načítají jako čisté HTML a vyhledávače je mohou plně indexovat',
          'Vlastní titulek, popis, kanonická URL, odkazy hreflang a strukturovaná data pro každou stránku; sitemap se generuje po každém buildu',
          'Jediný stylopis pod 60 řádků, pouze systémová písma, žádné skripty třetích stran',
        ],
      },
      devideas: {
        name: 'Developer Website Ideas',
        description:
          'Open-source galerie více než 240 vývojářských portfolií, kterou tvoří komunita. Kdokoli může přidat svůj web jednořádkovým pull requestem; aplikace běží na Angularu se server-side renderingem kvůli rychlosti a SEO.',
        highlights: [
          'GitHub Actions kontrolují každý pull request (formát polí, pouze URL s https, odhalení duplicit) a spouštějí unit testy',
          'Rozhraní s vyhledáváním a filtry složené ze standalone komponent Angularu',
          'Obsah je v jediném souboru Markdown, takže celý web funguje bez databáze',
        ],
      },
      mypetloggerWeb: {
        name: 'Web MyPetLogger',
        description:
          'Prezentační web aplikace MyPetLogger, deníku pro domácí mazlíčky na iOS a Androidu s důrazem na soukromí. HTML, CSS a JavaScript bez frameworku, lokalizovaný do 15 jazyků vlastním generátorem v Pythonu.',
        highlights: [
          'Buildovací skript v Pythonu generuje každou stránku pro každý jazyk, včetně arabštiny psané zprava doleva',
          'Metadata Open Graph, sitemap a robots.txt pro každý jazyk kvůli mezinárodnímu SEO',
          'Nasazeno na Netlify s vlastními bezpečnostními hlavičkami a přesměrováními',
        ],
      },
      airport: {
        name: 'Systém pro správu letiště',
        description:
          'Desktopová aplikace pro každodenní provoz letiště: plánování letů, prodej letenek, správa cestujících a přehledy tržeb. Postavená na C# WinForms v .NET s databází SQLite.',
        highlights: [
          'Vlastní implementace generického spojového seznamu (ILista<E>) od nuly jako datové vrstvy v paměti',
          'Přehledy tržeb podle letu a podle období, s validací přímo ve formulářích',
          'Vydáváno ve verzovaných releasech se zdokumentovaným changelogem',
        ],
      },
      karnaugh: {
        name: 'Řešič Karnaughových map',
        description:
          'Desktopový nástroj pro zjednodušování logických funkcí: vyplníte Karnaughovu mapu pro 2, 3 nebo 4 proměnné a dostanete minimalizovaný výraz. Java s rozhraním ve Swingu.',
        highlights: [
          'Algoritmus seskupování hledá nejdřív největší platné skupiny (16, 8, 4 a pak 2 buňky), aby výsledný výraz byl co nejjednodušší',
          'Samostatný řešič pro každou velikost mapy v jednom interaktivním GUI',
        ],
      },
      statistics: {
        name: 'Kalkulačka statistických proměnných',
        description:
          'Nástroj pro příkazový řádek, který z nezpracovaných dat sestaví tabulky intervalového rozdělení četností a spočítá míry polohy (průměr, medián, modus) a variability. Týmový univerzitní projekt v C++.',
        highlights: [
          'Pracuje s diskrétními i spojitými proměnnými, s absolutními, relativními i kumulativními četnostmi',
          'Tabulka četností je uložená ve vlastnoručně napsaném obousměrně vázaném seznamu',
        ],
      },
    },
    terms: { Algorithms: 'Algoritmy', 'Data structures': 'Datové struktury', Statistics: 'Statistika' },
  },

  skills: {
    groups: [
      {
        category: 'Frontend',
        skills: ['Angular', 'TypeScript', 'JavaScript (ES6+)', 'SSR (Server-Side Rendering)', 'RxJS', 'HTML5 / CSS3', 'SCSS / Bootstrap', 'Material Design'],
      },
      {
        category: 'Mobilní vývoj',
        skills: ['Swift', 'SwiftUI', 'Kotlin', 'Jetpack Compose', 'iOS', 'Android', 'Offline-first aplikace'],
      },
      {
        category: 'Backend a cloud',
        skills: ['Node.js', 'Google Cloud Platform (GCP)', 'Serverless architektura', 'Mikroslužby', 'REST API', 'Integrace Stripe / webhooky'],
      },
      {
        category: 'AI',
        skills: ['Prompt engineering', 'AI asistenti pro programování', 'Integrace LLM API', 'Strukturovaný výstup a function calling', 'AI agenti a MCP', 'Evaluace LLM', 'Google Vertex AI / Gemini', 'Lokalizace s pomocí AI'],
      },
      {
        category: 'Databáze a DevOps',
        skills: ['NoSQL (MongoDB / Firestore)', 'SQL', 'GitHub Actions', 'Azure Pipelines', 'Git / GitHub', 'YAML', 'Docker', 'Linux'],
      },
      {
        category: 'Softwarové inženýrství',
        skills: ['Optimalizace pro vyhledávače (SEO)', 'Core Web Vitals', 'CI/CD procesy', 'Agile / Scrum', 'Unit testy', 'Řešení problémů'],
      },
    ],
  },

  travel: {
    intro: 'Místa, kde jsem byl. Narodil jsem se na Kubě, žiju v Melbourne na Floridě.',
    summary: (n) =>
      `Zatím: ${n.countries} ${countries(n.countries)}, ${n.usStates} z 50 států USA a k tomu DC, ${n.mxStates} z 32 mexických států a ${n.caProvinces} ze 13 kanadských provincií a teritorií.`,
    unitedStates: 'Spojené státy',
    mexico: 'Mexiko',
    canada: 'Kanada',
    caribbean: 'Karibik a Střední Amerika',
    withCities: (region, cities) => `${region} (${cities})`,
    places: {
      // US states (Czech Wikipedia names)
      Texas: 'Texas',
      Florida: 'Florida',
      Georgia: 'Georgie',
      Maryland: 'Maryland',
      Virginia: 'Virginie',
      'West Virginia': 'Západní Virginie',
      Pennsylvania: 'Pensylvánie',
      'North Carolina': 'Severní Karolína',
      'New Jersey': 'New Jersey',
      Delaware: 'Delaware',
      'New York': 'New York',
      Connecticut: 'Connecticut',
      'South Carolina': 'Jižní Karolína',
      Alabama: 'Alabama',
      Mississippi: 'Mississippi',
      Louisiana: 'Louisiana',
      Oklahoma: 'Oklahoma',
      Tennessee: 'Tennessee',
      Kentucky: 'Kentucky',
      Massachusetts: 'Massachusetts',
      'New Hampshire': 'New Hampshire',
      Maine: 'Maine',
      'Rhode Island': 'Rhode Island',
      Vermont: 'Vermont',
      Minnesota: 'Minnesota',
      Wisconsin: 'Wisconsin',
      Indiana: 'Indiana',
      Illinois: 'Illinois',
      Missouri: 'Missouri',
      Kansas: 'Kansas',
      Colorado: 'Colorado',
      'New Mexico': 'Nové Mexiko',
      Arkansas: 'Arkansas',
      Nevada: 'Nevada',
      Arizona: 'Arizona',
      California: 'Kalifornie',
      Oregon: 'Oregon',
      Washington: 'Washington',
      Idaho: 'Idaho',
      Montana: 'Montana',
      Utah: 'Utah',
      'District of Columbia': 'District of Columbia',
      // Canada
      Ontario: 'Ontario',
      // Mexico: states and cities
      'Quintana Roo': 'Quintana Roo',
      Cancún: 'Cancún',
      Chiapas: 'Chiapas',
      Tapachula: 'Tapachula',
      Oaxaca: 'Oaxaca',
      'Ciudad de México': 'Ciudad de México',
      'Mexico City': 'Ciudad de México',
      'Nuevo León': 'Nuevo León',
      Monterrey: 'Monterrey',
      Tamaulipas: 'Tamaulipas',
      Reynosa: 'Reynosa',
    },
  },

  links: {
    intro: 'Kouty internetu, které stojí za návštěvu.',
    items: {
      'https://dimden.dev/': 'Osobní web, který inspiroval jednu z dřívějších verzí tohoto webu.',
      'https://neocities.org/': 'Hosting zdarma pro osobní weby. Udržuje starý internet při životě.',
      'https://32bit.cafe/': 'Komunita nadšenců do osobních webů.',
      'https://angular.dev/': 'Framework, ve kterém je tento web postavený.',
      'https://news.ycombinator.com/': 'Moje denní dávka technologických novinek.',
    },
  },

  contact: {
    beforeEmail: 'Máte dotaz, nabídku, nebo mě jen chcete pozdravit? Napište mi na ',
    afterEmail: '. Čtu každý e-mail.',
    elsewhere: 'Jinde na internetu',
    resumeHeading: 'Životopis',
    resumeLink: 'Stáhnout životopis (PDF, anglicky)',
  },

  notFound: {
    title: 'Stránka nenalezena',
    beforeLink: 'Na této adrese nic není. Zkuste ',
    homeLink: 'úvodní stránku',
    afterLink: '.',
  },
};
