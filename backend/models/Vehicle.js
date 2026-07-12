const mongoose = require('mongoose');

const vehicleSchema = new mongoose.Schema({
    userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    plateNumber: { type: String, required: true, unique: true },
    ownerName: { type: String },
    vehicleType: { type: String, required: true },
    brand: { type: String, required: true },
    model: { type: String, required: true },
    fuelType: { type: String },
    registrationDate: { type: Date },
    insuranceValidTill: { type: Date },
    status: { type: String, default: 'Active' }
}, { timestamps: true });

const Vehicle = mongoose.model('Vehicle', vehicleSchema);
module.exports = Vehicle;
