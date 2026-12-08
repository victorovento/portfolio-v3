import { Content } from './types';

export const en: Content = {
  punct: { colon: ': ', listSep: ', ', period: '.' },

  meta: {
    homeTitle: 'Victor Vento | Software Developer',
    descriptions: {
      home: 'Victor Vento is a software developer in Melbourne, FL building fast Angular, TypeScript and Node.js apps on Google Cloud. Work experience, open-source projects and more.',
      experience:
        'Work experience of Victor Vento: serverless microservices on Google Cloud, Angular SSR apps, Stripe payments and CI/CD pipelines, from WELS Systems Foundation to freelance work.',
      projects:
        'Projects by Victor Vento: MyPetLogger, a native iOS and Android pet health app; Angular SSR web apps; a 15-language static site; and desktop tools in C#, Java and C++.',
      skills:
        "Victor Vento's tech stack: Angular, TypeScript, Node.js, Google Cloud, Swift, Kotlin, LLM APIs, AI agents, prompt engineering, NoSQL, Docker and GitHub Actions.",
      travel: 'Every place Victor Vento has been: 41 US states plus DC, Mexico, Canada, Central America and the Caribbean.',
      links: 'Websites Victor Vento recommends: personal sites, communities and tools.',
      contact: 'Get in touch with Victor Vento, software developer in Melbourne, FL: email, GitHub, LinkedIn and more.',
      notFound: 'This page does not exist on victorvento.net.',
    },
  },

  nav: {
    home: 'Home',
    experience: 'Experience',
    projects: 'Projects',
    skills: 'Skills',
    travel: 'Travel',
    links: 'Links',
    contact: 'Contact',
  },
  navLabel: 'Main',
  languagesLabel: 'Languages',
  moreLanguages: 'More languages',

  home: {
    bio: [
      "I'm Victor, a software developer in Melbourne, Florida.",
      'At WELS Systems Foundation I build PreK.Club: the Angular front end, the Node.js services behind it on Google Cloud, and the Stripe payments in between.',
      'On the side, I co-founded MyPetLogger, a pet health app for iPhone and Android that keeps everything on your phone.',
      'Before that I freelanced, and before that I was an intern at ETECSA, the phone company in Cuba, where I was born.',
    ],
    onThisSite: 'On this site',
    siteLinks: {
      experience: "where I've worked.",
      projects: "MyPetLogger and other things I've built.",
      skills: 'languages, frameworks and tools.',
      travel: "places I've been.",
      links: 'sites worth visiting.',
      contact: 'email and profiles.',
    },
    facts: 'Facts',
    basedIn: 'Based in',
    location: 'Melbourne, FL',
    availableFor: 'Available for',
    availability: 'Full-time and freelance roles',
    email: 'Email',
    resume: 'Resume',
    resumeLink: 'PDF',
    code: 'Code',
  },

  experience: {
    intro: 'Newest first.',
    present: 'Present',
    jobs: {
      wels: {
        role: 'Software Developer',
        company: 'WELS Systems Foundation',
        city: 'Miami, FL',
        description:
          'Architected and deployed serverless microservices on Google Cloud for the PreK.Club platform, optimizing NoSQL database performance and scalability. Developed high-performance Angular applications using Server-Side Rendering (SSR) to achieve excellence in SEO metrics and Core Web Vitals. Engineered secure payment workflows via Stripe API and webhooks using TypeScript. Streamlined development lifecycles by implementing automated CI/CD pipelines with GitHub Actions and Azure Pipelines.',
      },
      freelance: {
        role: 'Freelance Software Developer',
        company: 'Freelance',
        city: 'Miami, FL',
        description:
          'Delivered custom full-stack solutions for diverse clients, focusing on responsive web applications and performance optimization. Leveraged TypeScript, Angular, and Node.js to build scalable MVPs and integrated third-party APIs for enhanced functionality. Managed the complete software development lifecycle, including UI/UX design, cloud deployment on GCP/AWS, and technical consulting to align software architecture with business goals.',
      },
      etecsa: {
        role: 'Software Developer Intern',
        company: 'ETECSA',
        city: 'Pinar del Río, Cuba',
        description:
          'Engineered a full-stack landline repair management system using Node.js and MongoDB, significantly streamlining internal workflows and improving customer service efficiency. Developed custom automation scripts to optimize workforce allocation, generating real-time deployment lists for network repair teams across Pinar del Río. Focused on database performance and process automation to modernize legacy telecommunications maintenance operations.',
      },
    },
  },

  projects: {
    introBefore:
      'From production websites to the university projects where it all started. Everything except MyPetLogger is open source on ',
    githubLinkText: 'GitHub',
    introAfter: '.',
    website: 'Website',
    appStore: 'App Store',
    source: 'Source',
    status: { live: 'live', wip: 'in progress', archived: 'archived' },
    items: {
      mypetlogger: {
        name: 'MyPetLogger',
        description:
          'A private, offline-first pet health journal for iOS and Android, published by LC&V Systems LLC, where I am co-founder and lead developer. One timeline per pet for vet visits, vaccinations, medications, weight, walks, feeding and documents, all stored on the device with no accounts and no tracking.',
        highlights: [
          'Native apps: Swift and SwiftUI on iOS, Kotlin and Jetpack Compose on Android',
          'Offline-first design: every record lives on the device, with no sign-up and no analytics',
          'Covers medical records, medication reminders, weight charts, GPS-tracked walks, care schedules and documents',
          'Released on the App Store in April 2026',
        ],
      },
      victorvento: {
        name: 'victorvento.net',
        description:
          'This site: a plain, text-first personal site in 33 languages. Angular 21 with standalone components and signals, prerendered to static HTML at build time and served from Netlify.',
        highlights: [
          'Every route is prerendered, so pages load as plain HTML and are fully indexable by search engines',
          'Per-page titles, descriptions, canonical URLs, hreflang links and structured data; sitemap generated after each build',
          'One stylesheet under 60 lines, system fonts only, no third-party scripts',
        ],
      },
      devideas: {
        name: 'Developer Website Ideas',
        description:
          'An open-source, community-driven gallery of 240+ developer portfolios. Anyone can add their site with a one-line pull request; the app is Angular with server-side rendering for speed and SEO.',
        highlights: [
          'GitHub Actions validate every pull request (field format, https-only URLs, duplicate detection) and run the unit test suite',
          'Searchable, filterable UI built from standalone Angular components',
          'Content lives in a single Markdown file, so the whole site ships without a database',
        ],
      },
      mypetloggerWeb: {
        name: 'MyPetLogger Website',
        description:
          'Marketing site for MyPetLogger, a privacy-first pet journal app for iOS and Android. Framework-free HTML, CSS and JavaScript, localized into 15 languages by a custom Python site generator.',
        highlights: [
          'Python build script generates every page for each locale, including right-to-left Arabic',
          'Per-locale Open Graph metadata, sitemap and robots.txt for international SEO',
          'Deployed to Netlify with custom security headers and redirects',
        ],
      },
      airport: {
        name: 'Airport Management System',
        description:
          'Desktop application for day-to-day airport operations: scheduling flights, selling tickets, managing passengers and reporting revenue. Built with C# WinForms on .NET and a SQLite database.',
        highlights: [
          'Implemented a generic linked list (ILista<E>) from scratch as the in-memory data layer',
          'Revenue reports per flight and per date range, with inline form validation',
          'Shipped as versioned releases with a documented changelog',
        ],
      },
      karnaugh: {
        name: 'Karnaugh Map Solver',
        description:
          'Desktop tool that simplifies Boolean functions: fill in a 2-, 3- or 4-variable Karnaugh map and it returns the minimized expression. Java with a Swing interface.',
        highlights: [
          'Grouping algorithm looks for the largest valid groups first (16, 8, 4, then 2 cells) to produce the simplest expression',
          'Separate solver per map size behind a single interactive GUI',
        ],
      },
      statistics: {
        name: 'Statistical Variables Calculator',
        description:
          'Command-line tool that turns raw data into grouped frequency tables and computes measures of central tendency (mean, median, mode) and dispersion. A C++ university team project.',
        highlights: [
          'Handles discrete and continuous variables, with absolute, relative and cumulative frequencies',
          'Frequency table stored in a hand-written doubly linked list',
        ],
      },
    },
    terms: { Algorithms: 'Algorithms', 'Data structures': 'Data structures', Statistics: 'Statistics' },
  },

  skills: {
    groups: [
      {
        category: 'Frontend',
        skills: ['Angular', 'TypeScript', 'JavaScript (ES6+)', 'SSR (Server-Side Rendering)', 'RxJS', 'HTML5 / CSS3', 'SCSS / Bootstrap', 'Material Design'],
      },
      {
        category: 'Mobile',
        skills: ['Swift', 'SwiftUI', 'Kotlin', 'Jetpack Compose', 'iOS', 'Android', 'Offline-first apps'],
      },
      {
        category: 'Backend & Cloud',
        skills: ['Node.js', 'Google Cloud Platform (GCP)', 'Serverless Architecture', 'Microservices', 'RESTful APIs', 'Stripe Integration / Webhooks'],
      },
      {
        category: 'AI',
        skills: ['Prompt engineering', 'AI coding assistants', 'LLM API integration', 'Structured output and function calling', 'AI agents and MCP', 'LLM evals', 'Google Vertex AI / Gemini', 'AI-assisted localization'],
      },
      {
        category: 'Database & DevOps',
        skills: ['NoSQL (MongoDB / Firestore)', 'SQL', 'GitHub Actions', 'Azure Pipelines', 'Git / GitHub', 'YAML', 'Docker', 'Linux'],
      },
      {
        category: 'Software Engineering',
        skills: ['SEO Optimization', 'Core Web Vitals', 'CI/CD Workflows', 'Agile / Scrum', 'Unit Testing', 'Problem Solving'],
      },
    ],
  },

  travel: {
    intro: "Places I've been. Born in Cuba, living in Melbourne, Florida.",
    summary: (n) =>
      `So far: ${n.countries} countries, ${n.usStates} of 50 US states plus DC, ${n.mxStates} of 32 Mexican states and ${n.caProvinces} of 13 Canadian provinces and territories.`,
    unitedStates: 'United States',
    mexico: 'Mexico',
    canada: 'Canada',
    caribbean: 'Caribbean and Central America',
    withCities: (region, cities) => `${region} (${cities})`,
    places: { 'Ciudad de México': 'Mexico City' },
  },

  links: {
    intro: 'Corners of the internet worth visiting.',
    items: {
      'https://dimden.dev/': 'The personal site that inspired an earlier version of this one.',
      'https://neocities.org/': 'Free hosting for the personal web. Keeping the old internet alive.',
      'https://32bit.cafe/': 'A community of personal website enthusiasts.',
      'https://angular.dev/': 'The framework this site is built with.',
      'https://news.ycombinator.com/': 'My daily dose of tech news.',
    },
  },

  contact: {
    beforeEmail: 'Have a question, an opportunity, or just want to say hi? Email me at ',
    afterEmail: '. I read every email.',
    elsewhere: 'Elsewhere',
    resumeHeading: 'Resume',
    resumeLink: 'Download my resume (PDF)',
  },

  notFound: {
    title: 'Page not found',
    beforeLink: 'There is nothing at this address. Try the ',
    homeLink: 'home page',
    afterLink: '.',
  },
};
