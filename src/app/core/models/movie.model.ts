export type Genre =
  | 'Fantasía'
  | 'Misterio'
  | 'Romance'
  | 'Terror'
  | 'Animación'
  | 'Aventura'
  | 'Drama'
  | 'Ciencia ficción';

export interface Movie {
  /** Slug usado en la URL: /pelicula/:id */
  id: string;
  title: string;
  year: number;
  type: 'Película' | 'Serie';
  /** Duración ("1 h 37 min") o temporadas ("8 temporadas") */
  duration: string;
  genres: Genre[];
  synopsis: string;
  image: string;
  /** Imagen en alta para fondos a pantalla completa (hero y ficha) */
  backdrop?: string;
  /** Tono dominante de la imagen: tiñe el fondo de la página en el hero */
  tone?: string;
  /** Punto de enfoque al recortar la imagen (object-position), si no es el centro */
  focus?: string;
  /** Punto de enfoque del fondo en alta (hero y ficha), útil al recortar en mobile */
  backdropFocus?: string;
}

export interface Category {
  genre: Genre;
  /** Slug para el query param ?genero= */
  slug: string;
  image: string;
}

/** Película en curso con el porcentaje visto */
export interface InProgress {
  movie: Movie;
  progress: number;
}
