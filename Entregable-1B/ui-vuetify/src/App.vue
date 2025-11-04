<template>
  <v-app>
    <v-app-bar color="primary" dark>
      <v-app-bar-title>Comparativa UI</v-app-bar-title>
      <v-spacer></v-spacer>
      <v-btn variant="text">Inicio</v-btn>
      <v-btn variant="text">Productos</v-btn>
      <v-btn variant="text">Contacto</v-btn>
    </v-app-bar>

    <v-main>
      <v-container class="my-6">
        <h2 class="mb-4">Vuetify - Catálogo</h2>
        <CardGrid @show-details="dialog = true" />
        <v-dialog v-model="dialog" max-width="480">
          <v-card>
            <v-card-title>Detalle</v-card-title>
            <v-card-text>Este es un ejemplo de diálogo con Vuetify 3.</v-card-text>
            <v-card-actions>
              <v-spacer></v-spacer>
              <v-btn @click="dialog = false">Cerrar</v-btn>
            </v-card-actions>
          </v-card>
        </v-dialog>
      </v-container>
    </v-main>
  </v-app>
</template>

<script setup>
import { ref } from 'vue'
import CardGrid from './components/CardGrid.vue'
const dialog = ref(false)
</script>
