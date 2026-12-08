import { computed, inject, Injectable, signal } from '@angular/core';
import { CanActivateFn, ResolveFn } from '@angular/router';
import { LOADERS } from './content';
import { en } from './en';
import { Lang, LANG_INFO, localPath } from './langs';
import { Content, PageId } from './types';

/** The language of the current page and its text. */
@Injectable({ providedIn: 'root' })
export class I18n {
  readonly lang = signal<Lang>('en');
  /** Path of the current page without the language prefix, e.g. '/projects'. */
  readonly page = signal('/');
  private readonly content = signal<Content>(en);
  readonly t = this.content.asReadonly();
  readonly tag = computed(() => LANG_INFO[this.lang()].tag);

  /** Loads a language's text (once) and makes it current. */
  async use(lang: Lang) {
    const content = await LOADERS[lang]();
    this.content.set(content);
    this.lang.set(lang);
  }

  /** Link to a page in the current language: link('/projects') → '/es/projects'. */
  link(path: string) {
    return localPath(this.lang(), path);
  }

  /** "Month year" in the current language, from 'YYYY-MM'. */
  month(ym: string) {
    const [y, m] = ym.split('-').map(Number);
    return new Intl.DateTimeFormat(this.tag(), { month: 'short', year: 'numeric', timeZone: 'UTC' }).format(
      new Date(Date.UTC(y, m - 1, 1)),
    );
  }
}

/** Route guard that loads the language before the page's components are created. */
export const setLang =
  (lang: Lang): CanActivateFn =>
  async () => {
    await inject(I18n).use(lang);
    return true;
  };

/** Page <title> in the current language (resolvers run after the guard above). */
export const pageTitle =
  (page: PageId | 'notFound'): ResolveFn<string> =>
  () => {
    const t = inject(I18n).t();
    if (page === 'home') return t.meta.homeTitle;
    return `${page === 'notFound' ? t.notFound.title : t.nav[page]} | Victor Vento`;
  };
