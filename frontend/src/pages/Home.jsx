import React from 'react';
import { useNavigate } from 'react-router-dom';
import Hero from '../components/Hero';
import { FaBus, FaTicketAlt, FaShieldAlt, FaClock, FaStar, FaRoute, FaMobileAlt, FaSearch, FaCreditCard, FaBell, FaLocationArrow, FaBed, FaMapMarkerAlt } from 'react-icons/fa';
import CountUp from 'react-countup';
import { useInView } from 'react-intersection-observer';
import './Home.css';
import './SmartAlarm.css';
import './route-card-fix.css';

const StatItem = ({ end, label, suffix = "+" }) => {
    const { ref, inView } = useInView({
        triggerOnce: true,
        threshold: 0.5,
    });

    return (
        <div className="stat-item" ref={ref}>
            <h3>
                {inView ? <CountUp end={end} duration={2.5} suffix={suffix} /> : '0' + suffix}
            </h3>
            <p>{label}</p>
        </div>
    );
};

const Home = () => {
    const navigate = useNavigate();
    return (
        <div className="home-page">
            <Hero />

            {/* Premium Split Section: About + Stats */}
            <section className="about-stats-section">
                <div className="container about-stats-container">
                    <div className="about-content">
                        <h2 className="section-title-left">Sri Lanka's Premier <br /> Bus Booking Platform</h2>
                        <p className="section-desc">
                            SmartBusLK is revolutionizing intercity travel in Sri Lanka. We connect you directly with the island's top bus operators, offering a seamless booking experience, transparent pricing, and guaranteed seats.
                        </p>
                        <p className="section-desc">
                            Whether you're heading to the hills of Kandy, the beaches of Galle, or the business hubs of Colombo, we ensure your journey starts comfortably.
                        </p>
                        <button className="btn btn-primary btn-lg" onClick={() => navigate('/about')}>Learn More About Us</button>
                    </div>

                    <div className="stats-sidebar">
                        <div className="stats-card">
                            <StatItem end={500} label="Partner Buses" />
                            <StatItem end={50} label="Island-wide Routes" />
                            <StatItem end={10000} label="Happy Travelers" suffix="+" />
                            <StatItem end={24} label="Customer Support" suffix="/7" />
                        </div>
                    </div>
                </div>
            </section>

            {/* How It Works Section */}
            <section className="how-it-works-section">
                <div className="container">
                    <div className="section-header">
                        <h2 className="section-title">Book in 3 Easy Steps</h2>
                        <p className="section-subtitle">Your journey begins with a few simple clicks</p>
                    </div>

                    <div className="steps-grid">
                        <div className="step-card">
                            <div className="step-number">01</div>
                            <div className="step-icon"><FaSearch /></div>
                            <h3>Search</h3>
                            <p>Enter your origin, destination, and travel date to find available buses.</p>
                        </div>
                        <div className="step-card">
                            <div className="step-number">02</div>
                            <div className="step-icon"><FaBus /></div>
                            <h3>Select</h3>
                            <p>Compare prices, schedules, and amenities. Choose your preferred seat.</p>
                        </div>
                        <div className="step-card">
                            <div className="step-number">03</div>
                            <div className="step-icon"><FaCreditCard /></div>
                            <h3>Pay & Go</h3>
                            <p>Pay securely online and receive your e-ticket instantly via email/SMS.</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Smart Alarm Section */}
            <section className="smart-alarm-section">
                <div className="container alarm-container">
                    <div className="alarm-content">
                        <div className="alarm-header">
                            <span className="feature-tag">New Feature</span>
                            <h2>Never Miss Your Stop Again</h2>
                            <p className="alarm-desc">
                                Sleep peacefully during your journey. Our new intelligent GPS Alarm wakes you up exactly 2km before your drop-off point.
                            </p>
                        </div>
                        <div className="alarm-features">
                            <div className="a-feature">
                                <div className="af-icon"><FaLocationArrow /></div>
                                <div>
                                    <h4>GPS Tracking</h4>
                                    <p>Real-time location monitoring ensures accuracy.</p>
                                </div>
                            </div>
                            <div className="a-feature">
                                <div className="af-icon"><FaBed /></div>
                                <div>
                                    <h4>Sleep Safe</h4>
                                    <p>Relax without the anxiety of missing your city.</p>
                                </div>
                            </div>
                            <div className="a-feature">
                                <div className="af-icon"><FaBell /></div>
                                <div>
                                    <h4>Smart Wake-Up</h4>
                                    <p>Loud, vibration-enabled alerts on arrival.</p>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="alarm-demo">
                        <div className="demo-phone">
                            <div className="demo-screen">
                                <div className="demo-map">
                                    <div className="map-path"></div>
                                    <div className="map-bus-icon"><FaBus /></div>
                                    <div className="map-dest-icon"><FaMapMarkerAlt /></div>
                                </div>
                                <div className="demo-controls">
                                    <div className="demo-status">On the way to Kandy</div>
                                    <div className="demo-progress-bar">
                                        <div className="demo-progress"></div>
                                    </div>
                                    <button className="btn-demo-alarm">
                                        <FaBell /> Alarm Active
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Popular Routes Section */}
            <section className="routes-section">
                <div className="container">
                    <div className="section-header">
                        <h2 className="section-title">Popular Routes</h2>
                        <p className="section-subtitle">Explore the most traveled routes in Sri Lanka</p>
                    </div>

                    <div className="routes-grid">
                        <div className="route-card">
                            <div className="route-image" style={{ backgroundImage: 'url(https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?w=600&h=400&fit=crop)' }}>
                                <div className="route-overlay"></div>
                                <div className="route-price">From Rs. 1,500</div>
                            </div>
                            <div className="route-details">
                                <div className="route-info">
                                    <h4>Colombo <span className="arrow">→</span> Kandy</h4>
                                    <div className="route-meta">
                                        <span><FaClock /> 3.5 Hrs</span>
                                        <span><FaStar className="star" /> 4.8</span>
                                    </div>
                                </div>
                                <button className="btn btn-outline-primary" onClick={() => navigate('/search?from=colombo&to=kandy')}>Book Seat</button>
                            </div>
                        </div>

                        <div className="route-card">
                            <div className="route-image" style={{ backgroundImage: 'url(https://images.unsplash.com/photo-1570125909232-eb263c188f7e?w=600&h=400&fit=crop)' }}>
                                <div className="route-overlay"></div>
                                <div className="route-price">From Rs. 1,200</div>
                            </div>
                            <div className="route-details">
                                <div className="route-info">
                                    <h4>Colombo <span className="arrow">→</span> Galle</h4>
                                    <div className="route-meta">
                                        <span><FaClock /> 2 Hrs</span>
                                        <span><FaStar className="star" /> 4.9</span>
                                    </div>
                                </div>
                                <button className="btn btn-outline-primary" onClick={() => navigate('/search?from=colombo&to=galle')}>Book Seat</button>
                            </div>
                        </div>

                        <div className="route-card">
                            <div className="route-image" style={{ backgroundImage: 'url(https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?ixlib=rb-4.0.3&w=600&h=400&fit=crop)' }}>
                                <div className="route-overlay"></div>
                                <div className="route-price">From Rs. 2,500</div>
                            </div>
                            <div className="route-details">
                                <div className="route-info">
                                    <h4>Kandy <span className="arrow">→</span> Ella</h4>
                                    <div className="route-meta">
                                        <span><FaClock /> 6 Hrs</span>
                                        <span><FaStar className="star" /> 4.7</span>
                                    </div>
                                </div>
                                <button className="btn btn-outline-primary" onClick={() => navigate('/search?from=kandy&to=ella')}>Book Seat</button>
                            </div>
                        </div>


                    </div>
                </div>
            </section>

            {/* App Download Section */}
            <section className="app-section">
                <div className="container app-container">
                    <div className="app-content">
                        <h2>Travel Smart with Our Mobile App</h2>
                        <p>Get exclusive deals, track your bus in real-time, and manage bookings on the go. Download the SmartBusLK app today.</p>
                        <div className="app-buttons">
                            <button className="btn btn-dark"><FaMobileAlt /> App Store</button>
                            <button className="btn btn-dark"><FaMobileAlt /> Google Play</button>
                        </div>
                    </div>
                    <div className="app-image">
                        {/* Placeholder for app mockup */}
                        <div className="phone-mockup">
                            <div className="screen">SmartBusLK App</div>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Home;
