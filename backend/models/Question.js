const mongoose = require('mongoose');

const questionSchema = new mongoose.Schema({
    serviceId: { type: mongoose.Schema.Types.ObjectId, ref: 'Service', required: true },
    text: { type: String, required: true }, // e.g., 'Do headlights turn on?'
    type: { type: String, enum: ['boolean', 'text', 'multiple_choice'], default: 'boolean' },
    options: [{ type: String }] // Only if type is multiple_choice
}, { timestamps: true });

const Question = mongoose.model('Question', questionSchema);
module.exports = Question;
