const express = require('express');
const { createBooking, getBookingById, getMyBookings, updateBookingStatus } = require('../controllers/bookingController');
const { protect } = require('../middleware/authMiddleware');

const router = express.Router();

router.route('/').post(protect, createBooking);
router.route('/mybookings').get(protect, getMyBookings);
router.route('/:id').get(protect, getBookingById);
router.route('/:id/status').put(updateBookingStatus); // Could protect to admin/mechanic only

module.exports = router;
