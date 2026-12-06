const express = require('express');
const reposicionController = require('../controllers/reposicionController');
const { validarCantidadPositiva } = require('../middlewares/validacion');

const router = express.Router();

/**
 * POST /reponer
 * Repara stock sumando N unidades (cantidad debe ser > 0)
 */
router.post('/', validarCantidadPositiva, reposicionController.reponer);

module.exports = router;