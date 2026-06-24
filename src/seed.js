const { sequelize, User, Product } = require('./models');

const seed = async () => {
  try {
    await sequelize.sync({ force: true });
    console.log('Tablas recreadas.');

    await User.create({
      name: 'Administrador',
      email: 'admin@demo.com',
      password: 'admin123',
      role: 'admin',
    });

    await User.create({
      name: 'Usuario Normal',
      email: 'user@demo.com',
      password: 'user123',
      role: 'user',
    });

    await Product.bulkCreate([
      { name: 'Laptop', description: 'Laptop 15 pulgadas', price: 15000, stock: 10 },
      { name: 'Mouse', description: 'Mouse inalámbrico', price: 350, stock: 50 },
      { name: 'Teclado', description: 'Teclado mecánico', price: 1200, stock: 25 },
    ]);

    console.log('Datos de prueba insertados.');
    console.log('Login admin: admin@demo.com / admin123');
    console.log('Login user:  user@demo.com / user123');
    process.exit(0);
  } catch (error) {
    console.error('Error en seed:', error.message);
    process.exit(1);
  }
};

seed();
