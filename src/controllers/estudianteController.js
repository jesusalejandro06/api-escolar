const Estudiante = require('../models/Estudiante');

exports.crearEstudiante = async (req, res) => {
  try {
    const { nombre, matricula, edad, cursoId } = req.body;
    
    // Guardamos el estudiante en la base de datos
    const nuevoEstudiante = await Estudiante.create({ 
      nombre, 
      matricula, 
      edad, 
      cursoId 
    });

    res.status(201).json({ 
      message: "Estudiante creado exitosamente", 
      estudiante: nuevoEstudiante 
    });
  } catch (error) {
    console.error("Error al crear estudiante:", error);
    res.status(500).json({ message: 'Error al crear el estudiante', error: error.message });
  }
};