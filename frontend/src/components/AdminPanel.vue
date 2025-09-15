<template>
  <div>
    <h2>Painel Admin</h2>
    <input type="date" v-model="date" />
    <button @click="load">Buscar</button>
    <table>
      <tr><th>Hora</th><th>Paciente</th><th>Status</th><th>Ações</th></tr>
      <tr v-for="a in list" :key="a._id">
        <td>{{ a.time }}</td>
        <td>{{ a.patient?.name }}</td>
        <td>{{ a.status }} <span v-if="a.weatherAlert">(Alerta chuva)</span></td>
        <td>
          <button @click="updateStatus(a._id, 'confirmed')">Confirmar</button>
          <button @click="updateStatus(a._id, 'cancelled')">Cancelar</button>
        </td>
      </tr>
    </table>
  </div>
</template>
<script>
import api from '../services/api';
export default {
  data() { return { date: '', list: [] }; },
  methods: {
    async load() {
      try {
        const res = await api.get(`/appointments?date=${this.date}`);
        this.list = res.data;
      } catch (err) { console.error(err); }
    },
    async updateStatus(id, status) {
      try {
        await api.patch(`/appointments/${id}/status`, { status });
        this.load();
      } catch (err) { console.error(err); }
    }
  }
}
</script>
