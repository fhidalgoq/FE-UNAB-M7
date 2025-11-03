<template>
  <main class="app">
    <h1 class="app__title">Lista de pokemons
    </h1>
    <TablePokemon :personajes="personajes" />
  </main>
</template>

<script>
import TablePokemon from './components/TablePokemon.vue';

export default {
  name: 'App',
  components: {
    TablePokemon,
  },
  data() {
    return {
      personajes: [
        {
          id: '1',
          nombre: 'Pikachu',
          descripcion: 'Un electrico companero siempre listo para la aventura.',
        },
        {
          id: '2',
          nombre: 'Kakuna',
          descripcion: 'Paciente y silencioso, esperando su evolucion.',
        },
        {
          id: '3',
          nombre: 'Beedrill',
          descripcion: 'Vuela con rapidez y protege su territorio con aguijones.',
        },
        {
          id: '4',
          nombre: 'Metapod',
          descripcion: 'Su coraza endurecida lo prepara para lo que viene.',
        },
        {
          id: '5',
          nombre: 'Rattata',
          descripcion: 'Agil y curioso, siempre explorando nuevos caminos.',
        },
      ],
    };
  },
};
</script>

<style>
.app {
  max-width: 800px;
  margin: 0 auto;
  padding: 2rem 1rem;
  font-family: Arial, Helvetica, sans-serif;
}

.app__title {
  text-align: center;
  margin-bottom: 1.5rem;
}
</style>
