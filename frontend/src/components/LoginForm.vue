<template>
  <div class="login-form">
    <h2>Login</h2>
    <input type="email" v-model="email" placeholder="E-mail" />
    <input
      type="password"
      v-model="password"
      placeholder="Senha"
      ref="passwordInput"
    />
    <button @click="login">Entrar</button>
    <p v-if="errorMessage" class="error">{{ errorMessage }}</p>
    <p>Não tem conta? <router-link to="/register">Cadastre-se</router-link></p>
  </div>
</template>

<script>
import api from '../services/api';
import router from '../router';
import { ref } from 'vue';

export default {
  setup() {
    const email = ref('');
    const password = ref('');
    const passwordInput = ref(null);
    const errorMessage = ref('');

    const login = async () => {
      try {
        errorMessage.value = '';
        const res = await api.post('/auth/login', {
          email: email.value,
          password: password.value,
        });
        localStorage.setItem('token', res.data.token);
        router.push('/dashboard');
      } catch (err) {
        if (err.response && err.response.status === 400) {
          errorMessage.value = err.response.data.message || 'Credenciais inválidas';
        } else {
          errorMessage.value = 'Erro ao conectar com o servidor';
        }
        password.value = '';
        passwordInput.value.focus();
      }
    };

    return { email, password, passwordInput, errorMessage, login };
  },
};
</script>

<style scoped>
.error {
  color: red;
  margin-top: 5px;
}
</style>
