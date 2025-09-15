const mongoose = require('mongoose');
const UserSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  role: { type: String, enum: ['patient','secretary','admin'], default: 'patient' },
  phone: String,
  cpf: String,
  address: {
    cep: String,
    street: String,
    city: String,
    state: String,
    number: String,
    complement: String
  }
}, { timestamps: true });
module.exports = mongoose.model('User', UserSchema);
