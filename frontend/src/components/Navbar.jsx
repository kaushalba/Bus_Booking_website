import React, { useState, useContext } from 'react';
import { Link } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import './Navbar.css';

const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false);
    const { user, logout } = useContext(AuthContext);

    const handleHomeClick = () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
        setIsOpen(false);
    };

    return (
        <nav className="navbar">
            <div className="container navbar-container">
                <Link to="/" className="logo" onClick={handleHomeClick}>
                    Smart<span className="logo-highlight">BusLK</span>
                </Link>

                <div className={`nav-links ${isOpen ? 'active' : ''}`}>
                    <Link to="/" className="nav-link" onClick={handleHomeClick}>Home</Link>
                    <Link to="/routes" className="nav-link">Routes</Link>
                    <Link to="/about" className="nav-link">About</Link>

                    {user ? (
                        <>
                            <span className="nav-user">Hi, {user.name}</span>
                            {(user.role === 'bus_owner') && (
                                <Link to="/dashboard" className="nav-link">Dashboard</Link>
                            )}
                            {(user.role === 'admin') && (
                                <Link to="/admin" className="nav-link">Admin</Link>
                            )}
                            <button onClick={logout} className="btn btn-outline btn-sm">Logout</button>
                        </>
                    ) : (
                        <div className="nav-buttons">
                            <Link to="/login" className="btn btn-login">Login</Link>
                            <Link to="/register" className="btn btn-register">Register</Link>
                        </div>
                    )}
                </div>

                <div className="hamburger" onClick={() => setIsOpen(!isOpen)}>
                    <span className="bar"></span>
                    <span className="bar"></span>
                    <span className="bar"></span>
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
