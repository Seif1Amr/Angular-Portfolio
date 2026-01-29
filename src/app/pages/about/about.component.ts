import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { SectionWrapperComponent } from '../../components/section-wrapper/section-wrapper.component';

@Component({
  selector: 'app-about',
  standalone: true,
  imports: [CommonModule, SectionWrapperComponent],
  template: `
    <app-section title="About" subtitle="Professional Summary">
      <div class="about fade-in">
        <p><strong>Professional summary:</strong> I am a pragmatic Full-Stack Developer with five years of experience designing and implementing web applications. I focus on robust frontend engineering, clear backend APIs, and pragmatic system design.</p>
        <ul>
          <li><strong>Years of experience:</strong> 5</li>
          <li><strong>Key strengths:</strong> Frontend, Backend, System Design, Cloud basics</li>
        </ul>
        <p>I prioritize maintainability and developer experience—writing readable TypeScript, thoughtful component boundaries, and automated tests. I enjoy collaborating across product and operations to ship reliable features.</p>
      </div>
    </app-section>
  `,
  styles: [
    `:host{display:block}
    .about{color:var(--text);line-height:1.6}
    ul{margin:0.5rem 0 0 1rem}
    `
  ]
})
export class AboutComponent {}
