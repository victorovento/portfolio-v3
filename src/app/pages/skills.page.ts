import { Component } from '@angular/core';
import { skillGroups } from '../config';

@Component({
  selector: 'app-skills-page',
  template: `
    <h1>Skills</h1>

    @for (group of skillGroups; track group.category) {
      <h2>{{ group.category }}</h2>
      <p>{{ group.skills.join(', ') }}.</p>
    }
  `,
})
export class SkillsPage {
  readonly skillGroups = skillGroups;
}
