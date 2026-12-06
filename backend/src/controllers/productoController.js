const productoService = require('../services/productoService');

async function listar(req, res) {
  try {
    const productos = await productoService.listarProductos();
    res.status(200).json({ ok: true, data: productos });
  } catch (error) {
    res.status(500).json({
      ok: false,
      error: { code: 500, message: error.message || 'Error al listar productos' }
    });
  }
}

async function crear(req, res) {
  try {
    const producto = await productoService.crearProducto(req.body);
    res.status(201).json({ ok: true, data: producto });
  } catch (error) {
    const code = error.name === 'ValidationError' ? 400 : 500;
    res.status(code).json({
      ok: false,
      error: { code, message: error.message || 'Error al crear producto' }
    });
  }
}

async function stockBajo(req, res) {
  try {
    const productos = await productoService.obtenerStockBajo();
    res.status(200).json({ ok: true, data: productos });
  } catch (error) {
    res.status(500).json({
      ok: false,
      error: { code: 500, message: error.message || 'Error al obtener stock bajo' }
    });
  }
}

module.exports = { listar, crear, stockBajo };