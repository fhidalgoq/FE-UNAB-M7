<script setup lang="ts">
const route = useRoute()
const page = computed(() => Number(route.query.page || 1))
const limit = 24
const offset = computed(() => (page.value - 1) * limit)

const { data, pending, error } = await useFetch(() => `https://pokeapi.co/api/v2/pokemon?limit=${limit}&offset=${offset.value}`, {
  server: true, // ejecuta en SSR
  key: () => `pk-list-${page.value}`
})

const results = computed(() => data.value?.results || [])
const count = computed(() => data.value?.count || 0)
const totalPages = computed(() => Math.ceil(count.value / limit))
</script>

<template>
  <section>
    <h2>Pokémon (página {{ page }})</h2>
    <div v-if="pending">Cargando...</div>
    <div v-else-if="error">Ocurrió un error al cargar la lista.</div>
    <div v-else class="card-grid">
      <div v-for="p in results" :key="p.name" class="card">
        <h3 style="text-transform: capitalize">{{ p.name }}</h3>
        <NuxtLink class="btn" :to="`/pokemon/${p.name}`">Ver detalle</NuxtLink>
      </div>
    </div>

    <div style="display:flex; gap:8px; margin-top:16px; align-items:center;">
      <NuxtLink class="btn" :to="`/pokemon?page=${Math.max(1, page-1)}`">Anterior</NuxtLink>
      <span>Página {{ page }} de {{ totalPages }}</span>
      <NuxtLink class="btn" :to="`/pokemon?page=${Math.min(totalPages, page+1)}`">Siguiente</NuxtLink>
    </div>
  </section>
</template>
