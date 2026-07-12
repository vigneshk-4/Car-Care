const mongoose = require('mongoose');

const serviceSchema = new mongoose.Schema({
    name: { type: String, required: true }, // e.g., Battery, Tire, Tow, Fuel, Oil Change
    description: { type: String },
    icon: { type: String }, // Can be a string matching an Antd icon name or image URL
    basePrice: { type: Number, required: true }
}, { timestamps: true });

const Service = mongoose.model('Service', serviceSchema);
module.exports = Service;
