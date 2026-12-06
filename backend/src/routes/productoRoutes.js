const express = require('express');
const productoController = require('../controllers/productoController');

const router = express.Router();

/**
 * GET /productos
 * Lista todos los productos registrados
 */
router.get('/', productoController.listar);

/**
 * POST /productos
 * Registra un nuevo producto con nombre, precio, stock y stockMinimo
 */
router.post('/', productoController.crear);

/**
 * GET /productos/stock-bajo
 * Lista productos con stock por debajo del mínimo, ordenados por urgencia
 */
router.get('/stock-bajo', productoController.stockBajo);

module.exports = router;