<template>
  <el-container>
    <el-header>
      <div class="toolbar">
        <strong>Comparativa UI</strong>
        <span class="spacer"></span>
        <el-button link>Inicio</el-button>
        <el-button link>Productos</el-button>
        <el-button link>Contacto</el-button>
      </div>
    </el-header>
    <el-main>
      <h2 class="mb">Element Plus - Catálogo</h2>
      <CardGrid @show-details="dialogVisible = true" />
      <el-dialog v-model="dialogVisible" title="Detalle" width="30%">
        <p>Este es un ejemplo de diálogo con Element Plus.</p>
        <template #footer>
          <el-button type="primary" @click="dialogVisible = false">Cerrar</el-button>
        </template>
      </el-dialog>
    </el-main>
  </el-container>
</template>

<script setup>
import { ref } from 'vue'
import CardGrid from './components/CardGrid.vue'
const dialogVisible = ref(false)
</script>

<style scoped>
.toolbar { display: flex; align-items: center; gap: 12px; }
.spacer { flex: 1 }
.mb { margin-bottom: 16px; }
</style>
