const mongoose = require('mongoose');

const mechanicSchema = new mongoose.Schema({
    name: { type: String, required: true },
    phone: { type: String, required: true },
    location: {
        lat: { type: Number, required: true },
        lng: { type: Number, required: true }
    },
    isAvailable: { type: Boolean, default: true }
}, { timestamps: true });

const Mechanic = mongoose.model('Mechanic', mechanicSchema);
module.exports = Mechanic;
