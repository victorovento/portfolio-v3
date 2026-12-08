import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { personal } from '../config';
import { I18n } from '../i18n/i18n.service';
import { PageId } from '../i18n/types';

@Component({
  selector: 'app-home-page',
  imports: [RouterLink],
  template: `
    <h1>{{ personal.name }}</h1>

    @for (paragraph of t().home.bio; track $index) {
      <p>{{ paragraph }}</p>
    }

    <h2>{{ t().home.onThisSite }}</h2>
    <ul>
      @for (id of pages; track id) {
        <li><a [routerLink]="i18n.link('/' + id)">{{ t().nav[id] }}</a>{{ t().punct.colon }}{{ t().home.siteLinks[id] }}</li>
      }
    </ul>

    <h2>{{ t().home.facts }}</h2>
    <ul>
      <li>{{ t().home.basedIn }}{{ t().punct.colon }}{{ t().home.location }}</li>
      <li>{{ t().home.availableFor }}{{ t().punct.colon }}{{ t().home.availability }}</li>
      <li>{{ t().home.email }}{{ t().punct.colon }}<a [href]="'mailto:' + personal.email">{{ personal.email }}</a></li>
      <li>{{ t().home.resume }}{{ t().punct.colon }}<a [href]="personal.cvPath" hreflang="en">{{ t().home.resumeLink }}</a></li>
      <li>{{ t().home.code }}{{ t().punct.colon }}<a [href]="personal.github">github.com/victorovento</a></li>
    </ul>
  `,
})
export class HomePage {
  readonly i18n = inject(I18n);
  readonly t = this.i18n.t;
  readonly personal = personal;
  readonly pages: Exclude<PageId, 'home'>[] = ['experience', 'projects', 'skills', 'travel', 'links', 'contact'];
}
