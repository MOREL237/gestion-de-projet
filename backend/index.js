require('dotenv').config({ path: __dirname + '/.env' });
const express = require('express');
const cors = require('cors');
require('./src/config/db');

const authRoutes = require('./src/routes/authRoutes');
const projetRoutes = require('./src/routes/projetRoutes');

const app = express();

app.use(cors({ origin: 'http://localhost:5173' }));
app.use(express.json());

app.use('/api/auth', authRoutes);
app.use('/api/projets', projetRoutes);

app.get('/api/ping', (req, res) => {
  res.json({ message: 'Serveur opérationnel ✓' });
});

app.use((req, res) => {
  res.status(404).json({ message: 'Route introuvable' });
});

app.listen(process.env.PORT, () => {
  console.log(`Serveur démarré sur http://localhost:${process.env.PORT}`);
});