/**
 * Middleware centralizado de manejo de errores.
 * Todas las respuestas de error siguen el formato uniforme:
 * { ok: false, error: { code, message } }
 */
function errorHandler(err, req, res, next) {
  const code = err.statusCode || 500;
  const message = err.message || 'Error interno del servidor';

  res.status(code).json({
    ok: false,
    error: {
      code,
      message,
    },
  });
}

module.exports = errorHandler;