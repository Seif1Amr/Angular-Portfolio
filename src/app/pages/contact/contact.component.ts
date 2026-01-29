import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { SectionWrapperComponent } from '../../components/section-wrapper/section-wrapper.component';

@Component({
  selector: 'app-contact',
  standalone: true,
  imports: [CommonModule, FormsModule, SectionWrapperComponent],
  template: `
    <app-section title="Contact">
      <form class="form fade-in" (ngSubmit)="submit()" #f="ngForm">
        <label>
          Name
          <input name="name" [(ngModel)]="model.name" required />
        </label>

        <label>
          Email
          <input name="email" [(ngModel)]="model.email" type="email" required />
        </label>

        <label>
          Message
          <textarea name="message" [(ngModel)]="model.message" rows="5" required></textarea>
        </label>

        <div class="actions">
          <button class="btn primary" type="submit">Send Message</button>
        </div>
      </form>
    </app-section>
  `,
  styles: [
    `:host{display:block}
    .form{display:flex;flex-direction:column;gap:0.75rem;max-width:720px}
    label{display:flex;flex-direction:column;font-size:0.95rem;color:var(--text)}
    input, textarea{padding:0.6rem;border:1px solid var(--divider);border-radius:8px}
    .actions{margin-top:0.5rem}
    `
  ]
})
export class ContactComponent {
  model = { name: '', email: '', message: '' };

  submit() {
    // No backend — log the message for demo purposes
    console.log('Contact form submitted:', this.model);
    alert('Thanks — message logged to console.');
    this.model = { name: '', email: '', message: '' };
  }
}
