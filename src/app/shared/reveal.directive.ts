import { Directive, ElementRef, OnDestroy, OnInit, inject } from '@angular/core';

/**
 * Hace aparecer el elemento con un fundido suave la primera vez que entra en pantalla.
 * Los estilos están en styles.css (.reveal / .is-visible) y respetan prefers-reduced-motion.
 */
@Directive({ selector: '[appReveal]' })
export class Reveal implements OnInit, OnDestroy {
  private readonly el = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;
  private observer?: IntersectionObserver;

  ngOnInit(): void {
    if (!('IntersectionObserver' in window)) return;

    this.el.classList.add('reveal');
    this.observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          this.el.classList.add('is-visible');
          this.observer?.disconnect();
        }
      },
      { rootMargin: '0px 0px -10% 0px' },
    );
    this.observer.observe(this.el);
  }

  ngOnDestroy(): void {
    this.observer?.disconnect();
  }
}
