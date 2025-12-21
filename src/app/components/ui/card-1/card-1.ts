import { Component, Input, Output, EventEmitter } from '@angular/core';
import { Movie } from '../../../interfaces';

@Component({
  selector: 'app-card-1',
  imports: [],
  templateUrl: './card-1.html',
  styleUrls: ['./card-1.css'],
})
export class Card1 {
  @Input() movie!: Movie;
  @Output() movieSelected = new EventEmitter<string>();

  selectMovie(): void {
    this.movieSelected.emit(this.movie.title);
  }
}