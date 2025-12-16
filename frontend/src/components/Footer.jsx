import React from 'react';
import './Footer.css';

const Footer = () => {
    return (
        <footer className="footer">
            <div className="container footer-container">
                <div className="footer-col">
                    <h3 className="footer-logo">Smart<span className="highlight">BusLK</span></h3>
                    <p className="footer-desc">
                        The most reliable online bus seat booking platform in Sri Lanka.
                        Travel with comfort and ease.
                    </p>
                </div>

                <div className="footer-col">
                    <h4>Quick Links</h4>
                    <ul>
                        <li><a href="/">Home</a></li>
                        <li><a href="/routes">Routes</a></li>
                        <li><a href="/about">About Us</a></li>
                        <li><a href="/contact">Contact</a></li>
                    </ul>
                </div>

                <div className="footer-col">
                    <h4>Contact Info</h4>
                    <ul>
                        <li>Email: support@smartbuslk.com</li>
                        <li>Phone: +94 77 123 4567</li>
                        <li>Address: Colombo, Sri Lanka</li>
                    </ul>
                </div>
            </div>
            <div className="footer-bottom">
                <p>&copy; 2025 SmartBusLK. All rights reserved.</p>
            </div>
        </footer>
    );
};

export default Footer;
