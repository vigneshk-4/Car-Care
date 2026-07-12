const express = require('express');
const http = require('http');
const dotenv = require('dotenv');
const cors = require('cors');
const { Server } = require('socket.io');
const connectDB = require('./config/db');

dotenv.config();

// Connect to MongoDB
connectDB();

const app = express();
app.use(cors());
app.use(express.json());

const server = http.createServer(app);

// Socket.io Setup
const io = new Server(server, {
    cors: {
        origin: '*', // In production, restrict to frontend URL
        methods: ['GET', 'POST']
    }
});

app.set('io', io); // Make io accessible in routes if needed

io.on('connection', (socket) => {
    console.log('New client connected:', socket.id);

    // Join a specific booking room
    socket.on('joinBooking', (bookingId) => {
        socket.join(bookingId);
        console.log(`Socket ${socket.id} joined booking room: ${bookingId}`);
    });

    // Mechanic sending location updates
    socket.on('mechanicLocationUpdate', ({ bookingId, location }) => {
        // Broadcast to user in the booking room
        io.to(bookingId).emit('mechanicLocation', location);
    });

    // Mechanic accepts a booking
    socket.on('acceptBooking', async ({ bookingId, mechanicId }) => {
        const Booking = require('./models/Booking');
        const Mechanic = require('./models/Mechanic');
        try {
            const booking = await Booking.findById(bookingId).populate('userId');
            const mechanic = await Mechanic.findById(mechanicId);
            
            if (booking && booking.status === 'Pending') {
                booking.status = 'Mechanic Assigned';
                booking.mechanicId = mechanicId;
                await booking.save();
                
                // Notify user
                io.to(bookingId).emit('bookingAccepted', {
                    status: 'Mechanic Assigned',
                    mechanic: {
                        name: mechanic.name,
                        phone: mechanic.phone,
                        location: mechanic.location
                    }
                });
                
                // Notify all mechanics that this order is taken
                io.emit('orderTaken', bookingId);
            }
        } catch (error) {
            console.error('Error accepting booking:', error);
        }
    });

    socket.on('disconnect', () => {
        console.log('Client disconnected:', socket.id);
    });
});

// Import Routes
const authRoutes = require('./routes/authRoutes');
const serviceRoutes = require('./routes/serviceRoutes');
const vehicleRoutes = require('./routes/vehicleRoutes');
const bookingRoutes = require('./routes/bookingRoutes');

app.use('/api/auth', authRoutes);
app.use('/api/services', serviceRoutes);
app.use('/api/vehicles', vehicleRoutes);
app.use('/api/bookings', bookingRoutes);

app.get('/', (req, res) => {
    res.send('API is running...');
});

const PORT = process.env.PORT || 5000;
server.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
