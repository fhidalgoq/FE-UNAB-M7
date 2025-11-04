<script setup>
import { ref, onMounted } from 'vue'
const items = ref([])
const loading = ref(true)
const error = ref(null)
const page = ref(1)
const limit = 24

async function fetchList() {
  loading.value = true
  error.value = null
  try {
    const offset = (page.value - 1) * limit
    const res = await fetch(`https://pokeapi.co/api/v2/pokemon?limit=${limit}&offset=${offset}`)
    if (!res.ok) throw new Error('HTTP ' + res.status)
    const data = await res.json()
    items.value = data.results
  } catch (e) {
    error.value = e.message
  } finally {
    loading.value = false
  }
}

onMounted(fetchList)
</script>

<template>
  <section class="container">
    <h1>Vue 3 + Vite (CSR)</h1>
    <p>Esta app renderiza en el cliente. El HTML inicial no contiene la lista (se carga luego con fetch).</p>

    <div v-if="loading">Cargando...</div>
    <div v-else-if="error">Error: {{ error }}</div>

    <div v-else class="grid">
      <div v-for="p in items" :key="p.name" class="card">
        <h3 style="text-transform: capitalize">{{ p.name }}</h3>
        <a class="btn" :href="`https://pokeapi.co/api/v2/pokemon/${p.name}`" target="_blank" rel="noopener">Ver JSON</a>
      </div>
    </div>

    <div class="row">
      <button class="btn" @click="page = Math.max(1, page-1); fetchList()">Anterior</button>
      <span>Página {{ page }}</span>
      <button class="btn" @click="page = page+1; fetchList()">Siguiente</button>
    </div>
  </section>
</template>

<style>
:root { font-family: system-ui, -apple-system, Segoe UI, Roboto, Ubuntu, Cantarell, Noto Sans, Helvetica, Arial; }
.container { max-width: 1000px; margin: 0 auto; padding: 16px; }
.grid { display:grid; grid-template-columns: repeat(auto-fill, minmax(220px, 1fr)); gap:16px; }
.card { border: 1px solid #e4e4e7; border-radius: 12px; padding: 12px; }
.row { display:flex; gap:8px; align-items:center; margin-top: 16px; }
.btn { display:inline-block; padding:8px 12px; border-radius: 8px; border: 1px solid #e4e4e7; text-decoration: none; background: white; }
.btn:hover { background:#f4f4f5; }
</style>
