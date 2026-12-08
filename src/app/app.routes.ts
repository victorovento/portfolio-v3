import { Routes } from '@angular/router';
import { CONTENT } from './i18n/content';
import { setLang } from './i18n/i18n.service';
import { Lang, LANGS } from './i18n/langs';
import { PageId } from './i18n/types';
import { SeoData } from './seo';

const PAGES: { id: PageId; path: string; load: () => Promise<any> }[] = [
  { id: 'home', path: '', load: () => import('./pages/home.page').then((m) => m.HomePage) },
  { id: 'experience', path: 'experience', load: () => import('./pages/experience.page').then((m) => m.ExperiencePage) },
  { id: 'projects', path: 'projects', load: () => import('./pages/projects.page').then((m) => m.ProjectsPage) },
  { id: 'skills', path: 'skills', load: () => import('./pages/skills.page').then((m) => m.SkillsPage) },
  { id: 'travel', path: 'travel', load: () => import('./pages/travel.page').then((m) => m.TravelPage) },
  { id: 'links', path: 'links', load: () => import('./pages/links.page').then((m) => m.LinksPage) },
  { id: 'contact', path: 'contact', load: () => import('./pages/contact.page').then((m) => m.ContactPage) },
];

const notFound = () => import('./pages/not-found.page').then((m) => m.NotFoundPage);

/** The same pages for every language; English at the root, others under /<lang>. */
function pagesFor(lang: Lang): Routes {
  const c = CONTENT[lang];
  const seo = (data: SeoData) => data;
  const notFoundRoute = {
    title: `${c.notFound.title} | Victor Vento`,
    data: seo({ lang, path: null, description: c.meta.descriptions.notFound, noindex: true }),
    loadComponent: notFound,
  };
  return [
    ...PAGES.map((p) => ({
      path: p.path,
      title: p.id === 'home' ? c.meta.homeTitle : `${c.nav[p.id]} | Victor Vento`,
      data: seo({ lang, path: '/' + p.path, description: c.meta.descriptions[p.id] }),
      loadComponent: p.load,
    })),
    // Prerendered to <lang>/404/index.html; Netlify serves it for unknown URLs (see public/_redirects).
    { path: '404', ...notFoundRoute },
    { path: '**', ...notFoundRoute },
  ];
}

export const routes: Routes = [
  ...LANGS.filter((l) => l !== 'en').map((lang) => ({
    path: lang,
    canActivate: [setLang(lang)],
    children: pagesFor(lang),
  })),
  { path: '', canActivate: [setLang('en')], children: pagesFor('en') },
];
