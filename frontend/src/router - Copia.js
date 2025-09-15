import Vue from 'vue';
import Router from 'vue-router';
import LoginForm from './components/LoginForm.vue';
import RegisterForm from './components/RegisterForm.vue';
import AppointmentForm from './components/AppointmentForm.vue';
import AdminPanel from './components/AdminPanel.vue';

Vue.use(Router);
export default new Router({
  mode: 'history',
  routes: [
    { path: '/', component: AppointmentForm },
    { path: '/login', component: LoginForm },
    { path: '/register', component: RegisterForm },
    { path: '/admin', component: AdminPanel }
  ]
});
