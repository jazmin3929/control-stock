const express = require('express');
const ventaController = require('../controllers/ventaController');
const { validarCantidadPositiva } = require('../middlewares/validacion');

const router = express.Router();

/**
 * POST /ventas
 * Registra una venta de N unidades, descontando stock de forma atómica
 */
router.post('/', validarCantidadPositiva, ventaController.registrar);

module.exports = router;