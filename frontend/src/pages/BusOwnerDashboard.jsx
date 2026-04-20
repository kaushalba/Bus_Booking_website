import React, { useState, useEffect, useContext } from 'react';
import axios from 'axios';
import { AuthContext } from '../context/AuthContext';
import { FaBus, FaPlus, FaMapMarkerAlt, FaClock, FaMoneyBillWave, FaTrash, FaList, FaUser, FaTimes } from 'react-icons/fa';
import './BusOwnerDashboard.css';

const BusOwnerDashboard = () => {
    const { user } = useContext(AuthContext);
    const [buses, setBuses] = useState([]);
    const [showAddForm, setShowAddForm] = useState(false);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    // Booking View State
    const [selectedBusBookings, setSelectedBusBookings] = useState(null);
    const [bookingLoading, setBookingLoading] = useState(false);
    const [showBookingModal, setShowBookingModal] = useState(false);
    const [bookingDateFilter, setBookingDateFilter] = useState('');

    const [busDetails, setBusDetails] = useState({
        busName: '',
        busNumber: '',
        busType: 'AC',
        capacity: 0,
        amenities: ''
    });

    const [schedules, setSchedules] = useState([
        { from: '', to: '', departureTime: '', arrivalTime: '', price: '' }
    ]);

    // Initialize 10 rows x 5 cols grid
    // Col 2 is aisle (index 2)
    const createInitialLayout = () => {
        const rows = 10;
        const cols = 5;
        let layout = [];
        for (let r = 0; r < rows; r++) {
            let row = [];
            for (let c = 0; c < cols; c++) {
                // Default: Aisle is col 2, others are seats
                let type = c === 2 ? 'aisle' : 'seat';
                row.push({ row: r, col: c, type, seatNumber: '' });
            }
            layout.push(row);
        }
        return layout;
    };

    const [seatLayout, setSeatLayout] = useState(createInitialLayout());

    // Update capacity in busDetails whenever layout changes
    useEffect(() => {
        let count = 0;
        seatLayout.forEach(row => row.forEach(seat => {
            if (seat.type === 'seat') count++;
        }));

        // Only update if changed to avoid infinite loop
        if (count !== busDetails.capacity) {
            setBusDetails(prev => ({ ...prev, capacity: count }));
        }
    }, [seatLayout]);

    const toggleSeat = (rowIndex, colIndex) => {
        // Create a deep copy to avoid direct mutation
        const newLayout = seatLayout.map((row, r) =>
            row.map((seat, c) => {
                if (r === rowIndex && c === colIndex) {
                    return { ...seat, type: seat.type === 'seat' ? 'aisle' : 'seat' };
                }
                return seat;
            })
        );

        // Re-calculate numbers
        let count = 0;
        const finalLayout = newLayout.map(row =>
            row.map(seat => {
                if (seat.type === 'seat') {
                    count++;
                    return { ...seat, seatNumber: count.toString() };
                } else {
                    return { ...seat, seatNumber: '' };
                }
            })
        );

        setSeatLayout(finalLayout);
    };

    useEffect(() => {
        fetchMyBuses();
    }, []);

    const fetchMyBuses = async () => {
        try {
            const token = localStorage.getItem('token');
            const config = {
                headers: {
                    Authorization: `Bearer ${token}`
                }
            };
            const res = await axios.get('http://localhost:5000/api/buses/my-buses', config);
            console.log('Frontend fetched buses:', res.data);
            setBuses(res.data);
            setLoading(false);
        } catch (err) {
            console.error('Frontend fetch error:', err);
            let errorMsg = 'Failed to fetch buses.';
            if (err.response) {
                errorMsg += ` Status: ${err.response.status}. Message: ${err.response.data?.message || err.response.statusText}`;
            } else if (err.request) {
                errorMsg += ' No response received from server.';
            } else {
                errorMsg += ` Error: ${err.message}`;
            }
            setError(errorMsg);
            setLoading(false);
        }
    };

    const fetchBookings = async (busId, date = '') => {
        setBookingLoading(true);
        try {
            const token = localStorage.getItem('token');
            const config = {
                headers: {
                    Authorization: `Bearer ${token}`
                }
            };
            let url = `http://localhost:5000/api/buses/${busId}/bookings`;
            if (date) url += `?date=${date}`;

            const res = await axios.get(url, config);
            setSelectedBusBookings({ busId, data: res.data.bookings });
            setShowBookingModal(true);
        } catch (err) {
            console.error(err);
            alert('Failed to fetch bookings');
        } finally {
            setBookingLoading(false);
        }
    };

    const closeBookingModal = () => {
        setShowBookingModal(false);
        setSelectedBusBookings(null);
        setBookingDateFilter('');
    };

    const handleBusDetailChange = (e) => {
        setBusDetails({ ...busDetails, [e.target.name]: e.target.value });
    };

    const handleScheduleChange = (index, e) => {
        const newSchedules = [...schedules];
        newSchedules[index][e.target.name] = e.target.value;
        setSchedules(newSchedules);
    };

    const addSchedule = () => {
        setSchedules([...schedules, { from: '', to: '', departureTime: '', arrivalTime: '', price: '' }]);
    };

    const addReturnTrip = (index) => {
        const source = schedules[index];
        setSchedules([...schedules, {
            from: source.to,
            to: source.from,
            departureTime: '',
            arrivalTime: '',
            price: source.price
        }]);
    };

    const removeSchedule = (index) => {
        if (schedules.length === 1) return;
        const newSchedules = schedules.filter((_, i) => i !== index);
        setSchedules(newSchedules);
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            const token = localStorage.getItem('token');
            const config = {
                headers: {
                    Authorization: `Bearer ${token}`
                }
            };

            // Loop through schedules and create a bus entry for each
            for (const schedule of schedules) {
                const payload = {
                    ...busDetails,
                    ...schedule,
                    seatLayout: seatLayout.flat()
                };
                await axios.post('http://localhost:5000/api/buses', payload, config);
            }

            setShowAddForm(false);
            fetchMyBuses(); // Refresh list

            // Reset form
            setBusDetails({
                busName: '',
                busNumber: '',
                busType: 'AC',
                capacity: 0,
                amenities: ''
            });
            setSchedules([{ from: '', to: '', departureTime: '', arrivalTime: '', price: '' }]);
            setSeatLayout(createInitialLayout());

            alert('Bus services added successfully!');
        } catch (err) {
            console.error(err);
            alert(err.response?.data?.message || 'Error adding bus');
        }
    };

    if (loading) return <div className="loading">Loading...</div>;

    if (error) return (
        <div className="dashboard-container container">
            <div className="error-message alert alert-danger">
                {error} <br />
                <small>Please ensure you are logged in as a Bus Owner.</small>
            </div>
        </div>
    );

    return (
        <div className="dashboard-container container">
            <div className="dashboard-header">
                <div>
                    <h1>Bus Owner Dashboard</h1>
                    <p>
                        Welcome back, {user?.name}
                        <span className="user-meta"> ({user?.role} - {user?.email})</span>
                    </p>
                </div>
                <button className="btn btn-primary" onClick={() => setShowAddForm(!showAddForm)}>
                    <FaPlus /> {showAddForm ? 'Cancel' : 'Add New Bus'}
                </button>
            </div>

            {showAddForm && (
                <div className="add-bus-form-container fade-in">
                    <h2>Add New Bus Service</h2>
                    <form onSubmit={handleSubmit} className="add-bus-form">

                        {/* Bus Details Section */}
                        <div className="form-section">
                            <h3>Bus Details</h3>
                            <div className="form-grid">
                                <div className="form-group">
                                    <label>Bus Name</label>
                                    <input type="text" name="busName" value={busDetails.busName} onChange={handleBusDetailChange} required placeholder="e.g. Super Line Express" />
                                </div>
                                <div className="form-group">
                                    <label>Bus Number</label>
                                    <input type="text" name="busNumber" value={busDetails.busNumber} onChange={handleBusDetailChange} required placeholder="e.g. ND-1234" />
                                </div>
                                <div className="form-group">
                                    <label>Bus Type</label>
                                    <select name="busType" value={busDetails.busType} onChange={handleBusDetailChange}>
                                        <option value="AC">AC</option>
                                        <option value="Non-AC">Non-AC</option>
                                        <option value="Luxury">Luxury</option>
                                        <option value="Semi-Luxury">Semi-Luxury</option>
                                    </select>
                                </div>
                                <div className="form-group">
                                    <label>Capacity</label>
                                    <input type="number" name="capacity" value={busDetails.capacity} readOnly />
                                </div>
                            </div>
                        </div>

                        {/* Seat Layout Section */}
                        <div className="seat-layout-section">
                            <h3>Seat Layout Configuration</h3>
                            <p className="layout-instruction">Click on the grid to add/remove seats. The driver's seat is fixed.</p>

                            <div className="bus-layout-container">
                                <div className="driver-area">
                                    <div className="steering-wheel"></div>
                                    <span>Driver</span>
                                </div>
                                <div className="seats-grid">
                                    {seatLayout.map((row, rowIndex) => (
                                        <div key={rowIndex} className="seat-row">
                                            {row.map((seat, colIndex) => (
                                                <div
                                                    key={`${rowIndex}-${colIndex}`}
                                                    className={`seat-cell ${seat.type}`}
                                                    onClick={() => toggleSeat(rowIndex, colIndex)}
                                                >
                                                    {seat.type === 'seat' && <span className="seat-num">{seat.seatNumber}</span>}
                                                </div>
                                            ))}
                                        </div>
                                    ))}
                                </div>
                            </div>
                            <div className="layout-summary">
                                <p>Total Capacity: <strong>{busDetails.capacity}</strong> seats</p>
                            </div>
                        </div>

                        {/* Schedules Section */}
                        <div className="form-section">
                            <h3>Routes & Schedules</h3>
                            <div className="schedules-container">
                                {schedules.map((schedule, index) => (
                                    <div key={index} className="schedule-card fade-in">
                                        <div className="schedule-header">
                                            <h4>Trip {index + 1}</h4>
                                            <div className="schedule-actions">
                                                <button type="button" className="btn-text" onClick={() => addReturnTrip(index)}>+ Add Return Trip</button>
                                                {schedules.length > 1 && (
                                                    <button type="button" className="btn-text text-danger" onClick={() => removeSchedule(index)}>
                                                        <FaTrash /> Remove
                                                    </button>
                                                )}
                                            </div>
                                        </div>
                                        <div className="form-grid">
                                            <div className="form-group">
                                                <label>From</label>
                                                <input type="text" name="from" value={schedule.from} onChange={(e) => handleScheduleChange(index, e)} required placeholder="City" />
                                            </div>
                                            <div className="form-group">
                                                <label>To</label>
                                                <input type="text" name="to" value={schedule.to} onChange={(e) => handleScheduleChange(index, e)} required placeholder="City" />
                                            </div>
                                            <div className="form-group">
                                                <label>Departure Time</label>
                                                <input type="time" name="departureTime" value={schedule.departureTime} onChange={(e) => handleScheduleChange(index, e)} required />
                                            </div>
                                            <div className="form-group">
                                                <label>Arrival Time</label>
                                                <input type="time" name="arrivalTime" value={schedule.arrivalTime} onChange={(e) => handleScheduleChange(index, e)} required />
                                            </div>
                                            <div className="form-group">
                                                <label>Price (LKR)</label>
                                                <input type="number" name="price" value={schedule.price} onChange={(e) => handleScheduleChange(index, e)} required />
                                            </div>
                                        </div>
                                    </div>
                                ))}
                                <button type="button" className="btn btn-outline btn-block" onClick={addSchedule}>
                                    <FaPlus /> Add Another Trip
                                </button>
                            </div>
                        </div>

                        <button type="submit" className="btn btn-secondary submit-btn">Save All Bus Services</button>
                    </form>
                </div>
            )}

            <div className="buses-list">
                <h2>Your Fleet ({buses.length})</h2>
                {buses.length === 0 ? (
                    <p className="no-buses">No buses added yet. Start by adding your first bus!</p>
                ) : (
                    <div className="buses-grid">
                        {buses.map((bus) => (
                            <div key={bus._id} className="bus-card">
                                <div className="bus-card-header">
                                    <h3>{bus.busName}</h3>
                                    <span className={`bus-type-badge ${bus.busType?.toLowerCase()}`}>{bus.busType}</span>
                                </div>
                                <div className="bus-card-body">
                                    <p className="bus-number">{bus.busNumber}</p>
                                    <div className="route-info">
                                        <div className="route-point">
                                            <FaMapMarkerAlt className="icon" />
                                            <span>{bus.route.from}</span>
                                            <span className="time">{bus.departureTime}</span>
                                        </div>
                                        <div className="route-line"></div>
                                        <div className="route-point">
                                            <FaMapMarkerAlt className="icon" />
                                            <span>{bus.route.to}</span>
                                            <span className="time">{bus.arrivalTime}</span>
                                        </div>
                                    </div>
                                </div>
                                <div className="bus-details">
                                    <span><FaBus /> {bus.capacity} Seats</span>
                                    <span className="price"><FaMoneyBillWave /> LKR {bus.price}</span>
                                </div>
                                <div className="bus-actions" style={{ padding: '0 1rem 1rem' }}>
                                    <button
                                        className="btn btn-outline btn-block btn-sm"
                                        onClick={() => fetchBookings(bus._id)}
                                    >
                                        <FaList /> View Bookings
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>

            {/* Bookings Modal */}
            {showBookingModal && (
                <div className="modal-overlay">
                    <div className="modal-content booking-modal">
                        <div className="modal-header">
                            <h2>Passenger Manifest</h2>
                            <button className="close-btn" onClick={closeBookingModal}><FaTimes /></button>
                        </div>
                        <div className="modal-body">
                            <div className="filter-bar">
                                <input
                                    type="date"
                                    value={bookingDateFilter}
                                    onChange={(e) => {
                                        setBookingDateFilter(e.target.value);
                                        if (selectedBusBookings) fetchBookings(selectedBusBookings.busId, e.target.value);
                                    }}
                                    className="date-filter"
                                />
                                <button
                                    className="btn btn-sm btn-outline"
                                    onClick={() => {
                                        setBookingDateFilter('');
                                        if (selectedBusBookings) fetchBookings(selectedBusBookings.busId, '');
                                    }}
                                >
                                    Clear Filter
                                </button>
                            </div>

                            {bookingLoading ? (
                                <p>Loading bookings...</p>
                            ) : (
                                <>
                                    {!selectedBusBookings?.data || selectedBusBookings.data.length === 0 ? (
                                        <p className="no-data">No bookings found for this criterion.</p>
                                    ) : (
                                        <div className="table-responsive">
                                            <table className="bookings-table">
                                                <thead>
                                                    <tr>
                                                        <th>Passenger</th>
                                                        <th>Contact</th>
                                                        <th>Journey Date</th>
                                                        <th>Seats</th>
                                                        <th>Total</th>
                                                        <th>Status</th>
                                                    </tr>
                                                </thead>
                                                <tbody>
                                                    {selectedBusBookings.data.map(booking => (
                                                        <tr key={booking._id}>
                                                            <td>
                                                                <div className="passenger-info">
                                                                    <FaUser className="user-icon" />
                                                                    <span>{booking.user?.name || 'Unknown'}</span>
                                                                </div>
                                                            </td>
                                                            <td>
                                                                <div className="contact-info">
                                                                    <small>{booking.user?.email}</small><br />
                                                                    <small>{booking.user?.phone}</small>
                                                                </div>
                                                            </td>
                                                            <td>{booking.journeyDate}</td>
                                                            <td>
                                                                <span className="seat-badge">{booking.seatNumbers.join(', ')}</span>
                                                            </td>
                                                            <td>LKR {booking.totalPrice}</td>
                                                            <td>
                                                                <span className={`status-badge ${booking.status}`}>{booking.status}</span>
                                                            </td>
                                                        </tr>
                                                    ))}
                                                </tbody>
                                            </table>
                                        </div>
                                    )}
                                </>
                            )}
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default BusOwnerDashboard;
