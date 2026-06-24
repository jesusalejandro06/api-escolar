const express = require('express');
const router = express.Router();
const estudianteController = require('../controllers/estudianteController');
const { authenticate } = require('../middlewares/auth'); // Importamos el validador de tokens

router.use(authenticate);


router.post('/', estudianteController.crearEstudiante);

module.exports = router;