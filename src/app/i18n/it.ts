import { Content } from './types';

export const it: Content = {
  punct: { colon: ': ', listSep: ', ', period: '.' },

  meta: {
    homeTitle: 'Victor Vento | Sviluppatore software',
    descriptions: {
      home: 'Victor Vento è uno sviluppatore software a Melbourne, in Florida. Crea app veloci con Angular, TypeScript e Node.js su Google Cloud. Esperienze e progetti.',
      experience:
        'Le esperienze di Victor Vento: microservizi serverless su Google Cloud, Angular con SSR, pagamenti Stripe e CI/CD, dalla WELS Systems Foundation al freelance.',
      projects:
        'I progetti di Victor Vento: MyPetLogger, app nativa iOS e Android per la salute degli animali; web app Angular con SSR; un sito in 15 lingue; C#, Java, C++.',
      skills:
        'Lo stack di Victor Vento: Angular, TypeScript, RxJS, Node.js, Google Cloud, Swift, Kotlin, microservizi serverless, NoSQL, SQL, Docker e GitHub Actions.',
      travel:
        'Tutti i luoghi visitati da Victor Vento: 41 stati USA più il DC, Messico, Canada, America centrale e Caraibi, divisi per paese e per stato.',
      links:
        'I siti consigliati da Victor Vento: siti personali, community e strumenti del web indipendente. Angoli di internet che vale la pena visitare.',
      contact:
        'Come contattare Victor Vento, sviluppatore software a Melbourne, in Florida: email, GitHub, LinkedIn e altri profili. Curriculum in PDF da scaricare.',
      notFound:
        'Questa pagina non esiste su victorvento.net, il sito personale di Victor Vento. Dalla home page si raggiungono esperienze, progetti e contatti.',
    },
  },

  nav: {
    home: 'Home',
    experience: 'Esperienze',
    projects: 'Progetti',
    skills: 'Competenze',
    travel: 'Viaggi',
    links: 'Link',
    contact: 'Contatti',
  },
  navLabel: 'Principale',
  languagesLabel: 'Lingue',
  moreLanguages: 'Altre lingue',

  home: {
    bio: [
      'Sono Victor, sviluppatore software a Melbourne, in Florida.',
      'Alla WELS Systems Foundation sviluppo PreK.Club: il frontend in Angular, i servizi Node.js su Google Cloud che lo fanno funzionare e i pagamenti con Stripe che tengono insieme il tutto.',
      'In parallelo ho cofondato MyPetLogger, un’app per la salute degli animali domestici per iPhone e Android che tiene tutto sul telefono.',
      'Prima lavoravo come freelance, e prima ancora ho fatto uno stage in ETECSA, la compagnia telefonica di Cuba, dove sono nato.',
    ],
    onThisSite: 'In questo sito',
    siteLinks: {
      experience: 'dove ho lavorato.',
      projects: 'MyPetLogger e altre cose che ho realizzato.',
      skills: 'linguaggi, framework e strumenti.',
      travel: 'i posti in cui sono stato.',
      links: 'siti che vale la pena visitare.',
      contact: 'email e profili.',
    },
    facts: 'In breve',
    basedIn: 'Vivo a',
    location: 'Melbourne, Florida',
    availableFor: 'Disponibile per',
    availability: 'Posizioni a tempo pieno e collaborazioni freelance',
    email: 'Email',
    resume: 'Curriculum',
    resumeLink: 'PDF, in inglese',
    code: 'Codice',
  },

  experience: {
    intro: 'Dalla più recente.',
    present: 'oggi',
    jobs: {
      wels: {
        role: 'Sviluppatore software',
        company: 'WELS Systems Foundation',
        city: 'Miami, Florida',
        description:
          'Progettazione e deploy di microservizi serverless su Google Cloud per la piattaforma PreK.Club, con ottimizzazione delle prestazioni e della scalabilità del database NoSQL. Sviluppo di applicazioni Angular ad alte prestazioni con rendering lato server (SSR), con risultati eccellenti nelle metriche SEO e nei Core Web Vitals. Realizzazione di flussi di pagamento sicuri con le API e i webhook di Stripe in TypeScript. Snellimento del ciclo di sviluppo grazie a pipeline CI/CD automatizzate con GitHub Actions e Azure Pipelines.',
      },
      freelance: {
        role: 'Sviluppatore software freelance',
        company: 'Freelance',
        city: 'Miami, Florida',
        description:
          'Realizzazione di soluzioni full-stack su misura per clienti di diversi settori, con particolare attenzione ad applicazioni web responsive e all’ottimizzazione delle prestazioni. Uso di TypeScript, Angular e Node.js per costruire MVP scalabili e integrazione di API di terze parti per estenderne le funzionalità. Gestione dell’intero ciclo di sviluppo del software, dalla progettazione UI/UX al deploy in cloud su GCP/AWS, fino alla consulenza tecnica per allineare l’architettura software agli obiettivi di business.',
      },
      etecsa: {
        role: 'Stagista sviluppatore software',
        company: 'ETECSA',
        city: 'Pinar del Río, Cuba',
        description:
          'Sviluppo di un sistema full-stack per la gestione delle riparazioni della telefonia fissa con Node.js e MongoDB, che ha snellito sensibilmente i flussi di lavoro interni e reso più efficiente il servizio clienti. Creazione di script di automazione per ottimizzare l’assegnazione del personale, con la generazione in tempo reale degli elenchi di intervento per le squadre di riparazione della rete in tutta la provincia di Pinar del Río. Focus sulle prestazioni del database e sull’automazione dei processi per modernizzare le procedure legacy di manutenzione delle telecomunicazioni.',
      },
    },
  },

  projects: {
    introBefore:
      'Dai siti web in produzione ai progetti universitari da cui è partito tutto. Tutto, tranne MyPetLogger, è open source su ',
    githubLinkText: 'GitHub',
    introAfter: '.',
    website: 'Sito web',
    appStore: 'App Store',
    source: 'Codice sorgente',
    status: { live: 'online', wip: 'in corso', archived: 'archiviato' },
    items: {
      mypetlogger: {
        name: 'MyPetLogger',
        description:
          'Un diario della salute degli animali domestici, privato e offline-first, per iOS e Android, pubblicato da LC&V Systems LLC, di cui sono cofondatore e lead developer. Una timeline per ogni animale con visite dal veterinario, vaccinazioni, farmaci, peso, passeggiate, pasti e documenti, tutto salvato sul dispositivo, senza account e senza tracciamento.',
        highlights: [
          'App native: Swift e SwiftUI su iOS, Kotlin e Jetpack Compose su Android',
          'Design offline-first: ogni dato resta sul dispositivo, senza registrazione e senza analytics',
          'Cartella clinica, promemoria per i farmaci, grafici del peso, passeggiate tracciate via GPS, routine di cura e documenti',
          'Pubblicata sull’App Store ad aprile 2026',
        ],
      },
      victorvento: {
        name: 'victorvento.net',
        description:
          'Questo sito: un sito personale semplice, fatto soprattutto di testo, in 33 lingue. Angular 21 con componenti standalone e signal, prerenderizzato in HTML statico in fase di build e servito da Netlify.',
        highlights: [
          'Ogni route è prerenderizzata, quindi le pagine si caricano come semplice HTML e sono interamente indicizzabili dai motori di ricerca',
          'Titoli, descrizioni, URL canonici, link hreflang e dati strutturati per ogni pagina; sitemap generata dopo ogni build',
          'Un solo foglio di stile sotto le 60 righe, solo font di sistema, nessuno script di terze parti',
        ],
      },
      devideas: {
        name: 'Developer Website Ideas',
        description:
          'Una galleria open source, curata dalla community, con oltre 240 portfolio di sviluppatori. Chiunque può aggiungere il proprio sito con una pull request di una riga; l’app è in Angular con rendering lato server per velocità e SEO.',
        highlights: [
          'GitHub Actions valida ogni pull request (formato dei campi, URL solo https, rilevamento dei duplicati) ed esegue la suite di unit test',
          'Interfaccia con ricerca e filtri, costruita con componenti Angular standalone',
          'I contenuti stanno in un unico file Markdown, quindi l’intero sito funziona senza database',
        ],
      },
      mypetloggerWeb: {
        name: 'Sito web di MyPetLogger',
        description:
          'Il sito di presentazione di MyPetLogger, un’app diario per animali domestici attenta alla privacy, per iOS e Android. HTML, CSS e JavaScript senza framework, localizzato in 15 lingue da un generatore di siti in Python scritto su misura.',
        highlights: [
          'Uno script di build in Python genera ogni pagina per ciascuna lingua, compreso l’arabo da destra a sinistra',
          'Metadati Open Graph, sitemap e robots.txt per ogni lingua, per la SEO internazionale',
          'Pubblicato su Netlify con header di sicurezza e redirect personalizzati',
        ],
      },
      airport: {
        name: 'Sistema di gestione aeroportuale',
        description:
          'Applicazione desktop per le attività quotidiane di un aeroporto: programmazione dei voli, vendita dei biglietti, gestione dei passeggeri e report sui ricavi. Realizzata in C# WinForms su .NET con un database SQLite.',
        highlights: [
          'Lista concatenata generica (ILista<E>) implementata da zero come livello dati in memoria',
          'Report sui ricavi per volo e per intervallo di date, con validazione dei moduli in tempo reale',
          'Distribuita in release numerate, con un changelog documentato',
        ],
      },
      karnaugh: {
        name: 'Risolutore di mappe di Karnaugh',
        description:
          'Strumento desktop che semplifica le funzioni booleane: si compila una mappa di Karnaugh a 2, 3 o 4 variabili e restituisce l’espressione minimizzata. Java con interfaccia Swing.',
        highlights: [
          'L’algoritmo di raggruppamento cerca prima i gruppi validi più grandi (16, 8, 4, poi 2 celle) per ottenere l’espressione più semplice',
          'Un risolutore separato per ogni dimensione della mappa, dietro un’unica interfaccia grafica interattiva',
        ],
      },
      statistics: {
        name: 'Calcolatore di variabili statistiche',
        description:
          'Strumento a riga di comando che trasforma dati grezzi in tabelle di frequenza per classi e calcola gli indici di tendenza centrale (media, mediana, moda) e di dispersione. Un progetto universitario di gruppo in C++.',
        highlights: [
          'Gestisce variabili discrete e continue, con frequenze assolute, relative e cumulate',
          'Tabella delle frequenze memorizzata in una lista doppiamente concatenata scritta a mano',
        ],
      },
    },
    terms: { Algorithms: 'Algoritmi', 'Data structures': 'Strutture dati', Statistics: 'Statistica' },
  },

  skills: {
    groups: [
      {
        category: 'Frontend',
        skills: ['Angular', 'TypeScript', 'JavaScript (ES6+)', 'SSR (rendering lato server)', 'RxJS', 'HTML5 / CSS3', 'SCSS / Bootstrap', 'Material Design'],
      },
      {
        category: 'Mobile',
        skills: ['Swift', 'SwiftUI', 'Kotlin', 'Jetpack Compose', 'iOS', 'Android', 'App offline-first'],
      },
      {
        category: 'Backend e cloud',
        skills: ['Node.js', 'Google Cloud Platform (GCP)', 'Architettura serverless', 'Microservizi', 'API RESTful', 'Integrazione Stripe / webhook'],
      },
      {
        category: 'IA',
        skills: ['Prompt engineering', 'Assistenti di programmazione con IA', 'Integrazione di API LLM', 'Output strutturato e function calling', 'Agenti IA e MCP', 'Valutazione degli LLM', 'Google Vertex AI / Gemini', 'Localizzazione assistita dall’IA'],
      },
      {
        category: 'Database e DevOps',
        skills: ['NoSQL (MongoDB / Firestore)', 'SQL', 'GitHub Actions', 'Azure Pipelines', 'Git / GitHub', 'YAML', 'Docker', 'Linux'],
      },
      {
        category: 'Ingegneria del software',
        skills: ['Ottimizzazione SEO', 'Core Web Vitals', 'Flussi CI/CD', 'Agile / Scrum', 'Unit testing', 'Problem solving'],
      },
    ],
  },

  travel: {
    intro: 'I posti in cui sono stato. Sono nato a Cuba e vivo a Melbourne, in Florida.',
    summary: (n) =>
      `Finora: ${n.countries} ${n.countries === 1 ? 'paese' : 'paesi'}, ${n.usStates} dei 50 stati USA più il DC, ${n.mxStates} dei 32 stati messicani e ${n.caProvinces} delle 13 province e territori canadesi.`,
    unitedStates: 'Stati Uniti',
    mexico: 'Messico',
    canada: 'Canada',
    caribbean: 'Caraibi e America centrale',
    withCities: (region, cities) => `${region} (${cities})`,
    places: {
      // US states (Italian Wikipedia names)
      Texas: 'Texas',
      Florida: 'Florida',
      Georgia: 'Georgia',
      Maryland: 'Maryland',
      Virginia: 'Virginia',
      'West Virginia': 'Virginia Occidentale',
      Pennsylvania: 'Pennsylvania',
      'North Carolina': 'Carolina del Nord',
      'New Jersey': 'New Jersey',
      Delaware: 'Delaware',
      'New York': 'Stato di New York',
      Connecticut: 'Connecticut',
      'South Carolina': 'Carolina del Sud',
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
      'New Mexico': 'Nuovo Messico',
      Arkansas: 'Arkansas',
      Nevada: 'Nevada',
      Arizona: 'Arizona',
      California: 'California',
      Oregon: 'Oregon',
      Washington: 'Stato di Washington',
      Idaho: 'Idaho',
      Montana: 'Montana',
      Utah: 'Utah',
      'District of Columbia': 'Distretto di Columbia',
      // Canada
      Ontario: 'Ontario',
      // Mexico: states and cities
      'Quintana Roo': 'Quintana Roo',
      Cancún: 'Cancún',
      Chiapas: 'Chiapas',
      Tapachula: 'Tapachula',
      Oaxaca: 'Oaxaca',
      'Ciudad de México': 'Città del Messico',
      'Mexico City': 'Città del Messico',
      'Nuevo León': 'Nuevo León',
      Monterrey: 'Monterrey',
      Tamaulipas: 'Tamaulipas',
      Reynosa: 'Reynosa',
    },
  },

  links: {
    intro: 'Angoli di internet che vale la pena visitare.',
    items: {
      'https://dimden.dev/': 'Il sito personale che ha ispirato una versione precedente di questo.',
      'https://neocities.org/': 'Hosting gratuito per il web personale. Tiene in vita la vecchia internet.',
      'https://32bit.cafe/': 'Una community di appassionati di siti personali.',
      'https://angular.dev/': 'Il framework con cui è fatto questo sito.',
      'https://news.ycombinator.com/': 'La mia dose quotidiana di notizie tech.',
    },
  },

  contact: {
    beforeEmail: 'Una domanda, un’opportunità o anche solo un saluto? Il mio indirizzo è ',
    afterEmail: '. Leggo tutte le email.',
    elsewhere: 'Altrove',
    resumeHeading: 'Curriculum',
    resumeLink: 'Scarica il mio curriculum (PDF, in inglese)',
  },

  notFound: {
    title: 'Pagina non trovata',
    beforeLink: 'A questo indirizzo non c’è niente. Torna alla ',
    homeLink: 'home page',
    afterLink: '.',
  },
};
