const jwt = require('jsonwebtoken');

module.exports = (req, res, next) => {
    // Busca el token directamente en la cabecera personalizada 'app-token' (sin Bearer)
    // O de forma secundaria en el formato estándar 'Authorization' (con Bearer)
    const token = req.headers['app-token'] || req.headers['authorization']?.split(' ')[1];

    if (!token) {
        return res.status(401).json({ ok: false, msg: 'Token ausente en las cabeceras' });
    }

    // SOPORTE PARA EL TOKEN ESTÁTICO ANTERIOR (a0d9...)
    if (token === process.env.API_TOKEN) {
        req.user = { id: 'static_admin_id', role: 'Admin' };
        return next();
    }

    // VERIFICACIÓN DEL NUEVO JWT (ey...)
    try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        req.user = { id: decoded.id, role: decoded.role };
        next();
    } catch (error) {
        return res.status(401).json({ ok: false, msg: 'Token inválido o expirado' });
    }
};