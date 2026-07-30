require('dotenv').config();

const express = require('express');
const helmet = require('helmet');
const connectDB = require('./src/config/database');
const userRoutes = require('./src/routes/userRoutes');
const tareasRoutes = require('./src/routes/tareaRoutes.js');
const authRoutes = require('./src/routes/authRoutes');

connectDB();

const app = express();

app.use(helmet());
app.use(express.json());

app.use('/api/auth',     authRoutes);
app.use('/api/usuarios', userRoutes);
app.use('/api/tareas',   tareasRoutes);

app.get('/', (req, res) => {
    res.json({ ok: true, msg: 'API de control de tareas activa' });
});

app.use((req, res) => {
    res.status(404).json({ ok: false, msg: 'Ruta no encontrada' });
});

// Solo levanta el servidor si se ejecuta localmente (no en Vercel)
if (process.env.NODE_ENV !== 'production') {
    const PORT = process.env.PORT || 5100;
    app.listen(PORT, () => {
        console.log(`Server is running on port ${PORT}`);
    });
}

module.exports = app;