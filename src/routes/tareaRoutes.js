const express = require('express');
const router = express.Router();
const tareaController = require('../controllers/tareaController.js');

// Rutas básicas del CRUD de tareas
router.post('/', tareaController.crearTarea);       // Crear
router.get('/', tareaController.obtenerTareas);     // Leer todas
// router.put('/:id', tareaController.actualizarTarea); // Actualizar por ID
// router.delete('/:id', tareaController.eliminarTarea); // Eliminar por ID

module.exports = router;