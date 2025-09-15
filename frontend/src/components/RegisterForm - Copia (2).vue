<template>
  <div class="register-form">
    <h2>Cadastro</h2>
    <input type="text" v-model="name" placeholder="Nome completo" />
    <input type="email" v-model="email" placeholder="E-mail" />
    <input
      type="password"
      v-model="password"
      placeholder="Senha"
      ref="passwordInput"
    />
    <input type="text" v-model="cep" placeholder="CEP" @blur="fetchAddress" />
    <input type="text" v-model="street" placeholder="Rua" />
    <input type="text" v-model="city" placeholder="Cidade" />
    <input type="text" v-model="state" placeholder="Estado" />

    <button @click="register">Cadastrar</button>
    <p v-if="errorMessage" class="error">{{ errorMessage }}</p>
    <p>Já tem conta? <router-link to="/">Login</router-link></p>
  </div>
</template>

<script>
import api from '../services/api';
import router from '../router';
import { ref } from 'vue';

export default {
  setup() {
    const name = ref('');
    const email = ref('');
    const password = ref('');
    const passwordInput = ref(null);
    const cep = ref('');
    const street = ref('');
    const city = ref('');
    const state = ref('');
    const errorMessage = ref('');

    const fetchAddress = async () => {
      if (!cep.value) return;
      try {
        const res = await fetch(`https://viacep.com.br/ws/${cep.value.replace(/\D/g,'')}/json/`);
        const data = await res.json();
        if (data.erro) throw new Error('CEP inválido');
        street.value = data.logradouro;
        city.value = data.localidade;
        state.value = data.uf;
      } catch (err) {
        errorMessage.value = err.message;
      }
    };

    const register = async () => {
      try {
        errorMessage.value = '';
        await api.post('/auth/register', {
          name: name.value,
          email: email.value,
          password: password.value,
          cep: cep.value,
          address: { street: street.value, city: city.value, state: state.value }
        });
        router.push('/');
      } catch (err) {
        if (err.response && err.response.status === 400) {
          errorMessage.value = err.response.data.message || 'Erro no cadastro';
        } else {
          errorMessage.value = 'Erro ao conectar com o servidor';
        }
        password.value = '';
        passwordInput.value.focus();
      }
    };

    return { name, email, password, passwordInput, cep, street, city, state, errorMessage, fetchAddress, register };
  },
};
</script>

<style scoped>
.error {
  color: red;
  margin-top: 5px;
}
</style>
