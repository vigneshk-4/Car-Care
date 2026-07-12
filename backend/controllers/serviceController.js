const Service = require('../models/Service');
const Question = require('../models/Question');

// @desc Get all services
// @route GET /api/services
const getServices = async (req, res) => {
    try {
        const services = await Service.find({});
        res.json(services);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc Get questions for a service
// @route GET /api/services/:id/questions
const getServiceQuestions = async (req, res) => {
    try {
        const questions = await Question.find({ serviceId: req.params.id });
        res.json(questions);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

module.exports = { getServices, getServiceQuestions };
