import React from 'react';
import './PaymentPopup.css';
import { assets } from '../../assets/assets';

const PaymentPopup = ({ setShowPayWithMomo }) => {
  return (
    <div className="payment-popup">
      <div className="payment-popup-container">
        <div className="payment-popup-title">
          <h2>Pay with momo</h2>
          <img
            onClick={() => setShowPayWithMomo(false)}
            src={assets.cross_icon}
            alt=""
          />
        </div>
      </div>
    </div>
  );
};

export default PaymentPopup;
