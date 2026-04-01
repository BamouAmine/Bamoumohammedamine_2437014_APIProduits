const express = require('express');
const app = express();

// connexion DB
require('./config/db');

// middleware JSON
app.use(express.json());

// routes
const productsRoutes = require('./routes/products');
app.use('/products', productsRoutes);
app.get('/', (req, res) => {
    res.send('Bienvenue sur l’API Produits');
});

// serveur
const PORT = 5000;

app.listen(PORT, () => {
    console.log(`Serveur démarré sur http://localhost:${PORT}`);
});