const Tarea = require('../Modules/Tarea');
const User = require('../Modules/User');

// 1. CREATE — Admin y Supervisor pueden crear tareas
exports.crearTarea = async (req, res) => {
    try {
        const { titulo, descripcion } = req.body;

        if (!titulo) {
            return res.status(400).json({ ok: false, msg: 'El titulo es obligatorio' });
        }

        const nuevaTarea = new Tarea({
            titulo,
            descripcion,
            creadoPor: req.user.id  // Viene del JWT decodificado en authMiddleware
        });

        await nuevaTarea.save();
        res.status(201).json({ ok: true, tarea: nuevaTarea });
    } catch (error) {
        res.status(400).json({ ok: false, msg: 'Error al crear la tarea', error: error.message });
    }
};

// 2. READ — Admin/Supervisor ven todo; Operador solo ve las suyas (Defensa IDOR)
exports.obtenerTareas = async (req, res) => {
    try {
        if (req.user.role === 'Operador') {
            const tareasPropias = await Tarea.find({ creadoPor: req.user.id });
            return res.json({ ok: true, tareas: tareasPropias });
        }

        const tareasTotales = await Tarea.find().populate('creadoPor', 'nombre email role');
        res.json({ ok: true, tareas: tareasTotales });
    } catch (error) {
        res.status(500).json({ ok: false, msg: 'Error al obtener las tareas', error: error.message });
    }
};

// 3. UPDATE — Admin/Supervisor editan cualquier tarea
exports.actualizarTarea = async (req, res) => {
    try {
        const { id } = req.params;
        const tarea = await Tarea.findById(id);

        if (!tarea) {
            return res.status(404).json({ ok: false, msg: 'Tarea no encontrada' });
        }

        const tareaActualizada = await Tarea.findByIdAndUpdate(id, req.body, { new: true });
        res.json({ ok: true, tarea: tareaActualizada });
    } catch (error) {
        res.status(500).json({ ok: false, msg: 'Error al actualizar la tarea', error: error.message });
    }
};

// 4. DELETE — Solo Admin puede eliminar tareas
exports.eliminarTarea = async (req, res) => {
    try {
        const { id } = req.params;
        const tarea = await Tarea.findById(id);

        if (!tarea) {
            return res.status(404).json({ ok: false, msg: 'Tarea no encontrada' });
        }

        await Tarea.findByIdAndDelete(id);
        res.json({ ok: true, msg: 'Tarea eliminada correctamente' });
    } catch (error) {
        res.status(500).json({ ok: false, msg: 'Error al eliminar la tarea', error: error.message });
    }
};
