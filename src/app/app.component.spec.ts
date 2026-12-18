import { TestBed } from '@angular/core/testing';
import { AppComponent } from './app.component';
import { LanguageService } from './core/services/language.service';
import { SITE_CONTENT } from './content/site-content';

describe('AppComponent', () => {
  beforeEach(async () => {
    localStorage.setItem('app_language', 'es');
    await TestBed.configureTestingModule({ imports: [AppComponent] }).compileComponents();
  });

  it('muestra los casos de estudio y cambia de idioma', () => {
    const fixture = TestBed.createComponent(AppComponent);
    const page = fixture.nativeElement as HTMLElement;

    fixture.detectChanges();
    expect(page.querySelector('h1')?.textContent).toContain(SITE_CONTENT.es.hero.title);
    const { cases, personalCases } = SITE_CONTENT.es.work;
    expect(page.querySelectorAll('#work article').length).toBe(cases.length + personalCases.length);

    TestBed.inject(LanguageService).toggle();
    fixture.detectChanges();
    expect(page.querySelector('h1')?.textContent).toContain(SITE_CONTENT.en.hero.title);
  });
});
