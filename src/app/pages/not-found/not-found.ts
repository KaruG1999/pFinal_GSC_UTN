import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-not-found',
  imports: [RouterLink],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section class="container page">
      <p class="code">404</p>
      <h1>Esta página se perdió en la oscuridad</h1>
      <p class="text">La dirección no existe o cambió de lugar.</p>
      <a routerLink="/" class="btn">Volver al inicio</a>
    </section>
  `,
  styles: `
    .page {
      min-height: 80svh;
      display: grid;
      align-content: center;
      justify-items: start;
      gap: 16px;
      padding-top: var(--header-h);
    }
    .code {
      font-family: var(--font-display);
      font-size: clamp(5rem, 18vw, 10rem);
      line-height: 0.9;
      color: var(--lavender);
      text-shadow: 0 0 60px var(--glow);
    }
    h1 {
      font-size: clamp(2rem, 5vw, 3rem);
      max-width: 18ch;
    }
    .text {
      color: var(--muted);
      margin-bottom: 8px;
    }
  `,
})
export class NotFound {}
