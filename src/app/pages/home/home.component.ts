import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { SectionWrapperComponent } from '../../components/section-wrapper/section-wrapper.component';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, SectionWrapperComponent, RouterLink],
  template: `
    <app-section>
      <div class="hero fade-in">
        <h1 class="name">John Doe</h1>
        <p class="role">Full-Stack Developer — 5 years experience building scalable web applications</p>
        <p class="intro">I design and build thoughtful, maintainable web applications with attention to UX, performance and clean APIs. I work across frontend and backend stacks and enjoy mentoring teams and improving delivery pipelines.</p>

        <div class="cta">
          <a routerLink="/projects" class="btn primary">View Projects</a>
          <a routerLink="/contact" class="btn outline">Contact</a>
        </div>
      </div>
    </app-section>
  `,
  styles: [
    `:host{display:block}
    .hero{padding:2rem 0;text-align:left}
    .name{font-size:2rem;margin:0;color:var(--title)}
    .role{margin:0.25rem 0;color:var(--muted);font-weight:600}
    .intro{margin-top:1rem;color:var(--text);max-width:58ch}
    .cta{margin-top:1.5rem;display:flex;gap:0.75rem}
    .btn{padding:0.6rem 1rem;border-radius:8px;text-decoration:none;border:1px solid transparent;font-weight:600}
    .btn.primary{background:var(--primary);color:#fff}
    .btn.outline{background:transparent;border-color:var(--primary);color:var(--primary)}
    `
  ]
})
export class HomeComponent {}
