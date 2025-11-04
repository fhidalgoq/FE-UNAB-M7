# Nuxt 3 SSR + PokeAPI

Demo SSR con Nuxt 3 que lista Pokémon y muestra un detalle por ruta dinámica.

## Ejecutar
```bash
npm install
npm run dev
```

## Páginas
- `/` página estática SSR.
- `/pokemon` lista (SSR, `useFetch` en el servidor, paginada).
- `/pokemon/[name]` detalle con SSR.

## Notas
- El HTML de la lista/detalle llega ya renderizado desde el servidor → mejor **SEO** y **TTFB**.
- Durante hidratación, Nuxt toma control del DOM en el cliente para la interactividad.
