import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { MovieService } from '../../core/services/movie.service';
import { LikeButton } from '../../shared/like-button/like-button';
import { MovieCard } from '../../shared/movie-card/movie-card';
import { MovieRow } from '../../shared/movie-row/movie-row';
import { Reveal } from '../../shared/reveal.directive';
import { HeroCarousel } from './hero-carousel/hero-carousel';

@Component({
  selector: 'app-home',
  imports: [RouterLink, LikeButton, MovieCard, MovieRow, Reveal, HeroCarousel],
  templateUrl: './home.html',
  styleUrl: './home.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Home {
  private readonly movies = inject(MovieService);

  readonly heroMovies = this.movies.heroMovies;
  readonly featured = this.movies.featuredMovie;
  readonly trending = this.movies.trending;
  readonly inProgress = this.movies.inProgress;
  readonly essentials = this.movies.essentials;
  readonly categories = this.movies.categories;
}
