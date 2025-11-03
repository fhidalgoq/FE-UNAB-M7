<template>
  <div class="container py-5">
    <header class="mb-4 text-center text-md-start">
      <h1 class="display-5 fw-semibold">TecnoChile</h1>
      <p class="text-muted mb-0">
        Gestion rapida de inventario: revisa el resumen general y el detalle de productos con stock disponible.
      </p>
    </header>

    <section class="row g-3 mb-4">
      <div class="col-md-6">
        <div class="card shadow-sm border-0 h-100">
          <div class="card-body">
            <h2 class="h6 text-uppercase text-muted mb-2">Productos registrados</h2>
            <p class="h3 mb-0">{{ totalProductsCount }}</p>
            <span class="text-muted small">Cantidad de referencias unicas en catalogo</span>
          </div>
        </div>
      </div>
      <div class="col-md-6">
        <div class="card shadow-sm border-0 h-100">
          <div class="card-body">
            <h2 class="h6 text-uppercase text-muted mb-2">Stock total</h2>
            <p class="h3 mb-0">{{ totalStockUnits }}</p>
            <span class="text-muted small">Unidades sumadas entre todos los productos</span>
          </div>
        </div>
      </div>
    </section>

    <section class="card shadow-sm border-0">
      <div class="card-body">
        <div class="d-flex flex-column flex-md-row align-items-md-center justify-content-between mb-3">
          <h2 class="h5 mb-2 mb-md-0">Productos con stock disponible</h2>
          <span class="badge bg-success-subtle text-success-emphasis">
            Mostrando {{ productsWithStock.length }} productos
          </span>
        </div>

        <div class="table-responsive">
          <table class="table table-striped align-middle">
            <thead>
              <tr>
                <th scope="col">Codigo</th>
                <th scope="col">Nombre</th>
                <th scope="col" class="text-end">Stock</th>
                <th scope="col" class="text-end">Precio</th>
              </tr>
            </thead>
            <tbody>
              <tr v-for="product in productsWithStock" :key="product.codigo">
                <td class="fw-semibold">{{ product.codigo }}</td>
                <td>
                  {{ product.nombre }}
                  <span v-if="product.destacado" class="badge bg-warning text-dark ms-2">Destacado</span>
                </td>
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
import { storeToRefs } from 'pinia';
import { useProductsStore } from '../stores/products.js';

const productsStore = useProductsStore();
const { totalProductsCount, totalStockUnits, productsWithStock } = storeToRefs(productsStore);

const formatCurrency = (value) =>
  new Intl.NumberFormat('es-CL', { style: 'currency', currency: 'CLP', maximumFractionDigits: 0 }).format(value);
</script>
