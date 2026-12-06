require('dotenv').config();
const { conectarDB } = require('./config/db');
const app = require('./app');

const PORT = process.env.PORT || 3000;

conectarDB()
  .then(() => {
    app.listen(PORT, () => {
      console.log(`Servidor backend escuchando en http://localhost:${PORT}`);
    });
  })
  .catch((err) => {
    console.error('Error al iniciar el servidor:', err.message);
    process.exit(1);
  });