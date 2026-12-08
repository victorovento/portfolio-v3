/**
 * Every piece of visible text on the site, per language. English (en.ts) is the
 * source; the other files translate it. Names of people, companies, products and
 * technologies stay as they are. Functions are used where a sentence contains
 * numbers or other values, so each language can order the words naturally.
 */
export type PageId = 'home' | 'experience' | 'projects' | 'skills' | 'travel' | 'links' | 'contact';
export type JobId = 'wels' | 'freelance' | 'etecsa';
export type ProjectId =
  | 'mypetlogger'
  | 'victorvento'
  | 'devideas'
  | 'mypetloggerWeb'
  | 'airport'
  | 'karnaugh'
  | 'statistics';

export interface Content {
  /** Punctuation that differs between languages. */
  punct: {
    /** Between a label and its value, e.g. ': ' in English, ' : ' in French, '：' in Chinese. */
    colon: string;
    /** Between items of an inline list, e.g. ', ' or '、'. */
    listSep: string;
    /** End of a sentence, e.g. '.' or '。'. */
    period: string;
  };
  meta: {
    /** <title> of the home page. */
    homeTitle: string;
    /** <meta name="description"> per page, 120–160 characters, mentioning "Victor Vento". */
    descriptions: Record<PageId | 'notFound', string>;
  };
  /** Navigation labels; also used as the page headings. */
  nav: Record<PageId, string>;
  /** Accessible names for the two navigation bars. */
  navLabel: string;
  languagesLabel: string;
  /** Label of the footer's expandable list with the remaining languages. */
  moreLanguages: string;

  home: {
    bio: string[];
    onThisSite: string;
    /** Text after each link in the "On this site" list, without the leading colon. */
    siteLinks: Record<Exclude<PageId, 'home'>, string>;
    facts: string;
    basedIn: string;
    location: string;
    availableFor: string;
    availability: string;
    email: string;
    resume: string;
    /** Link text for the resume. The resume itself is in English. */
    resumeLink: string;
    code: string;
  };

  experience: {
    intro: string;
    present: string;
    jobs: Record<JobId, { role: string; company: string; city: string; description: string }>;
  };

  projects: {
    /** Intro paragraph: introBefore + <a>githubLinkText</a> + introAfter. */
    introBefore: string;
    githubLinkText: string;
    introAfter: string;
    website: string;
    appStore: string;
    source: string;
    status: { live: string; wip: string; archived: string };
    items: Record<ProjectId, { name: string; description: string; highlights: string[] }>;
    /** Translations for the few descriptive tech tags; other tags are product names. */
    terms: Record<'Algorithms' | 'Data structures' | 'Statistics', string>;
  };

  skills: {
    groups: { category: string; skills: string[] }[];
  };

  travel: {
    intro: string;
    summary: (n: { countries: number; usStates: number; mxStates: number; caProvinces: number }) => string;
    unitedStates: string;
    mexico: string;
    canada: string;
    caribbean: string;
    /** "Region (City)" for Mexican states with a city listed. */
    withCities: (region: string, cities: string) => string;
    /**
     * Localized names for the US states, Mexican states, Canadian provinces and
     * cities in config.ts, keyed by their English/config name. Missing keys fall
     * back to the key itself. Countries are named by Intl.DisplayNames.
     */
    places: Record<string, string>;
  };

  links: {
    intro: string;
    /** Descriptions keyed by URL from config.ts. */
    items: Record<string, string>;
  };

  contact: {
    /** Paragraph text before and after the email link. */
    beforeEmail: string;
    afterEmail: string;
    elsewhere: string;
    resumeHeading: string;
    resumeLink: string;
  };

  notFound: {
    title: string;
    beforeLink: string;
    homeLink: string;
    afterLink: string;
  };
}
