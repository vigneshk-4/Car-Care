const Vehicle = require('../models/Vehicle');

// @desc Fetch vehicle details by number plate
// @route GET /api/vehicles/lookup/:plateNumber
const lookupVehicle = async (req, res) => {
    const { plateNumber } = req.params;
    
    // Mock registry using the user-provided sample data
    const mockRegistry = [
        {
            plateNumber: "TS08GH4582",
            ownerName: "Rahul Sharma",
            vehicleType: "Car",
            brand: "Maruti Suzuki",
            model: "Swift",
            fuelType: "Petrol",
            registrationDate: "2020-03-12",
            insuranceValidTill: "2026-03-11",
            status: "Active"
        }
    ];

    try {
        const vehicle = mockRegistry.find(v => v.plateNumber === plateNumber.toUpperCase());
        if (vehicle) {
            res.json(vehicle);
        } else {
            res.status(404).json({ message: 'Vehicle not found in registry. Please enter details manually.' });
        }
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc Save a new vehicle
// @route POST /api/vehicles
const addVehicle = async (req, res) => {
    try {
        const vehicleData = {
            userId: req.user._id,
            ...req.body
        };
        const vehicle = await Vehicle.create(vehicleData);
        res.status(201).json(vehicle);
    } catch (error) {
        if (error.code === 11000) {
            return res.status(400).json({ message: 'This Vehicle Plate Number is already registered in our system.' });
        }
        res.status(500).json({ message: error.message });
    }
};

// @desc Get current user's vehicles
const getVehicles = async (req, res) => {
    try {
        const vehicles = await Vehicle.find({ userId: req.user._id });
        res.json(vehicles);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

module.exports = { lookupVehicle, addVehicle, getVehicles };
