<template>
  <div>
    <h2>Cadastro</h2>
    <input v-model="name" placeholder="Nome" />
    <input v-model="email" placeholder="E-mail" />
    <input v-model="password" placeholder="Senha" type="password" />
    <input v-model="cep" placeholder="CEP" @blur="fetchCep" />
    <input v-model="street" placeholder="Rua" />
    <input v-model="city" placeholder="Cidade" />
    <button @click="register">Cadastrar</button>
  </div>
</template>
<script>
import api from '../services/api';
export default {
  data() { return { name: '', email: '', password: '', cep: '', street: '', city: '' }; },
  methods: {
    async fetchCep() {
      if (!this.cep) return;
      try {
        const res = await fetch(`https://viacep.com.br/ws/${this.cep.replace(/\D/g,'')}/json/`);
        const data = await res.json();
        if (data.erro) return alert('CEP não encontrado');
        this.street = data.logradouro;
        this.city = data.localidade + ' - ' + data.uf;
      } catch (err) { console.error(err); }
    },
    async register() {
      try {
        const body = { name: this.name, email: this.email, password: this.password, address: { cep: this.cep, street: this.street, city: this.city } };
        await api.post('/auth/register', body);
        alert('Conta criada');
        this.$router.push('/login');
      } catch (err) { alert(err.response?.data?.message || 'Erro'); }
    }
  }
}
</script>
