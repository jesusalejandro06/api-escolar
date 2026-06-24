const Curso = require('../models/Curso');

exports.crearCurso = async (req, res) => {
  try {
    const { nombre, descripcion } = req.body;
    const nuevoCurso = await Curso.create({ nombre, descripcion });
    res.status(201).json({ message: "Curso creado exitosamente", curso: nuevoCurso });
  } catch (error) {
    console.error("Error al crear curso:", error);
    res.status(500).json({ message: 'Error al crear el curso', error: error.message });
  }
};