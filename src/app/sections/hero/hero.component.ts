import { Component, computed, inject } from '@angular/core';
import { LanguageService } from '../../core/services/language.service';
import { CV_PATH } from '../../content/links';
import { SITE_CONTENT } from '../../content/site-content';

@Component({
  selector: 'app-hero',
  templateUrl: './hero.component.html',
})
export class HeroComponent {
  private readonly language = inject(LanguageService);
  protected readonly text = computed(() => SITE_CONTENT[this.language.current()].hero);
  protected readonly cvPath = CV_PATH;
}
