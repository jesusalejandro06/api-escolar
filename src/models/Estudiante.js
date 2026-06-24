const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const Estudiante = sequelize.define('Estudiante', {
  nombre: {
    type: DataTypes.STRING,
    allowNull: false
  },
  matricula: {
    type: DataTypes.STRING,
    allowNull: false,
    unique: true
  },
  edad: {
    type: DataTypes.INTEGER,
    allowNull: true
  }
  // No necesitas escribir "cursoId" aquí, Sequelize lo agregará automáticamente en el siguiente paso.
}, {
  timestamps: true
});

module.exports = Estudiante;