import { Component, computed, inject, signal } from '@angular/core';
import { FormsModule, NgForm } from '@angular/forms';
import { LanguageService } from '../../core/services/language.service';
import { EMAIL, PROFILE_LINKS } from '../../content/links';
import { SITE_CONTENT } from '../../content/site-content';

type FormStatus = 'idle' | 'sending' | 'sent' | 'invalid' | 'failed';

@Component({
  selector: 'app-contact',
  imports: [FormsModule],
  templateUrl: './contact.component.html',
})
export class ContactComponent {
  private readonly language = inject(LanguageService);
  protected readonly text = computed(() => SITE_CONTENT[this.language.current()].contact);
  protected readonly email = EMAIL;
  protected readonly profileLinks = PROFILE_LINKS;
  protected readonly status = signal<FormStatus>('idle');

  protected async submit(form: NgForm): Promise<void> {
    if (form.invalid) {
      this.status.set('invalid');
      return;
    }

    this.status.set('sending');
    try {
      // Netlify Forms recibe el envío como formulario codificado en la raíz del sitio.
      const response = await fetch('/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: new URLSearchParams({ 'form-name': 'contact', ...form.value }).toString(),
      });
      if (!response.ok) throw new Error(`HTTP ${response.status}`);
      form.resetForm({ 'bot-field': '' });
      this.status.set('sent');
    } catch {
      this.status.set('failed');
    }
  }
}
