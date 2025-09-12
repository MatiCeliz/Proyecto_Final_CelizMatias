const express = require('express');
const mongoose = require('mongoose');
const { FigtherRouter } = require('../routes/figther_routes');

const app = express();
app.use(express.json());

app.get('/', (request, response) => {
  response.send("Hola desde mi lugar de Peleadores favoritos");
});


mongoose.connect(process.env.DATABASE_URL)
  .then(() => console.log('MongoDB conectado'))
  .catch(err => console.error('Error MongoDB', err));

app.use('/api/fighters', FigtherRouter);

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Servidor corriendo en http://localhost:${PORT}`));

module.exports = app;