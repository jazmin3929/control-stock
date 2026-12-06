const express = require('express');
const cors = require('cors');
const errorHandler = require('./middlewares/errorHandler');

const app = express();

app.use(cors());
app.use(express.json());

app.use('/productos', require('./routes/productoRoutes'));
app.use('/ventas', require('./routes/ventaRoutes'));
app.use('/reponer', require('./routes/reposicionRoutes'));

app.use(errorHandler);

module.exports = app;