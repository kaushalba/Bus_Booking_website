import React, { useState, useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import './Auth.css';

const Login = () => {
    const [formData, setFormData] = useState({
        email: '',
        password: ''
    });
    const { login, error } = useContext(AuthContext);
    const navigate = useNavigate();

    const { email, password } = formData;

    const onChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

    const onSubmit = async (e) => {
        e.preventDefault();
        const res = await login(formData);
        if (res.success) {
            navigate('/');
        }
    };

    return (
        <div className="auth-container">
            <div className="auth-card">
                <div className="auth-left">
                    <h2 className="auth-title">Welcome Back</h2>
                    <p className="auth-subtitle">Login to your SmartBusLK account</p>

                    {error && <div className="auth-error">⚠️ {error}</div>}

                    <form onSubmit={onSubmit} className="auth-form">
                        <div className="form-group">
                            <label>Email Address</label>
                            <input
                                type="email"
                                name="email"
                                value={email}
                                onChange={onChange}
                                required
                                placeholder="Enter your email"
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
                                placeholder="Enter your password"
                            />
                        </div>

                        <button type="submit" className="btn btn-primary btn-block">Login</button>
                    </form>

                    <p className="auth-footer">
                        Don't have an account? <Link to="/register">Register</Link>
                    </p>
                </div>

                <div className="auth-right">
                    <div className="auth-right-content">
                        <h2>Welcome Back</h2>
                        <p>Manage your bookings and travel plans with ease.</p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Login;
