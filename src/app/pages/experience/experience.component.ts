import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { SectionWrapperComponent } from '../../components/section-wrapper/section-wrapper.component';
import { CardComponent } from '../../components/card/card.component';

@Component({
  selector: 'app-experience',
  standalone: true,
  imports: [CommonModule, SectionWrapperComponent, CardComponent],
  template: `
    <app-section title="Experience" subtitle="Selected roles">
      <div class="list fade-in">
        <app-card title="Senior Full-Stack Developer (2023–Present)">
          <ul>
            <li>Led development of a multi-tenant SaaS dashboard used by customers to manage data pipelines.</li>
            <li>Improved performance by optimizing data fetching and reducing bundle size.</li>
            <li>Mentored mid-level engineers and introduced a component-driven style system.</li>
          </ul>
        </app-card>

        <app-card title="Full-Stack Developer (2021–2023)">
          <ul>
            <li>Built RESTful APIs and realtime features for internal tools using Node and Express.</li>
            <li>Collaborated across product and design to deliver polished user experiences.</li>
          </ul>
        </app-card>

        <app-card title="Junior Developer (2019–2021)">
          <ul>
            <li>Shippped features and supported migration tasks for a large e-commerce platform.</li>
            <li>Gained experience in testing, CI pipelines, and release workflows.</li>
          </ul>
        </app-card>
      </div>
    </app-section>
  `,
  styles: [
    `:host{display:block}
    .list{display:grid;grid-template-columns:repeat(1,1fr);gap:1rem}
    @media (min-width:720px){ .list{grid-template-columns:repeat(2,1fr)} }
    ul{margin:0;padding-left:1rem}
    `
  ]
})
export class ExperienceComponent {}
