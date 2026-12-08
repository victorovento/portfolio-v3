// ─── Personal Info ────────────────────────────────────────────────────────────
export const personal = {
  name: 'Victor Vento',
  role: 'Software Developer',
  email: 'contact@victorvento.net',
  location: 'Melbourne, FL',
  availability: 'Full-time and freelance roles',
  // Factual, keyword-rich bio: name, role, location, stack and employers in the
  // first lines, for search engines and recruiters skimming the page.
  bio: [
    "I'm Victor Vento, a software developer in Melbourne, Florida. I build web applications with Angular, TypeScript and Node.js and run them on Google Cloud. I've been writing software professionally since 2022.",
    'Since January 2024 I have worked at WELS Systems Foundation, building the PreK.Club platform: serverless microservices on Google Cloud, server-rendered Angular apps tuned for SEO and Core Web Vitals, Stripe payment flows, and CI/CD pipelines with GitHub Actions and Azure Pipelines.',
    "I'm also co-founder and lead developer of MyPetLogger, a private, offline-first pet health app for iOS and Android. Before that I worked as a freelance full-stack developer, and as an intern at ETECSA, Cuba's telecommunications company, where I built a repair management system with Node.js and MongoDB.",
    "I'm open to full-time and freelance roles. Email is the fastest way to reach me.",
  ],
  github: 'https://github.com/victorovento',
  linkedin: 'https://www.linkedin.com/in/vvento',
  instagram: 'https://www.instagram.com/victorovento',
    cvPath: 'assets/Resume.pdf',
};

// ─── Experience ───────────────────────────────────────────────────────────────
export interface Experience {
  company: string;
  role: string;
  city: string;
  startDate: string;
  endDate: string;
  description: string;
}

export const experiences: Experience[] = [
  {
    company: 'WELS Systems Foundation',
    role: 'Software Developer',
    city: 'Miami, FL',
    startDate: 'Jan 2024',
    endDate: 'Present',
    description:
      'Architected and deployed serverless microservices on Google Cloud for the PreK.Club platform, optimizing NoSQL database performance and scalability. Developed high-performance Angular applications using Server-Side Rendering (SSR) to achieve excellence in SEO metrics and Core Web Vitals. Engineered secure payment workflows via Stripe API and webhooks using TypeScript. Streamlined development lifecycles by implementing automated CI/CD pipelines with GitHub Actions and Azure Pipelines.',
  },
  {
    company: 'Freelance',
    role: 'Freelance Software Developer',
    city: 'Miami, FL',
    startDate: 'Sep 2023',
    endDate: 'Jan 2024',
    description:
      'Delivered custom full-stack solutions for diverse clients, focusing on responsive web applications and performance optimization. Leveraged TypeScript, Angular, and Node.js to build scalable MVPs and integrated third-party APIs for enhanced functionality. Managed the complete software development lifecycle, including UI/UX design, cloud deployment on GCP/AWS, and technical consulting to align software architecture with business goals.',
  },
  {
    company: 'ETECSA',
    role: 'Software Developer Intern',
    city: 'Pinar del Rio, Cuba',
    startDate: 'Dec 2022',
    endDate: 'Jun 2023',
    description:
      'Engineered a full-stack landline repair management system using Node.js and MongoDB, significantly streamlining internal workflows and improving customer service efficiency. Developed custom automation scripts to optimize workforce allocation, generating real-time deployment lists for network repair teams across Pinar del Rio. Focused on database performance and process automation to modernize legacy telecommunications maintenance operations.',
  },
];

// ─── Skills ───────────────────────────────────────────────────────────────────
export interface SkillGroup {
  category: string;
  skills: string[];
}

export const skillGroups: SkillGroup[] = [
  {
    category: 'Frontend',
    skills: [
      'Angular',
      'TypeScript',
      'JavaScript (ES6+)',
      'SSR (Server-Side Rendering)',
      'RxJS',
      'HTML5 / CSS3',
      'SCSS / Bootstrap',
      'Material Design',
    ],
  },
  {
    category: 'Mobile',
    skills: ['Swift', 'SwiftUI', 'Kotlin', 'Jetpack Compose', 'iOS', 'Android', 'Offline-first apps'],
  },
  {
    category: 'Backend & Cloud',
    skills: [
      'Node.js',
      'Google Cloud Platform (GCP)',
      'Serverless Architecture',
      'Microservices',
      'RESTful APIs',
      'Stripe Integration / Webhooks',
    ],
  },
  {
    category: 'Database & DevOps',
    skills: [
      'NoSQL (MongoDB / Firestore)',
      'SQL',
      'GitHub Actions',
      'Azure Pipelines',
      'Git / GitHub',
      'YAML',
      'Docker',
      'Linux',
    ],
  },
  {
    category: 'Software Engineering',
    skills: [
      'SEO Optimization',
      'Core Web Vitals',
      'CI/CD Workflows',
      'Agile / Scrum',
      'Unit Testing',
      'Problem Solving',
    ],
  },
];

// ─── Projects ─────────────────────────────────────────────────────────────────
export interface Project {
  name: string;
  description: string;
  /** Short, concrete bullets: what you built and how. */
  highlights?: string[];
  tech: string[];
  url?: string;
  /** Text for the `url` link; defaults to "Website". */
  urlLabel?: string;
  repo?: string;
  year?: string;
  status: 'live' | 'wip' | 'archived';
}

// Strongest first. All but MyPetLogger are public repos on github.com/victorovento.
export const projects: Project[] = [
  {
    name: 'MyPetLogger',
    description:
      'A private, offline-first pet health journal for iOS and Android, published by LC&V Systems LLC, where I am co-founder and lead developer. One timeline per pet for vet visits, vaccinations, medications, weight, walks, feeding and documents, all stored on the device with no accounts and no tracking.',
    highlights: [
      'Native apps: Swift and SwiftUI on iOS, Kotlin and Jetpack Compose on Android',
      'Offline-first design: every record lives on the device, with no sign-up and no analytics',
      'Covers medical records, medication reminders, weight charts, GPS-tracked walks, care schedules and documents',
      'Released on the App Store in April 2026',
    ],
    tech: ['Swift', 'SwiftUI', 'Kotlin', 'Jetpack Compose', 'iOS', 'Android'],
    url: 'https://apps.apple.com/us/app/mypetlogger/id6762658663',
    urlLabel: 'App Store',
    year: '2026',
    status: 'live',
  },
  {
    name: 'victorvento.net',
    description:
      'This site: a plain, text-first personal site. Angular 21 with standalone components and signals, prerendered to static HTML at build time and served from Netlify.',
    highlights: [
      'Every route is prerendered, so pages load as plain HTML and are fully indexable by search engines',
      'Per-page titles, descriptions, canonical URLs and structured data; sitemap generated after each build',
      'One stylesheet under 60 lines, system fonts only, no third-party scripts',
    ],
    tech: ['Angular 21', 'TypeScript', 'SSR', 'Netlify'],
    url: 'https://victorvento.net',
    repo: 'https://github.com/victorovento/portfolio-v3',
    year: '2026',
    status: 'live',
  },
  {
    name: 'Developer Website Ideas',
    description:
      'An open-source, community-driven gallery of 240+ developer portfolios. Anyone can add their site with a one-line pull request; the app is Angular with server-side rendering for speed and SEO.',
    highlights: [
      'GitHub Actions validate every pull request (field format, https-only URLs, duplicate detection) and run the unit test suite',
      'Searchable, filterable UI built from standalone Angular components',
      'Content lives in a single Markdown file, so the whole site ships without a database',
    ],
    tech: ['Angular', 'SSR', 'TypeScript', 'GitHub Actions', 'Netlify'],
    repo: 'https://github.com/victorovento/developer-website-ideas',
    year: '2026',
    status: 'live',
  },
  {
    name: 'MyPetLogger Website',
    description:
      'Marketing site for MyPetLogger, a privacy-first pet journal app for iOS and Android. Framework-free HTML, CSS and JavaScript, localized into 15 languages by a custom Python site generator.',
    highlights: [
      'Python build script generates every page for each locale, including right-to-left Arabic',
      'Per-locale Open Graph metadata, sitemap and robots.txt for international SEO',
      'Deployed to Netlify with custom security headers and redirects',
    ],
    tech: ['HTML', 'CSS', 'JavaScript', 'Python', 'i18n', 'Netlify'],
    url: 'https://mypetlogger.com',
    repo: 'https://github.com/victorovento/mypetlogger-website',
    year: '2026',
    status: 'live',
  },
  {
    name: 'Airport Management System',
    description:
      'Desktop application for day-to-day airport operations: scheduling flights, selling tickets, managing passengers and reporting revenue. Built with C# WinForms on .NET and a SQLite database.',
    highlights: [
      'Implemented a generic linked list (ILista<E>) from scratch as the in-memory data layer',
      'Revenue reports per flight and per date range, with inline form validation',
      'Shipped as versioned releases with a documented changelog',
    ],
    tech: ['C#', '.NET', 'WinForms', 'SQLite'],
    repo: 'https://github.com/victorovento/airport-control',
    year: '2019',
    status: 'archived',
  },
  {
    name: 'Karnaugh Map Solver',
    description:
      'Desktop tool that simplifies Boolean functions: fill in a 2-, 3- or 4-variable Karnaugh map and it returns the minimized expression. Java with a Swing interface.',
    highlights: [
      'Grouping algorithm looks for the largest valid groups first (16, 8, 4, then 2 cells) to produce the simplest expression',
      'Separate solver per map size behind a single interactive GUI',
    ],
    tech: ['Java', 'Swing', 'Algorithms'],
    repo: 'https://github.com/victorovento/Karnaugh-map-solver',
    status: 'archived',
  },
  {
    name: 'Statistical Variables Calculator',
    description:
      'Command-line tool that turns raw data into grouped frequency tables and computes measures of central tendency (mean, median, mode) and dispersion. A C++ university team project.',
    highlights: [
      'Handles discrete and continuous variables, with absolute, relative and cumulative frequencies',
      'Frequency table stored in a hand-written doubly linked list',
    ],
    tech: ['C++', 'Data structures', 'Statistics'],
    repo: 'https://github.com/victorovento/statistical-variables-calculator',
    status: 'archived',
  },
];

// ─── Cool links ───────────────────────────────────────────────────────────────
export interface CoolLink {
  name: string;
  url: string;
  description: string;
}

export const coolLinks: CoolLink[] = [
  { name: 'dimden.dev', url: 'https://dimden.dev/', description: 'The personal site that inspired an earlier version of this one.' },
  { name: 'Neocities', url: 'https://neocities.org/', description: 'Free hosting for the personal web. Keeping the old internet alive.' },
  { name: '32-Bit Cafe', url: 'https://32bit.cafe/', description: 'A community of personal website enthusiasts.' },
  { name: 'Angular', url: 'https://angular.dev/', description: 'The framework this site is built with.' },
  { name: 'Hacker News', url: 'https://news.ycombinator.com/', description: 'My daily dose of tech news.' },
];

// ─── Socials (contact page) ───────────────────────────────────────────────────
// Entries without a `url` (Discord) are shown as plain text.
export interface Social {
  name: string;
  handle: string;
  url?: string;
}

export const socials: Social[] = [
  { name: 'Instagram', handle: '@victorovento', url: 'https://www.instagram.com/victorovento' },
  { name: 'X', handle: '@victorovento', url: 'https://x.com/victorovento' },
  { name: 'Facebook', handle: 'Victor Vento', url: 'https://www.facebook.com/profile.php?id=61579601784245' },
  { name: 'Reddit', handle: 'u/Impossible_Duty_3509', url: 'https://www.reddit.com/user/Impossible_Duty_3509/' },
  { name: 'Discord', handle: 'victor_vento' },
];

// ─── Travel (travel page) ─────────────────────────────────────────────────
export interface Place {
  region: string;
  cities?: string[];
}

export const travel = {
  usStates: [
    'Texas', 'Florida', 'Georgia', 'Maryland', 'Virginia', 'West Virginia', 'Pennsylvania',
    'North Carolina', 'New Jersey', 'Delaware', 'New York', 'Connecticut', 'South Carolina',
    'Alabama', 'Mississippi', 'Louisiana', 'Oklahoma', 'Tennessee', 'Kentucky', 'Massachusetts',
    'New Hampshire', 'Maine', 'Rhode Island', 'Vermont', 'Minnesota', 'Wisconsin', 'Indiana',
    'Illinois', 'Missouri', 'Kansas', 'Colorado', 'New Mexico', 'Arkansas', 'Nevada', 'Arizona',
    'California', 'Oregon', 'Washington', 'Idaho', 'Montana', 'Utah', 'District of Columbia',
  ],
  canada: [{ region: 'Ontario' }] as Place[],
  mexico: [
    { region: 'Quintana Roo', cities: ['Cancún'] },
    { region: 'Chiapas', cities: ['Tapachula'] },
    { region: 'Oaxaca', cities: ['Oaxaca'] },
    { region: 'Ciudad de México', cities: ['Mexico City'] },
    { region: 'Nuevo León', cities: ['Monterrey'] },
    { region: 'Tamaulipas', cities: ['Reynosa'] },
  ] as Place[],
  // Visited as a whole.
  countries: ['Cuba', 'Guatemala', 'Honduras', 'Nicaragua', 'Puerto Rico'],
};
