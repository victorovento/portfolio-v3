import { Component } from '@angular/core';
import { experiences } from '../config';

@Component({
  selector: 'app-experience-page',
  template: `
    <h1>Experience</h1>
    <p>Newest first.</p>

    @for (job of experiences; track job.company) {
      <h2>{{ job.role }}</h2>
      <p class="meta">{{ job.company }} · {{ job.city }} · {{ job.startDate }} – {{ job.endDate }}</p>
      <p>{{ job.description }}</p>
    }
  `,
})
export class ExperiencePage {
  readonly experiences = experiences;
}
