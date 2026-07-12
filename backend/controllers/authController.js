const admin = require('../firebaseAdmin');
const User = require('../models/User');
const OTP = require('../models/OTP');
const sendEmail = require('../utils/sendMail');

// @desc Sync Firebase user with MongoDB database. This handles BOTH Login and Registration natively.
// @route POST /api/auth/firebase-sync
const firebaseSync = async (req, res) => {
    try {
        const token = req.headers.authorization?.split(' ')[1];
        if (!token) {
            return res.status(401).json({ message: 'No token provided for Firebase Sync' });
        }

        // Verify cryptographic signature against Google IAM
        const decodedToken = await admin.auth().verifyIdToken(token);
        const { uid } = decodedToken;

        // Try reading from body (manual frontend mapping), fallback to Firebase token identity map
        const email = req.body.email || decodedToken.email;
        const phoneNumber = req.body.phoneNumber || decodedToken.phone_number;
        const { role, firstName, lastName, shopName, shopArea } = req.body;

        let user = await User.findOne({ uid });

        if (!user) {
            // New User Registration Route
            const newUserObj = {
                uid,
                email,
                phoneNumber,
                firstName,
                lastName,
                role: role || 'user',
                shopName: role === 'mechanic' ? shopName : undefined,
                shopArea: role === 'mechanic' ? shopArea : undefined,
                isProfileComplete: !!(firstName && lastName),
                isVerified: role !== 'mechanic' // Mechanics need manual admin verification
            };

            user = await User.create(newUserObj);
        } else {
            // Optional: If you want to update missing fields on login, you can do it here.
            // For now, we just return the existing MongoDB user.
        }

        res.status(200).json(user);
    } catch (error) {
        console.error("Firebase Sync Error", error);
        res.status(500).json({ message: 'Authentication sync failed', error: error.message });
    }
};

// @desc Update user profile details
// @route PUT /api/auth/profile
const updateProfile = async (req, res) => {
    const { firstName, lastName, email, shopName, shopArea } = req.body;
    try {
        const user = await User.findById(req.user._id);
        if (user) {
            user.firstName = firstName || user.firstName;
            user.lastName = lastName || user.lastName;
            if (email) user.email = email;
            if (shopName) user.shopName = shopName;
            if (shopArea) user.shopArea = shopArea;
            user.isProfileComplete = true;

            const updatedUser = await user.save();
            res.json(updatedUser);
        } else {
            res.status(404).json({ message: 'User not found' });
        }
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc Get all pending mechanics (Admin only)
// @route GET /api/auth/mechanics/pending
const getPendingMechanics = async (req, res) => {
    try {
        const mechanics = await User.find({ role: 'mechanic', isVerified: false });
        res.json(mechanics);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc Verify a mechanic (Admin only)
// @route PUT /api/auth/mechanics/:id/verify
const verifyMechanic = async (req, res) => {
    try {
        const mechanic = await User.findById(req.params.id);
        if (mechanic && mechanic.role === 'mechanic') {
            mechanic.isVerified = true;
            await mechanic.save();
            res.json({ message: 'Mechanic verified successfully' });
        } else {
            res.status(404).json({ message: 'Mechanic not found' });
        }
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc Delete user profile (Account Deletion)
// @route DELETE /api/auth/profile
const deleteProfile = async (req, res) => {
    try {
        const user = await User.findById(req.user._id);
        if (!user) {
            return res.status(404).json({ message: 'User not found' });
        }

        // 1. Delete from Firebase Auth using Admin SDK
        if (user.uid) {
            await admin.auth().deleteUser(user.uid);
        }

        // 2. Delete from MongoDB
        await User.findByIdAndDelete(req.user._id);

        res.json({ message: 'Account deleted successfully' });
    } catch (error) {
        console.error("Account Deletion Error:", error);
        res.status(500).json({ message: 'Failed to delete account', error: error.message });
    }
};

// @desc Generate and send OTP to email
// @route POST /api/auth/send-otp
const sendOTP = async (req, res) => {
    const { email } = req.body;
    try {
        const otpCode = Math.floor(100000 + Math.random() * 900000).toString();

        // Remove existing OTP for this email
        await OTP.deleteMany({ email });

        await OTP.create({ email, code: otpCode });

        await sendEmail({
            email,
            subject: 'Your Registration OTP',
            message: `Your verification code is: ${otpCode}. It will expire in 10 minutes.`
        });

        res.status(200).json({ message: 'OTP sent successfully' });
    } catch (error) {
        res.status(500).json({ message: 'Failed to send OTP', error: error.message });
    }
};

// @desc Verify OTP
// @route POST /api/auth/verify-otp
const verifyOTP = async (req, res) => {
    const { email, code } = req.body;
    try {
        const otpRecord = await OTP.findOne({ email, code });
        if (!otpRecord) {
            return res.status(400).json({ message: 'Invalid or expired OTP' });
        }

        // Optional: Delete after verification
        await OTP.deleteOne({ _id: otpRecord._id });

        res.status(200).json({ message: 'OTP verified successfully' });
    } catch (error) {
        res.status(500).json({ message: 'OTP verification failed', error: error.message });
    }
};

module.exports = {
    firebaseSync,
    updateProfile,
    getPendingMechanics,
    verifyMechanic,
    deleteProfile,
    sendOTP,
    verifyOTP
};
