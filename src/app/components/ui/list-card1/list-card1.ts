import { Component, signal, ViewChild, ElementRef, OnInit, inject } from '@angular/core';
import { Movie } from '../../../interfaces';
import { Card1 } from '../card-1/card-1';
import { MovieTrendService } from '../../../service/movie-trend-service';

@Component({
  selector: 'app-list-card1',
  imports: [Card1],
  templateUrl: './list-card1.html',
  styleUrls: ['./list-card1.css'],
})
export class ListCard1 implements OnInit {
  @ViewChild('movieGrid', { static: false }) movieGrid!: ElementRef;

  private readonly movieTrendService = inject(MovieTrendService);

  selectedMovie = signal<string>('');
  movies = signal<Movie[]>([]);

  ngOnInit(): void {
    this.movies.set(this.movieTrendService.getMovies());
  }

  onMovieSelected(movieTitle: string): void {
    this.selectedMovie.set(movieTitle);
  }

  scrollLeft(): void {
    this.movieGrid.nativeElement.scrollBy({ left: -220, behavior: 'smooth' });
  }

  scrollRight(): void {
    this.movieGrid.nativeElement.scrollBy({ left: 220, behavior: 'smooth' });
  }
}
