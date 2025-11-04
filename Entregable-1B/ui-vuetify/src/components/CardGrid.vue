<template>
  <v-row dense>
    <v-col
      v-for="(card, i) in cards"
      :key="i"
      cols="12" sm="6" lg="4"
    >
      <v-card>
        <v-img :src="card.img" height="180" cover />
        <v-card-title>{{ card.title }}</v-card-title>
        <v-card-text>{{ card.text }}</v-card-text>
        <v-card-actions>
          <v-btn color="primary" @click="$emit('show-details')">Ver más</v-btn>
        </v-card-actions>
      </v-card>
    </v-col>
  </v-row>
</template>

<script setup>
const cards = [
  { title: 'Producto A', text: 'Descripción breve A', img: '/src/assets/cover.png' },
  { title: 'Producto B', text: 'Descripción breve B', img: '/src/assets/cover.png' },
  { title: 'Producto C', text: 'Descripción breve C', img: '/src/assets/cover.png' },
]
</script>
