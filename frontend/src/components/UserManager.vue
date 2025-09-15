<template>
  <div class="user-manager">
    <h2>Gerenciar Usuários</h2>

    <!-- Formulário para criar usuário -->
    <form @submit.prevent="createUser">
      <input v-model="newUser.name" placeholder="Nome" required />
      <input v-model="newUser.email" placeholder="E-mail" required type="email" />
      <input v-model="newUser.password" placeholder="Senha" required type="password" />
      <button type="submit">Adicionar Usuário</button>
    </form>

    <hr />

    <!-- Lista de usuários -->
    <h3>Usuários cadastrados</h3>
    <ul>
      <li v-for="a in list" :key="a._id">
        {{ a.name }} - {{ a.email }}
        <button @click="deleteUser(a._id)">Excluir</button>
      </li>
    </ul>
  </div>
</template>

<script>
import api from '../services/api';
import router from '../router';
import { ref } from 'vue';

export default {
  name: 'UserManager',
  data() {
    return {
      users: [],
      newUser: {
        name: '',
        email: '',
        password: ''
      }
    };
  },
  methods: {
    async fetchUsers() {
      try {
        const res = await api.get('/users');
        this.list = res.data;
      } catch (err) {
        console.error('Erro ao buscar usuários:', err);
      }
    },
    async createUser() {
      try {
        await api.post('/users', this.newUser);
        this.newUser = { name: '', email: '', password: '' };
        this.fetchUsers();
      } catch (err) {
        console.error('Erro ao criar usuário:', err);
      }
    },
    async deleteUser(id) {
      if (!confirm('Deseja realmente excluir este usuário?')) return;
      try {
        await api.delete(`/users/${id}`);
        this.fetchUsers();
      } catch (err) {
        console.error('Erro ao excluir usuário:', err);
      }
    }
  },
  mounted() {
    this.fetchUsers();
  }
};
</script>

<style scoped>
.user-manager {
  max-width: 500px;
  margin: auto;
}
form {
  display: flex;
  flex-direction: column;
  gap: 8px;
}
button {
  margin-top: 10px;
}
</style>
