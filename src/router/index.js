import { createRouter, createWebHistory } from 'vue-router';

const Dashboard = () => import('../views/Dashboard.vue');
const SearchProducts = () => import('../views/SearchProducts.vue');

const router = createRouter({
  history: createWebHistory(),
  routes: [
    {
      path: '/',
      name: 'dashboard',
      component: Dashboard,
    },
    {
      path: '/buscador',
      name: 'search',
      component: SearchProducts,
    },
    {
      path: '/:pathMatch(.*)*',
      redirect: { name: 'dashboard' },
    },
  ],
});

export default router;
