const Appointment = require('../models/Appointment');
const weatherService = require('../services/weatherService');

exports.listByDate = async (req, res) => {
  try {
    const { date } = req.query;
    const query = {};
    if (date) query.date = date;
    // patients apenas seus próprios agendamentos
    if (req.user.role === 'patient') query.patient = req.user._id;
    const list = await Appointment.find(query).populate('patient', 'name email');
    res.json(list);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Erro no servidor' });
  }
};

exports.create = async (req, res) => {
  try {
    const { date, time, notes } = req.body;
    if (!date || !time) return res.status(400).json({ message: 'Data e hora são obrigatórias' });
    const existing = await Appointment.findOne({ date, time });
    if (existing) return res.status(400).json({ message: 'Horário não disponível' });
    const appt = await Appointment.create({ patient: req.user._id, date, time, notes });
    // checar clima (usar coordenadas da clínica se configuradas)
    const lat = process.env.CLINIC_LAT;
    const lon = process.env.CLINIC_LON;
    if (lat && lon) {
      const { rain } = await weatherService.checkRainOnDate(lat, lon, date);
      if (rain) {
        appt.weatherAlert = true;
        await appt.save();
      }
    }
    res.status(201).json(appt);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Erro no servidor' });
  }
};

exports.updateStatus = async (req, res) => {
  try {
    const { id } = req.params;
    const { status } = req.body;
    const appt = await Appointment.findById(id);
    if (!appt) return res.status(404).json({ message: 'Agendamento não encontrado' });
    appt.status = status;
    await appt.save();
    res.json(appt);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Erro no servidor' });
  }
};
