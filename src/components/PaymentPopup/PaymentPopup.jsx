import React, { useState, useEffect } from 'react';
import './PaymentPopup.css';
import { assets } from '../../assets/assets';

const PaymentPopup = ({ setShowPayWithMomo, deliveryData, amount }) => {
  const [phoneNumber, setPhoneNumber] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  // Initialize phone number with deliveryData.phone
  useEffect(() => {
    if (deliveryData?.phone) {
      setPhoneNumber(deliveryData.phone);
    }
  }, [deliveryData]);

  const validatePhoneNumber = (phone) => {
    const phoneRegex = /^\+250\d{9}$/;
    return phoneRegex.test(phone);
  };

  const handlePayment = (e) => {
    e.preventDefault();
    setLoading(true); // Start loading state
    setError(''); // Clear any previous errors

    // Validate inputs
    if (!validatePhoneNumber(phoneNumber)) {
      setLoading(false); // Stop loading
      setError('Phone number must start with +250 and have 9 digits after it.');
      return;
    }

    // Simulate a 3-second delay
    setTimeout(() => {
      console.log('Payment processed after 3 seconds');
      setLoading(false); // Stop loading state
    }, 3000);
  };

  return (
    <div className="payment-popup">
      <div className="payment-popup-container">
        <div className="payment-popup-title">
          <h2>Pay with MoMo</h2>
          <img
            onClick={() => setShowPayWithMomo(false)}
            src={assets.cross_icon}
            alt="Close"
          />
        </div>
        <form onSubmit={handlePayment} className="payment-popup-form">
          <div className="form-group">
            <label htmlFor="phoneNumber">Phone Number</label>
            <input
              type="tel"
              id="phoneNumber"
              value={phoneNumber}
              onChange={(e) => setPhoneNumber(e.target.value)}
              placeholder="e.g., +250781234567"
              required
            />
          </div>
          <div className="form-group">
            <label htmlFor="amount">Amount (RWF)</label>
            <input type="number" id="amount" value={amount} readOnly />
          </div>

          <button type="submit" className="submit-button" disabled={loading}>
            {loading ? (
              <>
                <span className="payment-loader"></span> Processing...
              </>
            ) : (
              'Pay Now'
            )}
          </button>
          {error && <p className="error-message">{error}</p>}
        </form>
      </div>
    </div>
  );
};

export default PaymentPopup;
