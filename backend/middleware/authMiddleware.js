const admin = require('../firebaseAdmin');
const User = require('../models/User');

const protect = async (req, res, next) => {
    let token;
    
    if (req.headers.authorization && req.headers.authorization.startsWith('Bearer')) {
        try {
            token = req.headers.authorization.split(' ')[1];
            
            // Verify Firebase JWT securely
            const decodedToken = await admin.auth().verifyIdToken(token);
            
            // Find user in Mongo using their Firebase UID
            req.user = await User.findOne({ uid: decodedToken.uid });
            
            if (!req.user) {
                // Failsafe: if the token is valid but they aren't seeded in Mongo yet.
                // Usually /auth/firebase-sync will handle this before protected routes are hit.
                return res.status(401).json({ message: 'User authenticated in Firebase but profile not found in database' });
            }
            
            next();
        } catch (error) {
            console.error('Firebase token verification error:', error);
            res.status(401).json({ message: 'Not authorized, token failed or expired' });
        }
    } else {
        res.status(401).json({ message: 'Not authorized, no token provided' });
    }
};

const adminCheck = (req, res, next) => {
    if (req.user && req.user.role === 'admin') {
        next();
    } else {
        res.status(401).json({ message: 'Not authorized as an admin' });
    }
};

module.exports = { protect, admin: adminCheck };
