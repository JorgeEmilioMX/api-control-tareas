// require('dotenv').config();

// const express = require('express');
// const helmet = require('helmet');
// const tareasRoutes = require('./src/routes/tareaRoutes.js'); // 1. Importamos las rutas

// const app = express();

// app.use(helmet());
// app.use(express.json()); // 2. OBLIGATORIO: Permite que tu API entienda los datos en formato JSON que envías en el body

// 3. Conectamos las rutas al endpoint /api/tareas
// app.use('/api/tareas', tareasRoutes);

// const PORT = process.env.PORT || 5100;

// app.listen(PORT, () => {
//     console.log(`Hello World!`);
//     console.log(`Server is running on port ${PORT}`);
// });

require('dotenv').config();

const express = require('express');
const helmet = require('helmet');
const connectDB = require('./src/config/database');
const userRoutes = require('./src/routes/userRoutes');
const tareasRoutes = require('./src/routes/tareaRoutes.js');

connectDB();

const app = express();

app.use(helmet());
app.use(express.json());

app.use('/api/usuarios', userRoutes);
app.use('/api/tareas', tareasRoutes);

app.get('/', (req, res) => {
    res.json({ ok: true, msg: 'API de control de tareas activa' });
});

app.use((req, res) => {
    res.status(404).json({ ok: false, msg: 'Ruta no encontrada' });
});

const PORT = process.env.PORT || 5100;

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});
