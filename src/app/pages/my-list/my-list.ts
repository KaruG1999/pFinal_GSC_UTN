import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { MyListService } from '../../core/services/my-list.service';
import { MovieCard } from '../../shared/movie-card/movie-card';

@Component({
  selector: 'app-my-list',
  imports: [RouterLink, MovieCard],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section class="container page">
      <header class="page-head">
        <h1>Mi lista</h1>
        <p>Las películas que marcaste con el corazón. Se guardan en este navegador.</p>
      </header>

      @if (myList.movies().length) {
        <ul class="grid">
          @for (movie of myList.movies(); track movie.id) {
            <li><app-movie-card [movie]="movie" /></li>
          }
        </ul>
      } @else {
        <div class="empty">
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path
              d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1-1.1a5.5 5.5 0 0 0-7.8 7.8l1 1.1L12 21l7.8-7.5 1-1.1a5.5 5.5 0 0 0 0-7.8z"
            />
          </svg>
          <h2>Todavía no guardaste nada</h2>
          <p>Tocá el corazón de cualquier película para tenerla siempre a mano acá.</p>
          <a routerLink="/explorar" class="btn">Explorar el catálogo</a>
        </div>
      }
    </section>
  `,
  styles: `
    .page {
      padding-top: calc(var(--header-h) + 40px);
      min-height: 70svh;
    }
    .page-head h1 {
      font-size: clamp(2.75rem, 7vw, 4.5rem);
    }
    .page-head p {
      margin-top: 8px;
      color: var(--muted);
    }
    .grid {
      margin-top: 36px;
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(150px, 1fr));
      gap: 28px 18px;
    }
    @media (min-width: 768px) {
      .grid {
        grid-template-columns: repeat(auto-fill, minmax(190px, 1fr));
      }
    }
    .empty {
      display: grid;
      justify-items: center;
      gap: 14px;
      margin-top: 48px;
      padding: 64px 24px;
      border-radius: var(--radius-lg);
      background: var(--night-1);
      box-shadow: 0 0 0 1px var(--line);
      text-align: center;
    }
    .empty svg {
      width: 44px;
      height: 44px;
      fill: none;
      stroke: var(--lavender);
      stroke-width: 1.5;
      stroke-linejoin: round;
    }
    .empty h2 {
      font-size: clamp(1.75rem, 4vw, 2.25rem);
    }
    .empty p {
      max-width: 40ch;
      margin-bottom: 8px;
      color: var(--muted);
    }
  `,
})
export class MyList {
  readonly myList = inject(MyListService);
}
