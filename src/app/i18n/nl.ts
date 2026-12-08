import { Content } from './types';

export const nl: Content = {
  punct: { colon: ': ', listSep: ', ', period: '.' },

  meta: {
    homeTitle: 'Victor Vento | Softwareontwikkelaar',
    descriptions: {
      home: 'Victor Vento is softwareontwikkelaar in Melbourne, FL, en bouwt snelle apps met Angular, TypeScript en Node.js op Google Cloud. Ervaring, projecten en meer.',
      experience:
        'Werkervaring van Victor Vento: serverless microservices op Google Cloud, Angular met SSR, Stripe-betalingen en CI/CD, van WELS Systems Foundation tot freelance.',
      projects:
        'Projecten van Victor Vento: MyPetLogger, een native huisdierenapp voor iOS en Android, Angular met SSR, een site in 15 talen en desktoptools in C#, Java en C++.',
      skills:
        'De tech stack van Victor Vento: Angular, TypeScript, RxJS, Node.js, Google Cloud, Swift, Kotlin, serverless microservices, NoSQL, SQL, Docker en GitHub Actions.',
      links: 'Victor Vento buiten het werk: vluchten op Flightradar24, pc-games op Steam, PlayStation-trofeeën op PSNProfiles en films op IMDb.',
      contact: 'Neem contact op met Victor Vento, softwareontwikkelaar in Melbourne, Florida: via e-mail, GitHub, LinkedIn en andere profielen. Met cv als pdf.',
      notFound: 'Deze pagina bestaat niet op victorvento.net. Ga naar de homepage van Victor Vento, softwareontwikkelaar in Melbourne, Florida, voor projecten en ervaring.',
    },
  },

  nav: {
    home: 'Home',
    experience: 'Ervaring',
    projects: 'Projecten',
    skills: 'Vaardigheden',
    links: 'Links',
    contact: 'Contact',
  },
  navLabel: 'Hoofdmenu',
  languagesLabel: 'Talen',
  moreLanguages: 'Meer talen',

  home: {
    bio: [
      'Ik ben Victor, softwareontwikkelaar in Melbourne, Florida.',
      'Bij WELS Systems Foundation bouw ik PreK.Club: de Angular-frontend, de Node.js-services daarachter op Google Cloud en de Stripe-betalingen daartussen.',
      'Daarnaast ben ik medeoprichter van MyPetLogger, een gezondheidsapp voor huisdieren op iPhone en Android die alles op je telefoon bewaart.',
      'Daarvoor werkte ik als freelancer, en nog daarvoor liep ik stage bij ETECSA, het telefoonbedrijf van Cuba, waar ik geboren ben.',
    ],
    onThisSite: 'Op deze site',
    siteLinks: {
      experience: 'waar ik heb gewerkt.',
      projects: 'MyPetLogger en andere dingen die ik heb gebouwd.',
      skills: 'talen, frameworks en tools.',
      links: 'mijn vluchten, games en films.',
      contact: 'e-mail en profielen.',
    },
    facts: 'Feiten',
    basedIn: 'Woonplaats',
    location: 'Melbourne, Florida',
    availableFor: 'Beschikbaar voor',
    availability: 'Vaste banen en freelanceopdrachten',
    email: 'E-mail',
    resume: 'Cv',
    resumeLink: 'pdf, in het Engels',
    code: 'Code',
  },

  experience: {
    intro: 'Meest recente eerst.',
    present: 'heden',
    jobs: {
      wels: {
        role: 'Softwareontwikkelaar',
        company: 'WELS Systems Foundation',
        city: 'Miami, Florida',
        description:
          'Ontwerp en uitrol van serverless microservices op Google Cloud voor het PreK.Club-platform, met optimalisatie van de prestaties en schaalbaarheid van de NoSQL-database. Ontwikkeling van snelle Angular-applicaties met server-side rendering (SSR) voor uitstekende SEO-scores en Core Web Vitals. Bouw van veilige betaalflows via de Stripe API en webhooks in TypeScript. Efficiëntere ontwikkelcycli door geautomatiseerde CI/CD-pipelines met GitHub Actions en Azure Pipelines.',
      },
      freelance: {
        role: 'Freelance softwareontwikkelaar',
        company: 'Freelance',
        city: 'Miami, Florida',
        description:
          'Op maat gemaakte full-stackoplossingen voor uiteenlopende klanten, met de nadruk op responsieve webapplicaties en prestatieoptimalisatie. Bouw van schaalbare MVP’s met TypeScript, Angular en Node.js en integratie van API’s van derden voor extra functionaliteit. Verantwoordelijk voor de volledige ontwikkelcyclus, van UI/UX-ontwerp en clouddeployment op GCP/AWS tot technisch advies om de softwarearchitectuur af te stemmen op de bedrijfsdoelen.',
      },
      etecsa: {
        role: 'Stagiair softwareontwikkeling',
        company: 'ETECSA',
        city: 'Pinar del Río, Cuba',
        description:
          'Ontwikkeling van een full-stacksysteem voor het beheer van reparaties aan vaste telefoonlijnen met Node.js en MongoDB, waardoor interne processen aanzienlijk soepeler verliepen en de klantenservice efficiënter werd. Eigen automatiseringsscripts voor een betere inzet van personeel, die in realtime inzetlijsten maakten voor de reparatieteams van het netwerk in heel Pinar del Río. Focus op databaseprestaties en procesautomatisering om verouderde onderhoudsprocessen in de telecom te moderniseren.',
      },
    },
  },

  projects: {
    introBefore:
      'Van websites in productie tot de universiteitsprojecten waar het allemaal begon. Alles behalve MyPetLogger is open source op ',
    githubLinkText: 'GitHub',
    introAfter: '.',
    website: 'Website',
    appStore: 'App Store',
    source: 'Broncode',
    status: { live: 'live', wip: 'in ontwikkeling', archived: 'gearchiveerd' },
    items: {
      mypetlogger: {
        name: 'MyPetLogger',
        description:
          'Een privé, offline-first gezondheidsdagboek voor huisdieren op iOS en Android, uitgegeven door LC&V Systems LLC, waar ik medeoprichter en lead developer ben. Per huisdier één tijdlijn voor dierenartsbezoeken, vaccinaties, medicijnen, gewicht, wandelingen, voeding en documenten, alles opgeslagen op het apparaat, zonder account en zonder tracking.',
        highlights: [
          'Native apps: Swift en SwiftUI op iOS, Kotlin en Jetpack Compose op Android',
          'Offline-first: alle gegevens staan op het apparaat, zonder registratie en zonder analytics',
          'Medische gegevens, herinneringen voor medicijnen, gewichtsgrafieken, wandelingen met gps-tracking, verzorgingsschema’s en documenten',
          'Sinds april 2026 in de App Store',
        ],
      },
      victorvento: {
        name: 'victorvento.net',
        description:
          'Deze site: een eenvoudige persoonlijke site in 33 talen, met de tekst voorop. Angular 21 met standalone components en signals, tijdens de build voorgerenderd naar statische HTML en gehost op Netlify.',
        highlights: [
          'Elke route is voorgerenderd, dus pagina’s laden als gewone HTML en zijn volledig indexeerbaar door zoekmachines',
          'Eigen titel, beschrijving, canonieke URL, hreflang-links en gestructureerde data per pagina; na elke build wordt een sitemap gegenereerd',
          'Eén stylesheet van minder dan 60 regels, alleen systeemlettertypen, geen scripts van derden',
        ],
      },
      devideas: {
        name: 'Developer Website Ideas',
        description:
          'Een opensource-galerij met meer dan 240 portfolio’s van developers, gedragen door de community. Iedereen kan zijn site toevoegen met een pull request van één regel; de app is gebouwd in Angular met server-side rendering voor snelheid en SEO.',
        highlights: [
          'GitHub Actions controleren elke pull request (veldformaat, alleen https-URL’s, detectie van dubbele items) en draaien de unittests',
          'Doorzoekbare, filterbare interface opgebouwd uit standalone Angular-componenten',
          'De inhoud staat in één Markdown-bestand, dus de hele site werkt zonder database',
        ],
      },
      mypetloggerWeb: {
        name: 'Website van MyPetLogger',
        description:
          'Marketingsite voor MyPetLogger, een privacyvriendelijke dagboekapp voor huisdieren op iOS en Android. HTML, CSS en JavaScript zonder framework, vertaald in 15 talen met een eigen sitegenerator in Python.',
        highlights: [
          'Een Python-buildscript genereert elke pagina voor elke taal, inclusief Arabisch van rechts naar links',
          'Open Graph-metadata, sitemap en robots.txt per taal voor internationale SEO',
          'Gehost op Netlify met eigen security headers en redirects',
        ],
      },
      airport: {
        name: 'Beheersysteem voor luchthavens',
        description:
          'Desktopapplicatie voor de dagelijkse gang van zaken op een luchthaven: vluchten plannen, tickets verkopen, passagiers beheren en omzet rapporteren. Gebouwd met C# WinForms op .NET en een SQLite-database.',
        highlights: [
          'Een generieke linked list (ILista<E>) zelf geïmplementeerd als datalaag in het geheugen',
          'Omzetrapporten per vlucht en per periode, met validatie direct in de formulieren',
          'Uitgebracht in releases met versienummers en een gedocumenteerde changelog',
        ],
      },
      karnaugh: {
        name: 'Karnaugh-diagramoplosser',
        description:
          'Desktoptool die booleaanse functies vereenvoudigt: vul een Karnaugh-diagram met 2, 3 of 4 variabelen in en je krijgt de geminimaliseerde expressie terug. Java met een Swing-interface.',
        highlights: [
          'Het groeperingsalgoritme zoekt eerst de grootste geldige groepen (16, 8, 4 en dan 2 cellen) om de eenvoudigste expressie te vinden',
          'Een aparte oplosser per diagramgrootte achter één interactieve interface',
        ],
      },
      statistics: {
        name: 'Calculator voor statistische variabelen',
        description:
          'Commandlinetool die ruwe data omzet in gegroepeerde frequentietabellen en centrummaten (gemiddelde, mediaan, modus) en spreidingsmaten berekent. Een teamproject in C++ voor de universiteit.',
        highlights: [
          'Werkt met discrete en continue variabelen, met absolute, relatieve en cumulatieve frequenties',
          'De frequentietabel staat in een zelfgeschreven dubbel gelinkte lijst',
        ],
      },
    },
    terms: { Algorithms: 'Algoritmen', 'Data structures': 'Datastructuren', Statistics: 'Statistiek' },
  },

  skills: {
    groups: [
      {
        category: 'Frontend',
        skills: ['Angular', 'TypeScript', 'JavaScript (ES6+)', 'SSR (server-side rendering)', 'RxJS', 'HTML5 / CSS3', 'SCSS / Bootstrap', 'Material Design'],
      },
      {
        category: 'Mobiel',
        skills: ['Swift', 'SwiftUI', 'Kotlin', 'Jetpack Compose', 'iOS', 'Android', 'Offline-first apps'],
      },
      {
        category: 'Backend & cloud',
        skills: ['Node.js', 'Google Cloud Platform (GCP)', 'Serverless architectuur', 'Microservices', 'REST API’s', 'Stripe-integratie / webhooks'],
      },
      {
        category: 'AI',
        skills: ['Prompt engineering', 'AI-codeerassistenten', 'Integratie van LLM-API’s', 'Gestructureerde output en function calling', 'AI-agents en MCP', 'LLM-evaluaties', 'Google Vertex AI / Gemini', 'AI-ondersteunde lokalisatie'],
      },
      {
        category: 'Databases & DevOps',
        skills: ['NoSQL (MongoDB / Firestore)', 'SQL', 'GitHub Actions', 'Azure Pipelines', 'Git / GitHub', 'YAML', 'Docker', 'Linux'],
      },
      {
        category: 'Software engineering',
        skills: ['Zoekmachineoptimalisatie (SEO)', 'Core Web Vitals', 'CI/CD-workflows', 'Agile / Scrum', 'Unittests', 'Probleemoplossing'],
      },
    ],
  },

  links: {
    intro: 'Waar je me buiten het werk vindt.',
    items: {
      'https://my.flightradar24.com/victorvento': 'Al mijn vluchten, bijgehouden op een kaart.',
      'https://steamcommunity.com/id/victorvento/': 'De pc-games die ik op Steam speel.',
      'https://psnprofiles.com/victorvento': 'Mijn PlayStation-games en -trofeeën.',
      'https://www.imdb.com/user/p.mwhtjf36uta2lxbdggx6yiv7a4/': 'Films en series die ik heb gezien.',
    },
  },
  contact: {
    beforeEmail: 'Heb je een vraag of een interessante kans, of wil je gewoon even hallo zeggen? Mail me op ',
    afterEmail: '. Ik lees elke e-mail.',
    elsewhere: 'Elders',
    resumeHeading: 'Cv',
    resumeLink: 'Download mijn cv (pdf, in het Engels)',
  },

  notFound: {
    title: 'Pagina niet gevonden',
    beforeLink: 'Er staat niets op dit adres. Probeer de ',
    homeLink: 'homepage',
    afterLink: '.',
  },
};
