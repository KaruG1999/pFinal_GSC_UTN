import {
  AfterViewInit,
  ChangeDetectionStrategy,
  Component,
  ElementRef,
  computed,
  inject,
  input,
  viewChild,
} from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { MovieService } from '../../core/services/movie.service';
import { MovieCard } from '../../shared/movie-card/movie-card';

/**
 * Catálogo con búsqueda y filtro por género.
 * El estado vive en la URL (?genero=&buscar=), así los filtros se pueden
 * compartir y el botón "atrás" funciona como se espera.
 */
@Component({
  selector: 'app-explore',
  imports: [RouterLink, MovieCard],
  templateUrl: './explore.html',
  styleUrl: './explore.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Explore implements AfterViewInit {
  private readonly movieService = inject(MovieService);
  private readonly router = inject(Router);

  /** Query params enlazados con withComponentInputBinding() */
  readonly genero = input<string>();
  readonly buscar = input<string>();

  private readonly searchInput = viewChild.required<ElementRef<HTMLInputElement>>('searchInput');

  readonly categories = this.movieService.categories;
  readonly query = computed(() => this.buscar() ?? '');
  readonly activeCategory = computed(() => this.movieService.getCategoryBySlug(this.genero()));
  readonly results = computed(() =>
    this.movieService.search(this.query(), this.activeCategory()?.genre),
  );

  ngAfterViewInit(): void {
    // Si se llegó desde el ícono de búsqueda del header, el cursor queda listo para escribir
    if (this.buscar() !== undefined) {
      this.searchInput().nativeElement.focus();
    }
  }

  onSearch(value: string): void {
    this.updateUrl({ buscar: value || null });
  }

  clearFilters(): void {
    this.updateUrl({ buscar: null, genero: null });
  }

  private updateUrl(params: Record<string, string | null>): void {
    this.router.navigate([], {
      queryParams: params,
      queryParamsHandling: 'merge',
      replaceUrl: true,
    });
  }
}
