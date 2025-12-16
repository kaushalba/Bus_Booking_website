import React, { useState, useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import './Auth.css';

const Register = () => {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        password: '',
        phone: '',
        role: 'passenger' // Default role
    });

    const { register, error } = useContext(AuthContext);
    const navigate = useNavigate();

    const { name, email, password, phone, role } = formData;

    const onChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

    const onSubmit = async (e) => {
        e.preventDefault();
        const res = await register(formData);
        if (res.success) {
            navigate('/');
        }
    };

    return (
        <div className="auth-container">
            <div className="auth-card">
                <div className="auth-left">
                    <h2 className="auth-title">Create Account</h2>
                    <p className="auth-subtitle">Join SmartBusLK today</p>

                    {error && <div className="auth-error">⚠️ {error}</div>}

                    <form onSubmit={onSubmit} className="auth-form">
                        <div className="form-group">
                            <label>Full Name</label>
                            <input
                                type="text"
                                name="name"
                                value={name}
                                onChange={onChange}
                                required
                                placeholder="John Doe"
                            />
                        </div>

                        <div className="form-group">
                            <label>Email Address</label>
                            <input
                                type="email"
                                name="email"
                                value={email}
                                onChange={onChange}
                                required
                                placeholder="john@example.com"
                            />
                        </div>

                        <div className="form-group">
                            <label>Phone Number</label>
                            <input
                                type="text"
                                name="phone"
                                value={phone}
                                onChange={onChange}
                                required
                                placeholder="+94 77 123 4567"
                            />
                        </div>

                        <div className="form-group">
                            <label>Password</label>
                            <input
                                type="password"
                                name="password"
                                value={password}
                                onChange={onChange}
                                required
                                placeholder="Create a password"
                                minLength="6"
                            />
                        </div>

                        <div className="form-group">
                            <label>I am a:</label>
                            <div className="role-selector">
                                <label className={`role-option ${role === 'passenger' ? 'active' : ''}`}>
                                    <input
                                        type="radio"
                                        name="role"
                                        value="passenger"
                                        checked={role === 'passenger'}
                                        onChange={onChange}
                                    />
                                    Passenger
                                </label>
                                <label className={`role-option ${role === 'bus_owner' ? 'active' : ''}`}>
                                    <input
                                        type="radio"
                                        name="role"
                                        value="bus_owner"
                                        checked={role === 'bus_owner'}
                                        onChange={onChange}
                                    />
                                    Bus Owner
                                </label>
                            </div>
                        </div>

                        <button type="submit" className="btn btn-primary btn-block">Register</button>
                    </form>

                    <p className="auth-footer">
                        Already have an account? <Link to="/login">Login</Link>
                    </p>
                </div>

                <div className="auth-right">
                    <div className="auth-right-content">
                        <h2>Join the Journey</h2>
                        <p>Connect with thousands of travelers and bus operators across Sri Lanka.</p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Register;
