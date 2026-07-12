const mongoose = require('mongoose');
const dotenv = require('dotenv');
const connectDB = require('./config/db');
const Service = require('./models/Service');
const Question = require('./models/Question');
const User = require('./models/User');

dotenv.config();
connectDB();

const importData = async () => {
    try {
        await Service.deleteMany();
        await Question.deleteMany();
        await User.deleteMany({ role: { $in: ['admin', 'mechanic', 'user'] } }); // Optional: Reset only registered users

        // 1. Create Default Admin
        await User.create({
            firstName: 'System',
            lastName: 'Admin',
            email: 'admin@example.com',
            password: 'admin',
            phoneNumber: '9999999999',
            role: 'admin',
            isProfileComplete: true,
            isVerified: true
        });

        const services = [
            { name: 'Battery', description: 'Jump start or replace battery', icon: 'ThunderboltOutlined', basePrice: 50 },
            { name: 'Tire', description: 'Fix flat or replace tire', icon: 'CarOutlined', basePrice: 40 },
            { name: 'Tow', description: 'Tow your vehicle to the nearest garage', icon: 'TruckOutlined', basePrice: 100 },
            { name: 'Fuel', description: 'Emergency fuel delivery', icon: 'FireOutlined', basePrice: 30 },
            { name: 'Oil Change', description: 'Professional engine oil change', icon: 'ToolOutlined', basePrice: 60 },
            { name: 'Lockout', description: 'Emergency car lockout assistance', icon: 'KeyOutlined', basePrice: 45 },
            { name: 'Brakes', description: 'Brake pad inspection and replacement', icon: 'ToolOutlined', basePrice: 85 },
            { name: 'Window Tint', description: 'High-quality window tinting service', icon: 'FormatPainterOutlined', basePrice: 120 },
            { name: 'Car Wash', description: 'Premium car wash and detailing', icon: 'RocketOutlined', basePrice: 25 },
            { name: 'Video Assistant', description: 'Expert mechanic assistance via video call', icon: 'VideoCameraOutlined', basePrice: 20 }
        ];

        const insertedServices = await Service.insertMany(services);

        const findId = (name) => insertedServices.find(s => s.name === name)._id;

        const batteryId = findId('Battery');
        const tireId = findId('Tire');
        const lockoutId = findId('Lockout');
        const brakesId = findId('Brakes');
        const windowTintId = findId('Window Tint');
        const carWashId = findId('Car Wash');
        const videoId = findId('Video Assistant');

        const questions = [
            // Battery
            { serviceId: batteryId, text: 'Do headlights turn on?', type: 'boolean' },
            { serviceId: batteryId, text: 'Is the car making a clicking sound?', type: 'boolean' },
            
            // Tire
            { serviceId: tireId, text: 'Do you have a spare tire?', type: 'boolean' },
            { serviceId: tireId, text: 'Are multiple tires flat?', type: 'boolean' },
            
            // Lockout
            { serviceId: lockoutId, text: 'Is the key inside the vehicle?', type: 'boolean' },
            { serviceId: lockoutId, text: 'Are any doors unlocked?', type: 'boolean' },
            
            // Brakes
            { serviceId: brakesId, text: 'Is there a squeaking or grinding noise?', type: 'boolean' },
            { serviceId: brakesId, text: 'Does the brake pedal feel soft or spongy?', type: 'boolean' },
            
            // Window Tint
            { serviceId: windowTintId, text: 'Which windows do you want tinted?', type: 'text' },
            { serviceId: windowTintId, text: 'What tint percentage do you prefer (e.g., 20%, 35%)?', type: 'text' },
            
            // Car Wash
            { serviceId: carWashId, text: 'Would you like interior detailing as well?', type: 'boolean' },
            { serviceId: carWashId, text: 'Is there heavy mud or dirt on the exterior?', type: 'boolean' },
            
            // Video Assistant
            { serviceId: videoId, text: 'What is the primary issue you are experiencing?', type: 'text' },
            { serviceId: videoId, text: 'Is the check engine light on?', type: 'boolean' },
            { serviceId: videoId, text: 'Are there any unusual noises?', type: 'text' }
        ];

        await Question.insertMany(questions);

        console.log('Data Imported Successfully (Admin Included)!');
        process.exit();
    } catch (error) {
        console.error(`${error}`);
        process.exit(1);
    }
};

importData();
