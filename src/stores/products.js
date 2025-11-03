import { defineStore } from 'pinia';

const initialProducts = [
  {
    codigo: '0001',
    nombre: 'Audifonos',
    stock: 100,
    precio: 30000,
    color: 'blue',
    destacado: true,
  },
  {
    codigo: '0002',
    nombre: 'Televisor',
    stock: 500,
    precio: 100000,
    color: 'red',
    destacado: false,
  },
  {
    codigo: '0003',
    nombre: 'Telefono',
    stock: 200,
    precio: 20000,
    color: 'red',
    destacado: false,
  },
  {
    codigo: '0004',
    nombre: 'Reloj inteligente',
    stock: 300,
    precio: 40000,
    color: 'black',
    destacado: true,
  },
];

export const useProductsStore = defineStore('products', {
  state: () => ({
    products: initialProducts,
    searchTerm: '',
  }),
  getters: {
    totalProductsCount: (state) => state.products.length,
    totalStockUnits: (state) => state.products.reduce((total, product) => total + product.stock, 0),
    productsWithStock: (state) => state.products.filter((product) => product.stock > 0),
    highlightedProducts: (state) => state.products.filter((product) => product.destacado),
    filteredProducts: (state) => {
      if (!state.searchTerm.trim()) {
        return state.products;
      }
      const normalized = state.searchTerm.trim().toLowerCase();
      return state.products.filter((product) => product.nombre.toLowerCase().includes(normalized));
    },
  },
  actions: {
    setSearchTerm(term) {
      this.searchTerm = term;
    },
  },
});
