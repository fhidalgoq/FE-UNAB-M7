<template>
  <div class="container py-5">
    <div class="d-flex justify-content-between align-items-center mb-4">
      <h1 class="h3 mb-0">Pokeguía</h1>
      <button class="btn btn-outline-danger" type="button" @click="handleLogout" :disabled="loggingOut">
        <span
          v-if="loggingOut"
          class="spinner-border spinner-border-sm me-2"
          role="status"
          aria-hidden="true"
        />
        Salir
      </button>
    </div>

    <div class="card shadow-sm border-0 mb-4">
      <div class="card-body p-4">
        <form class="row g-3 align-items-end" @submit.prevent="handleSearch">
          <div class="col-md-8">
            <label class="form-label fw-semibold" for="pokemonSearch">Nombre del Pokémon</label>
            <input
              id="pokemonSearch"
              v-model="searchTerm"
              class="form-control"
              type="text"
              placeholder="Ej: charizard"
              required
            />
          </div>
          <div class="col-md-4 d-grid">
            <button class="btn btn-success" type="submit" :disabled="loading">
              <span
                v-if="loading"
                class="spinner-border spinner-border-sm me-2"
                role="status"
                aria-hidden="true"
              />
              Buscar
            </button>
          </div>
        </form>
        <p class="text-muted mb-0 mt-2">
          La búsqueda se realiza en la PokéAPI oficial. Se cargará Pikachu al iniciar la página.
        </p>
      </div>
    </div>

    <div v-if="errorMessage" class="alert alert-danger" role="alert">
      {{ errorMessage }}
    </div>

    <section v-else-if="pokemonData" class="row g-4">
      <div class="col-lg-4">
        <div class="card h-100 border-0 shadow-sm">
          <div class="card-body text-center">
            <h2 class="h4 text-capitalize">{{ pokemonData.name }}</h2>
            <img v-if="pokemonImage" :src="pokemonImage" :alt="pokemonData.name" class="img-fluid" />
            <p class="text-muted mt-3 mb-0">
              Altura: {{ formatMetric(pokemonData.height) }} · Peso: {{ formatMetric(pokemonData.weight, 'weight') }}
            </p>
            <span class="badge bg-primary mt-3 me-2 text-uppercase" v-for="type in pokemonTypes" :key="type">
              {{ type }}
            </span>
          </div>
        </div>
      </div>

      <div class="col-lg-8">
        <div class="card border-0 shadow-sm mb-4">
          <div class="card-body">
            <h2 class="h5 mb-3">Habilidades</h2>
            <ul class="list-group list-group-flush">
              <li v-for="ability in pokemonAbilities" :key="ability" class="list-group-item text-capitalize">
                {{ ability }}
              </li>
            </ul>
          </div>
        </div>
        <div class="card border-0 shadow-sm">
          <div class="card-body">
            <div class="d-flex justify-content-between align-items-center mb-3">
              <h2 class="h5 mb-0">Movimientos</h2>
              <span class="text-muted small">Mostrando {{ pokemonMoves.length }} de {{ totalMoves }} totales</span>
            </div>
            <ul class="list-group list-group-flush">
              <li v-for="move in pokemonMoves" :key="move" class="list-group-item text-capitalize">
                {{ move }}
              </li>
            </ul>
          </div>
        </div>
      </div>
    </section>

    <div v-else class="alert alert-info" role="alert">
      Ingresa un nombre de pokémon para comenzar a explorar.
    </div>
  </div>
</template>

<script>
import axios from 'axios';
import { auth, signOut } from '../services/firebase.js';

export default {
  name: 'HomeView',
  data() {
    return {
      searchTerm: 'pikachu',
      pokemonData: null,
      loading: false,
      loggingOut: false,
      errorMessage: '',
    };
  },
  computed: {
    pokemonImage() {
      const sprites = this.pokemonData?.sprites ?? {};
      return (
        sprites.other?.['official-artwork']?.front_default ||
        sprites.other?.dream_world?.front_default ||
        sprites.front_default ||
        ''
      );
    },
    pokemonMoves() {
      if (!this.pokemonData?.moves?.length) {
        return [];
      }
      return this.pokemonData.moves.slice(0, 12).map((item) => item.move.name);
    },
    totalMoves() {
      return this.pokemonData?.moves?.length ?? 0;
    },
    pokemonAbilities() {
      if (!this.pokemonData?.abilities?.length) {
        return [];
      }
      return this.pokemonData.abilities.map((item) => item.ability.name);
    },
    pokemonTypes() {
      if (!this.pokemonData?.types?.length) {
        return [];
      }
      return this.pokemonData.types.map((item) => item.type.name);
    },
  },
  created() {
    this.fetchPokemon(this.searchTerm);
  },
  methods: {
    async fetchPokemon(name) {
      this.errorMessage = '';
      this.loading = true;
      try {
        const response = await axios.get(`https://pokeapi.co/api/v2/pokemon/${name.toLowerCase().trim()}`);
        this.pokemonData = response.data;
      } catch (error) {
        this.pokemonData = null;
        if (error.response?.status === 404) {
          this.errorMessage = `No encontramos un pokémon con el nombre "${name}".`;
        } else {
          this.errorMessage = 'Hubo un problema al buscar el pokémon. Inténtalo de nuevo.';
        }
      } finally {
        this.loading = false;
      }
    },
    async handleSearch() {
      if (!this.searchTerm.trim()) {
        this.errorMessage = 'Debes ingresar un nombre para buscar.';
        return;
      }
      await this.fetchPokemon(this.searchTerm);
    },
    async handleLogout() {
      this.loggingOut = true;
      try {
        await signOut(auth);
        this.$router.push({ name: 'login' });
      } catch (error) {
        this.errorMessage = 'No fue posible cerrar la sesión. Inténtalo de nuevo.';
      } finally {
        this.loggingOut = false;
      }
    },
    formatMetric(value, type = 'height') {
      if (typeof value !== 'number') {
        return '-';
      }
      return type === 'weight' ? `${(value / 10).toFixed(1)} kg` : `${(value / 10).toFixed(1)} m`;
    },
  },
};
</script>
