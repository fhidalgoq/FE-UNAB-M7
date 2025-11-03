<template>
  <div class="app">
    <HeaderComponent title="Te lo Vendo" color="#0d6efd" />
    <main class="app__content">
      <section class="app__section">
        <h2 class="app__subtitle">Prototipo de pruebas unitarias</h2>
        <p>
          Este ejemplo demuestra como la empresa Te lo Vendo puede validar componentes reutilizables. El encabezado recibe
          un titulo y un color como propiedades, y cuenta con pruebas unitarias ejecutadas con Vitest y Vue Test Utils.
        </p>
        <p>
          Ejecuta <code>npm run test</code> para lanzar la suite de pruebas que asegura que el componente recibe las props
          esperadas.
        </p>
      </section>
    </main>
  </div>
</template>

<script setup>
import HeaderComponent from './components/Header.vue';
</script>

<style>
.app {
  font-family: Arial, Helvetica, sans-serif;
  min-height: 100vh;
  background-color: #f4f6f8;
  color: #212529;
}

.app__content {
  max-width: 720px;
  margin: 3rem auto;
  padding: 0 1.5rem;
}

.app__section {
  background-color: #ffffff;
  border-radius: 12px;
  padding: 2rem;
  box-shadow: 0 12px 32px rgba(15, 23, 42, 0.08);
}

.app__subtitle {
  margin-bottom: 1rem;
  font-size: 1.5rem;
}

code {
  background-color: rgba(13, 110, 253, 0.1);
  color: #0d6efd;
  padding: 0.1rem 0.4rem;
  border-radius: 4px;
  font-size: 0.95rem;
}
</style>
