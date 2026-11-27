# 🌙 Moonlit

Catálogo de películas y series de fantasía, misterio y romance, pensado para ver de noche.
Proyecto final del curso **Desarrollo Full Stack (UTN)**, parte frontend, hecho en **Angular 22**.

## 🖼️ Vista previa

![Home de Moonlit con el hero rotativo](docs/preview-home.jpg)

<p align="center">
  <img src="docs/preview-explorar.jpg" alt="Catálogo con búsqueda y filtros por género" width="68%" />
  &nbsp;
  <img src="docs/preview-mobile.jpg" alt="Versión mobile con barra de navegación inferior" width="25%" />
</p>

## ✨ Qué se puede hacer

- **Explorar el catálogo** con búsqueda por título o historia (ignora tildes y mayúsculas) y filtros por género.
  Los filtros viven en la URL (`/explorar?genero=terror&buscar=vampiro`), así se pueden compartir y el botón "atrás" funciona.
- **Ver la ficha de cada título** con sinopsis, géneros, recomendaciones relacionadas y enlace al tráiler.
- **Armar "Mi lista"** marcando el corazón de cualquier película. Se guarda en el navegador y se mantiene al recargar.
- **Seguir viendo** desde donde quedaste, con barra de progreso.
- Navegación adaptada a mobile con barra inferior, como en las apps de streaming.

## 🛠️ Stack y decisiones técnicas

- **Angular 22** con componentes standalone, `signals`, `computed` y `effect` para el estado.
- **Control de flujo moderno** (`@if`, `@for`, `@switch`) e `input()` / `viewChild()` en lugar de decoradores.
- **Ruteo** con carga diferida por página, `withComponentInputBinding()` (los parámetros de la URL llegan como inputs) y **View Transitions** entre páginas.
- **Change detection `OnPush`** en todos los componentes.
- **Accesibilidad:** HTML semántico, enlace "Saltar al contenido", foco visible, `aria-*` en controles y soporte para `prefers-reduced-motion`.
- **Rendimiento:** imágenes en WebP (la carpeta de imágenes pasó de ~93 MB a ~1,3 MB) y carga diferida de imágenes fuera de pantalla.
- **Tests unitarios** (Jasmine + Karma) de la lógica de búsqueda, filtros, recomendaciones y "Mi lista".

## 📂 Estructura

```
src/app
├── core
│   ├── models/        # Tipos: Movie, Category, Genre
│   ├── data/          # Catálogo (fuente única de datos del MVP)
│   └── services/      # MovieService (búsqueda, filtros, relacionadas) y MyListService
├── layout/            # Header (con barra inferior en mobile) y footer
├── shared/            # MovieCard, MovieRow (carrusel), LikeButton
└── pages/             # Home, Explorar, Ficha de película, Mi lista, 404
```

Los componentes nunca leen el catálogo directamente: todo pasa por `MovieService`.
Reemplazar los datos locales por una API real solo implica cambiar ese servicio.

## 🚀 Cómo correrlo

Requiere **Node 22.22+ o 24** (el repo incluye `.nvmrc`; con nvm alcanza con `nvm use`).

```bash
nvm use            # opcional, toma la versión de .nvmrc
npm install
npm start          # http://localhost:4200
```

```bash
npm test           # tests unitarios
npm run build      # build de producción en dist/
```

> **Publicar en GitHub Pages:** como es una SPA con rutas, copiá `index.html` como `404.html`
> dentro de la carpeta generada para que las rutas internas funcionen al recargar.

## 🎨 Diseño

El prototipo original está en Figma. Este rediseño mantiene su idea (noche, estrellas, tipografía Playfair Display SC) y la lleva a una interfaz más limpia y responsive. Así se veía el prototipo:

[👉 Ver prototipo en Figma](https://www.figma.com/design/MQQkGo0Bymqruo9M0EfIfU/Moonlit-Movies-Web?node-id=6-282&t=kLvVPvgOeTYw9akp-1)

![Prototipo de Moonlit en Figma](docs/prototipo-figma.jpg)

## 🖼️ Créditos de imágenes

- **Moon:** *Earthrise* (Apollo 8, 1968), NASA / Bill Anders. Dominio público, vía [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:NASA-Apollo8-Dec24-Earthrise.jpg).
- **Harry Potter, El laberinto del fauno, La novia cadáver, Underworld, Stardust, La forma del agua, Cazadores de sombras, El castillo vagabundo y The Vampire Diaries:** fondos oficiales obtenidos de [The Movie Database (TMDB)](https://www.themoviedb.org/). Este proyecto no está avalado ni certificado por TMDB.
- Todas las imágenes de películas y series pertenecen a sus respectivos estudios y se usan con fines educativos, sin fines comerciales.

## 🔮 Próximos pasos

- Conectar el catálogo a una API propia (backend del curso) o a TMDB.
- Autenticación para sincronizar "Mi lista" entre dispositivos.

---

Diseño y desarrollo: **Karen Giannetto** · [GitHub](https://github.com/KaruG1999) · [LinkedIn](https://www.linkedin.com/in/karen-giannetto/)
