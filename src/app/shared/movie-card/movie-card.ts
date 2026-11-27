import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Movie } from '../../core/models/movie.model';
import { LikeButton } from '../like-button/like-button';

/**
 * Tarjeta de película.
 * - "poster": vertical, para tendencias y grillas.
 * - "wide": apaisada con barra de progreso, para "Seguir viendo".
 */
@Component({
  selector: 'app-movie-card',
  imports: [RouterLink, LikeButton],
  templateUrl: './movie-card.html',
  styleUrl: './movie-card.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class MovieCard {
  readonly movie = input.required<Movie>();
  readonly variant = input<'poster' | 'wide'>('poster');
  /** Porcentaje visto (solo variante "wide") */
  readonly progress = input<number | null>(null);
  readonly priority = input(false);
}
