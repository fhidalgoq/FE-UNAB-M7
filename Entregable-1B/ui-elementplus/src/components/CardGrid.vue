<template>
  <el-row :gutter="16">
    <el-col
      v-for="(card, i) in cards"
      :key="i"
      :xs="24" :sm="12" :lg="8"
    >
      <el-card shadow="hover" class="mb">
        <img :src="card.img" alt="cover" style="width:100%;height:180px;object-fit:cover;">
        <div style="padding: 12px 0 0;">
          <h3 style="margin:0 0 8px 0;">{{ card.title }}</h3>
          <p style="margin:0 0 8px 0;">{{ card.text }}</p>
          <el-button type="primary" @click="$emit('show-details')">Ver más</el-button>
        </div>
      </el-card>
    </el-col>
  </el-row>
</template>

<script setup>
const cards = [
  { title: 'Producto A', text: 'Descripción breve A', img: '/src/assets/cover.png' },
  { title: 'Producto B', text: 'Descripción breve B', img: '/src/assets/cover.png' },
  { title: 'Producto C', text: 'Descripción breve C', img: '/src/assets/cover.png' },
]
</script>

<style scoped>
.mb { margin-bottom: 16px; }
</style>
