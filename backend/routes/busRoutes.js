const express = require('express');
const router = express.Router();
const { addBus, getBuses, getMyBuses, getBusById, bookSeats, getBusBookings } = require('../controllers/busController');
const { protect, authorize } = require('../middleware/authMiddleware');

// Public route to search buses
router.get('/', getBuses);

// Protected routes for Bus Owners - MUST come before /:id route
router.get('/my-buses', protect, authorize('bus_owner', 'admin'), getMyBuses);
router.post('/', protect, authorize('bus_owner', 'admin'), addBus);

// Public route to get bus by ID - MUST come after /my-buses
router.get('/:id', getBusById);

// Protected route for booking (Passenger)
router.post('/:id/book', protect, bookSeats);

// Protected route for viewing bookings (Bus Owner)
router.get('/:id/bookings', protect, authorize('bus_owner', 'admin'), getBusBookings);

module.exports = router;
