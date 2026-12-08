import { Component, inject } from '@angular/core';
import { I18n } from '../i18n/i18n.service';

@Component({
  selector: 'app-skills-page',
  template: `
    <h1>{{ t().nav.skills }}</h1>

    @for (group of t().skills.groups; track group.category) {
      <h2>{{ group.category }}</h2>
      <p>{{ group.skills.join(t().punct.listSep) }}{{ t().punct.period }}</p>
    }
  `,
})
export class SkillsPage {
  readonly t = inject(I18n).t;
}
