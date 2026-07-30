const express = require('express');
const router = express.Router();
const tareaController = require('../controllers/tareaController.js');
const auth = require('../middleware/authMiddleware');
const checkRole = require('../middleware/checkRole');

// GET  /api/tareas       — Todos los roles acceden, pero Operador solo ve las suyas (lógica en controller)
router.get('/',     auth, checkRole(['Admin', 'Supervisor', 'Operador']),tareaController.obtenerTareas);

// POST /api/tareas       — Solo Admin y Supervisor pueden crear
router.post('/',    auth, checkRole(['Admin', 'Supervisor']),tareaController.crearTarea);

// PUT  /api/tareas/:id   — Solo Admin y Supervisor pueden actualizar
router.put('/:id',  auth, checkRole(['Admin', 'Supervisor']),tareaController.actualizarTarea);

// DELETE /api/tareas/:id — Solo Admin puede eliminar
router.delete('/:id', auth, checkRole(['Admin']),tareaController.eliminarTarea);

module.exports = router;
