import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [RouterLink, RouterLinkActive],
  template: `
    <header class="nav" role="banner">
      <div class="container">
        <a class="brand" routerLink="/">John Doe</a>
        <nav class="links" aria-label="Main navigation">
          <a routerLink="/" routerLinkActive="active" [routerLinkActiveOptions]="{ exact: true }">Home</a>
          <a routerLink="/about" routerLinkActive="active">About</a>
          <a routerLink="/skills" routerLinkActive="active">Skills</a>
          <a routerLink="/experience" routerLinkActive="active">Experience</a>
          <a routerLink="/projects" routerLinkActive="active">Projects</a>
          <a routerLink="/contact" routerLinkActive="active">Contact</a>
        </nav>
      </div>
    </header>
  `,
  styles: [
    `:host { display: block; }
    .nav { position: sticky; top: 0; z-index: 40; background: #fff; border-bottom: 1px solid var(--divider); box-shadow: 0 1px 0 rgba(0,0,0,0.02);} 
    .container { max-width: 1000px; margin: 0 auto; display:flex; align-items:center; justify-content:space-between; padding:0.75rem 1rem;}
    .brand { font-weight:600; color: var(--primary); text-decoration:none; font-size:1rem;}
    .links { display:flex; gap:0.75rem; align-items:center; }
    .links a { color:var(--text); text-decoration:none; padding:0.5rem; border-radius:6px; transition:background 180ms, color 180ms; font-size:0.95rem; }
    .links a:hover { background: color-mix(in srgb, var(--primary) 8%, transparent); }
    .links a.active { color:var(--primary); font-weight:600; }
    @media (max-width:720px){ .links{display:none} }
    `
  ]
})
export class NavbarComponent {}
