// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  devtools: { enabled: false },
  app: {
    head: {
      title: 'Poke SSR Demo',
      meta: [{ name: 'description', content: 'Demo SSR con Nuxt 3 y PokeAPI' }]
    }
  }
})
