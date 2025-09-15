const mongoose = require('mongoose');
const AppointmentSchema = new mongoose.Schema({
  patient: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  secretary: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  date: { type: String, required: true }, // 'YYYY-MM-DD'
  time: { type: String, required: true }, // 'HH:mm'
  status: { type: String, enum: ['scheduled','confirmed','cancelled','done'], default: 'scheduled' },
  notes: String,
  weatherAlert: { type: Boolean, default: false },
  createdAt: { type: Date, default: Date.now }
});
module.exports = mongoose.model('Appointment', AppointmentSchema);
