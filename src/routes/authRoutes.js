const express = require('express');
const router = express.Router();
const jwt = require('jsonwebtoken');
const User = require('../Modules/User');

// POST /api/auth/login
router.post('/login', async (req, res) => {
    try {
        const { email, password } = req.body;

        if (!email || !password) {
            return res.status(400).json({ ok: false, msg: 'email y password son obligatorios' });
        }

        const usuario = await User.findOne({ email: email.toLowerCase().trim() });

        if (!usuario || usuario.password !== password) {
            return res.status(401).json({ ok: false, msg: 'Credenciales incorrectas' });
        }

        const token = jwt.sign(
            { id: usuario._id, role: usuario.role },
            process.env.JWT_SECRET,
            { expiresIn: '8h' }
        );

        res.json({
            ok: true,
            token,
            usuario: {
                id: usuario._id,
                nombre: usuario.nombre,
                email: usuario.email,
                role: usuario.role
            }
        });
    } catch (error) {
        res.status(500).json({ ok: false, msg: 'Error en el servidor', error: error.message });
    }
});

module.exports = router;
