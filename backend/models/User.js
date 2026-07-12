const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
    uid: { type: String, unique: true, required: true }, // Firebase UID mapped exactly
    phoneNumber: { type: String, sparse: true }, 
    firstName: { type: String },
    lastName: { type: String },
    email: { type: String, unique: true, sparse: true },
    isProfileComplete: { type: Boolean, default: false },
    role: { type: String, enum: ['user', 'admin', 'mechanic'], default: 'user' },
    
    // For Mechanics
    shopName: { type: String },
    shopArea: { type: String },
    isVerified: { type: Boolean, default: false }
}, { timestamps: true });

const User = mongoose.model('User', userSchema);
module.exports = User;
