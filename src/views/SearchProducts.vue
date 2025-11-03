<template>
  <div class="container py-5">
    <header class="mb-4 text-center text-md-start">
      <h1 class="h3 fw-semibold">Buscar productos</h1>
      <p class="text-muted mb-0">
        Filtra por nombre para ubicar rapidamente articulos del inventario de TecnoChile.
      </p>
    </header>

    <div class="card shadow-sm border-0 mb-4">
      <div class="card-body">
        <form class="row g-3 align-items-center" @submit.prevent>
          <div class="col-md-8">
            <label class="form-label fw-semibold" for="search">Nombre del producto</label>
            <input
              id="search"
              v-model="searchTermLocal"
              type="search"
              class="form-control"
              placeholder="Ejemplo: Televisor"
            />
          </div>
          <div class="col-md-4 d-grid d-md-flex gap-2 mt-2 mt-md-4">
            <button type="button" class="btn btn-outline-secondary" @click="clearSearch" :disabled="isEmptySearch">
              Limpiar busqueda
            </button>
          </div>
        </form>
      </div>
    </div>

    <section class="card shadow-sm border-0">
      <div class="card-body">
        <div class="d-flex flex-column flex-md-row align-items-md-center justify-content-between mb-3">
          <h2 class="h5 mb-2 mb-md-0">Resultados</h2>
          <span class="badge bg-primary-subtle text-primary-emphasis">
            {{ filteredProducts.length }} producto(s) encontrado(s)
          </span>
        </div>

        <p v-if="!filteredProducts.length" class="alert alert-info mb-0" role="alert">
          No encontramos productos que coincidan con <strong>{{ searchTermLocal }}</strong>. Intenta con otro nombre.
        </p>

        <div v-else class="table-responsive">
          <table class="table table-hover align-middle">
            <thead>
              <tr>
                <th scope="col">Codigo</th>
                <th scope="col">Nombre</th>
                <th scope="col">Color</th>
                <th scope="col" class="text-end">Stock</th>
                <th scope="col" class="text-end">Precio</th>
              </tr>
            </thead>
            <tbody>
              <tr v-for="product in filteredProducts" :key="product.codigo">
                <td class="fw-semibold">{{ product.codigo }}</td>
                <td>{{ product.nombre }}</td>
                <td class="text-capitalize">{{ product.color }}</td>
                <td class="text-end">{{ product.stock }}</td>
                <td class="text-end">{{ formatCurrency(product.precio) }}</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup>
import { computed } from 'vue';
import { storeToRefs } from 'pinia';
import { useProductsStore } from '../stores/products.js';

const productsStore = useProductsStore();
const { filteredProducts } = storeToRefs(productsStore);

const searchTermLocal = computed({
  get: () => productsStore.searchTerm,
  set: (value) => productsStore.setSearchTerm(value),
});

const isEmptySearch = computed(() => !productsStore.searchTerm.trim());

const clearSearch = () => {
  productsStore.setSearchTerm('');
};

const formatCurrency = (value) =>
  new Intl.NumberFormat('es-CL', { style: 'currency', currency: 'CLP', maximumFractionDigits: 0 }).format(value);
</script>
