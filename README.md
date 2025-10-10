

Desafío: “API de Mascotas Virtuales”
En este desafío vas a construir una API REST básica utilizando Express.js y MongoDB.
Tu objetivo será crear un sistema para administrar mascotas virtuales, donde puedas crear, listar, editar y eliminar mascotas desde una base de datos local.

Objetivo general
Desarrollar una API funcional que implemente los siguientes conceptos:

Inicialización de un proyecto Node.js

Configuración básica de Express

Creación de rutas y controladores

Recepción de datos desde el body y los params

Conexión con una base de datos MongoDB local

Creación de un Schema y Model

Implementación de un CRUD completo

1. Inicializar el proyecto
Crea una carpeta para tu proyecto y entra en ella desde tu terminal.

Inicializa un nuevo proyecto Node con npm init -y.

Instala las dependencias necesarias para el servidor:

express (para crear el servidor)

mongoose (para conectarte a MongoDB)

nodemon (para ejecutar el servidor con recarga automática).

Configura tu archivo package.json para que puedas iniciar el servidor con un comando como npm start.

💡 Consejo: nodemon te evitará reiniciar el servidor cada vez que hagas un cambio.

2. Configurar el servidor con Express
Crea un archivo principal llamado index.js.

Dentro, configura lo básico de Express:

Importar el módulo.

Crear una aplicación (app).

Definir el puerto (3000).

Agregar el middleware para trabajar con JSON (express.json()).

Crea una ruta inicial (GET /) que responda con un mensaje de bienvenida en formato JSON.

Conéctate a una base de datos MongoDB local utilizando Mongoose.

💡 Ejemplo de conexión: La base de datos puede llamarse mascotasdb.

mongodb://127.0.0.1:27017/mascotasdb
3. Crear el modelo (Schema y Model)
Crea una carpeta llamada models/.

Dentro, crea un archivo Pet.js.

Define un schema para tus mascotas con los siguientes campos sugeridos:

name: nombre de la mascota (texto)

species: tipo de animal (texto)

mood: estado de ánimo actual (texto)

age: edad (número)

Crea el modelo a partir del schema para poder trabajar con los datos en la base.

💡 Recuerda: el modelo es el puente entre tu aplicación y la colección de MongoDB.

4. Crear los controladores
Crea una carpeta llamada controllers/.

Dentro, crea un archivo petController.js.

En este archivo irás definiendo las funciones que manejarán la lógica de cada ruta.

Debes crear funciones que permitan:

Obtener todas las mascotas (GET /pets)

Obtener una mascota por ID (GET /pets/:id)

Crear una nueva mascota (POST /pets)

Actualizar una mascota existente (PUT /pets/:id)

Eliminar una mascota (DELETE /pets/:id)

💡 Tip:

Usa req.params para acceder al ID de la mascota en la URL.

Usa req.body para recibir los datos enviados desde el cliente.

Asegúrate de manejar errores si la mascota no se encuentra o si faltan datos.

5. Crear las rutas
Crea una carpeta llamada routes/.

Dentro, crea un archivo petRoutes.js.

Importa express y crea un router.

Define las rutas para cada acción y asócialas a las funciones del controlador (petController).

💡 Ejemplo de estructura:

GET /pets → lista todas las mascotas

GET /pets/:id → busca una mascota por ID

POST /pets → crea una nueva mascota

PUT /pets/:id → actualiza una mascota

DELETE /pets/:id → elimina una mascota

Finalmente, importa y usa el router en tu archivo principal (index.js).

6. Probar las rutas
Utiliza Postman, Insomnia o Thunder Client (en VSCode) para probar tus endpoints.

Prueba los siguientes casos:

GET http://localhost:3000/pets → debería mostrar todas las mascotas.

POST http://localhost:3000/pets → crea una mascota nueva enviando un JSON con sus datos.

GET http://localhost:3000/pets/:id → busca una mascota por su ID.

PUT http://localhost:3000/pets/:id → actualiza una mascota existente.

DELETE http://localhost:3000/pets/:id → elimina una mascota.

💡 Consejo: prueba crear varias mascotas con diferentes estados de ánimo, edades y especies.

7. Resultado esperado
Cuando termines, deberías tener una API funcional que te permita:

✅ Crear mascotas nuevas.
✅ Listar todas las mascotas.
✅ Consultar una mascota específica.
✅ Actualizar su información (por ejemplo, cambiar el estado de ánimo).
✅ Eliminar una mascota de la base de datos.

Tu aplicación debe estar organizada, con controladores, rutas y modelo separados.

8. Entrega
📦 Sube tu proyecto a un repositorio de GitHub con el nombre:

api-mascotas-virtuales