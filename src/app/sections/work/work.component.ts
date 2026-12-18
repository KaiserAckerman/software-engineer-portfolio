import { NgTemplateOutlet } from '@angular/common';
import { Component, computed, inject } from '@angular/core';
import { LanguageService } from '../../core/services/language.service';
import { SITE_CONTENT } from '../../content/site-content';

@Component({
  selector: 'app-work',
  imports: [NgTemplateOutlet],
  templateUrl: './work.component.html',
})
export class WorkComponent {
  private readonly language = inject(LanguageService);
  protected readonly text = computed(() => SITE_CONTENT[this.language.current()].work);
}
