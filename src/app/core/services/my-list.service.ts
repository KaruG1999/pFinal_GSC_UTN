import { Injectable, computed, effect, inject, signal } from '@angular/core';
import { MovieService } from './movie.service';

const STORAGE_KEY = 'moonlit:mi-lista';

/**
 * "Mi lista": las películas marcadas con el corazón.
 * Estado con signals y persistido en localStorage, así se mantiene al recargar.
 */
@Injectable({ providedIn: 'root' })
export class MyListService {
  private readonly movieService = inject(MovieService);
  private readonly ids = signal<string[]>(this.load());

  readonly movies = computed(() =>
    this.ids()
      .map((id) => this.movieService.getById(id))
      .filter((m) => m !== undefined),
  );

  readonly count = computed(() => this.ids().length);

  constructor() {
    effect(() => localStorage.setItem(STORAGE_KEY, JSON.stringify(this.ids())));
  }

  has(id: string): boolean {
    return this.ids().includes(id);
  }

  toggle(id: string): void {
    this.ids.update((ids) => (ids.includes(id) ? ids.filter((i) => i !== id) : [id, ...ids]));
  }

  private load(): string[] {
    try {
      const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) ?? '[]');
      return Array.isArray(saved) ? saved : [];
    } catch {
      return [];
    }
  }
}
