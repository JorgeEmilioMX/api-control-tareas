const User = require('../Modules/User');

exports.crearUsuario = async (req, res) => {
    try {
        const { nombre, email, password, role } = req.body;

        if (!nombre || !email || !password) {
            return res.status(400).json({
                ok: false,
                msg: 'nombre, email y password son obligatorios'
            });
        }

        const usuario = await User.create({
            nombre,
            email: email.toLowerCase().trim(),
            password,
            role
        });

        res.status(201).json({
            ok: true,
            usuario: {
                id: usuario._id,
                nombre: usuario.nombre,
                email: usuario.email,
                role: usuario.role
            }
        });
    } catch (error) {
        if (error.code === 11000) {
            return res.status(400).json({
                ok: false,
                msg: 'El correo ya está registrado'
            });
        }

        res.status(400).json({
            ok: false,
            msg: 'Error al crear el usuario',
            error: error.message
        });
    }
};

exports.obtenerUsuarios = async (req, res) => {
    try {
        const usuarios = await User.find({}, '-password');
        res.json({ ok: true, usuarios });
    } catch (error) {
        res.status(500).json({ ok: false, msg: 'Error al obtener usuarios' });
    }
};
