const express = require('express');
const { getServices, getServiceQuestions } = require('../controllers/serviceController');
const { protect } = require('../middleware/authMiddleware');

const router = express.Router();

router.route('/').get(getServices);
router.route('/:id/questions').get(getServiceQuestions); // Optional: protect this if needed

module.exports = router;
