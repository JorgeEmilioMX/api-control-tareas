const mongoose = require('mongoose');

const UserSchema = new mongoose.Schema({
    nombre: {
        type: String,
        required: true,
    },
    email: {
        type: String,
        required: true,         
        unique: true,
    },
    password: {
        type: String,
        required: true, 
    },
    role: {
        type: String,
        required: true,
        enum: ['Admin', 'Supervisor', 'Operador'],
        default: 'Operador'
    }
});

module.exports = mongoose.model('User', UserSchema);