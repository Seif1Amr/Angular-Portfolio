import { Component } from '@angular/core';

@Component({
  selector: 'app-footer',
  standalone: true,
  template: `
    <footer class="site-footer">
      <div class="container">
        <div>© {{ year }} John Doe. All rights reserved.</div>
        <div class="muted">Built with Angular · Minimal, accessible design</div>
      </div>
    </footer>
  `,
  styles: [
    `:host{display:block}
    .site-footer{border-top:1px solid var(--divider); background:#fff;}
    .container{max-width:1000px;margin:0 auto;padding:1.25rem;color:var(--muted);display:flex;justify-content:space-between;font-size:0.9rem}
    .muted{color:var(--muted)}
    `
  ]
})
export class FooterComponent { year = new Date().getFullYear(); }
