<template>
  <div>
    <h2>Login</h2>
    <input v-model="email" placeholder="E-mail" />
    <input v-model="password" placeholder="Senha" type="password" />
    <button @click="login">Entrar</button>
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
    const passwordInput = ref(null); // ref para o campo de senha

    const login = async () => {
      try {
        const res = await api.post('/auth/login', {
          email: email.value,
          password: password.value,
        });
        localStorage.setItem('token', res.data.token);
        router.push('/dashboard');
      } catch (err) {
        //alert('Credenciais inválidas!');
	alert(err);
        password.value = ''; // limpa o campo de senha
        passwordInput.value.focus(); // mantém foco no campo de senha
      }
    };

    return { email, password, passwordInput, login };
  },
};
</script>