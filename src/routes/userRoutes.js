const express = require('express');
const router = express.Router();
const userController = require('../controllers/userController');
const auth = require('../middleware/authMiddleware');

router.post('/', auth, userController.crearUsuario);
router.get('/', auth, userController.obtenerUsuarios);

module.exports = router;