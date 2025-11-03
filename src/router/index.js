import { createRouter, createWebHistory } from 'vue-router';
import { getCurrentUser } from '../services/firebase.js';

const Login = () => import('../views/Login.vue');
const Home = () => import('../views/Home.vue');

const router = createRouter({
  history: createWebHistory(),
  routes: [
    {
      path: '/login',
      name: 'login',
      component: Login,
      meta: { requiresUnauth: true },
    },
    {
      path: '/home',
      name: 'home',
      component: Home,
      meta: { requiresAuth: true },
    },
    {
      path: '/',
      redirect: '/login',
    },
    {
      path: '/:pathMatch(.*)*',
      redirect: '/login',
    },
  ],
});

router.beforeEach(async (to, _from, next) => {
  const requiresAuth = Boolean(to.meta?.requiresAuth);
  const requiresUnauth = Boolean(to.meta?.requiresUnauth);

  const user = await getCurrentUser();

  if (requiresAuth && !user) {
    return next({ name: 'login' });
  }

  if (requiresUnauth && user) {
    return next({ name: 'home' });
  }

  return next();
});

export default router;
