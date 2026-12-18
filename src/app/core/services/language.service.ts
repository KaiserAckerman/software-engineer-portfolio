import { Injectable, signal } from '@angular/core';

export type Language = 'es' | 'en';

const STORAGE_KEY = 'app_language';

const PAGE_TITLE: Record<Language, string> = {
  es: 'Roberto Vallejo | Desarrollador Shopify y WordPress en Cancún',
  en: 'Roberto Vallejo | Shopify and WordPress developer in Cancún',
};

@Injectable({ providedIn: 'root' })
export class LanguageService {
  private readonly language = signal<Language>(this.resolveInitial());
  readonly current = this.language.asReadonly();

  constructor() {
    this.apply(this.current());
  }

  toggle(): void {
    const next: Language = this.current() === 'es' ? 'en' : 'es';
    this.language.set(next);
    if (typeof window !== 'undefined') {
      localStorage.setItem(STORAGE_KEY, next);
    }
    this.apply(next);
  }

  private resolveInitial(): Language {
    if (typeof window === 'undefined') return 'es';
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored === 'es' || stored === 'en') return stored;
    return navigator.language?.toLowerCase().startsWith('en') ? 'en' : 'es';
  }

  private apply(lang: Language): void {
    if (typeof document === 'undefined') return;
    document.documentElement.lang = lang;
    document.title = PAGE_TITLE[lang];
  }
}
