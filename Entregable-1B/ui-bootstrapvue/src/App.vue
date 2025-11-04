<template>
  <div>
    <b-navbar toggleable="lg" class="bg-primary">
      <b-navbar-brand href="#">Comparativa UI</b-navbar-brand>
      <b-navbar-toggle target="nav-collapse"></b-navbar-toggle>
      <b-collapse id="nav-collapse" is-nav>
        <b-navbar-nav>
          <b-nav-item href="#">Inicio</b-nav-item>
          <b-nav-item href="#">Productos</b-nav-item>
          <b-nav-item href="#">Contacto</b-nav-item>
        </b-navbar-nav>
      </b-collapse>
    </b-navbar>

    <div class="container my-4">
      <h2 class="mb-3">BootstrapVue - Catálogo</h2>
      <CardGrid @show-details="showModal = true" />

      <b-modal v-model="showModal" title="Detalle" ok-title="Cerrar">
        <p class="mb-0">Este es un ejemplo de modal con BootstrapVue 3.</p>
      </b-modal>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import CardGrid from './components/CardGrid.vue'
const showModal = ref(false)
</script>
