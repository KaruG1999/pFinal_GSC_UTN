import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-footer',
  imports: [RouterLink],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <footer class="footer">
      <div class="container inner">
        <div class="brand-col">
          <a routerLink="/" class="brand" aria-label="Moonlit, inicio">
            <img src="img/logo-icono.webp" alt="" width="194" height="128" loading="lazy" />
            <span>Moonlit</span>
          </a>
          <p>Bajo la luz de la luna, cada historia brilla.</p>
        </div>

        <nav aria-label="Secundaria">
          <ul>
            <li><a routerLink="/">Inicio</a></li>
            <li><a routerLink="/explorar">Explorar</a></li>
            <li><a routerLink="/mi-lista">Mi lista</a></li>
          </ul>
        </nav>
      </div>

      <p class="container legal">
        © {{ year }} Moonlit. Proyecto final del curso Full Stack (UTN). Las imágenes de películas
        pertenecen a sus respectivos dueños y se usan con fines educativos.
      </p>
    </footer>
  `,
  styles: `
    .footer {
      margin-top: var(--section);
      padding: 56px 0 calc(96px + env(safe-area-inset-bottom));
      border-top: 1px solid var(--line);
      background: linear-gradient(to bottom, transparent, rgba(7, 11, 22, 0.8));
    }
    .inner {
      display: grid;
      gap: 32px;
    }
    .brand {
      display: inline-flex;
      align-items: center;
      gap: 10px;
      font-family: var(--font-display);
      font-size: 1.5rem;
      letter-spacing: 0.06em;
    }
    .brand img {
      height: 34px;
      width: auto;
    }
    .brand-col p {
      margin-top: 10px;
      color: var(--muted);
    }
    nav ul {
      display: flex;
      flex-wrap: wrap;
      gap: 10px 24px;
    }
    nav a {
      color: var(--muted);
      transition: color 0.2s var(--ease-out);
    }
    nav a:hover {
      color: var(--moon);
    }
    .legal {
      margin-top: 40px;
      padding-top: 24px;
      border-top: 1px solid var(--line);
      font-size: 0.8rem;
      color: var(--muted);
    }
    @media (min-width: 768px) {
      .footer {
        padding-bottom: 40px;
      }
      .inner {
        grid-template-columns: 1fr auto;
        align-items: center;
      }
    }
  `,
})
export class Footer {
  readonly year = new Date().getFullYear();
}
