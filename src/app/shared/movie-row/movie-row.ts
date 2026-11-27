import {
  AfterViewInit,
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  ElementRef,
  inject,
  input,
  signal,
  viewChild,
} from '@angular/core';
import { RouterLink } from '@angular/router';

/**
 * Fila horizontal deslizable con flechas (estilo catálogo de streaming).
 * Las tarjetas se proyectan desde afuera con <ng-content>.
 */
@Component({
  selector: 'app-movie-row',
  imports: [RouterLink],
  templateUrl: './movie-row.html',
  styleUrl: './movie-row.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class MovieRow implements AfterViewInit {
  private readonly destroyRef = inject(DestroyRef);

  readonly heading = input.required<string>();
  readonly linkText = input<string>();
  readonly link = input<string>();
  readonly variant = input<'poster' | 'wide' | 'ranked'>('poster');

  private readonly track = viewChild.required<ElementRef<HTMLElement>>('track');

  readonly atStart = signal(true);
  readonly atEnd = signal(false);

  ngAfterViewInit(): void {
    const el = this.track().nativeElement;
    const update = () => {
      this.atStart.set(el.scrollLeft <= 4);
      this.atEnd.set(el.scrollLeft + el.clientWidth >= el.scrollWidth - 4);
    };
    update();
    el.addEventListener('scroll', update, { passive: true });
    const observer = new ResizeObserver(update);
    observer.observe(el);
    this.destroyRef.onDestroy(() => {
      el.removeEventListener('scroll', update);
      observer.disconnect();
    });
  }

  scroll(direction: 1 | -1): void {
    const el = this.track().nativeElement;
    // Avanza casi una pantalla, dejando ver un poco de la tarjeta anterior
    el.scrollBy({ left: direction * el.clientWidth * 0.85, behavior: 'smooth' });
  }
}
