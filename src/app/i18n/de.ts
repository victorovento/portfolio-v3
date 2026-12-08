import { Content } from './types';

export const de: Content = {
  punct: { colon: ': ', listSep: ', ', period: '.' },

  meta: {
    homeTitle: 'Victor Vento | Softwareentwickler',
    descriptions: {
      home: 'Victor Vento ist Softwareentwickler in Melbourne, FL, und baut schnelle Apps mit Angular, TypeScript und Node.js auf Google Cloud. Erfahrung, Projekte und mehr.',
      experience:
        'Erfahrung von Victor Vento: Serverless-Microservices auf Google Cloud, Angular mit SSR, Stripe-Zahlungen und CI/CD, von WELS Systems Foundation bis Freelance.',
      projects:
        'Projekte von Victor Vento: die native Haustier-App MyPetLogger (iOS, Android), Angular mit SSR, eine Website in 15 Sprachen, Desktop-Tools in C#, Java, C++.',
      skills:
        'Tech-Stack von Victor Vento: Angular, TypeScript, RxJS, Node.js, Google Cloud, Swift, Kotlin, Serverless-Microservices, NoSQL, SQL, Docker und GitHub Actions.',
      travel: 'Alle Orte, an denen Victor Vento schon war: 41 US-Bundesstaaten plus DC, Mexiko, Kanada, Mittelamerika und die Karibik, nach Ländern und Regionen sortiert.',
      links: 'Websites, die Victor Vento empfiehlt: persönliche Websites, Communitys und nützliche Tools. Ecken des Internets, die einen Besuch wert sind.',
      contact: 'So erreichen Sie Victor Vento, Softwareentwickler in Melbourne, Florida: per E-Mail, über GitHub, LinkedIn und weitere Profile. Mit Lebenslauf als PDF.',
      notFound: 'Diese Seite gibt es auf victorvento.net nicht. Zur Startseite von Victor Vento, Softwareentwickler in Melbourne, Florida, mit Projekten und Erfahrung.',
    },
  },

  nav: {
    home: 'Start',
    experience: 'Erfahrung',
    projects: 'Projekte',
    skills: 'Kenntnisse',
    travel: 'Reisen',
    links: 'Links',
    contact: 'Kontakt',
  },
  navLabel: 'Hauptnavigation',
  languagesLabel: 'Sprachen',
  moreLanguages: 'Weitere Sprachen',

  home: {
    bio: [
      'Ich bin Victor, Softwareentwickler in Melbourne, Florida.',
      'Bei der WELS Systems Foundation baue ich PreK.Club: das Angular-Frontend, die Node.js-Services dahinter auf Google Cloud und die Stripe-Zahlungen dazwischen.',
      'Nebenbei habe ich MyPetLogger mitgegründet: eine App für iPhone und Android rund um die Gesundheit von Haustieren, die alles direkt auf dem Handy speichert.',
      'Davor war ich Freelancer und noch davor Praktikant bei ETECSA, der Telefongesellschaft in Kuba, wo ich geboren bin.',
    ],
    onThisSite: 'Auf dieser Website',
    siteLinks: {
      experience: 'wo ich bisher gearbeitet habe.',
      projects: 'MyPetLogger und andere Dinge, die ich gebaut habe.',
      skills: 'Sprachen, Frameworks und Tools.',
      travel: 'Orte, an denen ich war.',
      links: 'Websites, die einen Besuch lohnen.',
      contact: 'E-Mail und Profile.',
    },
    facts: 'Eckdaten',
    basedIn: 'Wohnort',
    location: 'Melbourne, Florida',
    availableFor: 'Verfügbar für',
    availability: 'Festanstellung und freiberufliche Projekte',
    email: 'E-Mail',
    resume: 'Lebenslauf',
    resumeLink: 'PDF, auf Englisch',
    code: 'Code',
  },

  experience: {
    intro: 'Die neueste Station zuerst.',
    present: 'heute',
    jobs: {
      wels: {
        role: 'Softwareentwickler',
        company: 'WELS Systems Foundation',
        city: 'Miami, Florida',
        description:
          'Konzeption und Deployment von Serverless-Microservices auf Google Cloud für die Plattform PreK.Club, einschließlich Optimierung von Performance und Skalierbarkeit der NoSQL-Datenbank. Entwicklung leistungsstarker Angular-Anwendungen mit Server-Side Rendering (SSR) für sehr gute SEO-Kennzahlen und Core Web Vitals. Umsetzung sicherer Zahlungsabläufe über die Stripe-API und Webhooks mit TypeScript. Effizientere Entwicklungsprozesse durch automatisierte CI/CD-Pipelines mit GitHub Actions und Azure Pipelines.',
      },
      freelance: {
        role: 'Freiberuflicher Softwareentwickler',
        company: 'Freiberuflich',
        city: 'Miami, Florida',
        description:
          'Individuelle Full-Stack-Lösungen für unterschiedliche Kunden, mit Schwerpunkt auf responsiven Webanwendungen und Performance-Optimierung. Entwicklung skalierbarer MVPs mit TypeScript, Angular und Node.js sowie Anbindung externer APIs für zusätzliche Funktionen. Verantwortung für den gesamten Entwicklungszyklus, von UI/UX-Design über Cloud-Deployment auf GCP/AWS bis zur technischen Beratung, um die Softwarearchitektur auf die Geschäftsziele abzustimmen.',
      },
      etecsa: {
        role: 'Praktikant in der Softwareentwicklung',
        company: 'ETECSA',
        city: 'Pinar del Río, Kuba',
        description:
          'Entwicklung eines Full-Stack-Systems zur Verwaltung von Festnetz-Reparaturen mit Node.js und MongoDB, das interne Abläufe deutlich vereinfachte und den Kundenservice effizienter machte. Eigene Automatisierungsskripte zur besseren Personalplanung, die in Echtzeit Einsatzlisten für die Reparaturteams des Netzes in ganz Pinar del Río erstellten. Schwerpunkt auf Datenbank-Performance und Prozessautomatisierung, um veraltete Wartungsabläufe im Telekommunikationsbereich zu modernisieren.',
      },
    },
  },

  projects: {
    introBefore:
      'Von Websites im Produktivbetrieb bis zu den Uni-Projekten, mit denen alles anfing. Alles außer MyPetLogger ist Open Source auf ',
    githubLinkText: 'GitHub',
    introAfter: '.',
    website: 'Website',
    appStore: 'App Store',
    source: 'Quellcode',
    status: { live: 'online', wip: 'in Arbeit', archived: 'archiviert' },
    items: {
      mypetlogger: {
        name: 'MyPetLogger',
        description:
          'Ein privates Gesundheitstagebuch für Haustiere unter iOS und Android, nach dem Offline-first-Prinzip gebaut. Herausgegeben von LC&V Systems LLC, wo ich Mitgründer und Lead Developer bin. Pro Tier eine Zeitleiste für Tierarztbesuche, Impfungen, Medikamente, Gewicht, Spaziergänge, Fütterung und Dokumente – alles auf dem Gerät gespeichert, ohne Konto und ohne Tracking.',
        highlights: [
          'Native Apps: Swift und SwiftUI unter iOS, Kotlin und Jetpack Compose unter Android',
          'Offline-first: Alle Einträge bleiben auf dem Gerät, ohne Registrierung und ohne Analytics',
          'Umfasst Krankenakten, Medikamentenerinnerungen, Gewichtsdiagramme, Spaziergänge mit GPS-Aufzeichnung, Pflegepläne und Dokumente',
          'Seit April 2026 im App Store',
        ],
      },
      victorvento: {
        name: 'victorvento.net',
        description:
          'Diese Website: eine schlichte, textorientierte persönliche Website in 33 Sprachen. Angular 21 mit Standalone Components und Signals, beim Build zu statischem HTML vorgerendert und über Netlify ausgeliefert.',
        highlights: [
          'Jede Route ist vorgerendert, daher laden die Seiten als reines HTML und sind von Suchmaschinen vollständig indexierbar',
          'Eigene Titel, Beschreibungen, kanonische URLs, hreflang-Links und strukturierte Daten pro Seite; die Sitemap wird nach jedem Build erzeugt',
          'Ein einziges Stylesheet mit weniger als 60 Zeilen, nur Systemschriften, keine Skripte von Drittanbietern',
        ],
      },
      devideas: {
        name: 'Developer Website Ideas',
        description:
          'Eine von der Community getragene Open-Source-Galerie mit über 240 Entwickler-Portfolios. Jeder kann seine Website mit einem einzeiligen Pull Request hinzufügen; die App basiert auf Angular mit Server-Side Rendering für Geschwindigkeit und SEO.',
        highlights: [
          'GitHub Actions prüfen jeden Pull Request (Feldformat, nur HTTPS-URLs, Erkennung von Duplikaten) und führen die Unit-Tests aus',
          'Durchsuchbare, filterbare Oberfläche aus Standalone-Angular-Komponenten',
          'Die Inhalte stehen in einer einzigen Markdown-Datei, die ganze Website kommt also ohne Datenbank aus',
        ],
      },
      mypetloggerWeb: {
        name: 'MyPetLogger-Website',
        description:
          'Die Marketing-Website für MyPetLogger, eine datenschutzfreundliche Tagebuch-App für Haustiere unter iOS und Android. HTML, CSS und JavaScript ohne Framework, mit einem eigenen Python-Generator in 15 Sprachen lokalisiert.',
        highlights: [
          'Ein Python-Build-Skript erzeugt jede Seite für jede Sprache, einschließlich Arabisch von rechts nach links',
          'Open-Graph-Metadaten, Sitemap und robots.txt pro Sprache für internationale SEO',
          'Deployment auf Netlify mit eigenen Security-Headern und Weiterleitungen',
        ],
      },
      airport: {
        name: 'Flughafen-Verwaltungssystem',
        description:
          'Desktop-Anwendung für den täglichen Flughafenbetrieb: Flüge planen, Tickets verkaufen, Passagiere verwalten und Umsätze auswerten. Entwickelt mit C# WinForms auf .NET und einer SQLite-Datenbank.',
        highlights: [
          'Eine generische verkettete Liste (ILista<E>) von Grund auf selbst implementiert, als Datenschicht im Arbeitsspeicher',
          'Umsatzberichte pro Flug und pro Zeitraum, mit Validierung direkt im Formular',
          'Veröffentlicht in versionierten Releases mit dokumentiertem Changelog',
        ],
      },
      karnaugh: {
        name: 'KV-Diagramm-Löser',
        description:
          'Desktop-Tool zur Vereinfachung boolescher Funktionen: Man füllt ein KV-Diagramm mit 2, 3 oder 4 Variablen aus und erhält den minimierten Ausdruck. Java mit einer Swing-Oberfläche.',
        highlights: [
          'Der Gruppierungsalgorithmus sucht zuerst die größten gültigen Gruppen (16, 8, 4, dann 2 Zellen), um den einfachsten Ausdruck zu erhalten',
          'Ein eigener Löser pro Diagrammgröße hinter einer einzigen interaktiven Oberfläche',
        ],
      },
      statistics: {
        name: 'Rechner für statistische Merkmale',
        description:
          'Kommandozeilen-Tool, das Rohdaten in klassierte Häufigkeitstabellen umwandelt und Lagemaße (Mittelwert, Median, Modus) sowie Streuungsmaße berechnet. Ein C++-Teamprojekt aus dem Studium.',
        highlights: [
          'Verarbeitet diskrete und stetige Merkmale, mit absoluten, relativen und kumulierten Häufigkeiten',
          'Die Häufigkeitstabelle liegt in einer selbst geschriebenen doppelt verketteten Liste',
        ],
      },
    },
    terms: { Algorithms: 'Algorithmen', 'Data structures': 'Datenstrukturen', Statistics: 'Statistik' },
  },

  skills: {
    groups: [
      {
        category: 'Frontend',
        skills: ['Angular', 'TypeScript', 'JavaScript (ES6+)', 'SSR (Server-Side Rendering)', 'RxJS', 'HTML5 / CSS3', 'SCSS / Bootstrap', 'Material Design'],
      },
      {
        category: 'Mobile',
        skills: ['Swift', 'SwiftUI', 'Kotlin', 'Jetpack Compose', 'iOS', 'Android', 'Offline-first-Apps'],
      },
      {
        category: 'Backend & Cloud',
        skills: ['Node.js', 'Google Cloud Platform (GCP)', 'Serverless-Architektur', 'Microservices', 'REST-APIs', 'Stripe-Integration / Webhooks'],
      },
      {
        category: 'KI',
        skills: ['Prompt Engineering', 'KI-Coding-Assistenten', 'Integration von LLM-APIs', 'Strukturierte Ausgaben und Function Calling', 'KI-Agenten und MCP', 'LLM-Evaluierung', 'Google Vertex AI / Gemini', 'KI-gestützte Lokalisierung'],
      },
      {
        category: 'Datenbanken & DevOps',
        skills: ['NoSQL (MongoDB / Firestore)', 'SQL', 'GitHub Actions', 'Azure Pipelines', 'Git / GitHub', 'YAML', 'Docker', 'Linux'],
      },
      {
        category: 'Softwareentwicklung',
        skills: ['Suchmaschinenoptimierung (SEO)', 'Core Web Vitals', 'CI/CD-Workflows', 'Agile / Scrum', 'Unit-Tests', 'Problemlösung'],
      },
    ],
  },

  travel: {
    intro: 'Orte, an denen ich schon war. Geboren in Kuba, zu Hause in Melbourne, Florida.',
    summary: (n) =>
      `Bisher: ${n.countries} ${n.countries === 1 ? 'Land' : 'Länder'}, ${n.usStates} von 50 US-Bundesstaaten plus DC, ${n.mxStates} von 32 mexikanischen Bundesstaaten und ${n.caProvinces} von 13 kanadischen Provinzen und Territorien.`,
    unitedStates: 'Vereinigte Staaten',
    mexico: 'Mexiko',
    canada: 'Kanada',
    caribbean: 'Karibik und Mittelamerika',
    withCities: (region, cities) => `${region} (${cities})`,
    places: {
      // US states (German Wikipedia names)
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
      'Ciudad de México': 'Mexiko-Stadt',
      'Mexico City': 'Mexiko-Stadt',
      'Nuevo León': 'Nuevo León',
      Monterrey: 'Monterrey',
      Tamaulipas: 'Tamaulipas',
      Reynosa: 'Reynosa',
    },
  },

  links: {
    intro: 'Ecken des Internets, die einen Besuch wert sind.',
    items: {
      'https://dimden.dev/': 'Die persönliche Website, die eine frühere Version dieser Seite inspiriert hat.',
      'https://neocities.org/': 'Kostenloses Hosting für das persönliche Web. Hält das alte Internet am Leben.',
      'https://32bit.cafe/': 'Eine Community von Fans persönlicher Websites.',
      'https://angular.dev/': 'Das Framework, mit dem diese Website gebaut ist.',
      'https://news.ycombinator.com/': 'Meine tägliche Portion Tech-News.',
    },
  },

  contact: {
    beforeEmail: 'Sie haben eine Frage, ein Angebot oder möchten einfach Hallo sagen? Schreiben Sie mir an ',
    afterEmail: '. Ich lese jede E-Mail.',
    elsewhere: 'Anderswo',
    resumeHeading: 'Lebenslauf',
    resumeLink: 'Lebenslauf herunterladen (PDF, auf Englisch)',
  },

  notFound: {
    title: 'Seite nicht gefunden',
    beforeLink: 'Unter dieser Adresse gibt es nichts. Versuchen Sie es auf der ',
    homeLink: 'Startseite',
    afterLink: '.',
  },
};
