const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
    id: {
        type: mongoose.Schema.Types.ObjectId,
        auto: true,
    },
    name: {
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
        enum: ['customer', 'owner'],
        default: 'customer',
    },
    phone: {
        type: String,
    },
    createdAt: {
        type: Date,
        default: Date.now,
    },
}, { 
    timestamps: true 
});

userSchema.pre('save', function(next) {
    if (!this.id) {
        this.id = `usr_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
    }
    next();
});

const User = mongoose.model('User', userSchema);

module.exports = {
    User
}