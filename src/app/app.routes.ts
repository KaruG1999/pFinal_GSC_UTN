import { Routes } from '@angular/router';
import { Home } from './pages/home/home';

export const routes: Routes = [
  { path: '', component: Home, title: 'Moonlit — Historias bajo la luz de la luna' },
  {
    path: 'explorar',
    title: 'Explorar — Moonlit',
    loadComponent: () => import('./pages/explore/explore').then((m) => m.Explore),
  },
  {
    // El título de la pestaña lo define el componente según la película
    path: 'pelicula/:id',
    loadComponent: () => import('./pages/movie-detail/movie-detail').then((m) => m.MovieDetail),
  },
  {
    path: 'mi-lista',
    title: 'Mi lista — Moonlit',
    loadComponent: () => import('./pages/my-list/my-list').then((m) => m.MyList),
  },
  {
    path: '**',
    title: 'Página no encontrada — Moonlit',
    loadComponent: () => import('./pages/not-found/not-found').then((m) => m.NotFound),
  },
];
