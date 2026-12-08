import { Routes } from '@angular/router';
import { SeoData } from './seo';

const t = (page: string) => `${page} | Victor Vento`;
const seo = (data: SeoData) => data;

export const routes: Routes = [
  {
    path: '',
    title: 'Victor Vento | Software Developer',
    loadComponent: () => import('./pages/home.page').then((m) => m.HomePage),
  },
  {
    path: 'experience',
    title: t('Experience'),
    data: seo({
      description:
        'Work experience of Victor Vento: serverless microservices on Google Cloud, Angular SSR apps, Stripe payments and CI/CD pipelines, from WELS Systems Foundation to freelance work.',
    }),
    loadComponent: () => import('./pages/experience.page').then((m) => m.ExperiencePage),
  },
  {
    path: 'projects',
    title: t('Projects'),
    data: seo({
      description:
        'Open-source projects by Victor Vento: Angular SSR web apps, a 15-language static site with a custom Python generator, and desktop tools in C#, Java and C++.',
    }),
    loadComponent: () => import('./pages/projects.page').then((m) => m.ProjectsPage),
  },
  {
    path: 'skills',
    title: t('Skills'),
    data: seo({
      description:
        "Victor Vento's tech stack: Angular, TypeScript, RxJS, Node.js, Google Cloud, serverless microservices, NoSQL, SQL, Docker and GitHub Actions.",
    }),
    loadComponent: () => import('./pages/skills.page').then((m) => m.SkillsPage),
  },
  {
    path: 'travel',
    title: t('Travel'),
    data: seo({
      description:
        'An interactive pixel-art map of every place Victor Vento has been: 41 US states plus DC, Mexico, Canada, Central America and the Caribbean.',
    }),
    loadComponent: () => import('./pages/travel.page').then((m) => m.TravelPage),
  },
  {
    path: 'links',
    title: t('Cool Links'),
    data: seo({ description: "Cool links and 88x31 buttons from Victor Vento's corner of the web." }),
    loadComponent: () => import('./pages/links.page').then((m) => m.LinksPage),
  },
  {
    path: 'contact',
    title: t('Contact'),
    data: seo({
      description: 'Get in touch with Victor Vento, software developer in Melbourne, FL: email, GitHub, LinkedIn and more.',
    }),
    loadComponent: () => import('./pages/contact.page').then((m) => m.ContactPage),
  },
  // Prerendered to /404/index.html and copied to /404.html after the build.
  {
    path: '404',
    title: t('404'),
    data: seo({ noindex: true }),
    loadComponent: () => import('./pages/not-found.page').then((m) => m.NotFoundPage),
  },
  {
    path: '**',
    title: t('404'),
    data: seo({ noindex: true }),
    loadComponent: () => import('./pages/not-found.page').then((m) => m.NotFoundPage),
  },
];
