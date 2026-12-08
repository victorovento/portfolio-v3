import { Component, inject } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { personal } from './config';
import { I18n } from './i18n/i18n.service';
import { FOOTER_LANGS, LANG_INFO, LANGS, localPath } from './i18n/langs';
import { PageId } from './i18n/types';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, RouterLink, RouterLinkActive],
  templateUrl: './app.html',
})
export class App {
  readonly i18n = inject(I18n);
  readonly t = this.i18n.t;
  readonly name = personal.name;
  readonly email = personal.email;
  readonly year = new Date().getFullYear();
  readonly footerLangs = FOOTER_LANGS;
  /** Everything else, alphabetical by native name. */
  readonly moreLangs = LANGS.filter((l) => !FOOTER_LANGS.includes(l)).sort((a, b) =>
    LANG_INFO[a].name.localeCompare(LANG_INFO[b].name, 'en'),
  );
  readonly info = LANG_INFO;
  readonly localPath = localPath;

  readonly nav: { id: PageId; path: string }[] = [
    { id: 'home', path: '/' },
    { id: 'experience', path: '/experience' },
    { id: 'projects', path: '/projects' },
    { id: 'skills', path: '/skills' },
    { id: 'travel', path: '/travel' },
    { id: 'links', path: '/links' },
    { id: 'contact', path: '/contact' },
  ];
}
