import {
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  computed,
  effect,
  inject,
  input,
  signal,
} from '@angular/core';
import { DOCUMENT } from '@angular/common';
import { RouterLink } from '@angular/router';
import { Movie } from '../../../core/models/movie.model';
import { LikeButton } from '../../../shared/like-button/like-button';

/** Tiempo que se muestra cada título */
const DURACION_MS = 7000;

/**
 * Hero rotativo estilo plataforma de streaming: cambia de título solo.
 * - Se pausa con foco de teclado dentro, si la pestaña no está visible
 *   o con el botón de pausa (requisito WCAG 2.2.2).
 * - El tono del título activo tiñe el fondo de toda la página (--tone en <html>).
 */
@Component({
  selector: 'app-hero-carousel',
  imports: [RouterLink, LikeButton],
  templateUrl: './hero-carousel.html',
  styleUrl: './hero-carousel.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class HeroCarousel {
  private readonly document = inject(DOCUMENT);

  readonly movies = input.required<Movie[]>();

  readonly index = signal(0);
  readonly focused = signal(false);
  readonly hidden = signal(this.document.visibilityState === 'hidden');
  /** Pausa elegida por la persona con el botón */
  readonly userPaused = signal(false);

  readonly paused = computed(() => this.focused() || this.hidden() || this.userPaused());
  readonly active = computed(() => this.movies()[this.index()]);
  /** Lista de un solo elemento: al cambiar de título se recrea y el texto vuelve a animarse */
  readonly activeAsList = computed(() => [this.active()]);

  constructor() {
    const root = this.document.documentElement;

    // Avance automático: cada vez que cambia el título o se reanuda, se programa el siguiente
    effect((onCleanup) => {
      this.index();
      if (this.paused() || this.movies().length < 2) return;
      const timer = setTimeout(() => this.next(), DURACION_MS);
      onCleanup(() => clearTimeout(timer));
    });

    effect(() => {
      const tone = this.active()?.tone;
      if (tone) root.style.setProperty('--tone', tone);
    });

    const onVisibility = () => this.hidden.set(this.document.visibilityState === 'hidden');
    this.document.addEventListener('visibilitychange', onVisibility);

    inject(DestroyRef).onDestroy(() => {
      this.document.removeEventListener('visibilitychange', onVisibility);
      root.style.removeProperty('--tone'); // las otras páginas vuelven al tono por defecto
    });
  }

  next(): void {
    this.index.update((i) => (i + 1) % this.movies().length);
  }

  /** Pausa solo con foco de teclado (no con clics) y nunca por el propio botón de pausa */
  onFocusIn(event: FocusEvent): void {
    const target = event.target as HTMLElement;
    this.focused.set(target.matches(':focus-visible') && !target.classList.contains('pause'));
  }

  onFocusOut(event: FocusEvent): void {
    const host = event.currentTarget as HTMLElement;
    this.focused.set(host.contains(event.relatedTarget as Node));
  }
}
