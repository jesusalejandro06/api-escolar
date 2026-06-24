const express = require('express');
const router = express.Router();
const productController = require('../controllers/productController');
const { authenticate, authorize } = require('../middlewares/auth');

router.use(authenticate);

router.get('/', productController.getAll);
router.get('/:id', productController.getOne);
router.post('/', authorize('admin'), productController.create);
router.put('/:id', authorize('admin'), productController.update);
router.delete('/:id', authorize('admin'), productController.remove);

module.exports = router;
