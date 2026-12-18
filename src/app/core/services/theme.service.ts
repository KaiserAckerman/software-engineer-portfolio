import { Injectable, signal } from '@angular/core';

export type Theme = 'light' | 'dark';

// La misma clave se lee en index.html para aplicar el tema antes de pintar.
const STORAGE_KEY = 'app_theme';

@Injectable({ providedIn: 'root' })
export class ThemeService {
  private readonly theme = signal<Theme>(this.resolveInitial());
  readonly current = this.theme.asReadonly();

  toggle(): void {
    const next: Theme = this.current() === 'dark' ? 'light' : 'dark';
    this.theme.set(next);
    localStorage.setItem(STORAGE_KEY, next);
    document.documentElement.classList.toggle('dark', next === 'dark');
  }

  private resolveInitial(): Theme {
    if (typeof window === 'undefined') return 'light';
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored === 'light' || stored === 'dark') return stored;
    return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  }
}
