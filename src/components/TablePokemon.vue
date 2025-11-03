<template>
  <section class="pokemon-table">
    <table class="pokemon-table__table">
      <thead>
        <tr>
          <th>ID</th>
          <th>Nombre</th>
          <th>Descripcion</th>
        </tr>
      </thead>
      <tbody>
        <PokemonItem
          v-for="personaje in personajes"
          :key="personaje.id"
          :personaje="personaje"
        />
      </tbody>
    </table>
    <p v-if="!personajes.length" class="pokemon-table__empty">
      No hay personajes disponibles en este momento.
    </p>
  </section>
</template>

<script>
import PokemonItem from './PokemonItem.vue';

export default {
  name: 'TablePokemon',
  components: {
    PokemonItem,
  },
  props: {
    personajes: {
      type: Array,
      required: true,
    },
  },
};
</script>

<style scoped>
.pokemon-table {
  border: 1px solid #d9d9d9;
  border-radius: 8px;
  padding: 1.5rem;
  background-color: #fafafa;
}

.pokemon-table__table {
  width: 100%;
  border-collapse: collapse;
}

.pokemon-table__table th,
.pokemon-table__table td {
  border: 1px solid #e0e0e0;
  padding: 0.75rem 1rem;
  text-align: left;
}

.pokemon-table__table th {
  background-color: #2f855a;
  color: #ffffff;
}

.pokemon-table__empty {
  margin-top: 1rem;
  text-align: center;
  color: #666666;
}
</style>
