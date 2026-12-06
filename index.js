const express = require('express');

const app = express();
const PORT = process.env.PORT || 3000;

app.get('/', (req, res) => {
    res.send(`
        <h1>Hola Mundo</h1>
        <p>Práctica de Entrega Continua CI/CD</p>
        <p>ITLA - DevOps</p>
        <p>Aplicación desplegada con GitHub Actions, Docker y Render.</p>
    `);
});

app.listen(PORT, '0.0.0.0', () => {
    console.log(`Servidor ejecutándose en el puerto ${PORT}`);
});