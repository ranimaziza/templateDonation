const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());

// 🔹 Connexion à MongoDB
mongoose.connect('mongodb://localhost:27017/FullstackDB')
  .then(() => console.log('✅ MongoDB connecté'))
  .catch(err => console.error('❌ Erreur MongoDB :', err));

// 🔹 Exemple de route test
app.get('/', (req, res) => {
  res.send('🚀 API Node.js avec Express fonctionne !');
});

// 🔹 Démarrage du serveur
app.listen(3000, () => console.log('Serveur Express sur http://localhost:3000'));
