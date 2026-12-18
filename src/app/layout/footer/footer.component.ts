import { Component, computed, inject } from '@angular/core';
import { LanguageService } from '../../core/services/language.service';
import { SITE_CONTENT } from '../../content/site-content';

@Component({
  selector: 'app-footer',
  templateUrl: './footer.component.html',
})
export class FooterComponent {
  private readonly language = inject(LanguageService);
  protected readonly text = computed(() => SITE_CONTENT[this.language.current()].footer);
}
