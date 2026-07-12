const express = require('express');
const { lookupVehicle, addVehicle, getVehicles } = require('../controllers/vehicleController');
const { protect } = require('../middleware/authMiddleware');

const router = express.Router();

router.get('/', protect, getVehicles);
router.get('/lookup/:plateNumber', protect, lookupVehicle);
router.post('/', protect, addVehicle);

module.exports = router;
