const sequelize = require('../config/database');
const User = require('./User');
const Product = require('./Product');
const Order = require('./Order');

// Relaciones
// Un usuario tiene muchas órdenes
User.hasMany(Order, { foreignKey: 'userId', onDelete: 'CASCADE' });
Order.belongsTo(User, { foreignKey: 'userId' });

// Un producto puede estar en muchas órdenes
Product.hasMany(Order, { foreignKey: 'productId', onDelete: 'CASCADE' });
Order.belongsTo(Product, { foreignKey: 'productId' });

module.exports = {
  sequelize,
  User,
  Product,
  Order,
};
