const Tarea = require('../Modules/Tarea');
const User = require('../Modules/User');

// 1. CREATE: Crear una nueva tarea (Admin y Supervisor pueden crear)
// exports.crearTarea = async (req, res) => {
//     try {
//         const { titulo, descripcion } = req.body;
        
//         const nuevaTarea = new Tarea({
//             titulo,
//             descripcion,
//             creadoPor: req.user.id // ID proveniente del middleware de autenticación
//         });

//         await nuevaTarea.save();
//         res.status(201).json({ ok: true, tarea: nuevaTarea });
//     } catch (error) {
//         res.status(500).json({ ok: false, msg: 'Error al crear la tarea', error: error.message });
//     }
// };

exports.crearTarea = async (req, res) => {
    try {
        const { titulo, descripcion, creadoPor } = req.body;

        if (!titulo || !creadoPor) {
            return res.status(400).json({
                ok: false,
                msg: 'titulo y creadoPor son obligatorios'
            });
        }

        const usuarioExiste = await User.exists({ _id: creadoPor });

        if (!usuarioExiste) {
            return res.status(400).json({
                ok: false,
                msg: 'El usuario indicado en creadoPor no existe'
            });
        }

        const nuevaTarea = new Tarea({
            titulo,
            descripcion,
            creadoPor
        });

        await nuevaTarea.save();
        res.status(201).json({ ok: true, tarea: nuevaTarea });
    } catch (error) {
        res.status(400).json({ ok: false, msg: 'Error al crear la tarea', error: error.message });
    }
};

// 2. READ: Obtener todas las tareas (Con restricciones de Rol / IDOR)
// exports.obtenerTareas = async (req, res) => {
//     try {
//         // Si es Operador, SOLO ve sus propias tareas (Defensa IDOR)
//         if (req.user.role === 'Operador') {
//             const tareasPropias = await Tarea.find({ creadoPor: req.user.id });
//             return res.json({ ok: true, tareas: tareasPropias });
//         }

//         // Si es Admin o Supervisor, puede ver absolutamente todas las tareas
//         const tareasTotales = await Tarea.find().populate('creadoPor', 'nombre email role');
//         res.json({ ok: true, tareas: tareasTotales });
//     } catch (error) {
//         res.status(500).json({ ok: false, msg: 'Error al obtener las tareas' });
//     }
// };

exports.obtenerTareas = async (req, res) => {
    try {
        const tareas = await Tarea.find().populate('creadoPor', 'nombre email role');
        res.json({ ok: true, tareas });
    } catch (error) {
        res.status(500).json({ ok: false, msg: 'Error al obtener las tareas', error: error.message });
    }
};

// // 3. UPDATE: Actualizar una tarea (Admin/Supervisor editan todo; Operador solo la suya)
// exports.actualizarTarea = async (req, res) => {
//     try {
//         const { id } = req.params;
//         const tarea = await Tarea.findById(id);

//         if (!tarea) {
//             return res.status(404).json({ ok: false, msg: 'Tarea no encontrada' });
//         }

//         // DEFENSA CONTRA IDOR: Si es Operador, validar que sea el dueño de la tarea
//         if (req.user.role === 'Operador' && tarea.creadoPor.toString() !== req.user.id) {
//             return res.status(403).json({ ok: false, msg: 'Acceso denegado: No tienes permiso para modificar esta tarea (IDOR Protected)' });
//         }

//         // Actualizar campos permitidos
//         const tareaActualizada = await Tarea.findByIdAndUpdate(id, req.body, { new: true });
//         res.json({ ok: true, tarea: tareaActualizada });
//     } catch (error) {
//         res.status(500).json({ ok: false, msg: 'Error al actualizar la tarea' });
//     }
// };

// // 4. DELETE: Eliminar una tarea (Solo Admin puede eliminar, o el dueño si es Supervisor)
// exports.eliminarTarea = async (req, res) => {
//     try {
//         const { id } = req.params;
//         const tarea = await Tarea.findById(id);

//         if (!tarea) {
//             return res.status(404).json({ ok: false, msg: 'Tarea no encontrada' });
//         }

//         // Restricción estricta de Rol: Supervisor solo borra lo suyo, Operador no borra nada
//         if (req.user.role === 'Supervisor' && tarea.creadoPor.toString() !== req.user.id) {
//             return res.status(403).json({ ok: false, msg: 'No tienes privilegios para borrar tareas de otros usuarios' });
//         }

//         await Tarea.findByIdAndDelete(id);
//         res.json({ ok: true, msg: 'Tarea eliminada correctamente' });
//     } catch (error) {
//         res.status(500).json({ ok: false, msg: 'Error al eliminar la tarea' });
//     }
// };
