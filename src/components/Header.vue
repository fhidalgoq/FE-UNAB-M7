<template>
  <header class="header" :style="{ backgroundColor: colorStyle }" data-testid="app-header">
    <h1 class="header__title">{{ title }}</h1>
  </header>
</template>

<script setup>
import { computed } from 'vue';

const props = defineProps({
  title: {
    type: String,
    required: true,
  },
  color: {
    type: String,
    default: '#0d6efd',
  },
});

const colorStyle = computed(() => props.color);
</script>

<style scoped>
.header {
  padding: 1.5rem;
  color: #ffffff;
  text-align: center;
  box-shadow: 0 6px 18px rgba(13, 110, 253, 0.2);
}

.header__title {
  margin: 0;
  font-size: 2rem;
  letter-spacing: 0.05em;
}
</style>
