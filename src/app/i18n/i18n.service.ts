import { computed, inject, Injectable, signal } from '@angular/core';
import { CanActivateFn } from '@angular/router';
import { CONTENT } from './content';
import { Lang, LANG_INFO, localPath } from './langs';

/** The language of the current page and its text. */
@Injectable({ providedIn: 'root' })
export class I18n {
  readonly lang = signal<Lang>('en');
  /** Path of the current page without the language prefix, e.g. '/projects'. */
  readonly page = signal('/');
  readonly t = computed(() => CONTENT[this.lang()]);
  readonly tag = computed(() => LANG_INFO[this.lang()].tag);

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

/** Route guard that sets the language before the page's components are created. */
export const setLang =
  (lang: Lang): CanActivateFn =>
  () => {
    inject(I18n).lang.set(lang);
    return true;
  };
