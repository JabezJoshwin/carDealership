const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
require('dotenv').config();
const User = require('../models/User');

async function createAdmin() {
    try {
        await mongoose.connect(process.env.MONGODB_URI);
        
        // Remove existing admin if exists
        await User.deleteOne({ email: 'admin@gmail.com' });
        console.log('Removed existing admin user if any.');

        // Create new admin user
        const adminUser = new User({
            name: 'Admin User',
            email: 'admin@gmail.com',
            password: 'admin', // Will be automatically hashed by the pre-save middleware
            role: 'admin'
        });

        await adminUser.save();
        console.log('Admin user created successfully');
        console.log('Email: admin@gmail.com');
        console.log('Password: admin');

    } catch (error) {
        console.error('Error:', error);
    } finally {
        await mongoose.disconnect();
        process.exit(0);
    }
}

createAdmin();