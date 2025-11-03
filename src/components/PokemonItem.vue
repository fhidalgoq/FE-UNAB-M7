<template>
  <tr>
    <td>{{ personaje.id }}</td>
    <td>{{ personaje.nombre }}</td>
    <td>{{ personaje.descripcion }}</td>
  </tr>
</template>

<script>
export default {
  name: 'PokemonItem',
  props: {
    personaje: {
      type: Object,
      required: true,
    },
  },
};
</script>
