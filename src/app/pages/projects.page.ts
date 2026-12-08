import { Component } from '@angular/core';
import { personal, projects } from '../config';

@Component({
  selector: 'app-projects-page',
  template: `
    <h1>Projects</h1>
    <p>
      From production websites to the university projects where it all started.
      Everything except MyPetLogger is open source on <a [href]="github">GitHub</a>.
    </p>

    @for (p of projects; track p.name) {
      <h2>{{ p.name }}</h2>
      <p class="meta">
        @if (p.year) { {{ p.year }} · }{{ p.status }} · {{ p.tech.join(', ') }}
      </p>
      <p>{{ p.description }}</p>
      @if (p.highlights?.length) {
        <ul>
          @for (h of p.highlights; track h) {
            <li>{{ h }}</li>
          }
        </ul>
      }
      <p>
        @if (p.url) { <a [href]="p.url">{{ p.urlLabel ?? 'Website' }}</a> }
        @if (p.url && p.repo) { · }
        @if (p.repo) { <a [href]="p.repo">Source</a> }
      </p>
    }
  `,
})
export class ProjectsPage {
  readonly projects = projects;
  readonly github = personal.github;
}
