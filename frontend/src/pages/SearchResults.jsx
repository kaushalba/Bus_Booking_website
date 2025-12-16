import React, { useState, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { FaBus, FaMapMarkerAlt, FaClock, FaMoneyBillWave, FaSearch } from 'react-icons/fa';
import './SearchResults.css';

const SearchResults = () => {
    const location = useLocation();
    const navigate = useNavigate();
    const queryParams = new URLSearchParams(location.search);

    const fromQuery = queryParams.get('from');
    const toQuery = queryParams.get('to');
    const dateQuery = queryParams.get('date');

    const [buses, setBuses] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const fetchBuses = async () => {
            setLoading(true);
            try {
                const res = await axios.get(`http://localhost:5000/api/buses?from=${fromQuery}&to=${toQuery}`);
                setBuses(res.data);
                setLoading(false);
            } catch (err) {
                setError('Failed to fetch buses');
                setLoading(false);
            }
        };

        if (fromQuery && toQuery) {
            fetchBuses();
        } else {
            setLoading(false);
        }
    }, [fromQuery, toQuery]);

    const handleBookNow = (busId) => {
        const d = dateQuery || '';
        navigate(`/book/${busId}?date=${d}`);
    };

    return (
        <div className="search-results-page container">
            <div className="search-header">
                <h1>Search Results</h1>
                <div className="search-summary">
                    <span>{fromQuery || 'Anywhere'}</span>
                    <span className="arrow">→</span>
                    <span>{toQuery || 'Anywhere'}</span>
                    <span className="date">on {dateQuery || 'Any Date'}</span>
                </div>
            </div>

            {loading ? (
                <div className="loading-container">
                    <div className="spinner"></div>
                    <p>Searching for the best buses...</p>
                </div>
            ) : error ? (
                <div className="error-message">{error}</div>
            ) : buses.length === 0 ? (
                <div className="no-results">
                    <FaSearch className="icon" />
                    <h2>No buses found</h2>
                    <p>We couldn't find any buses matching your route. Try different cities or dates.</p>
                    <button className="btn btn-primary" onClick={() => navigate('/')}>Back to Home</button>
                </div>
            ) : (
                <div className="results-grid">
                    {buses.map((bus) => (
                        <div key={bus._id} className="result-card fade-in">
                            <div className="result-card-left">
                                <div className="bus-company">
                                    <h3>{bus.busName}</h3>
                                    <span className={`bus-type ${bus.busType.toLowerCase()}`}>{bus.busType}</span>
                                </div>
                                <div className="bus-route-time">
                                    <div className="time-point">
                                        <span className="time">{bus.departureTime}</span>
                                        <span className="city">{bus.route.from}</span>
                                    </div>
                                    <div className="duration-line">
                                        <span className="duration">Direct</span>
                                        <div className="line"></div>
                                    </div>
                                    <div className="time-point">
                                        <span className="time">{bus.arrivalTime}</span>
                                        <span className="city">{bus.route.to}</span>
                                    </div>
                                </div>
                            </div>

                            <div className="result-card-right">
                                <div className="price-tag">
                                    <span className="currency">LKR</span>
                                    <span className="amount">{bus.price}</span>
                                </div>
                                <div className="seats-info">
                                    <span className="seats-available">{bus.capacity} Seats</span>
                                </div>
                                <button className="btn btn-secondary book-btn" onClick={() => handleBookNow(bus._id)}>
                                    Select Seats
                                </button>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
};

export default SearchResults;
