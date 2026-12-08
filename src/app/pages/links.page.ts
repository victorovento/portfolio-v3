import { Component } from '@angular/core';
import { coolLinks } from '../config';

@Component({
  selector: 'app-links-page',
  template: `
    <h1>Links</h1>
    <p>Corners of the internet worth visiting.</p>

    <ul>
      @for (l of coolLinks; track l.url) {
        <li><a [href]="l.url">{{ l.name }}</a>: {{ l.description }}</li>
      }
    </ul>
  `,
})
export class LinksPage {
  readonly coolLinks = coolLinks;
}
