const express = require('express');
const router = express.Router();
const cursoController = require('../controllers/cursoController');

// Ruta para crear el curso
router.post('/', cursoController.crearCurso);

module.exports = router;