import {
  ApplicationConfig,
  provideBrowserGlobalErrorListeners,
  provideZoneChangeDetection,
} from '@angular/core';
import {
  provideRouter,
  withComponentInputBinding,
  withInMemoryScrolling,
  withViewTransitions,
} from '@angular/router';

import { routes } from './app.routes';

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideZoneChangeDetection({ eventCoalescing: true }),
    provideRouter(
      routes,
      // Parámetros de ruta y query params llegan como inputs de los componentes
      withComponentInputBinding(),
      // Cada navegación arranca arriba de todo
      withInMemoryScrolling({ scrollPositionRestoration: 'top' }),
      // Transición suave entre páginas en navegadores compatibles
      withViewTransitions({ skipInitialTransition: true }),
    ),
  ],
};
