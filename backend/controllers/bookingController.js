const Booking = require('../models/Booking');

// @desc Create a new booking
// @route POST /api/bookings
const createBooking = async (req, res) => {
    const { serviceId, vehicleId, userLocation, answers, totalPrice } = req.body;

    if (!serviceId || !vehicleId || !userLocation || !totalPrice) {
        return res.status(400).json({ message: 'Missing required fields' });
    }

    try {
        const booking = new Booking({
            userId: req.user._id,
            serviceId,
            vehicleId,
            userLocation,
            answers,
            totalPrice,
            status: 'Pending',
            paymentStatus: 'Pending'
        });

        const createdBooking = await booking.save();
        const populatedBooking = await Booking.findById(createdBooking._id)
            .populate('userId', 'firstName lastName phoneNumber')
            .populate('serviceId', 'name icon description basePrice')
            .populate('vehicleId');

        // Emit socket event to all mechanics
        const io = req.app.get('io');
        io.emit('newBooking', populatedBooking);

        res.status(201).json(populatedBooking);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc Get booking by ID
// @route GET /api/bookings/:id
const getBookingById = async (req, res) => {
    try {
        const booking = await Booking.findById(req.params.id)
            .populate('userId', 'firstName lastName phoneNumber')
            .populate('serviceId', 'name icon description')
            .populate('vehicleId')
            .populate('mechanicId', 'firstName lastName phoneNumber shopName shopArea');

        if (booking) {
            res.json(booking);
        } else {
            res.status(404).json({ message: 'Booking not found' });
        }
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc Get all user bookings
// @route GET /api/bookings/mybookings
const getMyBookings = async (req, res) => {
    try {
        const bookings = await Booking.find({ userId: req.user._id })
            .populate('serviceId')
            .populate('mechanicId', 'firstName lastName phoneNumber shopName');
        res.json(bookings);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc Update booking status (called by mechanic/admin)
// @route PUT /api/bookings/:id/status
const updateBookingStatus = async (req, res) => {
    try {
        const booking = await Booking.findById(req.params.id);
        if (booking) {
            booking.status = req.body.status;
            if (req.body.mechanicId) booking.mechanicId = req.body.mechanicId;
            
            const updatedBooking = await booking.save();
            const populated = await Booking.findById(updatedBooking._id)
                .populate('userId', 'firstName lastName phoneNumber')
                .populate('serviceId', 'name')
                .populate('mechanicId', 'firstName lastName phoneNumber shopName shopArea');

            // Emit socket event for status update
            const io = req.app.get('io');
            io.to(req.params.id).emit('statusUpdate', populated);

            res.json(populated);
        } else {
            res.status(404).json({ message: 'Booking not found' });
        }
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

module.exports = { createBooking, getBookingById, getMyBookings, updateBookingStatus };
