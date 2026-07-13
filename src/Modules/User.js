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
        trim: true,
        lowercase: true
    },
    password: {
        type: String,
        required: true, 
    },
    role: {
        type: String,
        enum: ['Admin', 'Supervisor', 'Operador'],
        default: 'Operador'
    }
});

module.exports = mongoose.model('User', UserSchema);
