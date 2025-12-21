import { Component } from '@angular/core';
import { TrendingContainer } from '../../page/trending-container/trending-container';
import { ContinueWatching } from '../../page/continue-watching/continue-watching';
import { FeaturedMovie } from '../../page/featured-movie/featured-movie';
import { MoonlitBox } from '../../page/moonlit-box/moonlit-box';
import { CategoryContainer } from '../../page/category-container/category-container';
import { Movie, Category } from '../../../interfaces';

@Component({
  selector: 'app-home',
  imports: [TrendingContainer, ContinueWatching, FeaturedMovie, MoonlitBox, CategoryContainer],
  templateUrl: './home.html',
  styleUrls: ['./home.css'],
})
export class Home {
  featuredMovie: Movie = {
    id: 1,
    title: 'Harry Potter',
    year: 2001,
    description:
      "During his first year at Hogwarts School of Witchcraft and Wizardry, Harry Potter discovers that a malevolent and powerful wizard named Voldemort is searching for a philosopher's stone that extends the life of its possessor.",
    image: '/img/aditya-vyas-5qUJfO4NU4o-unsplash.jpg',
    genre: 'Fantasy',
  };

  categories: Category[] = [
    { id: 1, name: 'Mystery', image: 'img/ste-lorena-NQ0QDdpkQ10-unsplash.jpg' },
    { id: 2, name: 'Romance', image: 'img/nathan-dumlao-ZsPlbTxFosA-unsplash.jpg' },
    { id: 3, name: 'Fantasy', image: 'img/coppertist-wu-27ZsK8kEKjY-unsplash.jpg' },
    { id: 4, name: 'Horror', image: 'img/jon-butterworth-pxhKYRe_SSw-unsplash.jpg' },
    { id: 5, name: 'Animation', image: 'img/omk-6DhD3VYd9q8-unsplash.jpg' },
    { id: 6, name: 'History', image: 'img/zane-lee-8mLc5-voTIc-unsplash.jpg' },
    { id: 7, name: 'Drama', image: 'img/stormseeker-rX12B5uX7QM-unsplash.jpg' },
    { id: 8, name: 'Sci-Fi', image: 'img/maksim-istomin-BSx5n20J-qg-unsplash.jpg' },
  ];
}
