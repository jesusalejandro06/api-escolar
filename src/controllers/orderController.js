const { Order, Product, User } = require('../models');

// GET /api/orders
exports.getAll = async (req, res) => {
  try {
    const orders = await Order.findAll({
      include: [
        { model: User, attributes: ['id', 'name', 'email'] },
        { model: Product, attributes: ['id', 'name', 'price'] },
      ],
    });
    res.json(orders);
  } catch (error) {
    res.status(500).json({ message: 'Error al obtener órdenes', error: error.message });
  }
};

// GET /api/orders/:id
exports.getOne = async (req, res) => {
  try {
    const order = await Order.findByPk(req.params.id, {
      include: [
        { model: User, attributes: ['id', 'name', 'email'] },
        { model: Product, attributes: ['id', 'name', 'price'] },
      ],
    });
    if (!order) return res.status(404).json({ message: 'Orden no encontrada' });
    res.json(order);
  } catch (error) {
    res.status(500).json({ message: 'Error al obtener orden', error: error.message });
  }
};

// POST /api/orders
exports.create = async (req, res) => {
  try {
    const { productId, quantity } = req.body;
    const userId = req.user.id; // viene del token

    const product = await Product.findByPk(productId);
    if (!product) return res.status(404).json({ message: 'Producto no encontrado' });

    if (product.stock < quantity) {
      return res.status(400).json({ message: 'Stock insuficiente' });
    }

    const total = (parseFloat(product.price) * quantity).toFixed(2);

    const order = await Order.create({ userId, productId, quantity, total });

    // Descontar stock
    await product.update({ stock: product.stock - quantity });

    res.status(201).json(order);
  } catch (error) {
    res.status(400).json({ message: 'Error al crear orden', error: error.message });
  }
};

// PUT /api/orders/:id
exports.update = async (req, res) => {
  try {
    const order = await Order.findByPk(req.params.id);
    if (!order) return res.status(404).json({ message: 'Orden no encontrada' });

    const { quantity, status } = req.body;
    await order.update({ quantity, status });
    res.json(order);
  } catch (error) {
    res.status(400).json({ message: 'Error al actualizar orden', error: error.message });
  }
};

// DELETE /api/orders/:id
exports.remove = async (req, res) => {
  try {
    const order = await Order.findByPk(req.params.id);
    if (!order) return res.status(404).json({ message: 'Orden no encontrada' });
    await order.destroy();
    res.json({ message: 'Orden eliminada' });
  } catch (error) {
    res.status(500).json({ message: 'Error al eliminar orden', error: error.message });
  }
};
