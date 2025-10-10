const mongoose = require('mongoose');

const petSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'El nombre de la mascota es obligatorio'],
    trim: true,
    minlength: [2, 'El nombre debe tener al menos 2 caracteres'],
    maxlength: [50, 'El nombre no puede exceder 50 caracteres']
  },
  species: {
    type: String,
    required: [true, 'La especie es obligatoria'],
    trim: true,
    enum: {
      values: ['perro', 'gato', 'conejo', 'hámster', 'pájaro', 'pez', 'tortuga', 'serpiente'],
      message: 'Especie no válida. Opciones: perro, gato, conejo, hámster, pájaro, pez, tortuga, serpiente'
    }
  },
  mood: {
    type: String,
    required: [true, 'El estado de ánimo es obligatorio'],
    trim: true,
    enum: {
      values: ['feliz', 'triste', 'enojado', 'juguetón', 'hambriento', 'soñoliento', 'curioso'],
      message: 'Estado de ánimo no válido'
    },
    default: 'feliz'
  },
  age: {
    type: Number,
    required: [true, 'La edad es obligatoria'],
    min: [0, 'La edad no puede ser negativa'],
    max: [100, 'La edad no puede ser mayor a 100']
  }
}, {
  timestamps: true // Agrega createdAt y updatedAt automáticamente
});

module.exports = mongoose.model('Pet', petSchema);