import React, { useState, useEffect, useContext } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { AuthContext } from '../context/AuthContext';
import { FaBus, FaMapMarkerAlt, FaClock, FaMoneyBillWave, FaArrowLeft } from 'react-icons/fa';
import PaymentModal from '../components/PaymentModal';
import './BookingPage.css';

const BookingPage = () => {
    const { busId } = useParams();
    const navigate = useNavigate();
    const { user } = useContext(AuthContext);

    const [bus, setBus] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [selectedSeats, setSelectedSeats] = useState([]);
    const [bookingProcessing, setBookingProcessing] = useState(false);

    // Get date from query params or default to today
    const queryParams = new URLSearchParams(window.location.search);
    const urlDate = queryParams.get('date');
    const [journeyDate, setJourneyDate] = useState(urlDate || new Date().toISOString().split('T')[0]);

    useEffect(() => {
        const fetchBusDetails = async () => {
            try {
                // Pass date to get availability for specifically that day
                const res = await axios.get(`http://localhost:5000/api/buses/${busId}?date=${journeyDate}`);
                setBus(res.data);
                setLoading(false);
            } catch (err) {
                setError('Failed to fetch bus details');
                setLoading(false);
            }
        };

        if (busId && journeyDate) {
            fetchBusDetails();
        }
    }, [busId, journeyDate]);

    const isSeatBooked = (seatNumber) => {
        if (!bus || !bus.seats) return false;
        const seat = bus.seats.find(s => s.number === seatNumber);
        return seat ? seat.isBooked : false;
    };

    const handleSeatClick = (seatNumber) => {
        if (isSeatBooked(seatNumber)) return;

        if (selectedSeats.includes(seatNumber)) {
            setSelectedSeats(selectedSeats.filter(s => s !== seatNumber));
        } else {
            setSelectedSeats([...selectedSeats, seatNumber]);
        }
    };

    const [isPaymentModalOpen, setIsPaymentModalOpen] = useState(false);

    // ... (useEffect and other functions remain same)

    const handleBooking = () => {
        if (!user) {
            alert('Please login to book seats');
            navigate('/login');
            return;
        }

        if (selectedSeats.length === 0) {
            alert('Please select at least one seat');
            return;
        }

        // Open Payment Modal instead of direct API call
        setIsPaymentModalOpen(true);
    };

    const handlePaymentComplete = async (paymentDetails) => {
        setBookingProcessing(true);
        setIsPaymentModalOpen(false); // Close modal

        try {
            const token = localStorage.getItem('token');
            const config = {
                headers: {
                    Authorization: `Bearer ${token}`
                }
            };

            await axios.post(`http://localhost:5000/api/buses/${busId}/book`, {
                seatNumbers: selectedSeats,
                date: journeyDate,
                totalAmount: selectedSeats.length * bus.price,
                paymentInfo: paymentDetails // Send payment details to backend
            }, config);

            alert('Booking Successful! Payment Verified.');
            navigate('/');
        } catch (err) {
            alert(err.response?.data?.message || 'Booking Failed');
            setBookingProcessing(false);
        }
    };

    if (loading) return <div className="loading">Loading...</div>;
    if (error) return <div className="error">{error}</div>;
    if (!bus) return <div className="error">Bus not found</div>;

    return (
        <div className="booking-page container">
            <button className="back-btn" onClick={() => navigate(-1)}>
                <FaArrowLeft /> Back
            </button>

            <div className="booking-content">
                <div className="bus-info-card">
                    <h2>{bus.busName}</h2>
                    <div className="route-details">
                        <div className="point">
                            <span className="city">{bus.route.from}</span>
                            <span className="time">{bus.departureTime}</span>
                        </div>
                        <div className="arrow">→</div>
                        <div className="point">
                            <span className="city">{bus.route.to}</span>
                            <span className="time">{bus.arrivalTime}</span>
                        </div>
                    </div>
                    <div className="price-info">
                        <FaMoneyBillWave /> LKR {bus.price} / seat
                    </div>
                </div>

                <div className="journey-summary-bar" style={{
                    textAlign: 'center',
                    margin: '0 1.5rem 1rem',
                    padding: '0.8rem',
                    background: '#f8fafc',
                    borderRadius: '8px',
                    border: '1px solid #e2e8f0',
                    color: '#64748b',
                    fontWeight: 600
                }}>
                    Journey Date: <span style={{ color: '#0f172a' }}>{journeyDate}</span>
                </div>

                <div className="booking-layout">
                    <div className="seat-map-container">
                        <h3>Select Your Seats</h3>
                        <div className="seat-legend">
                            <div className="legend-item"><span className="seat-sample available"></span> Available</div>
                            <div className="legend-item"><span className="seat-sample selected"></span> Selected</div>
                            <div className="legend-item"><span className="seat-sample booked"></span> Booked</div>
                        </div>

                        <div className="bus-layout">
                            <div className="driver-area">
                                <div className="steering-wheel"></div>
                                <span>Driver</span>
                            </div>

                            <div className="seats-grid">
                                {(() => {
                                    if (!bus.seatLayout || bus.seatLayout.length === 0) {
                                        return <p>No seat layout available for this bus.</p>;
                                    }

                                    // Group seats by row to reconstruct 2D grid
                                    const rows = {};
                                    bus.seatLayout.forEach(seat => {
                                        if (!rows[seat.row]) rows[seat.row] = [];
                                        rows[seat.row].push(seat);
                                    });

                                    // Sort rows and columns to ensure correct order
                                    const sortedRowIndices = Object.keys(rows).sort((a, b) => a - b);

                                    return sortedRowIndices.map(rowIndex => {
                                        const row = rows[rowIndex].sort((a, b) => a.col - b.col);
                                        return (
                                            <div key={rowIndex} className="seat-row">
                                                {row.map((seat, colIndex) => {
                                                    if (seat.type === 'aisle') {
                                                        return <div key={`${rowIndex}-${colIndex}`} className="seat-cell aisle"></div>;
                                                    }

                                                    const isBooked = isSeatBooked(seat.seatNumber);
                                                    const isSelected = selectedSeats.includes(seat.seatNumber);

                                                    return (
                                                        <div
                                                            key={`${rowIndex}-${colIndex}`}
                                                            className={`seat-cell seat ${isBooked ? 'booked' : ''} ${isSelected ? 'selected' : ''}`}
                                                            onClick={() => handleSeatClick(seat.seatNumber)}
                                                        >
                                                            {seat.seatNumber}
                                                        </div>
                                                    );
                                                })}
                                            </div>
                                        );
                                    });
                                })()}
                            </div>
                        </div>
                    </div>

                    <div className="booking-summary">
                        <h3>Booking Summary</h3>
                        <div className="summary-details">
                            <p>Selected Seats: <strong>{selectedSeats.length > 0 ? selectedSeats.join(', ') : 'None'}</strong></p>
                            <p>Total Price: <strong>LKR {selectedSeats.length * bus.price}</strong></p>
                        </div>
                        <button
                            className="btn btn-primary book-now-btn"
                            disabled={selectedSeats.length === 0 || bookingProcessing}
                            onClick={handleBooking}
                        >
                            {bookingProcessing ? 'Processing...' : 'Confirm Booking'}
                        </button>
                    </div>
                </div>
            </div>

            {
                isPaymentModalOpen && (
                    <PaymentModal
                        totalAmount={selectedSeats.length * bus.price}
                        onClose={() => setIsPaymentModalOpen(false)}
                        onPaymentComplete={handlePaymentComplete}
                    />
                )
            }
        </div >
    );
};

export default BookingPage;
