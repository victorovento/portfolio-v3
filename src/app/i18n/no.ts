import { Content } from './types';

export const no: Content = {
  punct: { colon: ': ', listSep: ', ', period: '.' },

  meta: {
    homeTitle: 'Victor Vento | Programvareutvikler',
    descriptions: {
      home: 'Victor Vento er programvareutvikler i Melbourne i Florida og lager raske apper med Angular, TypeScript og Node.js på Google Cloud. Erfaring, prosjekter og mer.',
      experience:
        'Victor Ventos erfaring: serverløse mikrotjenester på Google Cloud, Angular med SSR, Stripe-betalinger og CI/CD, fra WELS Systems Foundation til frilans.',
      projects:
        'Prosjekter av Victor Vento: dyrehelseappen MyPetLogger (iOS og Android), Angular med SSR, et nettsted på 15 språk og skrivebordsverktøy i C#, Java og C++.',
      skills:
        'Victor Ventos teknologier: Angular, TypeScript, RxJS, Node.js, Google Cloud, Swift, Kotlin, serverløse mikrotjenester, NoSQL, SQL, Docker og GitHub Actions.',
      travel: 'Alle stedene Victor Vento har vært: 41 amerikanske delstater pluss DC, Mexico, Canada, Mellom-Amerika og Karibia, sortert etter land og region.',
      links: 'Nettsteder Victor Vento anbefaler: personlige nettsider, fellesskap og nyttige verktøy. Hjørner av internett som er verdt et besøk.',
      contact: 'Ta kontakt med Victor Vento, programvareutvikler i Melbourne i Florida: e-post, GitHub, LinkedIn og andre profiler, og CV-en som PDF.',
      notFound: 'Denne siden finnes ikke på victorvento.net. Gå til forsiden til Victor Vento, programvareutvikler i Florida, for prosjekter og erfaring.',
    },
  },

  nav: {
    home: 'Hjem',
    experience: 'Erfaring',
    projects: 'Prosjekter',
    skills: 'Ferdigheter',
    travel: 'Reiser',
    links: 'Lenker',
    contact: 'Kontakt',
  },
  navLabel: 'Hovedmeny',
  languagesLabel: 'Språk',
  moreLanguages: 'Flere språk',

  home: {
    bio: [
      'Jeg er Victor, programvareutvikler i Melbourne i Florida.',
      'Hos WELS Systems Foundation lager jeg PreK.Club: Angular-frontenden, Node.js-tjenestene bak den på Google Cloud og Stripe-betalingene imellom.',
      'Ved siden av er jeg medgründer av MyPetLogger, en helseapp for kjæledyr på iPhone og Android som lagrer alt på telefonen din.',
      'Før det jobbet jeg som frilanser, og før det igjen var jeg praktikant hos ETECSA, telefonselskapet på Cuba, der jeg er født.',
    ],
    onThisSite: 'På dette nettstedet',
    siteLinks: {
      experience: 'hvor jeg har jobbet.',
      projects: 'MyPetLogger og andre ting jeg har laget.',
      skills: 'språk, rammeverk og verktøy.',
      travel: 'steder jeg har vært.',
      links: 'nettsteder som er verdt et besøk.',
      contact: 'e-post og profiler.',
    },
    facts: 'Fakta',
    basedIn: 'Bor i',
    location: 'Melbourne, Florida',
    availableFor: 'Tilgjengelig for',
    availability: 'Faste stillinger og frilansoppdrag',
    email: 'E-post',
    resume: 'CV',
    resumeLink: 'PDF, på engelsk',
    code: 'Kode',
  },

  experience: {
    intro: 'Nyeste først.',
    present: 'nå',
    jobs: {
      wels: {
        role: 'Programvareutvikler',
        company: 'WELS Systems Foundation',
        city: 'Miami, Florida',
        description:
          'Designet og satte i drift serverløse mikrotjenester på Google Cloud for PreK.Club-plattformen, og optimaliserte ytelsen og skalerbarheten til NoSQL-databasen. Utviklet raske Angular-applikasjoner med server-side rendering (SSR) for svært gode resultater på SEO-målinger og Core Web Vitals. Bygde sikre betalingsflyter med Stripe API og webhooks i TypeScript. Effektiviserte utviklingsløpet med automatiserte CI/CD-pipelines i GitHub Actions og Azure Pipelines.',
      },
      freelance: {
        role: 'Frilans programvareutvikler',
        company: 'Frilans',
        city: 'Miami, Florida',
        description:
          'Leverte skreddersydde fullstack-løsninger til ulike kunder, med vekt på responsive webapplikasjoner og ytelsesoptimalisering. Brukte TypeScript, Angular og Node.js til å bygge skalerbare MVP-er, og integrerte tredjeparts-API-er for utvidet funksjonalitet. Hadde ansvar for hele utviklingsløpet, inkludert UI/UX-design, utrulling i skyen på GCP/AWS og teknisk rådgivning for å tilpasse programvarearkitekturen til forretningsmålene.',
      },
      etecsa: {
        role: 'Praktikant, programvareutvikling',
        company: 'ETECSA',
        city: 'Pinar del Río, Cuba',
        description:
          'Utviklet et fullstack-system for håndtering av reparasjoner på fasttelefonlinjer med Node.js og MongoDB, som forenklet interne arbeidsflyter betydelig og gjorde kundeservicen mer effektiv. Lagde egne automatiseringsskript for bedre fordeling av mannskap, som genererte utrykningslister i sanntid for reparasjonsteamene i nettet i hele Pinar del Río. Fokuserte på databaseytelse og prosessautomatisering for å modernisere eldre vedlikeholdsrutiner innen telekommunikasjon.',
      },
    },
  },

  projects: {
    introBefore:
      'Fra nettsteder i produksjon til universitetsprosjektene der alt startet. Alt unntatt MyPetLogger er åpen kildekode på ',
    githubLinkText: 'GitHub',
    introAfter: '.',
    website: 'Nettsted',
    appStore: 'App Store',
    source: 'Kildekode',
    status: { live: 'i drift', wip: 'under arbeid', archived: 'arkivert' },
    items: {
      mypetlogger: {
        name: 'MyPetLogger',
        description:
          'En privat helsedagbok for kjæledyr på iOS og Android, laget for å fungere offline. Utgitt av LC&V Systems LLC, der jeg er medgründer og hovedutvikler. Én tidslinje per dyr for veterinærbesøk, vaksiner, medisiner, vekt, turer, fôring og dokumenter, alt lagret på enheten uten konto og uten sporing.',
        highlights: [
          'Native apper: Swift og SwiftUI på iOS, Kotlin og Jetpack Compose på Android',
          'Offline-first: alle oppføringer blir liggende på enheten, uten registrering og uten analyseverktøy',
          'Dekker helsejournal, medisinpåminnelser, vektgrafer, turer med GPS-sporing, stellplaner og dokumenter',
          'Lansert i App Store i april 2026',
        ],
      },
      victorvento: {
        name: 'victorvento.net',
        description:
          'Dette nettstedet: en enkel, tekstbasert personlig nettside på 33 språk. Angular 21 med standalone-komponenter og signals, forhåndsrendret til statisk HTML ved bygging og servert fra Netlify.',
        highlights: [
          'Alle ruter er forhåndsrendret, så sidene lastes som ren HTML og kan indekseres fullt ut av søkemotorer',
          'Egne titler, beskrivelser, kanoniske URL-er, hreflang-lenker og strukturerte data per side; sitemap genereres etter hver bygging',
          'Ett stilark på under 60 linjer, bare systemfonter, ingen tredjepartsskript',
        ],
      },
      devideas: {
        name: 'Developer Website Ideas',
        description:
          'Et fellesskapsdrevet galleri med åpen kildekode og over 240 utviklerporteføljer. Hvem som helst kan legge til nettstedet sitt med en pull request på én linje; appen er laget i Angular med server-side rendering for fart og SEO.',
        highlights: [
          'GitHub Actions validerer hver pull request (feltformat, kun https-URL-er, duplikatsjekk) og kjører enhetstestene',
          'Søkbart og filtrerbart grensesnitt bygd med standalone Angular-komponenter',
          'Innholdet ligger i én enkelt Markdown-fil, så hele nettstedet klarer seg uten database',
        ],
      },
      mypetloggerWeb: {
        name: 'MyPetLogger-nettstedet',
        description:
          'Markedsføringsnettstedet for MyPetLogger, en personvernvennlig dagbokapp for kjæledyr på iOS og Android. HTML, CSS og JavaScript uten rammeverk, oversatt til 15 språk med en egenutviklet nettstedsgenerator i Python.',
        highlights: [
          'Et byggeskript i Python genererer alle sidene for hvert språk, inkludert arabisk fra høyre mot venstre',
          'Open Graph-metadata, sitemap og robots.txt per språk for internasjonal SEO',
          'Publisert på Netlify med egne sikkerhetsheadere og omdirigeringer',
        ],
      },
      airport: {
        name: 'System for lufthavnsdrift',
        description:
          'Skrivebordsprogram for den daglige driften av en lufthavn: planlegging av flyvninger, billettsalg, passasjerhåndtering og inntektsrapporter. Laget med C# WinForms på .NET og en SQLite-database.',
        highlights: [
          'Implementerte en generisk lenket liste (ILista<E>) fra bunnen av som datalag i minnet',
          'Inntektsrapporter per flyvning og per periode, med validering direkte i skjemaene',
          'Utgitt i versjonerte releaser med dokumentert endringslogg',
        ],
      },
      karnaugh: {
        name: 'Karnaugh-diagramløser',
        description:
          'Skrivebordsverktøy som forenkler boolske funksjoner: Fyll ut et Karnaugh-diagram med 2, 3 eller 4 variabler, så får du det minimerte uttrykket. Java med Swing-grensesnitt.',
        highlights: [
          'Grupperingsalgoritmen leter først etter de største gyldige gruppene (16, 8, 4 og så 2 celler) for å gi det enkleste uttrykket',
          'Egen løser for hver diagramstørrelse bak ett felles interaktivt grensesnitt',
        ],
      },
      statistics: {
        name: 'Kalkulator for statistiske variabler',
        description:
          'Kommandolinjeverktøy som gjør rådata om til grupperte frekvenstabeller og beregner sentralmål (gjennomsnitt, median, typetall) og spredningsmål. Et gruppeprosjekt i C++ fra universitetet.',
        highlights: [
          'Håndterer diskrete og kontinuerlige variabler, med absolutte, relative og kumulative frekvenser',
          'Frekvenstabellen lagres i en egenskrevet dobbelt lenket liste',
        ],
      },
    },
    terms: { Algorithms: 'Algoritmer', 'Data structures': 'Datastrukturer', Statistics: 'Statistikk' },
  },

  skills: {
    groups: [
      {
        category: 'Frontend',
        skills: ['Angular', 'TypeScript', 'JavaScript (ES6+)', 'SSR (server-side rendering)', 'RxJS', 'HTML5 / CSS3', 'SCSS / Bootstrap', 'Material Design'],
      },
      {
        category: 'Mobil',
        skills: ['Swift', 'SwiftUI', 'Kotlin', 'Jetpack Compose', 'iOS', 'Android', 'Offline-first-apper'],
      },
      {
        category: 'Backend og sky',
        skills: ['Node.js', 'Google Cloud Platform (GCP)', 'Serverløs arkitektur', 'Mikrotjenester', 'REST-API-er', 'Stripe-integrasjon / webhooks'],
      },
      {
        category: 'KI',
        skills: ['Prompt engineering', 'KI-kodeassistenter', 'Integrasjon av LLM-API-er', 'Strukturert output og function calling', 'KI-agenter og MCP', 'Evaluering av LLM-er', 'Google Vertex AI / Gemini', 'KI-assistert lokalisering'],
      },
      {
        category: 'Database og DevOps',
        skills: ['NoSQL (MongoDB / Firestore)', 'SQL', 'GitHub Actions', 'Azure Pipelines', 'Git / GitHub', 'YAML', 'Docker', 'Linux'],
      },
      {
        category: 'Programvareutvikling',
        skills: ['Søkemotoroptimalisering (SEO)', 'Core Web Vitals', 'CI/CD-arbeidsflyt', 'Smidig / Scrum', 'Enhetstesting', 'Problemløsning'],
      },
    ],
  },

  travel: {
    intro: 'Steder jeg har vært. Født på Cuba, bor i Melbourne i Florida.',
    summary: (n) =>
      `Så langt: ${n.countries} land, ${n.usStates} av 50 amerikanske delstater pluss DC, ${n.mxStates} av 32 meksikanske delstater og ${n.caProvinces} av 13 kanadiske provinser og territorier.`,
    unitedStates: 'USA',
    mexico: 'Mexico',
    canada: 'Canada',
    caribbean: 'Karibia og Mellom-Amerika',
    withCities: (region, cities) => `${region} (${cities})`,
    places: {
      // US states (Norwegian Bokmål Wikipedia names)
      Texas: 'Texas',
      Florida: 'Florida',
      Georgia: 'Georgia',
      Maryland: 'Maryland',
      Virginia: 'Virginia',
      'West Virginia': 'West Virginia',
      Pennsylvania: 'Pennsylvania',
      'North Carolina': 'Nord-Carolina',
      'New Jersey': 'New Jersey',
      Delaware: 'Delaware',
      'New York': 'New York',
      Connecticut: 'Connecticut',
      'South Carolina': 'Sør-Carolina',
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
      California: 'California',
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
      'Ciudad de México': 'Mexico by',
      'Mexico City': 'Mexico by',
      'Nuevo León': 'Nuevo León',
      Monterrey: 'Monterrey',
      Tamaulipas: 'Tamaulipas',
      Reynosa: 'Reynosa',
    },
  },

  links: {
    intro: 'Hjørner av internett som er verdt et besøk.',
    items: {
      'https://dimden.dev/': 'Den personlige nettsiden som inspirerte en tidligere versjon av denne.',
      'https://neocities.org/': 'Gratis hosting for det personlige nettet. Holder det gamle internett i live.',
      'https://32bit.cafe/': 'Et fellesskap for entusiaster av personlige nettsider.',
      'https://angular.dev/': 'Rammeverket dette nettstedet er bygd med.',
      'https://news.ycombinator.com/': 'Min daglige dose teknologinyheter.',
    },
  },

  contact: {
    beforeEmail: 'Har du et spørsmål, en mulighet, eller vil du bare si hei? Send meg en e-post på ',
    afterEmail: '. Jeg leser alle e-poster.',
    elsewhere: 'Andre steder',
    resumeHeading: 'CV',
    resumeLink: 'Last ned CV-en min (PDF, på engelsk)',
  },

  notFound: {
    title: 'Fant ikke siden',
    beforeLink: 'Det finnes ingenting på denne adressen. Prøv ',
    homeLink: 'forsiden',
    afterLink: '.',
  },
};
