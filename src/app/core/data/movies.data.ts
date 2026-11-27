import { Category, Movie } from '../models/movie.model';

/**
 * Catálogo de Moonlit. Vive en el frontend para el MVP;
 * MovieService es la única puerta de acceso, así que reemplazarlo
 * por una API real no cambia ningún componente.
 */
export const MOVIES: Movie[] = [
  {
    id: 'moon',
    title: 'Moon',
    year: 2009,
    type: 'Película',
    duration: '1 h 37 min',
    genres: ['Ciencia ficción', 'Drama', 'Misterio'],
    synopsis:
      'Sam Bell está por terminar sus tres años de trabajo solitario en una base minera del lado oculto de la Luna. A días de volver a la Tierra, un accidente le revela una verdad inquietante sobre su misión.',
    // "Earthrise" (Apollo 8, 1968), NASA/Bill Anders. Dominio público.
    image: 'img/peliculas/moon.webp',
  },
  {
    id: 'harry-potter',
    title: 'Harry Potter y la piedra filosofal',
    year: 2001,
    type: 'Película',
    duration: '2 h 32 min',
    genres: ['Fantasía', 'Aventura'],
    synopsis:
      'En su primer año en el Colegio Hogwarts de Magia y Hechicería, Harry descubre que un mago oscuro y poderoso busca la piedra filosofal, capaz de prolongar la vida de quien la posea.',
    image: 'img/peliculas/harry-potter.webp',
    backdrop: 'img/fondos/harry-potter.webp',
    tone: '#3a4a63',
    focus: '82% center',
    backdropFocus: '80% center',
  },
  {
    id: 'el-laberinto-del-fauno',
    title: 'El laberinto del fauno',
    year: 2006,
    type: 'Película',
    duration: '1 h 58 min',
    genres: ['Fantasía', 'Drama'],
    synopsis:
      'En la España de la posguerra, una niña descubre un laberinto custodiado por un fauno que le encomienda tres pruebas para regresar a un reino mágico.',
    image: 'img/peliculas/el-laberinto-del-fauno.webp',
    backdrop: 'img/fondos/el-laberinto-del-fauno.webp',
    tone: '#2f5157',
  },
  {
    id: 'stardust',
    title: 'Stardust',
    year: 2007,
    type: 'Película',
    duration: '2 h 7 min',
    genres: ['Fantasía', 'Aventura', 'Romance'],
    synopsis:
      'Un joven cruza el muro que separa su pueblo de un reino mágico para buscar una estrella caída, perseguida también por brujas y príncipes ambiciosos.',
    image: 'img/peliculas/stardust.webp',
  },
  {
    id: 'coraline',
    title: 'Coraline',
    year: 2009,
    type: 'Película',
    duration: '1 h 40 min',
    genres: ['Animación', 'Fantasía', 'Misterio'],
    synopsis:
      'Una puerta secreta lleva a Coraline a una versión ideal de su casa, tan encantadora como siniestra, donde todos tienen botones en lugar de ojos.',
    image: 'img/peliculas/coraline.webp',
    backdrop: 'img/fondos/coraline.webp',
    tone: '#1d3f8f',
  },
  {
    id: 'la-forma-del-agua',
    title: 'La forma del agua',
    year: 2017,
    type: 'Película',
    duration: '2 h 3 min',
    genres: ['Fantasía', 'Romance', 'Drama'],
    synopsis:
      'Durante la Guerra Fría, una empleada de limpieza muda crea un vínculo con una criatura anfibia que permanece cautiva en un laboratorio secreto.',
    image: 'img/peliculas/la-forma-del-agua.webp',
  },
  {
    id: 'cazadores-de-sombras',
    title: 'Cazadores de sombras: Ciudad de hueso',
    year: 2013,
    type: 'Película',
    duration: '2 h 10 min',
    genres: ['Fantasía', 'Aventura'],
    synopsis:
      'Clary descubre que desciende de un linaje de guerreros que protegen a la humanidad de los demonios y se adentra en un mundo oculto en Nueva York.',
    image: 'img/peliculas/cazadores-de-sombras.webp',
    focus: '25% center',
  },
  {
    id: 'sombras-tenebrosas',
    title: 'Sombras tenebrosas',
    year: 2012,
    type: 'Película',
    duration: '1 h 53 min',
    genres: ['Fantasía', 'Terror'],
    synopsis:
      'Barnabas Collins, convertido en vampiro por una bruja, despierta después de dos siglos y regresa a su mansión familiar en plena década del setenta.',
    image: 'img/peliculas/sombras-tenebrosas.webp',
  },
  {
    id: 'la-novia-cadaver',
    title: 'La novia cadáver',
    year: 2005,
    type: 'Película',
    duration: '1 h 17 min',
    genres: ['Animación', 'Fantasía', 'Romance'],
    synopsis:
      'Mientras ensaya sus votos de boda en el bosque, Victor pone el anillo en lo que parece una rama y termina casado con una novia del mundo de los muertos.',
    image: 'img/peliculas/la-novia-cadaver.webp',
    backdrop: 'img/fondos/la-novia-cadaver.webp',
    tone: '#27425e',
    focus: '35% center',
    backdropFocus: '65% center',
  },
  {
    id: 'el-castillo-vagabundo',
    title: 'El castillo vagabundo',
    year: 2004,
    type: 'Película',
    duration: '1 h 59 min',
    genres: ['Animación', 'Fantasía', 'Romance'],
    synopsis:
      'Sophie, convertida en anciana por una maldición, busca refugio en el castillo ambulante del misterioso mago Howl.',
    image: 'img/peliculas/el-castillo-vagabundo.webp',
  },
  {
    id: 'underworld',
    title: 'Underworld',
    year: 2003,
    type: 'Película',
    duration: '2 h 1 min',
    genres: ['Terror', 'Fantasía'],
    synopsis:
      'Selene, una vampira guerrera, se ve envuelta en la guerra centenaria entre vampiros y licántropos cuando descubre que un humano es la clave del conflicto.',
    image: 'img/peliculas/underworld.webp',
    backdrop: 'img/fondos/underworld.webp',
    tone: '#163e57',
    focus: '60% center',
    backdropFocus: '60% center',
  },
  {
    id: 'the-vampire-diaries',
    title: 'The Vampire Diaries',
    year: 2009,
    type: 'Serie',
    duration: '8 temporadas',
    genres: ['Romance', 'Fantasía', 'Misterio'],
    synopsis:
      'En el pueblo de Mystic Falls, Elena Gilbert queda atrapada entre dos hermanos vampiros mientras salen a la luz los secretos sobrenaturales del lugar.',
    image: 'img/peliculas/the-vampire-diaries.webp',
  },
];

export const CATEGORIES: Category[] = [
  { genre: 'Fantasía', slug: 'fantasia', image: 'img/categorias/fantasia.webp' },
  { genre: 'Misterio', slug: 'misterio', image: 'img/categorias/misterio.webp' },
  { genre: 'Romance', slug: 'romance', image: 'img/categorias/romance.webp' },
  { genre: 'Terror', slug: 'terror', image: 'img/categorias/terror.webp' },
  { genre: 'Animación', slug: 'animacion', image: 'img/categorias/animacion.webp' },
  { genre: 'Aventura', slug: 'aventura', image: 'img/categorias/aventura.webp' },
  { genre: 'Drama', slug: 'drama', image: 'img/categorias/drama.webp' },
  { genre: 'Ciencia ficción', slug: 'ciencia-ficcion', image: 'img/categorias/ciencia-ficcion.webp' },
];

/** Títulos que rotan en el hero de la home (todos tienen backdrop en alta) */
export const HERO_IDS = [
  'el-laberinto-del-fauno',
  'coraline',
  'harry-potter',
  'la-novia-cadaver',
  'underworld',
];

/** Selección editorial "Imprescindibles" (en este orden) */
export const ESSENTIAL_IDS = [
  'el-laberinto-del-fauno',
  'el-castillo-vagabundo',
  'coraline',
  'la-forma-del-agua',
  'moon',
];

/** Progreso simulado para "Seguir viendo" (id de película → % visto) */
export const IN_PROGRESS: Record<string, number> = {
  coraline: 64,
  'el-laberinto-del-fauno': 32,
  'la-novia-cadaver': 81,
};
