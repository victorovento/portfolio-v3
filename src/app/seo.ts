import { DOCUMENT, inject, Injectable } from '@angular/core';
import { Meta, Title } from '@angular/platform-browser';
import { ActivatedRouteSnapshot, RouterStateSnapshot, TitleStrategy } from '@angular/router';
import { I18n } from './i18n/i18n.service';
import { Lang, LANG_INFO, LANGS, localPath } from './i18n/langs';

export const SITE_URL = 'https://victorvento.net';

/** Route `data` read by the SEO strategy. */
export interface SeoData {
  lang: Lang;
  /** Page path without the language prefix ('/projects'); null for the 404 page. */
  path: string | null;
  description: string;
  /** Keep the page out of search results (the 404 page). */
  noindex?: boolean;
}

/** Netlify serves each page from its folder and 301s /page to /page/, so URLs carry the slash. */
const url = (lang: Lang, path: string) => SITE_URL + localPath(lang, path).replace(/\/?$/, '/');

/**
 * On every navigation (and while prerendering, so each static HTML file ships
 * with its own metadata) sets the title, description, html lang, canonical URL,
 * hreflang alternates and social-preview tags.
 */
@Injectable({ providedIn: 'root' })
export class SeoTitleStrategy extends TitleStrategy {
  private readonly title = inject(Title);
  private readonly meta = inject(Meta);
  private readonly doc = inject(DOCUMENT);
  private readonly i18n = inject(I18n);

  override updateTitle(state: RouterStateSnapshot) {
    const data = deepest(state.root).data as SeoData;
    const title = this.buildTitle(state) ?? 'Victor Vento';
    const { lang, path } = data;
    this.i18n.page.set(path ?? '/');

    this.doc.documentElement.setAttribute('lang', LANG_INFO[lang].tag);
    this.title.setTitle(title);
    this.meta.updateTag({ name: 'description', content: data.description });
    this.meta.updateTag({ name: 'robots', content: data.noindex ? 'noindex, follow' : 'index, follow' });
    this.meta.updateTag({ property: 'og:title', content: title });
    this.meta.updateTag({ property: 'og:description', content: data.description });
    this.meta.updateTag({ property: 'og:locale', content: LANG_INFO[lang].og });
    this.meta.updateTag({ name: 'twitter:title', content: title });
    this.meta.updateTag({ name: 'twitter:description', content: data.description });

    this.doc.head.querySelectorAll('link[rel="canonical"], link[rel="alternate"][hreflang]').forEach((l) => l.remove());
    if (path === null) return;
    this.meta.updateTag({ property: 'og:url', content: url(lang, path) });
    this.link({ rel: 'canonical', href: url(lang, path) });
    for (const l of LANGS) this.link({ rel: 'alternate', hreflang: LANG_INFO[l].tag, href: url(l, path) });
    this.link({ rel: 'alternate', hreflang: 'x-default', href: url('en', path) });
  }

  private link(attrs: Record<string, string>) {
    const link = this.doc.createElement('link');
    for (const [k, v] of Object.entries(attrs)) link.setAttribute(k, v);
    this.doc.head.appendChild(link);
  }
}

function deepest(route: ActivatedRouteSnapshot): ActivatedRouteSnapshot {
  while (route.firstChild) route = route.firstChild;
  return route;
}
