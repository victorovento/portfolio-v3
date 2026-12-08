import { Component, inject } from '@angular/core';
import { experiences } from '../config';
import { I18n } from '../i18n/i18n.service';

@Component({
  selector: 'app-experience-page',
  template: `
    <h1>{{ t().nav.experience }}</h1>
    <p>{{ t().experience.intro }}</p>

    @for (job of experiences; track job.id) {
      @let j = t().experience.jobs[job.id];
      <h2>{{ j.role }}</h2>
      <p class="meta">
        {{ j.company }} · {{ j.city }} · {{ i18n.month(job.start) }} – {{ job.end ? i18n.month(job.end) : t().experience.present }}
      </p>
      <p>{{ j.description }}</p>
    }
  `,
})
export class ExperiencePage {
  readonly i18n = inject(I18n);
  readonly t = this.i18n.t;
  readonly experiences = experiences;
}
