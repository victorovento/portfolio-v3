import { Routes } from '@angular/router';
import { pageTitle, setLang } from './i18n/i18n.service';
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

const notFound = {
  title: pageTitle('notFound'),
  data: { page: 'notFound', path: null } satisfies SeoData,
  loadComponent: () => import('./pages/not-found.page').then((m) => m.NotFoundPage),
};

/** The same pages for every language. */
const pages: Routes = [
  ...PAGES.map((p) => ({
    path: p.path,
    title: pageTitle(p.id),
    data: { page: p.id, path: '/' + p.path } satisfies SeoData,
    loadComponent: p.load,
  })),
  // Prerendered to <lang>/404/index.html; Netlify serves it for unknown URLs
  // (rules written by scripts/postbuild.mjs).
  { path: '404', ...notFound },
  { path: '**', ...notFound },
];

const section = (lang: Lang) => ({ canActivate: [setLang(lang)], children: pages });

// English at the root, every other language under /<lang>.
export const routes: Routes = [
  ...LANGS.filter((l) => l !== 'en').map((lang) => ({ path: lang, ...section(lang) })),
  { path: '', ...section('en') },
];
