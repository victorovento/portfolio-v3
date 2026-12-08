import { Component } from '@angular/core';
import { personal, socials } from '../config';

@Component({
  selector: 'app-contact-page',
  template: `
    <h1>Contact</h1>
    <p>
      Have a question, an opportunity, or just want to say hi? Email me at
      <a [href]="'mailto:' + personal.email">{{ personal.email }}</a>. I read every email.
    </p>

    <h2>Elsewhere</h2>
    <ul>
      <li>GitHub: <a [href]="personal.github">victorovento</a></li>
      <li>LinkedIn: <a [href]="personal.linkedin">vvento</a></li>
      @for (s of socials; track s.name) {
        <li>
          {{ s.name }}:
          @if (s.url) { <a [href]="s.url">{{ s.handle }}</a> } @else { {{ s.handle }} }
        </li>
      }
    </ul>

    <h2>Resume</h2>
    <p><a [href]="personal.cvPath">Download my resume (PDF)</a>.</p>
  `,
})
export class ContactPage {
  readonly personal = personal;
  readonly socials = socials;
}
