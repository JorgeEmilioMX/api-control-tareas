module.exports = (rolesPermitidos) => {
    return (req, res, next) => {
        if (!req.user || !rolesPermitidos.includes(req.user.role)) {
            return res.status(403).json({
                ok: false,
                msg: `Acceso denegado: se requiere uno de estos roles: ${rolesPermitidos.join(', ')}`
            });
        }
        next();
    };
};