const express = require('express');
const router = express.Router();
const { 
    firebaseSync,
    updateProfile,
    deleteProfile,
    getPendingMechanics, 
    verifyMechanic,
    sendOTP,
    verifyOTP
} = require('../controllers/authController');
const { protect, admin } = require('../middleware/authMiddleware');

// Unified Firebase Sync route (Handles both registration and login)
router.post('/firebase-sync', firebaseSync);

// OTP Verification
router.post('/send-otp', sendOTP);
router.post('/verify-otp', verifyOTP);

// Profile
router.put('/profile', protect, updateProfile);
router.delete('/profile', protect, deleteProfile);

// Admin Routes
router.get('/mechanics/pending', protect, admin, getPendingMechanics);
router.put('/mechanics/:id/verify', protect, admin, verifyMechanic);

module.exports = router;
