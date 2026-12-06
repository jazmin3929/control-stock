const Producto = require('../models/Producto');

async function listarProductos() {
  return Producto.find().sort({ createdAt: -1 });
}

async function crearProducto(datosProducto) {
  const producto = new Producto(datosProducto);
  return producto.save();
}

async function obtenerStockBajo() {
  const productos = await Producto.find().sort({ createdAt: -1 });
  return productos
    .filter((p) => p.stock < p.stockMinimo)
    .sort((a, b) => {
      const urgenciaA = a.stockMinimo - a.stock;
      const urgenciaB = b.stockMinimo - b.stock;
      if (urgenciaB !== urgenciaA) {
        return urgenciaB - urgenciaA;
      }
      return a.stock - b.stock;
    });
}

module.exports = { listarProductos, crearProducto, obtenerStockBajo };