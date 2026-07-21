const express = require('express');
const router = express.Router();
const tareaController = require('../controllers/tareaController.js');
const auth = require('../middleware/authMiddleware');

router.post('/', auth, tareaController.crearTarea);
router.get('/', auth, tareaController.obtenerTareas);

module.exports = router;