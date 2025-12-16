import React, { useState, useEffect, useContext } from 'react';
import { FaMapMarkerAlt, FaCalendarAlt, FaSearch, FaBus, FaTicketAlt, FaCheckCircle } from 'react-icons/fa';
import { useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import './Hero.css';
import slide1 from '../assets/slide1.png';
import slide2 from '../assets/slide2.png';
import slide3 from '../assets/slide3.png';

const Hero = () => {
    const [currentSlide, setCurrentSlide] = useState(0);
    const [activeTab, setActiveTab] = useState('search');
    const [searchData, setSearchData] = useState({
        from: '',
        to: '',
        date: ''
    });
    const slides = [slide1, slide2, slide3];

    const { user } = useContext(AuthContext);
    const navigate = useNavigate();

    useEffect(() => {
        const interval = setInterval(() => {
            setCurrentSlide((prev) => (prev + 1) % slides.length);
        }, 5000);
        return () => clearInterval(interval);
    }, [slides.length]);

    const handleSearch = () => {
        if (!user) {
            navigate('/login');
            return;
        }
        if (!searchData.from || !searchData.to) {
            alert('Please enter From and To locations');
            return;
        }
        navigate(`/search?from=${searchData.from}&to=${searchData.to}&date=${searchData.date}`);
    };

    const handleChange = (e) => {
        setSearchData({ ...searchData, [e.target.name]: e.target.value });
    };

    const isBusOwner = user && (user.role === 'bus_owner' || user.role === 'admin');

    return (
        <div className="hero-wrapper">
            <div className="hero-display">
                {slides.map((slide, index) => (
                    <div
                        key={index}
                        className={`hero-slide ${index === currentSlide ? 'active' : ''}`}
                        style={{ backgroundImage: `url(${slide})` }}
                    >
                        <div className="hero-overlay"></div>
                    </div>
                ))}

                <div className="hero-text-content container">
                    <h1 className="hero-title">
                        {isBusOwner ? (
                            <>
                                Grow Your Business <br />
                                <span className="highlight">With SmartBusLK</span>
                            </>
                        ) : (
                            <>
                                Travel Across Sri Lanka <br />
                                <span className="highlight">Comfortably & Safely</span>
                            </>
                        )}
                    </h1>
                    <p className="hero-subtitle">
                        {isBusOwner
                            ? "Manage your fleet, reach more passengers, and increase your revenue effortlessly."
                            : "Book your intercity bus tickets online instantly. Real-time availability, secure payments, and premium service."
                        }
                    </p>
                    {isBusOwner && (
                        <button className="btn btn-primary btn-lg mt-4" onClick={() => navigate('/dashboard')}>
                            Go to Dashboard
                        </button>
                    )}
                </div>
            </div>

            <div className="hero-search-section">
                <div className="container">
                    {isBusOwner ? (
                        <div className="bus-owner-steps-box fade-in">
                            <h2>How to List Your Bus</h2>
                            <div className="owner-steps-grid">
                                <div className="owner-step">
                                    <div className="step-icon-circle">1</div>
                                    <h3>Register</h3>
                                    <p>Create your bus owner account.</p>
                                </div>
                                <div className="owner-step">
                                    <div className="step-icon-circle">2</div>
                                    <h3>Add Bus</h3>
                                    <p>Enter bus details and route info.</p>
                                </div>
                                <div className="owner-step">
                                    <div className="step-icon-circle">3</div>
                                    <h3>Get Bookings</h3>
                                    <p>Start receiving passenger bookings.</p>
                                </div>
                            </div>
                        </div>
                    ) : (
                        <>
                            <div className="search-tabs">
                                <button
                                    className={`search-tab ${activeTab === 'search' ? 'active' : ''}`}
                                    onClick={() => setActiveTab('search')}
                                >
                                    <FaSearch /> Search Buses
                                </button>
                                <button
                                    className={`search-tab ${activeTab === 'select' ? 'active' : ''}`}
                                    onClick={() => setActiveTab('select')}
                                >
                                    <FaBus /> Select Seat
                                </button>
                                <button
                                    className={`search-tab ${activeTab === 'pay' ? 'active' : ''}`}
                                    onClick={() => setActiveTab('pay')}
                                >
                                    <FaCheckCircle /> Pay & Go
                                </button>
                            </div>

                            <div className="hero-search-box">
                                {activeTab === 'search' && (
                                    <div className="search-content fade-in">
                                        <div className="search-inputs">
                                            <div className="input-group">
                                                <label>From</label>
                                                <div className="input-wrapper">
                                                    <FaMapMarkerAlt className="input-icon" />
                                                    <input
                                                        type="text"
                                                        name="from"
                                                        value={searchData.from}
                                                        onChange={handleChange}
                                                        placeholder="Colombo"
                                                    />
                                                </div>
                                            </div>
                                            <div className="input-group">
                                                <label>To</label>
                                                <div className="input-wrapper">
                                                    <FaMapMarkerAlt className="input-icon" />
                                                    <input
                                                        type="text"
                                                        name="to"
                                                        value={searchData.to}
                                                        onChange={handleChange}
                                                        placeholder="Kandy"
                                                    />
                                                </div>
                                            </div>
                                            <div className="input-group">
                                                <label>Date</label>
                                                <div className="input-wrapper">
                                                    <FaCalendarAlt className="input-icon" />
                                                    <input
                                                        type="date"
                                                        name="date"
                                                        value={searchData.date}
                                                        onChange={handleChange}
                                                    />
                                                </div>
                                            </div>
                                        </div>
                                        <button className="btn btn-primary search-btn" onClick={handleSearch}>
                                            <FaSearch className="btn-icon" /> Search Buses
                                        </button>
                                    </div>
                                )}

                                {activeTab === 'select' && (
                                    <div className="tab-content-placeholder fade-in">
                                        <div className="placeholder-icon"><FaBus /></div>
                                        <h3>Choose Your Perfect Seat</h3>
                                        <p>View real-time seat availability and select your preferred spot.</p>
                                        <button className="btn btn-outline-primary" onClick={() => setActiveTab('search')}>Start Search</button>
                                    </div>
                                )}

                                {activeTab === 'pay' && (
                                    <div className="tab-content-placeholder fade-in">
                                        <div className="placeholder-icon"><FaTicketAlt /></div>
                                        <h3>Secure Payment</h3>
                                        <p>Pay securely and get your e-ticket instantly via SMS/Email.</p>
                                        <button className="btn btn-outline-primary" onClick={() => setActiveTab('search')}>Start Search</button>
                                    </div>
                                )}
                            </div>
                        </>
                    )}
                </div>
            </div>
        </div>
    );
};

export default Hero;
