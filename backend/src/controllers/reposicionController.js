const reposicionService = require('../services/reposicionService');

async function reponer(req, res) {
  try {
    const { productoId, cantidad } = req.body;

    if (!productoId) {
      return res.status(400).json({
        ok: false,
        error: { code: 400, message: 'El ID del producto es obligatorio' }
      });
    }

    const productoActualizado = await reposicionService.reponerStock(productoId, cantidad);

    res.status(200).json({
      ok: true,
      data: productoActualizado
    });
  } catch (error) {
    const code = error.statusCode || 500;
    res.status(code).json({
      ok: false,
      error: { code, message: error.message || 'Error al reponer stock' }
    });
  }
}

module.exports = { reponer };