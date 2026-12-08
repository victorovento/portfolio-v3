import { JobId, ProjectId } from './i18n/types';

// Facts and URLs that are the same in every language. All visible text lives in
// src/app/i18n/<lang>.ts.

// ─── Personal Info ────────────────────────────────────────────────────────────
export const personal = {
  name: 'Victor Vento',
  email: 'contact@victorvento.net',
  github: 'https://github.com/victorovento',
  linkedin: 'https://www.linkedin.com/in/vvento',
  instagram: 'https://www.instagram.com/victorovento',
  cvPath: '/assets/Resume.pdf',
};

// ─── Experience ───────────────────────────────────────────────────────────────
// Newest first. Dates are year-month; `end: null` means "present".
export interface Experience {
  id: JobId;
  start: string;
  end: string | null;
}

export const experiences: Experience[] = [
  { id: 'wels', start: '2024-01', end: null },
  { id: 'freelance', start: '2023-09', end: '2024-01' },
  { id: 'etecsa', start: '2022-12', end: '2023-06' },
];

// ─── Projects ─────────────────────────────────────────────────────────────────
export interface Project {
  id: ProjectId;
  tech: string[];
  url?: string;
  /** Show the `url` link as "App Store" instead of "Website". */
  appStore?: boolean;
  repo?: string;
  year?: string;
  status: 'live' | 'wip' | 'archived';
}

// Strongest first. All but MyPetLogger are public repos on github.com/victorovento.
export const projects: Project[] = [
  {
    id: 'mypetlogger',
    tech: ['Swift', 'SwiftUI', 'Kotlin', 'Jetpack Compose', 'iOS', 'Android'],
    url: 'https://apps.apple.com/us/app/mypetlogger/id6762658663',
    appStore: true,
    year: '2026',
    status: 'live',
  },
  {
    id: 'victorvento',
    tech: ['Angular 21', 'TypeScript', 'SSR', 'i18n', 'Netlify'],
    url: 'https://victorvento.net',
    repo: 'https://github.com/victorovento/portfolio-v3',
    year: '2026',
    status: 'live',
  },
  {
    id: 'devideas',
    tech: ['Angular', 'SSR', 'TypeScript', 'GitHub Actions', 'Netlify'],
    repo: 'https://github.com/victorovento/developer-website-ideas',
    year: '2026',
    status: 'live',
  },
  {
    id: 'mypetloggerWeb',
    tech: ['HTML', 'CSS', 'JavaScript', 'Python', 'i18n', 'Netlify'],
    url: 'https://mypetlogger.com',
    repo: 'https://github.com/victorovento/mypetlogger-website',
    year: '2026',
    status: 'live',
  },
  {
    id: 'airport',
    tech: ['C#', '.NET', 'WinForms', 'SQLite'],
    repo: 'https://github.com/victorovento/airport-control',
    year: '2019',
    status: 'archived',
  },
  {
    id: 'karnaugh',
    tech: ['Java', 'Swing', 'Algorithms'],
    repo: 'https://github.com/victorovento/Karnaugh-map-solver',
    status: 'archived',
  },
  {
    id: 'statistics',
    tech: ['C++', 'Data structures', 'Statistics'],
    repo: 'https://github.com/victorovento/statistical-variables-calculator',
    status: 'archived',
  },
];

// ─── Cool links ───────────────────────────────────────────────────────────────
// Descriptions are in the language files, keyed by URL.
export const coolLinks = [
  { name: 'dimden.dev', url: 'https://dimden.dev/' },
  { name: 'Neocities', url: 'https://neocities.org/' },
  { name: '32-Bit Cafe', url: 'https://32bit.cafe/' },
  { name: 'Angular', url: 'https://angular.dev/' },
  { name: 'Hacker News', url: 'https://news.ycombinator.com/' },
];

// ─── Socials (contact page) ───────────────────────────────────────────────────
// Entries without a `url` are shown as plain text.
export interface Social {
  name: string;
  handle: string;
  url?: string;
}

export const socials: Social[] = [
  { name: 'Instagram', handle: '@victorovento', url: 'https://www.instagram.com/victorovento' },
  { name: 'X', handle: '@victorovento', url: 'https://x.com/victorovento' },
  { name: 'Facebook', handle: 'Victor Vento', url: 'https://www.facebook.com/profile.php?id=61579601784245' },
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
  // Visited as a whole, as ISO 3166 codes (named per language by Intl.DisplayNames).
  // PR (Puerto Rico) is a US territory, so it isn't counted as a country.
  countries: ['CU', 'GT', 'HN', 'NI', 'PR'],
};
