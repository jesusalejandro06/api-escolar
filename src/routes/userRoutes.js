const express = require('express');
const router = express.Router();
const userController = require('../controllers/userController');
const { authenticate, authorize } = require('../middlewares/auth');

// Todas las rutas requieren token
router.use(authenticate);

router.get('/', userController.getAll);
router.get('/:id', userController.getOne);
// Crear y eliminar usuarios solo para admin
router.post('/', authorize('admin'), userController.create);
router.put('/:id', userController.update);
router.delete('/:id', authorize('admin'), userController.remove);

module.exports = router;
