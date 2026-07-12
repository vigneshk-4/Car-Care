const admin = require('firebase-admin');

try {
    const serviceAccount = require('./firebaseServiceAccountKey.json');
    admin.initializeApp({
        credential: admin.credential.cert(serviceAccount)
    });
    console.log('Firebase Admin SDK initialized successfully');
} catch (error) {
    console.error('Firebase Admin initialization error (Ensure firebaseServiceAccountKey.json is placed in the backend folder):', error);
}

module.exports = admin;
