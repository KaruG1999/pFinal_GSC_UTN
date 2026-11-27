import { ChangeDetectionStrategy, Component, HostListener, inject, signal } from '@angular/core';
import { NgTemplateOutlet } from '@angular/common';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { MyListService } from '../../core/services/my-list.service';

@Component({
  selector: 'app-header',
  imports: [RouterLink, RouterLinkActive, NgTemplateOutlet],
  templateUrl: './header.html',
  styleUrl: './header.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Header {
  readonly myList = inject(MyListService);
  readonly scrolled = signal(false);

  readonly links = [
    { path: '/', label: 'Inicio', icon: 'home', exact: true },
    { path: '/explorar', label: 'Explorar', icon: 'compass', exact: false },
    { path: '/mi-lista', label: 'Mi lista', icon: 'heart', exact: false },
  ] as const;

  @HostListener('window:scroll')
  onScroll(): void {
    this.scrolled.set(window.scrollY > 24);
  }
}
