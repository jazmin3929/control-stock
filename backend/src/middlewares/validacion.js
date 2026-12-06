/**
 * Middleware de validación básica de campos numéricos positivos.
 * Se usa para validar cantidades en ventas y reposiciones.
 */
function validarCantidadPositiva(req, res, next) {
  const { cantidad } = req.body;

  if (cantidad === undefined || cantidad === null) {
    return res.status(400).json({
      ok: false,
      error: {
        code: 400,
        message: 'La cantidad es obligatoria',
      },
    });
  }

  if (typeof cantidad !== 'number' || isNaN(cantidad) || !Number.isInteger(cantidad)) {
    return res.status(400).json({
      ok: false,
      error: {
        code: 400,
        message: 'La cantidad debe ser un número entero válido',
      },
    });
  }

  if (cantidad <= 0) {
    return res.status(400).json({
      ok: false,
      error: {
        code: 400,
        message: 'La cantidad debe ser mayor a cero',
      },
    });
  }

  next();
}

module.exports = { validarCantidadPositiva };