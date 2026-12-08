import { Component, inject } from '@angular/core';
import { personal, socials } from '../config';
import { I18n } from '../i18n/i18n.service';

@Component({
  selector: 'app-contact-page',
  template: `
    @let c = t().contact;
    <h1>{{ t().nav.contact }}</h1>
    <p>{{ c.beforeEmail }}<a [href]="'mailto:' + personal.email">{{ personal.email }}</a>{{ c.afterEmail }}</p>

    <h2>{{ c.elsewhere }}</h2>
    <ul>
      <li>GitHub{{ t().punct.colon }}<a [href]="personal.github">victorovento</a></li>
      <li>LinkedIn{{ t().punct.colon }}<a [href]="personal.linkedin">vvento</a></li>
      @for (s of socials; track s.name) {
        <li>
          {{ s.name }}{{ t().punct.colon }}@if (s.url) {<a [href]="s.url">{{ s.handle }}</a>} @else { {{ s.handle }} }
        </li>
      }
    </ul>

    <h2>{{ c.resumeHeading }}</h2>
    <p><a [href]="personal.cvPath" hreflang="en">{{ c.resumeLink }}</a></p>
  `,
})
export class ContactPage {
  readonly t = inject(I18n).t;
  readonly personal = personal;
  readonly socials = socials;
}
