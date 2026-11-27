import { ChangeDetectionStrategy, Component, computed, inject, input } from '@angular/core';
import { MyListService } from '../../core/services/my-list.service';

/** Corazón para agregar o quitar una película de "Mi lista" */
@Component({
  selector: 'app-like-button',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <button
      type="button"
      class="like"
      [class.liked]="liked()"
      [class.large]="size() === 'large'"
      [attr.aria-pressed]="liked()"
      [attr.aria-label]="(liked() ? 'Quitar de mi lista: ' : 'Agregar a mi lista: ') + title()"
      (click)="toggle($event)"
    >
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path
          d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1-1.1a5.5 5.5 0 0 0-7.8 7.8l1 1.1L12 21l7.8-7.5 1-1.1a5.5 5.5 0 0 0 0-7.8z"
        />
      </svg>
    </button>
  `,
  styles: `
    .like {
      width: 40px;
      height: 40px;
      display: grid;
      place-items: center;
      border-radius: 999px;
      background: rgba(7, 11, 22, 0.55);
      border: 1px solid rgba(255, 255, 255, 0.16);
      -webkit-backdrop-filter: blur(10px);
      backdrop-filter: blur(10px);
      color: var(--moon);
      transition:
        background-color 0.2s var(--ease-out),
        transform 0.15s var(--ease-out);
    }
    .like.large {
      width: 48px;
      height: 48px;
    }
    .like:hover {
      background: rgba(7, 11, 22, 0.8);
    }
    .like:active {
      transform: scale(0.92);
    }
    svg {
      width: 18px;
      height: 18px;
      fill: transparent;
      stroke: currentColor;
      stroke-width: 2;
      stroke-linejoin: round;
      transition: fill 0.2s var(--ease-out), stroke 0.2s var(--ease-out);
    }
    .like.liked svg {
      fill: var(--lavender);
      stroke: var(--lavender);
      animation: pop 0.35s var(--ease-out);
    }
    @keyframes pop {
      50% {
        transform: scale(1.3);
      }
    }
  `,
})
export class LikeButton {
  private readonly myList = inject(MyListService);

  readonly movieId = input.required<string>();
  readonly title = input('');
  readonly size = input<'default' | 'large'>('default');

  readonly liked = computed(() => {
    this.myList.count(); // re-evalúa cuando cambia la lista
    return this.myList.has(this.movieId());
  });

  toggle(event: Event): void {
    // La card entera es un link: evita navegar al tocar el corazón
    event.preventDefault();
    event.stopPropagation();
    this.myList.toggle(this.movieId());
  }
}
