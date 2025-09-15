import Vue from 'vue';
import Router from 'vue-router';

import AppointmentForm from './components/AppointmentForm.vue';
import AdminPanel from './components/AdminPanel.vue';
import LoginForm from './components/LoginForm.vue';
import RegisterForm from './components/RegisterForm.vue';
import UserManager from './components/UserManager.vue'; // novo componente

Vue.use(Router);

// Verifica se o token existe e não expirou
function isAuthenticated() {
  const token = localStorage.getItem('token');
  if (!token) return false;

  try {
    const payload = JSON.parse(atob(token.split('.')[1]));
    return payload.exp * 1000 > Date.now();
  } catch (err) {
    return false;
  }
}

const router = new Router({
  mode: 'history',
  routes: [
    { path: '/login', name: 'Login', component: LoginForm, meta: { public: true } },
    { path: '/register', name: 'Register', component: RegisterForm, meta: { public: true } },
    { path: '/', name: 'Appointment', component: AppointmentForm, meta: { requiresAuth: true } },
    { path: '/admin', name: 'AdminPanel', component: AdminPanel, meta: { requiresAuth: true } },
    { path: '/users', name: 'UserManager', component: UserManager, meta: { requiresAuth: true } }, // nova rota
    { path: '*', redirect: '/' }
  ]
});

// Navigation guard global
router.beforeEach((to, from, next) => {
  if (to.meta.public) return next();

  if (to.meta.requiresAuth && !isAuthenticated()) {
    alert('Sua sessão expirou ou você não está logado. Faça login novamente.');
    return next({ path: '/login' });
  }

  next();
});

export default router;
