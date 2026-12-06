const mongoose = require('mongoose');
const Producto = require('../models/Producto');

function esObjectIdValido(id) {
  return mongoose.Types.ObjectId.isValid(id);
}

async function registrarVenta(productoId, cantidad) {
  if (!esObjectIdValido(productoId)) {
    throw { statusCode: 400, message: 'ID de producto inválido' };
  }

  const productoExistente = await Producto.findById(productoId);
  if (!productoExistente) {
    throw { statusCode: 404, message: 'Producto no encontrado' };
  }

  const productoActualizado = await Producto.findOneAndUpdate(
    { _id: productoId, stock: { $gte: cantidad } },
    { $inc: { stock: -cantidad } },
    { new: true }
  );

  if (!productoActualizado) {
    const productoActual = await Producto.findById(productoId);
    const disponibles = productoActual ? productoActual.stock : 0;
    throw { statusCode: 409, message: `Stock insuficiente. Disponibles: ${disponibles}` };
  }

  return productoActualizado;
}

module.exports = { registrarVenta };