<template>
  <section>
    <h1>Nuxt 3 SSR + PokeAPI</h1>
    <p>
      Esta página es <strong>renderizada en el servidor (SSR)</strong>. 
      Explora la lista de Pokémon y perfiles individuales con URLs amigables.
    </p>
    <ul>
      <li>Mejor SEO y TTFB para contenido indexable.</li>
      <li>Rutas dinámicas con datos cargados en el servidor.</li>
    </ul>
    <NuxtLink class="btn" to="/pokemon">Ver lista de Pokémon</NuxtLink>
  </section>
</template>
