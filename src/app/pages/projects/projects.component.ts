import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { SectionWrapperComponent } from '../../components/section-wrapper/section-wrapper.component';
import { CardComponent } from '../../components/card/card.component';

@Component({
  selector: 'app-projects',
  standalone: true,
  imports: [CommonModule, SectionWrapperComponent, CardComponent],
  template: `
    <app-section title="Projects" subtitle="Selected work">
      <div class="grid fade-in">
        <app-card title="SaaS Dashboard" subtitle="Analytics · Multi-tenant">
          <p>Built a dashboard for customers to visualize metrics and manage accounts. Focused on performance, role-based access and extensible widgets.</p>
          <p><strong>Tech:</strong> Angular, TypeScript, Node.js, Express, Docker</p>
        </app-card>

        <app-card title="E-commerce Platform" subtitle="B2C storefront">
          <p>Worked on a high-traffic e-commerce platform: checkout flows, product catalogs, and integrations with payment providers.</p>
          <p><strong>Tech:</strong> Angular, SCSS, Node.js, CI/CD</p>
        </app-card>

        <app-card title="Internal Admin Tool" subtitle="Operations tooling">
          <p>Internal admin panels for content and user management; added audit logging and simplified operational workflows.</p>
          <p><strong>Tech:</strong> Angular, Express, Docker, Git</p>
        </app-card>
      </div>
    </app-section>
  `,
  styles: [
    `:host{display:block}
    .grid{display:grid;grid-template-columns:repeat(3,1fr);gap:1rem}
    @media (max-width:900px){ .grid{grid-template-columns:1fr} }
    `
  ]
})
export class ProjectsComponent {}
