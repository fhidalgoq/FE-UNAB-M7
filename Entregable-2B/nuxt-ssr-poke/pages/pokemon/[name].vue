<script setup lang="ts">
const route = useRoute()
const name = computed(() => String(route.params.name))

const { data, pending, error } = await useFetch(() => `https://pokeapi.co/api/v2/pokemon/${name.value}`, {
  server: true,
  key: () => `pk-${name.value}`
})
</script>

<template>
  <section>
    <NuxtLink class="btn" to="/pokemon">← Volver</NuxtLink>
    <div v-if="pending">Cargando...</div>
    <div v-else-if="error">No se encontró el Pokémon.</div>
    <div v-else class="card" style="margin-top:12px;">
      <h1 style="text-transform: capitalize">{{ data.name }}</h1>
      <img :src="data.sprites?.other?.['official-artwork']?.front_default || data.sprites?.front_default" :alt="data.name" />
      <p><strong>ID:</strong> {{ data.id }}</p>
      <p><strong>Altura:</strong> {{ data.height }} | <strong>Peso:</strong> {{ data.weight }}</p>
      <p><strong>Tipos:</strong> <span v-for="t in data.types" :key="t.slot">{{ t.type.name }} </span></p>
      <p><strong>Stats:</strong></p>
      <ul>
        <li v-for="s in data.stats" :key="s.stat.name">{{ s.stat.name }}: {{ s.base_stat }}</li>
      </ul>
    </div>
  </section>
</template>
