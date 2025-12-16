const mongoose = require('mongoose');
const dotenv = require('dotenv');
const User = require('./models/User');
const Bus = require('./models/Bus');

dotenv.config();

const debugData = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI);
        console.log('MongoDB Connected...');

        const users = await User.find({});
        console.log('\n--- USERS ---');
        users.forEach(u => {
            console.log(`ID: ${u._id}, Name: ${u.name}, Email: ${u.email}, Role: ${u.role}`);
        });

        const buses = await Bus.find({});
        console.log('\n--- BUSES ---');
        buses.forEach(b => {
            console.log(`ID: ${b._id}, Name: ${b.busName}, Owner: ${b.owner}`);
        });

        mongoose.disconnect();
    } catch (err) {
        console.error(err);
    }
};

debugData();
