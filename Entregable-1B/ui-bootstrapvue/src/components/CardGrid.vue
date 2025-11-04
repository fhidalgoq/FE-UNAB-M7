<template>
  <div class="row g-3">
    <div
      v-for="(card, i) in cards"
      :key="i"
      class="col-12 col-sm-6 col-lg-4"
    >
      <b-card :title="card.title" img-top>
        <template #img>
          <img :src="card.img" class="card-img-top" alt="cover">
        </template>
        <b-card-text>{{ card.text }}</b-card-text>
        <b-button variant="primary" @click="$emit('show-details')">Ver más</b-button>
      </b-card>
    </div>
  </div>
</template>

<script setup>
const cards = [
  { title: 'Producto A', text: 'Descripción breve A', img: '/src/assets/cover.png' },
  { title: 'Producto B', text: 'Descripción breve B', img: '/src/assets/cover.png' },
  { title: 'Producto C', text: 'Descripción breve C', img: '/src/assets/cover.png' },
]
</script>
