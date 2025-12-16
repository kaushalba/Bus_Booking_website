import React from 'react';
import { FaBus, FaShieldAlt, FaClock, FaHeadset, FaUsers, FaRoute } from 'react-icons/fa';
import './About.css';

const About = () => {
    return (
        <div className="about-page">
            <div className="about-hero">
                <div className="container">
                    <h1>Reshaping the Way<br /><span>Sri Lanka Travels</span></h1>
                    <p>SmartBusLK is your premier digital companion for seamless intercity bus booking. We bridge the gap between travelers and operators with technology.</p>
                </div>
            </div>

            <section className="mission-section container">
                <div className="mission-card">
                    <div className="mission-icon">
                        <FaBus />
                    </div>
                    <div className="mission-content">
                        <h2>Our Mission</h2>
                        <p>To digitize and modernize Sri Lanka's public transport sector by providing a reliable, transparent, and efficient booking platform that empowers both commuters and bus operators.</p>
                    </div>
                </div>
            </section>

            <section className="features-grid container">
                <div className="feature-card">
                    <div className="icon-box"><FaClock /></div>
                    <h3>Real-Time Booking</h3>
                    <p>Book your seat instantly from anywhere. No more waiting in long queues or uncertainty about seat availability.</p>
                </div>
                <div className="feature-card">
                    <div className="icon-box"><FaShieldAlt /></div>
                    <h3>Secure & Reliable</h3>
                    <p>Verified bus operators and secure payment gateways ensure your journey is safe from start to finish.</p>
                </div>
                <div className="feature-card">
                    <div className="icon-box"><FaHeadset /></div>
                    <h3>24/7 Support</h3>
                    <p>Our dedicated customer support team is always ready to assist you with your travel queries.</p>
                </div>
            </section>

            <section className="stats-section">
                <div className="container stats-container">
                    <div className="stat-item">
                        <FaUsers className="stat-icon" />
                        <span className="stat-number">10,000+</span>
                        <span className="stat-label">Happy Travelers</span>
                    </div>
                    <div className="stat-item">
                        <FaBus className="stat-icon" />
                        <span className="stat-number">500+</span>
                        <span className="stat-label">Partner Buses</span>
                    </div>
                    <div className="stat-item">
                        <FaRoute className="stat-icon" />
                        <span className="stat-number">50+</span>
                        <span className="stat-label">Island-wide Routes</span>
                    </div>
                </div>
            </section>

            <section className="story-section container">
                <div className="story-content">
                    <h2>Why Choose SmartBusLK?</h2>
                    <p>
                        Launched in 2024, SmartBusLK was born from a simple observation: traveling in Sri Lanka is beautiful, but booking a bus ticket shouldn't be a hassle.
                        We combined modern technology with local transport insights to create a platform that puts the traveler first.
                    </p>
                    <p>
                        Whether you are heading home for the holidays, planning a weekend getaway, or commuting for work, we ensure your seat is reserved, just for you.
                    </p>
                </div>
            </section>
        </div>
    );
};

export default About;
