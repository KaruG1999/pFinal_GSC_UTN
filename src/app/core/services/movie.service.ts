import { Injectable } from '@angular/core';
import { CATEGORIES, ESSENTIAL_IDS, HERO_IDS, IN_PROGRESS, MOVIES } from '../data/movies.data';
import { Category, Genre, InProgress, Movie } from '../models/movie.model';

/** Quita tildes y pasa a minúsculas para buscar sin importar cómo se escriba */
const normalizar = (texto: string) =>
  texto
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .toLowerCase();

@Injectable({ providedIn: 'root' })
export class MovieService {
  readonly movies: readonly Movie[] = MOVIES;
  readonly categories: readonly Category[] = CATEGORIES;

  /** Títulos que rotan en el hero de la home */
  readonly heroMovies: Movie[] = HERO_IDS.map((id) => this.getById(id)!).filter(Boolean);

  /** Película destacada en el bloque central de la home */
  readonly featuredMovie = this.getById('moon')!;

  /** Tendencias: todo el catálogo salvo la destacada, que tiene su propio bloque */
  readonly trending = this.movies.filter((m) => m.id !== this.featuredMovie.id);

  /** Selección editorial con ranking visual en la home */
  readonly essentials: Movie[] = ESSENTIAL_IDS.map((id) => this.getById(id)!).filter(Boolean);

  readonly inProgress: InProgress[] = Object.entries(IN_PROGRESS)
    .map(([id, progress]) => ({ movie: this.getById(id)!, progress }))
    .filter((item) => item.movie);

  getById(id: string): Movie | undefined {
    return this.movies.find((m) => m.id === id);
  }

  getCategoryBySlug(slug: string | null | undefined): Category | undefined {
    return this.categories.find((c) => c.slug === slug);
  }

  /** Filtra por texto (título o sinopsis) y por género */
  search(query: string, genre?: Genre): Movie[] {
    const texto = normalizar(query.trim());
    return this.movies.filter(
      (m) =>
        (!genre || m.genres.includes(genre)) &&
        (!texto || normalizar(`${m.title} ${m.synopsis}`).includes(texto)),
    );
  }

  /** Películas que comparten géneros, ordenadas por cuántos tienen en común */
  related(movie: Movie, limit = 6): Movie[] {
    return this.movies
      .filter((m) => m.id !== movie.id)
      .map((m) => ({ m, shared: m.genres.filter((g) => movie.genres.includes(g)).length }))
      .filter(({ shared }) => shared > 0)
      .sort((a, b) => b.shared - a.shared)
      .slice(0, limit)
      .map(({ m }) => m);
  }
}
