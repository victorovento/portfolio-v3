import { ApplicationConfig, provideBrowserGlobalErrorListeners } from '@angular/core';
import { provideRouter, TitleStrategy, withInMemoryScrolling } from '@angular/router';
import { provideClientHydration, withEventReplay } from '@angular/platform-browser';
import { routes } from './app.routes';
import { SeoTitleStrategy } from './seo';

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideRouter(routes, withInMemoryScrolling({ scrollPositionRestoration: 'top' })),
    // Pages are prerendered to static HTML at build time; the browser picks
    // up that markup instead of re-rendering from scratch.
    provideClientHydration(withEventReplay()),
    // Per-page title, description, canonical URL and social tags.
    { provide: TitleStrategy, useClass: SeoTitleStrategy },
  ],
};
