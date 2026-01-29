import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { SectionWrapperComponent } from '../../components/section-wrapper/section-wrapper.component';
import { CardComponent } from '../../components/card/card.component';

@Component({
  selector: 'app-skills',
  standalone: true,
  imports: [CommonModule, SectionWrapperComponent, CardComponent],
  template: `
    <app-section title="Skills" subtitle="Technical skill areas">
      <div class="grid fade-in">
        <app-card title="Frontend">
          <ul>
            <li>Angular</li>
            <li>TypeScript</li>
            <li>HTML</li>
            <li>SCSS</li>
            <li>RxJS</li>
          </ul>
        </app-card>

        <app-card title="Backend">
          <ul>
            <li>Node.js</li>
            <li>Express</li>
          </ul>
        </app-card>

        <app-card title="Tools">
          <ul>
            <li>Git</li>
            <li>Docker</li>
            <li>CI/CD basics</li>
          </ul>
        </app-card>
      </div>
    </app-section>
  `,
  styles: [
    `:host{display:block}
    .grid{display:grid;grid-template-columns:repeat(3,1fr);gap:1rem}
    ul{margin:0;padding-left:1rem}
    @media (max-width:820px){ .grid{grid-template-columns:repeat(1,1fr)} }
    `
  ]
})
export class SkillsComponent {}
