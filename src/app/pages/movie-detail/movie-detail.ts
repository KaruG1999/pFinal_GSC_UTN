import { ChangeDetectionStrategy, Component, computed, effect, inject, input } from '@angular/core';
import { Title } from '@angular/platform-browser';
import { RouterLink } from '@angular/router';
import { MovieService } from '../../core/services/movie.service';
import { LikeButton } from '../../shared/like-button/like-button';
import { MovieCard } from '../../shared/movie-card/movie-card';
import { MovieRow } from '../../shared/movie-row/movie-row';

@Component({
  selector: 'app-movie-detail',
  imports: [RouterLink, LikeButton, MovieCard, MovieRow],
  templateUrl: './movie-detail.html',
  styleUrl: './movie-detail.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class MovieDetail {
  private readonly movieService = inject(MovieService);
  private readonly title = inject(Title);

  /** Parámetro :id de la ruta, enlazado con withComponentInputBinding() */
  readonly id = input.required<string>();

  readonly movie = computed(() => this.movieService.getById(this.id()));
  readonly related = computed(() => {
    const movie = this.movie();
    return movie ? this.movieService.related(movie) : [];
  });

  readonly trailerUrl = computed(() => {
    const movie = this.movie();
    const query = encodeURIComponent(`${movie?.title} ${movie?.year} tráiler`);
    return `https://www.youtube.com/results?search_query=${query}`;
  });

  readonly slugOf = (genre: string) =>
    this.movieService.categories.find((c) => c.genre === genre)?.slug;

  constructor() {
    effect(() => {
      const movie = this.movie();
      this.title.setTitle(movie ? `${movie.title} — Moonlit` : 'Título no encontrado — Moonlit');
    });
  }
}
