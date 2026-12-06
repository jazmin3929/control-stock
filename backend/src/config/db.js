const mongoose = require('mongoose');

/**
 * Conecta a MongoDB Atlas utilizando la URI desde las variables de entorno.
 * Permite elegir entre la base de producción o la de pruebas mediante el parámetro `test`.
 */
async function conectarDB(test = false) {
  const uri = test ? process.env.MONGO_URI_TEST : process.env.MONGO_URI;

  if (!uri) {
    throw new Error(`No se definió la variable de entorno ${test ? 'MONGO_URI_TEST' : 'MONGO_URI'}`);
  }

  await mongoose.connect(uri);

  console.log(`Conectado a MongoDB Atlas (${test ? 'pruebas' : 'producción'})`);
}

module.exports = { conectarDB };