import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-card',
  standalone: true,
  imports: [CommonModule],
  template: `
    <article class="card">
      <div class="card-body">
        <h3 *ngIf="title">{{ title }}</h3>
        <p *ngIf="subtitle" class="subtitle">{{ subtitle }}</p>
        <div class="card-content"><ng-content></ng-content></div>
      </div>
    </article>
  `,
  styles: [
    `:host{display:block}
    .card{background:#fff;border-radius:12px;padding:1rem;border:1px solid rgba(16,24,40,0.04);box-shadow:0 6px 18px rgba(16,24,40,0.04);transition:transform .18s ease, box-shadow .18s ease}
    .card:hover{transform:translateY(-4px);box-shadow:0 12px 30px rgba(16,24,40,0.06)}
    .card-body{display:block}
    h3{margin:0 0 0.25rem 0;color:var(--title);font-size:1.05rem}
    .subtitle{margin:0 0 0.5rem 0;color:var(--muted);font-size:0.92rem}
    .card-content{color:var(--text);font-size:0.95rem}
    `
  ]
})
export class CardComponent {
  @Input() title?: string;
  @Input() subtitle?: string;
}
