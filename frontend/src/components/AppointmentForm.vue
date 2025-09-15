<template>
  <div>
    <h3>Agendar Consulta</h3>
    <input type="date" v-model="date" @change="loadTakenTimes" />
    <select v-model="time">
      <option v-for="t in availableTimes" :key="t" :value="t">{{ t }}</option>
    </select>
    <textarea v-model="notes"></textarea>
    <button @click="create">Agendar</button>
  </div>
</template>
<script>
import api from '../services/api';
export default {
  data() { return { date: '', time: '', notes: '', taken: [] }; },
  computed: {
    availableTimes() {
      const all = ['08:00','08:30','09:00','09:30','10:00','10:30','11:00','14:00','14:30','15:00','15:30','16:00'];
      return all.filter(t => !this.taken.includes(t));
    }
  },
  methods: {
    async loadTakenTimes() {
      if (!this.date) return;
      try {
        const res = await api.get(`/appointments?date=${this.date}`);
        this.taken = res.data.map(a => a.time);
      } catch (err) { console.error(err); }
    },
    async create() {
      try {
        await api.post('/appointments', { date: this.date, time: this.time, notes: this.notes });
        alert('Agendamento criado');
        if (this.$route.path !== '/') {
  		this.$router.push('/');
	}	
      } catch (err) { alert(err.response?.data?.message || 'Erro'); }
    }
  }
}
</script>
