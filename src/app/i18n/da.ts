import { Content } from './types';

export const da: Content = {
  punct: { colon: ': ', listSep: ', ', period: '.' },

  meta: {
    homeTitle: 'Victor Vento | Softwareudvikler',
    descriptions: {
      home: 'Victor Vento er softwareudvikler i Melbourne, Florida, og bygger hurtige apps med Angular, TypeScript og Node.js på Google Cloud. Erfaring, projekter og mere.',
      experience:
        'Victor Ventos erfaring: serverless-mikrotjenester på Google Cloud, Angular med SSR, Stripe-betalinger og CI/CD, fra WELS Systems Foundation til freelance.',
      projects:
        'Victor Ventos projekter: MyPetLogger, en native kæledyrsapp til iOS og Android, Angular med SSR, et site på 15 sprog og desktopværktøjer i C#, Java og C++.',
      skills:
        'Victor Ventos tech stack: Angular, TypeScript, RxJS, Node.js, Google Cloud, Swift, Kotlin, serverless-mikrotjenester, NoSQL, SQL, Docker og GitHub Actions.',
      travel: 'Alle de steder, Victor Vento har været: 41 amerikanske delstater plus DC, Mexico, Canada, Mellemamerika og Caribien, sorteret efter land og region.',
      links: 'Websites, som Victor Vento anbefaler: personlige sites, fællesskaber og nyttige værktøjer. Hjørner af internettet, der er et besøg værd.',
      contact: 'Kontakt Victor Vento, softwareudvikler i Melbourne, Florida, via e-mail, GitHub, LinkedIn og andre profiler. CV kan downloades som PDF.',
      notFound: 'Denne side findes ikke på victorvento.net. Gå til forsiden for Victor Vento, softwareudvikler i Melbourne, Florida, med projekter og erfaring.',
    },
  },

  nav: {
    home: 'Forside',
    experience: 'Erfaring',
    projects: 'Projekter',
    skills: 'Kompetencer',
    travel: 'Rejser',
    links: 'Links',
    contact: 'Kontakt',
  },
  navLabel: 'Hovedmenu',
  languagesLabel: 'Sprog',
  moreLanguages: 'Flere sprog',

  home: {
    bio: [
      'Jeg hedder Victor og er softwareudvikler i Melbourne, Florida.',
      'Hos WELS Systems Foundation bygger jeg PreK.Club: frontenden i Angular, Node.js-tjenesterne bag den på Google Cloud og Stripe-betalingerne midt imellem.',
      'Ved siden af er jeg medstifter af MyPetLogger, en app til iPhone og Android om kæledyrs sundhed, som gemmer alt på din telefon.',
      'Før det var jeg freelancer, og endnu tidligere var jeg praktikant hos ETECSA, telefonselskabet på Cuba, hvor jeg er født.',
    ],
    onThisSite: 'På dette site',
    siteLinks: {
      experience: 'hvor jeg har arbejdet.',
      projects: 'MyPetLogger og andre ting, jeg har bygget.',
      skills: 'sprog, frameworks og værktøjer.',
      travel: 'steder, jeg har været.',
      links: 'sites, der er et besøg værd.',
      contact: 'e-mail og profiler.',
    },
    facts: 'Fakta',
    basedIn: 'Bor i',
    location: 'Melbourne, Florida',
    availableFor: 'Tilgængelig for',
    availability: 'Fuldtidsstillinger og freelanceopgaver',
    email: 'E-mail',
    resume: 'CV',
    resumeLink: 'PDF, på engelsk',
    code: 'Kode',
  },

  experience: {
    intro: 'Nyeste først.',
    present: 'nu',
    jobs: {
      wels: {
        role: 'Softwareudvikler',
        company: 'WELS Systems Foundation',
        city: 'Miami, Florida',
        description:
          'Designede og udrullede serverless-mikrotjenester på Google Cloud til platformen PreK.Club og optimerede NoSQL-databasens ydeevne og skalerbarhed. Udviklede hurtige Angular-applikationer med server-side rendering (SSR) for fremragende SEO-målinger og Core Web Vitals. Byggede sikre betalingsflows via Stripes API og webhooks i TypeScript. Effektiviserede udviklingsforløbet med automatiserede CI/CD-pipelines i GitHub Actions og Azure Pipelines.',
      },
      freelance: {
        role: 'Freelance softwareudvikler',
        company: 'Freelance',
        city: 'Miami, Florida',
        description:
          'Leverede skræddersyede full stack-løsninger til forskellige kunder med fokus på responsive webapplikationer og optimering af ydeevne. Byggede skalerbare MVP’er med TypeScript, Angular og Node.js og integrerede tredjeparts-API’er for at udvide funktionaliteten. Stod for hele udviklingsforløbet, fra UI/UX-design og cloud-udrulning på GCP/AWS til teknisk rådgivning, så softwarearkitekturen passede til forretningens mål.',
      },
      etecsa: {
        role: 'Praktikant i softwareudvikling',
        company: 'ETECSA',
        city: 'Pinar del Río, Cuba',
        description:
          'Udviklede et full stack-system til styring af reparationer på fastnettet med Node.js og MongoDB, som gjorde de interne arbejdsgange markant enklere og kundeservicen mere effektiv. Skrev egne automatiseringsscripts til bedre fordeling af medarbejdere, som i realtid genererede indsatslister til netværkets reparationshold i hele Pinar del Río. Fokuserede på databaseydeevne og procesautomatisering for at modernisere forældede vedligeholdelsesrutiner inden for telekommunikation.',
      },
    },
  },

  projects: {
    introBefore:
      'Fra websites i produktion til universitetsprojekterne, hvor det hele begyndte. Alt undtagen MyPetLogger er open source på ',
    githubLinkText: 'GitHub',
    introAfter: '.',
    website: 'Website',
    appStore: 'App Store',
    source: 'Kildekode',
    status: { live: 'live', wip: 'under udvikling', archived: 'arkiveret' },
    items: {
      mypetlogger: {
        name: 'MyPetLogger',
        description:
          'En privat sundhedsdagbog til kæledyr, bygget offline first, til iOS og Android og udgivet af LC&V Systems LLC, hvor jeg er medstifter og lead developer. Én tidslinje pr. dyr til dyrlægebesøg, vaccinationer, medicin, vægt, gåture, fodring og dokumenter, alt sammen gemt på enheden uden konti og uden tracking.',
        highlights: [
          'Native apps: Swift og SwiftUI på iOS, Kotlin og Jetpack Compose på Android',
          'Offline first: alle data ligger på enheden, uden oprettelse og uden analytics',
          'Dækker journaler, påmindelser om medicin, vægtgrafer, gåture med GPS-sporing, plejeplaner og dokumenter',
          'Udkom i App Store i april 2026',
        ],
      },
      victorvento: {
        name: 'victorvento.net',
        description:
          'Dette site: et enkelt, tekstbaseret personligt website på 33 sprog. Angular 21 med standalone components og signals, prerenderet til statisk HTML ved build og hostet på Netlify.',
        highlights: [
          'Alle routes er prerenderet, så siderne indlæses som almindelig HTML og kan indekseres fuldt ud af søgemaskiner',
          'Egen titel, beskrivelse, kanonisk URL, hreflang-links og strukturerede data pr. side; sitemap genereres efter hvert build',
          'Ét stylesheet på under 60 linjer, kun systemskrifttyper, ingen scripts fra tredjeparter',
        ],
      },
      devideas: {
        name: 'Developer Website Ideas',
        description:
          'Et open source-galleri drevet af fællesskabet med over 240 udviklerporteføljer. Alle kan tilføje deres site med et pull request på én linje; appen er bygget i Angular med server-side rendering for hastighed og SEO.',
        highlights: [
          'GitHub Actions validerer hvert pull request (feltformat, kun https-URL’er, registrering af dubletter) og kører unittestene',
          'Søgbar, filtrerbar brugerflade bygget af standalone Angular-komponenter',
          'Indholdet ligger i én enkelt Markdown-fil, så hele sitet klarer sig uden database',
        ],
      },
      mypetloggerWeb: {
        name: 'MyPetLoggers website',
        description:
          'Marketingsite for MyPetLogger, en privatlivsvenlig dagbogsapp til kæledyr på iOS og Android. HTML, CSS og JavaScript uden framework, oversat til 15 sprog med en egen sitegenerator i Python.',
        highlights: [
          'Et build-script i Python genererer hver side på hvert sprog, også arabisk, der skrives fra højre mod venstre',
          'Open Graph-metadata, sitemap og robots.txt pr. sprog for international SEO',
          'Hostet på Netlify med egne sikkerhedsheadere og redirects',
        ],
      },
      airport: {
        name: 'Administrationssystem til lufthavne',
        description:
          'Desktopprogram til den daglige drift af en lufthavn: planlægge fly, sælge billetter, administrere passagerer og rapportere omsætning. Bygget med C# WinForms på .NET og en SQLite-database.',
        highlights: [
          'Implementerede en generisk hægtet liste (ILista<E>) fra bunden som datalag i hukommelsen',
          'Omsætningsrapporter pr. fly og pr. periode, med validering direkte i formularerne',
          'Udgivet i versionerede releases med en dokumenteret changelog',
        ],
      },
      karnaugh: {
        name: 'Karnaugh-kortløser',
        description:
          'Desktopværktøj, der forenkler boolske funktioner: udfyld et Karnaugh-kort med 2, 3 eller 4 variable, og du får det minimerede udtryk tilbage. Java med en Swing-brugerflade.',
        highlights: [
          'Grupperingsalgoritmen leder først efter de største gyldige grupper (16, 8, 4 og derefter 2 celler) for at give det enkleste udtryk',
          'En separat løser for hver kortstørrelse bag én samlet interaktiv brugerflade',
        ],
      },
      statistics: {
        name: 'Lommeregner til statistiske variable',
        description:
          'Kommandolinjeværktøj, der omdanner rådata til grupperede hyppighedstabeller og beregner centralmål (middelværdi, median, typetal) og spredningsmål. Et gruppeprojekt i C++ fra universitetet.',
        highlights: [
          'Håndterer diskrete og kontinuerte variable med absolutte, relative og kumulerede hyppigheder',
          'Hyppighedstabellen ligger i en selvskrevet dobbelthægtet liste',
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
        skills: ['Swift', 'SwiftUI', 'Kotlin', 'Jetpack Compose', 'iOS', 'Android', 'Offline first-apps'],
      },
      {
        category: 'Backend og cloud',
        skills: ['Node.js', 'Google Cloud Platform (GCP)', 'Serverless-arkitektur', 'Mikrotjenester', 'REST-API’er', 'Stripe-integration / webhooks'],
      },
      {
        category: 'AI',
        skills: ['Prompt engineering', 'AI-kodeassistenter', 'Integration af LLM-API’er', 'Struktureret output og function calling', 'AI-agenter og MCP', 'Evaluering af LLM’er', 'Google Vertex AI / Gemini', 'AI-understøttet lokalisering'],
      },
      {
        category: 'Databaser og DevOps',
        skills: ['NoSQL (MongoDB / Firestore)', 'SQL', 'GitHub Actions', 'Azure Pipelines', 'Git / GitHub', 'YAML', 'Docker', 'Linux'],
      },
      {
        category: 'Softwareudvikling',
        skills: ['Søgemaskineoptimering (SEO)', 'Core Web Vitals', 'CI/CD-workflows', 'Agile / Scrum', 'Unittest', 'Problemløsning'],
      },
    ],
  },

  travel: {
    intro: 'Steder, jeg har været. Født på Cuba, bor i Melbourne, Florida.',
    summary: (n) =>
      `Indtil videre: ${n.countries} ${n.countries === 1 ? 'land' : 'lande'}, ${n.usStates} af USA’s 50 delstater plus DC, ${n.mxStates} af Mexicos 32 delstater og ${n.caProvinces} af Canadas 13 provinser og territorier.`,
    unitedStates: 'USA',
    mexico: 'Mexico',
    canada: 'Canada',
    caribbean: 'Caribien og Mellemamerika',
    withCities: (region, cities) => `${region} (${cities})`,
    places: {
      // US states (Danish Wikipedia names)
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
      California: 'Californien',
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
    intro: 'Hjørner af internettet, der er et besøg værd.',
    items: {
      'https://dimden.dev/': 'Det personlige site, der inspirerede en tidligere version af dette.',
      'https://neocities.org/': 'Gratis hosting til det personlige web. Holder det gamle internet i live.',
      'https://32bit.cafe/': 'Et fællesskab for entusiaster af personlige websites.',
      'https://angular.dev/': 'Det framework, dette site er bygget med.',
      'https://news.ycombinator.com/': 'Min daglige dosis tech-nyheder.',
    },
  },

  contact: {
    beforeEmail: 'Har du et spørgsmål, en mulighed eller vil du bare sige hej? Skriv til mig på ',
    afterEmail: '. Jeg læser alle mails.',
    elsewhere: 'Andre steder',
    resumeHeading: 'CV',
    resumeLink: 'Download mit CV (PDF, på engelsk)',
  },

  notFound: {
    title: 'Siden blev ikke fundet',
    beforeLink: 'Der er intet på denne adresse. Prøv ',
    homeLink: 'forsiden',
    afterLink: '.',
  },
};
