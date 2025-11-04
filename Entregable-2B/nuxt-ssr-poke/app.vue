<template>
  <div>
    <header class="container">
      <nav class="nav">
        <NuxtLink to="/">Inicio</NuxtLink>
        <NuxtLink to="/pokemon">Pokémon</NuxtLink>
        <a href="https://pokeapi.co/" target="_blank" rel="noopener">PokeAPI</a>
      </nav>
    </header>
    <main class="container">
      <NuxtPage />
    </main>
    <footer class="container small" style="margin: 24px 0; opacity: .7;">
      Nuxt SSR • Demo educativa
    </footer>
  </div>
</template>
<style>
:root { font-family: system-ui, -apple-system, Segoe UI, Roboto, Ubuntu, Cantarell, Noto Sans, Helvetica, Arial; }
.container { max-width: 1000px; margin: 0 auto; padding: 16px; }
.nav { display: flex; gap: 12px; align-items: center; padding: 12px 0; }
.card-grid { display:grid; grid-template-columns: repeat(auto-fill, minmax(220px, 1fr)); gap:16px; }
.card { border: 1px solid #e4e4e7; border-radius: 12px; padding: 12px; }
.btn { display:inline-block; padding:8px 12px; border-radius: 8px; border: 1px solid #e4e4e7; text-decoration: none; }
.btn:hover { background:#f4f4f5; }
img { max-width: 100%; height: auto; }
</style>
