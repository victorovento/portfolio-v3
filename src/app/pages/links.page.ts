import { Component, inject } from '@angular/core';
import { coolLinks } from '../config';
import { I18n } from '../i18n/i18n.service';

@Component({
  selector: 'app-links-page',
  template: `
    <h1>{{ t().nav.links }}</h1>
    <p>{{ t().links.intro }}</p>

    <ul>
      @for (l of coolLinks; track l.url) {
        <li><a [href]="l.url" rel="me">{{ l.name }}</a>{{ t().punct.colon }}{{ t().links.items[l.url] }}</li>
      }
    </ul>
  `,
})
export class LinksPage {
  readonly t = inject(I18n).t;
  readonly coolLinks = coolLinks;
}
