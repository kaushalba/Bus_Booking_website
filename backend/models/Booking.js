const mongoose = require('mongoose');

const bookingSchema = new mongoose.Schema({
    bus: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Bus',
        required: true
    },
    user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true
    },
    seatNumbers: [{
        type: String,
        required: true
    }],
    journeyDate: {
        type: String, // Format: YYYY-MM-DD
        required: true
    },
    bookingDate: {
        type: Date,
        default: Date.now
    },
    totalPrice: {
        type: Number,
        required: true
    },
    status: {
        type: String,
        enum: ['confirmed', 'cancelled'],
        default: 'confirmed'
    },
    paymentStatus: {
        type: String,
        enum: ['pending', 'paid', 'failed'],
        default: 'pending'
    },
    paymentMethod: {
        type: String,
        default: 'card'
    },
    transactionId: {
        type: String
    }
}, { timestamps: true });

// Prevent duplicate bookings for the same seat on the same bus and date
// Note: This relies on application logic primarily, but unique index can help if structured differently. 
// For now, simpler to validate in controller or use a unique compound index on individual seat basis if we structured it that way.
// Given seatNumbers is an array, a simple unique index isn't enough. We will handle logic in controller.

module.exports = mongoose.model('Booking', bookingSchema);
