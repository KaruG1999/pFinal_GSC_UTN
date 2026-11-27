import { TestBed } from '@angular/core/testing';
import { MovieService } from './movie.service';

describe('MovieService', () => {
  let service: MovieService;

  beforeEach(() => {
    service = TestBed.inject(MovieService);
  });

  it('encuentra una película por su id', () => {
    expect(service.getById('coraline')?.title).toBe('Coraline');
    expect(service.getById('no-existe')).toBeUndefined();
  });

  it('busca sin importar tildes ni mayúsculas', () => {
    const resultados = service.search('NOVIA CADAVER');
    expect(resultados.map((m) => m.id)).toEqual(['la-novia-cadaver']);
  });

  it('busca también dentro de la sinopsis', () => {
    const resultados = service.search('licántropos');
    expect(resultados.map((m) => m.id)).toContain('underworld');
  });

  it('filtra por género y combina el filtro con la búsqueda', () => {
    const terror = service.search('', 'Terror');
    expect(terror.every((m) => m.genres.includes('Terror'))).toBeTrue();

    const animacionConCastillo = service.search('castillo', 'Animación');
    expect(animacionConCastillo.map((m) => m.id)).toEqual(['el-castillo-vagabundo']);
  });

  it('las relacionadas comparten género y no incluyen a la película original', () => {
    const coraline = service.getById('coraline')!;
    const relacionadas = service.related(coraline);

    expect(relacionadas.length).toBeGreaterThan(0);
    expect(relacionadas.some((m) => m.id === 'coraline')).toBeFalse();
    relacionadas.forEach((m) =>
      expect(m.genres.some((g) => coraline.genres.includes(g))).toBeTrue(),
    );
  });

  it('tendencias no repite la película destacada', () => {
    expect(service.trending.map((m) => m.id)).not.toContain(service.featuredMovie.id);
  });

  it('todos los títulos del hero tienen fondo en alta y tono de color', () => {
    expect(service.heroMovies.length).toBeGreaterThan(1);
    service.heroMovies.forEach((m) => {
      expect(m.backdrop).withContext(m.id).toBeTruthy();
      expect(m.tone).withContext(m.id).toMatch(/^#[0-9a-f]{6}$/i);
    });
  });

  it('la selección de imprescindibles tiene 5 títulos existentes', () => {
    expect(service.essentials.length).toBe(5);
  });

  it('cada categoría tiene al menos una película', () => {
    service.categories.forEach((cat) =>
      expect(service.search('', cat.genre).length).withContext(cat.genre).toBeGreaterThan(0),
    );
  });
});
