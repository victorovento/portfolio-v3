import { Content } from './types';

const countriesPl = (n: number) =>
  ({ one: 'kraj', few: 'kraje', many: 'krajów' } as Record<string, string>)[new Intl.PluralRules('pl').select(n)] ?? 'kraju';

export const pl: Content = {
  punct: { colon: ': ', listSep: ', ', period: '.' },

  meta: {
    homeTitle: 'Victor Vento | Programista',
    descriptions: {
      home: 'Victor Vento to programista z Melbourne na Florydzie. Tworzy szybkie aplikacje w Angularze, TypeScripcie i Node.js w Google Cloud. Doświadczenie i projekty.',
      experience:
        'Victor Vento – doświadczenie: mikroserwisy serverless w Google Cloud, Angular z SSR, płatności Stripe i CI/CD, od WELS Systems Foundation po freelancing.',
      projects:
        'Victor Vento – projekty: MyPetLogger, natywna aplikacja o zdrowiu zwierząt na iOS i Androida, aplikacje Angular z SSR, strona w 15 językach i programy desktopowe.',
      skills:
        'Victor Vento – technologie: Angular, TypeScript, RxJS, Node.js, Google Cloud, Swift, Kotlin, mikroserwisy serverless, NoSQL, SQL, Docker i GitHub Actions.',
      travel: 'Wszystkie miejsca, w których był Victor Vento: 41 stanów USA i Dystrykt Kolumbii, Meksyk, Kanada, Ameryka Środkowa i Karaiby – według krajów i regionów.',
      links: 'Strony, które poleca Victor Vento: osobiste witryny, społeczności i przydatne narzędzia. Zakątki internetu, które warto odwiedzić.',
      contact: 'Kontakt: Victor Vento, programista z Melbourne na Florydzie. E-mail, GitHub, LinkedIn i inne profile oraz CV do pobrania w formacie PDF.',
      notFound: 'Tej strony nie ma na victorvento.net. Zajrzyj na stronę główną: Victor Vento, programista z Melbourne na Florydzie – projekty i doświadczenie.',
    },
  },

  nav: {
    home: 'Start',
    experience: 'Doświadczenie',
    projects: 'Projekty',
    skills: 'Umiejętności',
    travel: 'Podróże',
    links: 'Linki',
    contact: 'Kontakt',
  },
  navLabel: 'Główna nawigacja',
  languagesLabel: 'Języki',
  moreLanguages: 'Więcej języków',

  home: {
    bio: [
      'Jestem Victor, programista z Melbourne na Florydzie.',
      'W WELS Systems Foundation tworzę PreK.Club: frontend w Angularze, stojące za nim usługi w Node.js na Google Cloud i łączące je płatności Stripe.',
      'Poza pracą jestem współzałożycielem MyPetLogger – aplikacji na iPhone’a i Androida do dbania o zdrowie zwierząt, która przechowuje wszystkie dane na telefonie.',
      'Wcześniej pracowałem jako freelancer, a jeszcze wcześniej byłem stażystą w ETECSA, firmie telekomunikacyjnej na Kubie, gdzie się urodziłem.',
    ],
    onThisSite: 'Na tej stronie',
    siteLinks: {
      experience: 'gdzie pracowałem.',
      projects: 'MyPetLogger i inne rzeczy, które zbudowałem.',
      skills: 'języki, frameworki i narzędzia.',
      travel: 'miejsca, w których byłem.',
      links: 'strony warte odwiedzenia.',
      contact: 'e-mail i profile.',
    },
    facts: 'W skrócie',
    basedIn: 'Miejsce',
    location: 'Melbourne, Floryda',
    availableFor: 'Szukam',
    availability: 'pracy na etat lub zleceń freelance',
    email: 'E-mail',
    resume: 'CV',
    resumeLink: 'PDF, po angielsku',
    code: 'Kod',
  },

  experience: {
    intro: 'Od najnowszych.',
    present: 'obecnie',
    jobs: {
      wels: {
        role: 'Programista',
        company: 'WELS Systems Foundation',
        city: 'Miami, Floryda',
        description:
          'Zaprojektowałem i wdrożyłem mikroserwisy serverless w Google Cloud dla platformy PreK.Club, optymalizując wydajność i skalowalność bazy danych NoSQL. Tworzyłem wydajne aplikacje w Angularze z renderowaniem po stronie serwera (SSR), osiągając bardzo dobre wyniki SEO i Core Web Vitals. Zbudowałem bezpieczne procesy płatności oparte na Stripe API i webhookach w TypeScripcie. Usprawniłem cykl wytwarzania oprogramowania, wdrażając zautomatyzowane pipeline’y CI/CD w GitHub Actions i Azure Pipelines.',
      },
      freelance: {
        role: 'Programista freelancer',
        company: 'Freelancing',
        city: 'Miami, Floryda',
        description:
          'Dostarczałem dopasowane rozwiązania full-stack dla różnych klientów, skupiając się na responsywnych aplikacjach webowych i optymalizacji wydajności. Budowałem skalowalne MVP w TypeScripcie, Angularze i Node.js oraz integrowałem zewnętrzne API, aby rozszerzyć ich funkcjonalność. Odpowiadałem za cały cykl wytwarzania oprogramowania: projektowanie UI/UX, wdrożenia w chmurze GCP/AWS i doradztwo techniczne, tak aby architektura oprogramowania odpowiadała celom biznesowym.',
      },
      etecsa: {
        role: 'Programista (staż)',
        company: 'ETECSA',
        city: 'Pinar del Río, Kuba',
        description:
          'Stworzyłem w Node.js i MongoDB system full-stack do zarządzania naprawami linii stacjonarnych, który wyraźnie usprawnił wewnętrzne procesy i poprawił efektywność obsługi klientów. Napisałem własne skrypty automatyzujące przydział pracowników, generujące w czasie rzeczywistym listy wyjazdów dla ekip naprawczych w całej prowincji Pinar del Río. Zajmowałem się wydajnością bazy danych i automatyzacją procesów, aby unowocześnić przestarzałe procedury utrzymania sieci telekomunikacyjnej.',
      },
    },
  },

  projects: {
    introBefore:
      'Od stron działających produkcyjnie po projekty ze studiów, od których wszystko się zaczęło. Wszystko poza MyPetLogger jest dostępne jako open source na ',
    githubLinkText: 'GitHubie',
    introAfter: '.',
    website: 'Strona',
    appStore: 'App Store',
    source: 'Kod źródłowy',
    status: { live: 'działa', wip: 'w trakcie', archived: 'zarchiwizowany' },
    items: {
      mypetlogger: {
        name: 'MyPetLogger',
        description:
          'Prywatny dziennik zdrowia zwierząt na iOS i Androida, działający w modelu offline-first. Wydawcą jest LC&V Systems LLC, której jestem współzałożycielem i głównym programistą. Każde zwierzę ma własną oś czasu z wizytami u weterynarza, szczepieniami, lekami, wagą, spacerami, karmieniem i dokumentami. Wszystko zapisane na urządzeniu, bez kont i bez śledzenia.',
        highlights: [
          'Natywne aplikacje: Swift i SwiftUI na iOS, Kotlin i Jetpack Compose na Androidzie',
          'Offline-first: wszystkie wpisy zostają na urządzeniu, bez rejestracji i bez analityki',
          'Dokumentacja medyczna, przypomnienia o lekach, wykresy wagi, spacery z zapisem trasy GPS, harmonogramy opieki i dokumenty',
          'W App Store od kwietnia 2026 roku',
        ],
      },
      victorvento: {
        name: 'victorvento.net',
        description:
          'Ta strona: prosta, tekstowa strona osobista w 33 językach. Angular 21 z komponentami standalone i sygnałami, prerenderowany do statycznego HTML-a podczas builda i serwowany z Netlify.',
        highlights: [
          'Każda trasa jest prerenderowana, więc strony ładują się jako zwykły HTML i są w pełni indeksowane przez wyszukiwarki',
          'Osobne tytuły, opisy, kanoniczne adresy URL, linki hreflang i dane strukturalne dla każdej strony; mapa witryny generowana po każdym buildzie',
          'Jeden arkusz stylów poniżej 60 linii, tylko czcionki systemowe, żadnych skryptów firm trzecich',
        ],
      },
      devideas: {
        name: 'Developer Website Ideas',
        description:
          'Otwartoźródłowa galeria ponad 240 portfolio programistów, rozwijana przez społeczność. Każdy może dodać swoją stronę jednolinijkowym pull requestem; aplikacja działa na Angularze z renderowaniem po stronie serwera dla szybkości i SEO.',
        highlights: [
          'GitHub Actions sprawdzają każdy pull request (format pól, tylko adresy HTTPS, wykrywanie duplikatów) i uruchamiają testy jednostkowe',
          'Interfejs z wyszukiwaniem i filtrami zbudowany z komponentów standalone Angulara',
          'Cała treść mieści się w jednym pliku Markdown, więc strona obywa się bez bazy danych',
        ],
      },
      mypetloggerWeb: {
        name: 'Strona MyPetLogger',
        description:
          'Strona marketingowa MyPetLogger, aplikacji-dziennika dla zwierząt na iOS i Androida, która stawia na prywatność. Czysty HTML, CSS i JavaScript bez frameworka, przetłumaczona na 15 języków za pomocą własnego generatora stron w Pythonie.',
        highlights: [
          'Skrypt budujący w Pythonie generuje każdą stronę w każdej wersji językowej, łącznie z arabską pisaną od prawej do lewej',
          'Metadane Open Graph, mapa witryny i robots.txt dla każdego języka na potrzeby międzynarodowego SEO',
          'Wdrożona na Netlify z własnymi nagłówkami bezpieczeństwa i przekierowaniami',
        ],
      },
      airport: {
        name: 'System zarządzania lotniskiem',
        description:
          'Aplikacja desktopowa do codziennej obsługi lotniska: planowanie lotów, sprzedaż biletów, obsługa pasażerów i raporty przychodów. Napisana w C# WinForms na .NET z bazą danych SQLite.',
        highlights: [
          'Generyczna lista wiązana (ILista<E>) napisana od zera jako warstwa danych w pamięci',
          'Raporty przychodów dla każdego lotu i dla wybranego okresu, z walidacją bezpośrednio w formularzu',
          'Udostępniana w kolejnych wersjach z udokumentowanym changelogiem',
        ],
      },
      karnaugh: {
        name: 'Kalkulator tablic Karnaugha',
        description:
          'Program desktopowy do upraszczania funkcji logicznych: wypełniasz tablicę Karnaugha dla 2, 3 lub 4 zmiennych i dostajesz zminimalizowane wyrażenie. Java z interfejsem w Swingu.',
        highlights: [
          'Algorytm grupowania najpierw szuka największych poprawnych grup (16, 8, 4, potem 2 pola), aby uzyskać najprostsze wyrażenie',
          'Osobny solver dla każdego rozmiaru tablicy w ramach jednego interaktywnego interfejsu',
        ],
      },
      statistics: {
        name: 'Kalkulator zmiennych statystycznych',
        description:
          'Narzędzie wiersza poleceń, które zamienia surowe dane w szeregi rozdzielcze i oblicza miary tendencji centralnej (średnią, medianę, dominantę) oraz miary rozproszenia. Zespołowy projekt w C++ ze studiów.',
        highlights: [
          'Obsługuje zmienne dyskretne i ciągłe, z licznościami bezwzględnymi, względnymi i skumulowanymi',
          'Tabela częstości przechowywana w samodzielnie napisanej liście dwukierunkowej',
        ],
      },
    },
    terms: { Algorithms: 'Algorytmy', 'Data structures': 'Struktury danych', Statistics: 'Statystyka' },
  },

  skills: {
    groups: [
      {
        category: 'Frontend',
        skills: ['Angular', 'TypeScript', 'JavaScript (ES6+)', 'SSR (renderowanie po stronie serwera)', 'RxJS', 'HTML5 / CSS3', 'SCSS / Bootstrap', 'Material Design'],
      },
      {
        category: 'Aplikacje mobilne',
        skills: ['Swift', 'SwiftUI', 'Kotlin', 'Jetpack Compose', 'iOS', 'Android', 'Aplikacje offline-first'],
      },
      {
        category: 'Backend i chmura',
        skills: ['Node.js', 'Google Cloud Platform (GCP)', 'Architektura serverless', 'Mikroserwisy', 'REST API', 'Integracja ze Stripe / webhooki'],
      },
      {
        category: 'AI',
        skills: ['Prompt engineering', 'Asystenci AI do programowania', 'Integracja z API modeli LLM', 'Ustrukturyzowane odpowiedzi i function calling', 'Agenci AI i MCP', 'Ewaluacja LLM', 'Google Vertex AI / Gemini', 'Lokalizacja wspomagana przez AI'],
      },
      {
        category: 'Bazy danych i DevOps',
        skills: ['NoSQL (MongoDB / Firestore)', 'SQL', 'GitHub Actions', 'Azure Pipelines', 'Git / GitHub', 'YAML', 'Docker', 'Linux'],
      },
      {
        category: 'Inżynieria oprogramowania',
        skills: ['Optymalizacja SEO', 'Core Web Vitals', 'Procesy CI/CD', 'Agile / Scrum', 'Testy jednostkowe', 'Rozwiązywanie problemów'],
      },
    ],
  },

  travel: {
    intro: 'Miejsca, w których byłem. Urodzony na Kubie, mieszkam w Melbourne na Florydzie.',
    summary: (n) =>
      `Do tej pory: ${n.countries} ${countriesPl(n.countries)}, ${n.usStates} z 50 stanów USA oraz Dystrykt Kolumbii, ${n.mxStates} z 32 stanów Meksyku i ${n.caProvinces} z 13 prowincji i terytoriów Kanady.`,
    unitedStates: 'Stany Zjednoczone',
    mexico: 'Meksyk',
    canada: 'Kanada',
    caribbean: 'Karaiby i Ameryka Środkowa',
    withCities: (region, cities) => `${region} (${cities})`,
    places: {
      // US states (Polish Wikipedia names)
      Texas: 'Teksas',
      Florida: 'Floryda',
      Georgia: 'Georgia',
      Maryland: 'Maryland',
      Virginia: 'Wirginia',
      'West Virginia': 'Wirginia Zachodnia',
      Pennsylvania: 'Pensylwania',
      'North Carolina': 'Karolina Północna',
      'New Jersey': 'New Jersey',
      Delaware: 'Delaware',
      'New York': 'Nowy Jork',
      Connecticut: 'Connecticut',
      'South Carolina': 'Karolina Południowa',
      Alabama: 'Alabama',
      Mississippi: 'Missisipi',
      Louisiana: 'Luizjana',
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
      Colorado: 'Kolorado',
      'New Mexico': 'Nowy Meksyk',
      Arkansas: 'Arkansas',
      Nevada: 'Nevada',
      Arizona: 'Arizona',
      California: 'Kalifornia',
      Oregon: 'Oregon',
      Washington: 'Waszyngton',
      Idaho: 'Idaho',
      Montana: 'Montana',
      Utah: 'Utah',
      'District of Columbia': 'Dystrykt Kolumbii',
      // Canada
      Ontario: 'Ontario',
      // Mexico: states and cities
      'Quintana Roo': 'Quintana Roo',
      Cancún: 'Cancún',
      Chiapas: 'Chiapas',
      Tapachula: 'Tapachula',
      Oaxaca: 'Oaxaca',
      'Ciudad de México': 'Miasto Meksyk',
      'Mexico City': 'Miasto Meksyk',
      'Nuevo León': 'Nuevo León',
      Monterrey: 'Monterrey',
      Tamaulipas: 'Tamaulipas',
      Reynosa: 'Reynosa',
    },
  },

  links: {
    intro: 'Zakątki internetu, które warto odwiedzić.',
    items: {
      'https://dimden.dev/': 'Strona osobista, która zainspirowała jedną z wcześniejszych wersji tej witryny.',
      'https://neocities.org/': 'Darmowy hosting dla osobistych stron. Podtrzymuje przy życiu dawny internet.',
      'https://32bit.cafe/': 'Społeczność miłośników osobistych stron internetowych.',
      'https://angular.dev/': 'Framework, na którym zbudowana jest ta strona.',
      'https://news.ycombinator.com/': 'Moja codzienna porcja wiadomości ze świata technologii.',
    },
  },

  contact: {
    beforeEmail: 'Masz pytanie, propozycję współpracy albo po prostu chcesz się przywitać? Napisz do mnie na adres ',
    afterEmail: '. Czytam każdą wiadomość.',
    elsewhere: 'Gdzie indziej',
    resumeHeading: 'CV',
    resumeLink: 'Pobierz CV (PDF, po angielsku)',
  },

  notFound: {
    title: 'Nie znaleziono strony',
    beforeLink: 'Pod tym adresem nic nie ma. Zajrzyj na ',
    homeLink: 'stronę główną',
    afterLink: '.',
  },
};
