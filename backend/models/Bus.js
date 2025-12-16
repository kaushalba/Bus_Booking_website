const mongoose = require('mongoose');

const busSchema = new mongoose.Schema({
    owner: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true
    },
    busName: {
        type: String,
        required: true
    },
    busNumber: {
        type: String,
        required: true
    },
    busType: {
        type: String,
        enum: ['AC', 'Non-AC', 'Luxury', 'Semi-Luxury'],
        required: true
    },
    capacity: {
        type: Number,
        required: true
    },
    route: {
        from: { type: String, required: true, lowercase: true },
        to: { type: String, required: true, lowercase: true }
    },
    departureTime: {
        type: String,
        required: true
    },
    arrivalTime: {
        type: String,
        required: true
    },
    price: {
        type: Number,
        required: true
    },
    amenities: [String],
    // Visual seat layout configuration
    seatLayout: [{
        row: Number,
        col: Number,
        type: { type: String, enum: ['seat', 'aisle', 'driver', 'empty'], default: 'seat' },
        seatNumber: String
    }],
    // Bookable seats generated from layout
    seats: [{
        number: String,
        isBooked: { type: Boolean, default: false },
        passenger: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
        gender: { type: String, enum: ['male', 'female'] } // For gender-specific booking if needed
    }]
}, { timestamps: true });

module.exports = mongoose.model('Bus', busSchema);
