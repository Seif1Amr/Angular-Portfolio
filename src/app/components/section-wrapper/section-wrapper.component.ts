import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-section',
  standalone: true,
  imports: [CommonModule],
  template: `
    <section class="section">
      <div class="container">
        <h2 *ngIf="title">{{ title }}</h2>
        <p *ngIf="subtitle" class="subtitle">{{ subtitle }}</p>
        <div class="content fade-in"><ng-content></ng-content></div>
      </div>
    </section>
  `,
  styles: [
    `:host{display:block}
    .section{padding:2.25rem 1rem}
    .container{max-width:1000px;margin:0 auto}
    h2{margin:0 0 0.5rem 0;color:var(--title);font-size:1.4rem}
    .subtitle{color:var(--muted);margin:0 0 1rem 0}
    .content{background:transparent}
    .fade-in{animation:fadeIn .32s ease both}
    @keyframes fadeIn{from{opacity:0;transform:translateY(6px)}to{opacity:1;transform:none}}
    `
  ]
})
export class SectionWrapperComponent {
  @Input() title?: string;
  @Input() subtitle?: string;
}
