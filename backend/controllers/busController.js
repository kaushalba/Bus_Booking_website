const Bus = require('../models/Bus');
const fs = require('fs');

// @route   POST /api/buses
// @access  Private (Bus Owner only)
const addBus = async (req, res) => {
    try {
        const { busName, busNumber, busType, capacity, from, to, departureTime, arrivalTime, price, amenities, seatLayout } = req.body;

        let seats = [];
        let finalCapacity = capacity;

        if (seatLayout && seatLayout.length > 0) {
            // Generate seats from layout
            seats = seatLayout
                .filter(slot => slot.type === 'seat')
                .map(slot => ({
                    number: slot.seatNumber,
                    isBooked: false
                }));
            finalCapacity = seats.length;
        } else {
            // Fallback to simple generation
            seats = Array.from({ length: capacity }, (_, i) => ({
                number: `${i + 1}`,
                isBooked: false
            }));
        }

        // Validate required fields
        if (!from || !to || !departureTime || !arrivalTime || !price) {
            return res.status(400).json({ message: 'Please fill in all required fields for the schedule' });
        }

        const bus = await Bus.create({
            owner: req.user.id,
            busName,
            busNumber,
            busType,
            capacity: finalCapacity,
            route: {
                from: from.toLowerCase(),
                to: to.toLowerCase()
            },
            departureTime,
            arrivalTime,
            price,
            amenities: amenities ? (typeof amenities === 'string' ? amenities.split(',').map(a => a.trim()) : amenities) : [],
            seatLayout,
            seats
        });

        res.status(201).json(bus);
    } catch (error) {
        const fs = require('fs');
        fs.writeFileSync('backend_error.log', `Error: ${error.message}\nStack: ${error.stack}\nBody: ${JSON.stringify(req.body)}\n`);
        console.error("Error adding bus:", error);
        res.status(500).json({ message: 'Server Error', error: error.message, stack: error.stack });
    }
};

// @desc    Get all buses (Search functionality)
// @route   GET /api/buses
// @access  Public
const getBuses = async (req, res) => {
    try {
        const { from, to } = req.query;

        let query = {};

        if (from) {
            query['route.from'] = from.toLowerCase();
        }
        if (to) {
            query['route.to'] = to.toLowerCase();
        }

        const buses = await Bus.find(query).populate('owner', 'name companyName');
        res.json(buses);
    } catch (error) {
        res.status(500).json({ message: 'Server Error', error: error.message });
    }
};

// @desc    Get buses by owner
// @route   GET /api/buses/my-buses
// @access  Private (Bus Owner only)
const getMyBuses = async (req, res) => {
    try {
        const logMsg = `[${new Date().toISOString()}] Request User: ${JSON.stringify(req.user)}\n`;
        fs.appendFileSync('debug_server.log', logMsg);

        if (!req.user || !req.user.id) {
            throw new Error('User ID missing from request');
        }

        const buses = await Bus.find({ owner: req.user.id });

        fs.appendFileSync('debug_server.log', `[${new Date().toISOString()}] Found ${buses.length} buses\n`);
        res.json(buses);
    } catch (error) {
        const errorMsg = `[${new Date().toISOString()}] Error in getMyBuses: ${error.message}\nStack: ${error.stack}\n`;
        fs.appendFileSync('debug_server.log', errorMsg);
        console.error('Error fetching my buses:', error);
        res.status(500).json({ message: 'Server Error', error: error.message });
    }
};

// @desc    Get single bus by ID
// @route   GET /api/buses/:id
// @access  Public
const getBusById = async (req, res) => {
    try {
        const bus = await Bus.findById(req.params.id).populate('owner', 'name companyName');
        const { date } = req.query; // Expect date in YYYY-MM-DD format

        if (!bus) {
            return res.status(404).json({ message: 'Bus not found' });
        }

        let busData = bus.toObject();

        if (date) {
            const Booking = require('../models/Booking');
            // Find bookings for this bus and date
            const bookings = await Booking.find({
                bus: req.params.id,
                journeyDate: date,
                status: 'confirmed'
            });

            // Extract all booked seat numbers from these bookings
            const bookedSeatNumbers = bookings.reduce((acc, booking) => {
                return [...acc, ...booking.seatNumbers];
            }, []);

            // Mark seats as booked in the response
            if (busData.seats) {
                busData.seats = busData.seats.map(seat => ({
                    ...seat,
                    isBooked: bookedSeatNumbers.includes(seat.number),
                    passenger: bookedSeatNumbers.includes(seat.number) ? 'BOOKED' : null // Obfuscate passenger info
                }));
            }
        } else {
            // If no date provided, show all seats as available (or handle accordingly)
            // Ideally frontend should always provide a date
            if (busData.seats) {
                busData.seats = busData.seats.map(seat => ({
                    ...seat,
                    isBooked: false
                }));
            }
        }

        res.json(busData);
    } catch (error) {
        res.status(500).json({ message: 'Server Error', error: error.message });
    }
};

// @desc    Book seats on a bus
// @route   POST /api/buses/:id/book
// @access  Private
const bookSeats = async (req, res) => {
    try {
        const { seatNumbers, date, totalAmount } = req.body; // Expect date
        const Booking = require('../models/Booking');

        if (!date) {
            return res.status(400).json({ message: 'Journey date is required' });
        }

        const bus = await Bus.findById(req.params.id);

        if (!bus) {
            return res.status(404).json({ message: 'Bus not found' });
        }

        // Check if seats are available in the Booking collection for this Date
        const existingBookings = await Booking.find({
            bus: req.params.id,
            journeyDate: date,
            status: 'confirmed',
            seatNumbers: { $in: seatNumbers }
        });

        if (existingBookings.length > 0) {
            // Find which specific seats are taken
            const takenSeats = existingBookings.reduce((acc, b) => [...acc, ...b.seatNumbers], []);
            const conflicts = seatNumbers.filter(s => takenSeats.includes(s));

            return res.status(400).json({
                message: `Seats ${conflicts.join(', ')} are already booked for this date`
            });
        }

        // Create Booking
        const { paymentInfo } = req.body;

        let paymentStatus = 'pending';
        let paymentMethod = 'card';
        let transactionId = '';

        if (paymentInfo) {
            if (paymentInfo.status === 'paid') {
                paymentStatus = 'paid';
                paymentMethod = paymentInfo.method;
                transactionId = paymentInfo.transactionId;
            } else {
                return res.status(400).json({ message: 'Payment verification failed' });
            }
        }

        const newBooking = new Booking({
            bus: bus._id,
            user: req.user.id,
            seatNumbers,
            journeyDate: date,
            totalPrice: totalAmount || (bus.price * seatNumbers.length),
            status: 'confirmed',
            paymentStatus,
            paymentMethod,
            transactionId
        });

        await newBooking.save();

        res.json({ message: 'Seats booked successfully', booking: newBooking });
    } catch (error) {
        console.error("Booking Error:", error);
        res.status(500).json({ message: 'Server Error', error: error.message });
    }
};

// @desc    Get bookings for a specific bus (Owner only)
// @route   GET /api/buses/:id/bookings
// @access  Private (Bus Owner)
const getBusBookings = async (req, res) => {
    try {
        const { date } = req.query; // Optional date filter YYYY-MM-DD
        const bus = await Bus.findById(req.params.id);

        if (!bus) {
            return res.status(404).json({ message: 'Bus not found' });
        }

        // Verify ownership
        if (bus.owner.toString() !== req.user.id && req.user.role !== 'admin') {
            return res.status(403).json({ message: 'Not authorized to view bookings for this bus' });
        }

        const Booking = require('../models/Booking');

        let query = { bus: req.params.id, status: 'confirmed' };
        if (date) {
            query.journeyDate = date;
        }

        const bookings = await Booking.find(query)
            .populate('user', 'name email phone')
            .sort({ journeyDate: -1, bookingDate: -1 });

        res.json({
            success: true,
            count: bookings.length,
            bookings
        });
    } catch (error) {
        console.error("Error fetching bookings:", error);
        res.status(500).json({ message: 'Server Error', error: error.message });
    }
};

module.exports = {
    addBus,
    getBuses,
    getMyBuses,
    getBusById,
    bookSeats,
    getBusBookings
};
