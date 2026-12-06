const mongoose = require('mongoose');
const Producto = require('../models/Producto');

function esObjectIdValido(id) {
  return mongoose.Types.ObjectId.isValid(id);
}

async function reponerStock(productoId, cantidad) {
  if (!esObjectIdValido(productoId)) {
    throw { statusCode: 400, message: 'ID de producto inválido' };
  }

  const productoExistente = await Producto.findById(productoId);
  if (!productoExistente) {
    throw { statusCode: 404, message: 'Producto no encontrado' };
  }

  const productoActualizado = await Producto.findOneAndUpdate(
    { _id: productoId },
    { $inc: { stock: cantidad } },
    { new: true }
  );

  return productoActualizado;
}

module.exports = { reponerStock };