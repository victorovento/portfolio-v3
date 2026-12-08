import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { personal } from '../config';

@Component({
  selector: 'app-home-page',
  imports: [RouterLink],
  template: `
    <h1>{{ personal.name }}</h1>

    <p>
      I'm a {{ personal.role.toLowerCase() }} in {{ personal.location }}. I work at WELS Systems Foundation,
      building Angular, TypeScript and Node.js apps on Google Cloud.
    </p>

    @for (paragraph of personal.bio; track $index) {
      <p>{{ paragraph }}</p>
    }

    <h2>On this site</h2>
    <ul>
      <li><a routerLink="/experience">Experience</a>: where I've worked.</li>
      <li><a routerLink="/projects">Projects</a>: things I've built, all open source.</li>
      <li><a routerLink="/skills">Skills</a>: languages, frameworks and tools.</li>
      <li><a routerLink="/travel">Travel</a>: places I've been.</li>
      <li><a routerLink="/links">Links</a>: sites worth visiting.</li>
      <li><a routerLink="/contact">Contact</a>: email and profiles.</li>
    </ul>

    <h2>Facts</h2>
    <ul>
      <li>Based in {{ personal.location }}</li>
      <li>Available for: {{ personal.availability }}</li>
      <li>Email: <a [href]="'mailto:' + personal.email">{{ personal.email }}</a></li>
      <li>Resume: <a [href]="personal.cvPath">PDF</a></li>
      <li>Code: <a [href]="personal.github">github.com/victorovento</a></li>
    </ul>
  `,
})
export class HomePage {
  readonly personal = personal;
}
