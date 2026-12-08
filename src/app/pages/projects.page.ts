import { Component, inject } from '@angular/core';
import { personal, projects } from '../config';
import { I18n } from '../i18n/i18n.service';

@Component({
  selector: 'app-projects-page',
  template: `
    @let c = t().projects;
    <h1>{{ t().nav.projects }}</h1>
    <p>{{ c.introBefore }}<a [href]="github">{{ c.githubLinkText }}</a>{{ c.introAfter }}</p>

    @for (p of projects; track p.id) {
      @let item = c.items[p.id];
      <h2>{{ item.name }}</h2>
      <p class="meta">
        @if (p.year) { {{ p.year }} · }{{ c.status[p.status] }} · {{ tech(p.tech) }}
      </p>
      <p>{{ item.description }}</p>
      <ul>
        @for (h of item.highlights; track h) {
          <li>{{ h }}</li>
        }
      </ul>
      <p>
        @if (p.url) { <a [href]="p.url">{{ p.appStore ? c.appStore : c.website }}</a> }
        @if (p.url && p.repo) { · }
        @if (p.repo) { <a [href]="p.repo">{{ c.source }}</a> }
      </p>
    }
  `,
})
export class ProjectsPage {
  readonly i18n = inject(I18n);
  readonly t = this.i18n.t;
  readonly projects = projects;
  readonly github = personal.github;

  tech(tags: string[]) {
    const terms: Record<string, string> = this.t().projects.terms;
    return tags.map((tag) => terms[tag] ?? tag).join(', ');
  }
}
