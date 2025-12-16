import React, { useState } from 'react';
import { FaCreditCard, FaLock, FaCalendarAlt, FaTimes } from 'react-icons/fa';
import './PaymentModal.css';

const PaymentModal = ({ totalAmount, onClose, onPaymentComplete }) => {
    const [cardData, setCardData] = useState({
        number: '',
        name: '',
        expiry: '',
        cvc: ''
    });
    const [processing, setProcessing] = useState(false);
    const [error, setError] = useState('');

    const formatCardNumber = (value) => {
        const v = value.replace(/\s+/g, '').replace(/[^0-9]/gi, '');
        const matches = v.match(/\d{4,16}/g);
        const match = matches && matches[0] || '';
        const parts = [];
        for (let i = 0, len = match.length; i < len; i += 4) {
            parts.push(match.substring(i, i + 4));
        }
        if (parts.length) {
            return parts.join(' ');
        } else {
            return value;
        }
    };

    const handleChange = (e) => {
        const { name, value } = e.target;
        if (name === 'number') {
            setCardData({ ...cardData, [name]: formatCardNumber(value) });
        } else {
            setCardData({ ...cardData, [name]: value });
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');

        if (cardData.number.length < 16) {
            setError('Please enter a valid card number');
            return;
        }
        if (!cardData.cvc || cardData.cvc.length < 3) {
            setError('Invalid CVC');
            return;
        }

        setProcessing(true);

        // Simulate API payment delay
        setTimeout(() => {
            setProcessing(false);
            // Simulate 90% success rate
            const isSuccess = true;

            if (isSuccess) {
                onPaymentComplete({
                    method: 'card',
                    transactionId: 'TXN' + Date.now(),
                    status: 'paid'
                });
            } else {
                setError('Payment failed. Please try again.');
            }
        }, 2000);
    };

    return (
        <div className="payment-modal-overlay">
            <div className="payment-modal">
                <button className="close-btn" onClick={onClose}><FaTimes /></button>

                <div className="payment-header">
                    <h2>Secure Payment</h2>
                    <p>Complete your booking securely</p>
                </div>

                <div className="amount-display">
                    <span className="label">Total to Pay</span>
                    <span className="amount">LKR {totalAmount.toLocaleString()}</span>
                </div>

                <form onSubmit={handleSubmit} className="payment-form">
                    <div className="form-group">
                        <label>Card Number</label>
                        <div className="input-icon-wrap">
                            <FaCreditCard className="input-icon" />
                            <input
                                type="text"
                                name="number"
                                placeholder="0000 0000 0000 0000"
                                value={cardData.number}
                                onChange={handleChange}
                                maxLength="19"
                                required
                            />
                        </div>
                    </div>

                    <div className="form-group">
                        <label>Cardholder Name</label>
                        <input
                            type="text"
                            name="name"
                            placeholder="John Doe"
                            value={cardData.name}
                            onChange={handleChange}
                            required
                        />
                    </div>

                    <div className="row">
                        <div className="form-group">
                            <label>Expiry Date</label>
                            <div className="input-icon-wrap">
                                <FaCalendarAlt className="input-icon" />
                                <input
                                    type="text"
                                    name="expiry"
                                    placeholder="MM/YY"
                                    value={cardData.expiry}
                                    onChange={handleChange}
                                    maxLength="5"
                                    required
                                />
                            </div>
                        </div>
                        <div className="form-group">
                            <label>CVC</label>
                            <div className="input-icon-wrap">
                                <FaLock className="input-icon" />
                                <input
                                    type="text"
                                    name="cvc"
                                    placeholder="123"
                                    value={cardData.cvc}
                                    onChange={handleChange}
                                    maxLength="3"
                                    required
                                />
                            </div>
                        </div>
                    </div>

                    {error && <div className="payment-error">{error}</div>}

                    <button type="submit" className="pay-btn" disabled={processing}>
                        {processing ? (
                            <span className="processing-spinner"></span>
                        ) : (
                            <>Pay LKR {totalAmount.toLocaleString()}</>
                        )}
                    </button>

                    <div className="secure-badge">
                        <FaLock /> Filtered & Secured by Bank Layer
                    </div>
                </form>
            </div>
        </div>
    );
};

export default PaymentModal;
