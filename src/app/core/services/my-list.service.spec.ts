import { TestBed } from '@angular/core/testing';
import { MyListService } from './my-list.service';

const STORAGE_KEY = 'moonlit:mi-lista';

describe('MyListService', () => {
  beforeEach(() => localStorage.removeItem(STORAGE_KEY));
  afterEach(() => localStorage.removeItem(STORAGE_KEY));

  it('agrega y quita películas con toggle', () => {
    const service = TestBed.inject(MyListService);

    service.toggle('moon');
    expect(service.has('moon')).toBeTrue();
    expect(service.count()).toBe(1);

    service.toggle('moon');
    expect(service.has('moon')).toBeFalse();
    expect(service.count()).toBe(0);
  });

  it('muestra primero la última película agregada', () => {
    const service = TestBed.inject(MyListService);
    service.toggle('moon');
    service.toggle('coraline');

    expect(service.movies().map((m) => m.id)).toEqual(['coraline', 'moon']);
  });

  it('guarda la lista en localStorage', () => {
    const service = TestBed.inject(MyListService);
    service.toggle('stardust');
    TestBed.tick(); // ejecuta el effect que persiste

    expect(JSON.parse(localStorage.getItem(STORAGE_KEY)!)).toEqual(['stardust']);
  });

  it('recupera la lista guardada e ignora ids que ya no existen', () => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(['underworld', 'borrada']));
    const service = TestBed.inject(MyListService);

    expect(service.movies().map((m) => m.id)).toEqual(['underworld']);
  });

  it('no se rompe si localStorage tiene datos corruptos', () => {
    localStorage.setItem(STORAGE_KEY, '{no es json');
    const service = TestBed.inject(MyListService);

    expect(service.count()).toBe(0);
  });
});
