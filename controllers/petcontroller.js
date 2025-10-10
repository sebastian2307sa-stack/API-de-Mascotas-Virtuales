const Pet = require('../models/pets');

// Obtener todas las mascotas
const getAllPets = async (req, res) => {
  try {
    const pets = await Pet.find().sort({ createdAt: -1 });
    res.json({
      success: true,
      count: pets.length,
      data: pets
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error al obtener las mascotas',
      error: error.message
    });
  }
};

// Obtener una mascota por ID
const getPetById = async (req, res) => {
  try {
    const pet = await Pet.findById(req.params.id);
    
    if (!pet) {
      return res.status(404).json({
        success: false,
        message: 'Mascota no encontrada'
      });
    }
    
    res.json({
      success: true,
      data: pet
    });
  } catch (error) {
    if (error.kind === 'ObjectId') {
      return res.status(400).json({
        success: false,
        message: 'ID de mascota no válido'
      });
    }
    res.status(500).json({
      success: false,
      message: 'Error al obtener la mascota',
      error: error.message
    });
  }
};

// Crear una nueva mascota
const createPet = async (req, res) => {
  try {
    const { name, species, mood, age } = req.body;
    
    // Validar campos requeridos
    if (!name || !species || !age) {
      return res.status(400).json({
        success: false,
        message: 'Nombre, especie y edad son campos obligatorios'
      });
    }
    
    const newPet = new Pet({
      name,
      species: species.toLowerCase(),
      mood: mood || 'feliz',
      age
    });
    
    const savedPet = await newPet.save();
    
    res.status(201).json({
      success: true,
      message: 'Mascota creada exitosamente',
      data: savedPet
    });
  } catch (error) {
    if (error.name === 'ValidationError') {
      const errors = Object.values(error.errors).map(err => err.message);
      return res.status(400).json({
        success: false,
        message: 'Error de validación',
        errors: errors
      });
    }
    res.status(500).json({
      success: false,
      message: 'Error al crear la mascota',
      error: error.message
    });
  }
};

// Actualizar una mascota existente
const updatePet = async (req, res) => {
  try {
    const { name, species, mood, age } = req.body;
    
    const updatedPet = await Pet.findByIdAndUpdate(
      req.params.id,
      { 
        name, 
        species: species ? species.toLowerCase() : undefined, 
        mood, 
        age 
      },
      { 
        new: true, // Devuelve el documento actualizado
        runValidators: true // Ejecuta las validaciones del schema
      }
    );
    
    if (!updatedPet) {
      return res.status(404).json({
        success: false,
        message: 'Mascota no encontrada'
      });
    }
    
    res.json({
      success: true,
      message: 'Mascota actualizada exitosamente',
      data: updatedPet
    });
  } catch (error) {
    if (error.name === 'ValidationError') {
      const errors = Object.values(error.errors).map(err => err.message);
      return res.status(400).json({
        success: false,
        message: 'Error de validación',
        errors: errors
      });
    }
    if (error.kind === 'ObjectId') {
      return res.status(400).json({
        success: false,
        message: 'ID de mascota no válido'
      });
    }
    res.status(500).json({
      success: false,
      message: 'Error al actualizar la mascota',
      error: error.message
    });
  }
};

// Eliminar una mascota
const deletePet = async (req, res) => {
  try {
    const deletedPet = await Pet.findByIdAndDelete(req.params.id);
    
    if (!deletedPet) {
      return res.status(404).json({
        success: false,
        message: 'Mascota no encontrada'
      });
    }
    
    res.json({
      success: true,
      message: 'Mascota eliminada exitosamente',
      data: deletedPet
    });
  } catch (error) {
    if (error.kind === 'ObjectId') {
      return res.status(400).json({
        success: false,
        message: 'ID de mascota no válido'
      });
    }
    res.status(500).json({
      success: false,
      message: 'Error al eliminar la mascota',
      error: error.message
    });
  }
};

module.exports = {
  getAllPets,
  getPetById,
  createPet,
  updatePet,
  deletePet
};