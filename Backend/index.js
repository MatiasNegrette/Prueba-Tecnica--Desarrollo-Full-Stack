const express = require('express');
const cors = require('cors');
const sequelize = require('./config/db');
const roleRoutes = require('./routes/roleRoutes');
require('dotenv').config();

const app = express();

// Middlewares
app.use(cors()); // Permite que React se conecte
app.use(express.json()); // Permite leer JSON en el body de las peticiones

// Rutas
app.use('/api/roles', roleRoutes);

const authRoutes = require('./routes/authRoutes'); // <--- Importar
app.use('/api/auth', authRoutes);

// Probar conexión y arrancar server
const PORT = process.env.PORT || 3000;

sequelize.authenticate()
    .then(() => {
        console.log('✅ Conexión a la base de datos exitosa.');
        app.listen(PORT, () => {
            console.log(`🚀 Servidor corriendo en http://localhost:${PORT}`);
        });
    })
    .catch(err => {
        console.error('❌ No se pudo conectar a la base de datos:', err);
    });