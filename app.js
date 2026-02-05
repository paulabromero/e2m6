// Importa la librería Express.
const express = require ('express');

// Crea una instancia de la aplicación Express.
const app = express();

// Define un puerto para el servidor (ej: 3000).
const PORT = 3000;

// Define una ruta para la raíz (/) que responda a peticiones GET. Cuando se acceda a esta ruta, debe enviar una respuesta simple como '¡Hola Mundo con Express!'.
app.get("/", (req, res) =>{
res.send("<h1>Hola Mundo con Express!</h1>");
});

// Inicia el servidor para que comience a escuchar peticiones en el puerto que definiste, mostrando un mensaje en la consola para confirmar que está funcionando.
app.listen(PORT, ()=>{
    console.log(`Servidor escuchando en http://localhost:${PORT}`);
});