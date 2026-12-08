import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { I18n } from '../i18n/i18n.service';

@Component({
  selector: 'app-not-found-page',
  imports: [RouterLink],
  template: `
    @let c = t().notFound;
    <h1>{{ c.title }}</h1>
    <p>{{ c.beforeLink }}<a [routerLink]="i18n.link('/')">{{ c.homeLink }}</a>{{ c.afterLink }}</p>
  `,
})
export class NotFoundPage {
  readonly i18n = inject(I18n);
  readonly t = this.i18n.t;
}
