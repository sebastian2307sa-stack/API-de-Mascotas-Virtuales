const express = require('express');
const mongoose = require('mongoose');
const petRoutes = require('./routes/petroutes');



// crear la aplicación de Express
const app = express();

// Definir puerto 

const PORT = 3000


// middlewares

app.use(express.json());


// Ruta inicial

app.get('/', (req, res) => {
  res.json({
    message: '¡Bienvenido al servidor!',
    status: 'success',
    data: {
      service: 'API Server',
      version: '1.0.0',
      timestamp: new Date().toISOString()
    }
  });
});


// Conexión a MongoDB
const connectDB = async () => {
  try {
    await mongoose.connect('mongodb://localhost:27017/', {
      useNewUrlParser: true,
      useUnifiedTopology: true
    });
    console.log('✅ Conectado a MongoDB: mascotasdb');
  } catch (error) {
    console.error('❌ Error conectando a MongoDB:', error);
    process.exit(1);
  }
};

// Rutas de mascotas

app.use('/pets', petRoutes);

// Iniciar el servidor
app.listen(PORT, async () => {
  await connectDB();
  console.log(`🚀 Servidor corriendo en http://localhost:${PORT}`);
});


