import { Content } from './types';

export const sv: Content = {
  punct: { colon: ': ', listSep: ', ', period: '.' },

  meta: {
    homeTitle: 'Victor Vento | Mjukvaruutvecklare',
    descriptions: {
      home: 'Victor Vento är mjukvaruutvecklare i Melbourne, FL, och bygger snabba appar med Angular, TypeScript och Node.js på Google Cloud. Erfarenhet, projekt och mer.',
      experience:
        'Victor Ventos erfarenhet: serverless-mikrotjänster på Google Cloud, Angular med SSR, Stripe-betalningar och CI/CD, från WELS Systems Foundation till frilans.',
      projects:
        'Victor Ventos projekt: MyPetLogger, en native husdjursapp för iOS och Android, Angular med SSR, en sajt på 15 språk och skrivbordsverktyg i C#, Java och C++.',
      skills:
        'Victor Ventos teknikstack: Angular, TypeScript, RxJS, Node.js, Google Cloud, Swift, Kotlin, serverless-mikrotjänster, NoSQL, SQL, Docker och GitHub Actions.',
      travel: 'Alla platser Victor Vento har besökt: 41 amerikanska delstater plus DC, Mexiko, Kanada, Centralamerika och Karibien, sorterade efter land och region.',
      links: 'Webbplatser som Victor Vento rekommenderar: personliga sajter, communityn och användbara verktyg. Hörn av internet som är värda ett besök.',
      contact: 'Kontakta Victor Vento, mjukvaruutvecklare i Melbourne, Florida, via mejl, GitHub, LinkedIn och andra profiler. Cv finns att ladda ner som pdf.',
      notFound: 'Den här sidan finns inte på victorvento.net. Gå till startsidan för Victor Vento, mjukvaruutvecklare i Melbourne, Florida, med projekt och erfarenhet.',
    },
  },

  nav: {
    home: 'Start',
    experience: 'Erfarenhet',
    projects: 'Projekt',
    skills: 'Kompetenser',
    travel: 'Resor',
    links: 'Länkar',
    contact: 'Kontakt',
  },
  navLabel: 'Huvudmeny',
  languagesLabel: 'Språk',
  moreLanguages: 'Fler språk',

  home: {
    bio: [
      'Jag heter Victor och är mjukvaruutvecklare i Melbourne, Florida.',
      'På WELS Systems Foundation bygger jag PreK.Club: frontenden i Angular, Node.js-tjänsterna bakom den på Google Cloud och Stripe-betalningarna däremellan.',
      'Vid sidan av det har jag varit med och grundat MyPetLogger, en app för iPhone och Android om husdjurens hälsa som sparar allt i din telefon.',
      'Innan dess frilansade jag, och ännu tidigare var jag praktikant på ETECSA, telebolaget på Kuba, där jag är född.',
    ],
    onThisSite: 'På den här sajten',
    siteLinks: {
      experience: 'där jag har jobbat.',
      projects: 'MyPetLogger och annat jag har byggt.',
      skills: 'språk, ramverk och verktyg.',
      travel: 'platser jag har varit på.',
      links: 'sajter som är värda ett besök.',
      contact: 'mejl och profiler.',
    },
    facts: 'Fakta',
    basedIn: 'Bor i',
    location: 'Melbourne, Florida',
    availableFor: 'Tillgänglig för',
    availability: 'Heltidstjänster och frilansuppdrag',
    email: 'Mejl',
    resume: 'Cv',
    resumeLink: 'pdf, på engelska',
    code: 'Kod',
  },

  experience: {
    intro: 'Senaste först.',
    present: 'nu',
    jobs: {
      wels: {
        role: 'Mjukvaruutvecklare',
        company: 'WELS Systems Foundation',
        city: 'Miami, Florida',
        description:
          'Designade och driftsatte serverless-mikrotjänster på Google Cloud för plattformen PreK.Club och optimerade NoSQL-databasens prestanda och skalbarhet. Utvecklade snabba Angular-applikationer med server-side rendering (SSR) för toppresultat i SEO och Core Web Vitals. Byggde säkra betalflöden med Stripes API och webhooks i TypeScript. Effektiviserade utvecklingsprocessen med automatiserade CI/CD-pipelines i GitHub Actions och Azure Pipelines.',
      },
      freelance: {
        role: 'Frilansande mjukvaruutvecklare',
        company: 'Frilans',
        city: 'Miami, Florida',
        description:
          'Levererade skräddarsydda fullstacklösningar till olika kunder, med fokus på responsiva webbapplikationer och prestandaoptimering. Byggde skalbara MVP:er med TypeScript, Angular och Node.js och integrerade tredjeparts-API:er för utökad funktionalitet. Ansvarade för hela utvecklingscykeln, från UI/UX-design och molndriftsättning på GCP/AWS till teknisk rådgivning för att anpassa mjukvaruarkitekturen efter verksamhetens mål.',
      },
      etecsa: {
        role: 'Praktikant inom mjukvaruutveckling',
        company: 'ETECSA',
        city: 'Pinar del Río, Kuba',
        description:
          'Utvecklade ett fullstacksystem för hantering av reparationer av fasta telefonlinjer med Node.js och MongoDB, vilket avsevärt förenklade interna arbetsflöden och effektiviserade kundservicen. Tog fram egna automatiseringsskript för bättre resursplanering som i realtid genererade insatslistor för nätets reparationsteam i hela Pinar del Río. Fokuserade på databasprestanda och processautomatisering för att modernisera föråldrade underhållsrutiner inom telekom.',
      },
    },
  },

  projects: {
    introBefore:
      'Från webbplatser i produktion till universitetsprojekten där allt började. Allt utom MyPetLogger är öppen källkod på ',
    githubLinkText: 'GitHub',
    introAfter: '.',
    website: 'Webbplats',
    appStore: 'App Store',
    source: 'Källkod',
    status: { live: 'live', wip: 'pågående', archived: 'arkiverat' },
    items: {
      mypetlogger: {
        name: 'MyPetLogger',
        description:
          'En privat hälsodagbok för husdjur som fungerar offline, för iOS och Android, utgiven av LC&V Systems LLC, där jag är medgrundare och huvudutvecklare. En tidslinje per djur för veterinärbesök, vaccinationer, mediciner, vikt, promenader, utfodring och dokument, allt sparat på enheten utan konton och utan spårning.',
        highlights: [
          'Native appar: Swift och SwiftUI på iOS, Kotlin och Jetpack Compose på Android',
          'Offline först: all data finns på enheten, utan registrering och utan analysverktyg',
          'Omfattar journaler, medicinpåminnelser, viktdiagram, promenader med GPS-spårning, skötselscheman och dokument',
          'Släpptes på App Store i april 2026',
        ],
      },
      victorvento: {
        name: 'victorvento.net',
        description:
          'Den här sajten: en enkel, textfokuserad personlig webbplats på 33 språk. Angular 21 med standalone-komponenter och signals, förrenderad till statisk HTML vid bygget och publicerad via Netlify.',
        highlights: [
          'Varje route är förrenderad, så sidorna laddas som vanlig HTML och kan indexeras fullt ut av sökmotorer',
          'Egen titel, beskrivning, kanonisk URL, hreflang-länkar och strukturerad data per sida; sitemap genereras efter varje bygge',
          'En enda stilmall på under 60 rader, bara systemtypsnitt, inga skript från tredje part',
        ],
      },
      devideas: {
        name: 'Developer Website Ideas',
        description:
          'Ett communitydrivet galleri med öppen källkod och över 240 utvecklarportfolior. Vem som helst kan lägga till sin sajt med en pull request på en rad; appen är byggd i Angular med server-side rendering för snabbhet och SEO.',
        highlights: [
          'GitHub Actions validerar varje pull request (fältformat, enbart https-URL:er, upptäckt av dubbletter) och kör enhetstesterna',
          'Sökbart, filtrerbart gränssnitt byggt av standalone-komponenter i Angular',
          'Innehållet ligger i en enda Markdown-fil, så hela sajten klarar sig utan databas',
        ],
      },
      mypetloggerWeb: {
        name: 'MyPetLoggers webbplats',
        description:
          'Marknadsföringssajt för MyPetLogger, en integritetsfokuserad dagboksapp för husdjur på iOS och Android. HTML, CSS och JavaScript utan ramverk, översatt till 15 språk med en egen sajtgenerator i Python.',
        highlights: [
          'Ett byggskript i Python genererar varje sida för varje språk, inklusive arabiska som skrivs från höger till vänster',
          'Open Graph-metadata, sitemap och robots.txt per språk för internationell SEO',
          'Publicerad på Netlify med egna säkerhetsheaders och omdirigeringar',
        ],
      },
      airport: {
        name: 'System för flygplatsadministration',
        description:
          'Skrivbordsprogram för den dagliga driften på en flygplats: schemalägga flyg, sälja biljetter, hantera passagerare och rapportera intäkter. Byggt med C# WinForms på .NET och en SQLite-databas.',
        highlights: [
          'Implementerade en generisk länkad lista (ILista<E>) från grunden som datalager i minnet',
          'Intäktsrapporter per flyg och per datumintervall, med validering direkt i formulären',
          'Släppt i versionerade releaser med dokumenterad ändringslogg',
        ],
      },
      karnaugh: {
        name: 'Karnaughdiagramlösare',
        description:
          'Skrivbordsverktyg som förenklar booleska funktioner: fyll i ett Karnaughdiagram med 2, 3 eller 4 variabler så får du tillbaka det minimerade uttrycket. Java med ett Swing-gränssnitt.',
        highlights: [
          'Grupperingsalgoritmen letar först efter de största giltiga grupperna (16, 8, 4 och sedan 2 celler) för att ge det enklaste uttrycket',
          'En separat lösare per diagramstorlek bakom ett gemensamt interaktivt gränssnitt',
        ],
      },
      statistics: {
        name: 'Kalkylator för statistiska variabler',
        description:
          'Kommandoradsverktyg som gör om rådata till klassindelade frekvenstabeller och beräknar lägesmått (medelvärde, median, typvärde) och spridningsmått. Ett grupprojekt i C++ från universitetet.',
        highlights: [
          'Hanterar diskreta och kontinuerliga variabler, med absoluta, relativa och kumulativa frekvenser',
          'Frekvenstabellen lagras i en egenskriven dubbellänkad lista',
        ],
      },
    },
    terms: { Algorithms: 'Algoritmer', 'Data structures': 'Datastrukturer', Statistics: 'Statistik' },
  },

  skills: {
    groups: [
      {
        category: 'Frontend',
        skills: ['Angular', 'TypeScript', 'JavaScript (ES6+)', 'SSR (server-side rendering)', 'RxJS', 'HTML5 / CSS3', 'SCSS / Bootstrap', 'Material Design'],
      },
      {
        category: 'Mobil',
        skills: ['Swift', 'SwiftUI', 'Kotlin', 'Jetpack Compose', 'iOS', 'Android', 'Offline first-appar'],
      },
      {
        category: 'Backend och moln',
        skills: ['Node.js', 'Google Cloud Platform (GCP)', 'Serverless-arkitektur', 'Mikrotjänster', 'REST-API:er', 'Stripe-integration / webhooks'],
      },
      {
        category: 'AI',
        skills: ['Prompt engineering', 'AI-kodassistenter', 'Integration av LLM-API:er', 'Strukturerad output och function calling', 'AI-agenter och MCP', 'Utvärdering av LLM:er', 'Google Vertex AI / Gemini', 'AI-stödd lokalisering'],
      },
      {
        category: 'Databaser och DevOps',
        skills: ['NoSQL (MongoDB / Firestore)', 'SQL', 'GitHub Actions', 'Azure Pipelines', 'Git / GitHub', 'YAML', 'Docker', 'Linux'],
      },
      {
        category: 'Mjukvaruutveckling',
        skills: ['Sökmotoroptimering (SEO)', 'Core Web Vitals', 'CI/CD-flöden', 'Agile / Scrum', 'Enhetstestning', 'Problemlösning'],
      },
    ],
  },

  travel: {
    intro: 'Platser jag har varit på. Född på Kuba, bor i Melbourne, Florida.',
    summary: (n) =>
      `Hittills: ${n.countries} ${n.countries === 1 ? 'land' : 'länder'}, ${n.usStates} av USA:s 50 delstater plus DC, ${n.mxStates} av Mexikos 32 delstater och ${n.caProvinces} av Kanadas 13 provinser och territorier.`,
    unitedStates: 'USA',
    mexico: 'Mexiko',
    canada: 'Kanada',
    caribbean: 'Karibien och Centralamerika',
    withCities: (region, cities) => `${region} (${cities})`,
    places: {
      // US states (Swedish Wikipedia names)
      Texas: 'Texas',
      Florida: 'Florida',
      Georgia: 'Georgia',
      Maryland: 'Maryland',
      Virginia: 'Virginia',
      'West Virginia': 'West Virginia',
      Pennsylvania: 'Pennsylvania',
      'North Carolina': 'North Carolina',
      'New Jersey': 'New Jersey',
      Delaware: 'Delaware',
      'New York': 'New York',
      Connecticut: 'Connecticut',
      'South Carolina': 'South Carolina',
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
      'New Mexico': 'New Mexico',
      Arkansas: 'Arkansas',
      Nevada: 'Nevada',
      Arizona: 'Arizona',
      California: 'Kalifornien',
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
      'Ciudad de México': 'Mexico City',
      'Mexico City': 'Mexico City',
      'Nuevo León': 'Nuevo León',
      Monterrey: 'Monterrey',
      Tamaulipas: 'Tamaulipas',
      Reynosa: 'Reynosa',
    },
  },

  links: {
    intro: 'Hörn av internet som är värda ett besök.',
    items: {
      'https://dimden.dev/': 'Den personliga sajten som inspirerade en tidigare version av den här.',
      'https://neocities.org/': 'Gratis webbhotell för den personliga webben. Håller det gamla internet vid liv.',
      'https://32bit.cafe/': 'En community för entusiaster av personliga webbplatser.',
      'https://angular.dev/': 'Ramverket som den här sajten är byggd med.',
      'https://news.ycombinator.com/': 'Min dagliga dos av tekniknyheter.',
    },
  },

  contact: {
    beforeEmail: 'Har du en fråga, ett erbjudande eller vill du bara säga hej? Mejla mig på ',
    afterEmail: '. Jag läser alla mejl.',
    elsewhere: 'På andra ställen',
    resumeHeading: 'Cv',
    resumeLink: 'Ladda ner mitt cv (pdf, på engelska)',
  },

  notFound: {
    title: 'Sidan hittades inte',
    beforeLink: 'Det finns inget på den här adressen. Prova ',
    homeLink: 'startsidan',
    afterLink: '.',
  },
};
