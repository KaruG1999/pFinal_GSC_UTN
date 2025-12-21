import { Component, signal } from '@angular/core';
import { Movie } from '../../../interfaces';

@Component({
  selector: 'app-continue-watching',
  imports: [],
  templateUrl: './continue-watching.html',
  styleUrls: ['./continue-watching.css'],
})
export class ContinueWatching {
  movies = signal<Movie[]>([
    {
      id: 1,
      title: 'Metro Mystery',
      year: 2023,
      description: 'A mysterious journey through underground railways.',
      image: 'img/loren-cutler-DLEvzWzKtoM-unsplash.jpg',
      liked: false,
    },
    {
      id: 2,
      title: 'Dark Ocean',
      year: 2022,
      description: 'Deep sea adventures await.',
      image: 'img/diane-picchiottino-Fo4_-oKnxjE-unsplash.jpg',
      liked: true,
    },
    {
      id: 3,
      title: 'Blood Moon',
      year: 2021,
      description: 'When the moon turns red, darkness rises.',
      image: 'img/fabian-oelkers-r4-zbEFgOJA-unsplash.jpg',
      liked: false,
    },
  ]);

  toggleLike(id: number): void {
    this.movies.update((movies) =>
      movies.map((movie) => (movie.id === id ? { ...movie, liked: !movie.liked } : movie))
    );
  }
}
