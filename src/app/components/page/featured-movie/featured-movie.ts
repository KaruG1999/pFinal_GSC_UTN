import { Component, Input } from '@angular/core';
import { Movie } from '../../../interfaces';
import { PrimaryButton } from '../../ui/primary-button/primary-button';
import { ButtonLike } from '../../ui/button-like/button-like';

@Component({
  selector: 'app-featured-movie',
  imports: [PrimaryButton, ButtonLike],
  templateUrl: './featured-movie.html',
  styleUrls: ['./featured-movie.css'],
})
export class FeaturedMovie {
  @Input() movie!: Movie;
}