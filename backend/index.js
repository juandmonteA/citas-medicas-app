const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());

mongoose.connect('mongodb://mongo:27017/citasmedicas');

const Cita = mongoose.model('Cita', {
  nombre: String,
  fecha: String,
  motivo: String
});

app.post('/citas', async (req, res) => {
  const cita = new Cita(req.body);
  await cita.save();
  res.send(cita);
});

app.get('/citas', async (req, res) => {
  const citas = await Cita.find();
  res.send(citas);
});

app.delete('/citas/:id', async (req, res) => {
  await Cita.findByIdAndDelete(req.params.id);
  res.send({ success: true });
});

app.listen(3000, () => console.log('Backend corriendo en puerto 3000'));
