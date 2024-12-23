import React, { useContext, useEffect, useState } from 'react';
import './PlaceOrder.css';
import { StoreContext } from '../../context/StoreContext';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import PaymentPopup from '../../components/PaymentPopup/PaymentPopup';
import { assets } from '../../assets/assets';

const PlaceOrder = () => {
  const { getTotalCartAmount, token, food_list, cartItems, url } =
    useContext(StoreContext);
  const [data, setData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    street: '',
    district: '',
    province: 'Kigali City',
    zipcode: '00000',
    country: 'Rwanda',
    phone: '',
  });
  const [showPaymentOptions, setShowPaymentOptions] = useState(false);
  const [showPayWithMomo, setShowPayWithMomo] = useState(false);
  const [error, setError] = useState('');

  const onChangeHandler = (e) => {
    const { name, value } = e.target;

    // Update the state with the current input value
    setData((prev) => ({ ...prev, [name]: value }));

    // Validate the input for the phone number format
    const phoneRegex = /^\+250\d{9}$/;
    if (name==='phone' && !phoneRegex.test(value)) {
      setError('Phone number must start with +250 and have 9 digits after it.');
    } else {
      setError('');
    }
  };

  const placeOrder = async (event) => {
    event.preventDefault();

    let orderItems = [];
    food_list.map((item) => {
      if (cartItems[item._id] > 0) {
        let itemInfo = item;
        itemInfo['quantity'] = cartItems[item._id];
        orderItems.push(itemInfo);
      }
    });

    let orderData = {
      address: data,
      items: orderItems,
      amount: getTotalCartAmount() + 0,
    };

    //this redirects the user to the stripe payment page. We will implement our payment method.
    let response = await axios.post(`${url}/api/order/place`, orderData, {
      headers: { token },
    });
    if (response.data.success) {
      const { session_url } = response.data;
      window.location.replace(session_url);
    } else {
      alert('Error placing order');
    }
  };

  const handleProceedTopayment = (event) => {
    event.preventDefault();
    setShowPaymentOptions(!showPaymentOptions);
  };

  const handlePayWithCard = (event) => {
    placeOrder(event);
  };

  const navigate = useNavigate();

  useEffect(() => {
    if (!token) {
      navigate('/cart');
    }
  }, [token]);

  return (
    <>
      {showPayWithMomo && (
        <PaymentPopup deliveryData={data} amount={getTotalCartAmount()} setShowPayWithMomo={setShowPayWithMomo} />
      )}
      <form className="place-order" onSubmit={handleProceedTopayment}>
        <div className="place-order-left">
          <p className="title">Delivery Information</p>
          <div className="multi-fields">
            <input
              name="firstName"
              onChange={onChangeHandler}
              value={data.firstName}
              type="text"
              placeholder="First name"
              required
            />
            <input
              name="lastName"
              onChange={onChangeHandler}
              value={data.lastName}
              type="text"
              placeholder="Last name"
              required
            />
          </div>
          <input
            name="email"
            onChange={onChangeHandler}
            value={data.email}
            type="email"
            placeholder="Email address"
            required
          />
          <input
            name="street"
            onChange={onChangeHandler}
            value={data.street}
            type="text"
            placeholder="Street"
            required
          />
          <div className="multi-fields">
            <input
              name="district"
              onChange={onChangeHandler}
              value={data.district}
              type="text"
              placeholder="District"
              
            />
            <input
              name="province"
              onChange={onChangeHandler}
              value={data.province}
              type="text"
              placeholder="Province"
              readOnly
            />
          </div>
          <div className="multi-fields">
            <input
              name="zipcode"
              onChange={onChangeHandler}
              value={data.zipcode}
              type="text"
              placeholder="Zip code"
              readOnly
            />
            <input
              name="country"
              onChange={onChangeHandler}
              value={data.country}
              type="text"
              placeholder="Country"
              readOnly
            />
          </div>
          <div>
            <input
              name="phone"
              onChange={onChangeHandler}
              value={data.phone}
              type="text"
              placeholder="Phone (+250)"
              required
            />
            {error && (
              <p style={{ color: 'red', fontSize: '0.875rem' }}>{error}</p>
            )}
          </div>
        </div>

        <div className="place-order-right">
          <div className="cart-total">
            <h2>Cart Totals</h2>
            <div>
              <div className="cart-total-details">
                <p>Subtotal</p>
                <p>${getTotalCartAmount()}</p>
              </div>
              <div className="cart-total-details">
                <p>Delivery Fee</p>
                <p>${getTotalCartAmount() === 0 ? 0 : 0}</p>
              </div>
              <hr />
              <div className="cart-total-details">
                <b>Total</b>
                <b>
                  ${getTotalCartAmount() === 0 ? 0 : getTotalCartAmount() + 0}
                </b>
              </div>
            </div>
            <button type="submit">PROCEED TO PAYMENT</button>
          </div>
          {showPaymentOptions && (
            <div className="payment-options">
              <img
                onClick={() => setShowPayWithMomo(!showPayWithMomo)}
                src={assets.momo_icon}
                alt=""
                className="momo"
              />
              <button onClick={(e) => handlePayWithCard(e)}>
                <img src={assets.card_icon} alt="" className="card" />
              </button>
            </div>
          )}
        </div>
      </form>
    </>
  );
};

export default PlaceOrder;
