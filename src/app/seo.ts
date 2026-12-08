import { DOCUMENT, inject, Injectable } from '@angular/core';
import { Meta, Title } from '@angular/platform-browser';
import { ActivatedRouteSnapshot, RouterStateSnapshot, TitleStrategy } from '@angular/router';

export const SITE_URL = 'https://victorvento.net';
const DEFAULT_TITLE = 'Victor Vento | Software Developer';
export const DEFAULT_DESCRIPTION =
  'Victor Vento is a software developer in Melbourne, FL building fast Angular, TypeScript and Node.js apps on Google Cloud. Projects, experience and a retro personal homepage.';

/** Route `data` keys read by the SEO strategy. */
export interface SeoData {
  description?: string;
  /** Keep the page out of search results (e.g. the 404 page). */
  noindex?: boolean;
}

/**
 * Sets the title plus description, canonical URL and social-preview tags on
 * every navigation. Runs during prerendering too, so each static HTML file
 * ships with its own metadata.
 */
@Injectable({ providedIn: 'root' })
export class SeoTitleStrategy extends TitleStrategy {
  private readonly title = inject(Title);
  private readonly meta = inject(Meta);
  private readonly doc = inject(DOCUMENT);

  override updateTitle(state: RouterStateSnapshot) {
    const title = this.buildTitle(state) ?? DEFAULT_TITLE;
    const data = deepest(state.root).data as SeoData;
    const description = data.description ?? DEFAULT_DESCRIPTION;
    const path = state.url.split(/[?#]/)[0];
    // Netlify serves each page from its folder and 301s /page to /page/, so
    // canonical URLs carry the trailing slash.
    const url = SITE_URL + (path === '/' ? '/' : path.replace(/\/?$/, '/'));

    this.title.setTitle(title);
    this.meta.updateTag({ name: 'description', content: description });
    this.meta.updateTag({ name: 'robots', content: data.noindex ? 'noindex, follow' : 'index, follow' });
    this.meta.updateTag({ property: 'og:title', content: title });
    this.meta.updateTag({ property: 'og:description', content: description });
    this.meta.updateTag({ property: 'og:url', content: url });
    this.meta.updateTag({ name: 'twitter:title', content: title });
    this.meta.updateTag({ name: 'twitter:description', content: description });
    this.canonical(url);
  }

  private canonical(url: string) {
    let link = this.doc.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!link) {
      link = this.doc.createElement('link');
      link.setAttribute('rel', 'canonical');
      this.doc.head.appendChild(link);
    }
    link.setAttribute('href', url);
  }
}

function deepest(route: ActivatedRouteSnapshot): ActivatedRouteSnapshot {
  while (route.firstChild) route = route.firstChild;
  return route;
}
