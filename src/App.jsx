import React, { useState } from 'react';
import Navbar from './components/Navbar/Navbar';
import { Route, Routes } from 'react-router-dom';
import Home from './pages/Home/Home';
import Cart from './pages/Cart/Cart';
import PlaceOrder from './pages/PlaceOrder/PlaceOrder';
import Footer from './components/Footer/Footer';
import LoginPopup from './components/LoginPopup/LoginPopup';
import Verify from './pages/verify/Verify';
import MyOrders from './pages/MyOrders/MyOrders';
import PrivateRoute from './components/PrivateRoute/PrivateRoute';

const App = () => {
  const [showLogin, setShowLogin] = useState(false);
  return (
    <>
      {showLogin && <LoginPopup setShowLogin={setShowLogin} />}
      <div className="app">
        <Navbar showLogin={showLogin} setShowLogin={setShowLogin} />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route
            path="/cart"
            element={<Cart showLogin={showLogin} setShowLogin={setShowLogin} />}
          />
          <Route
            path="/order"
            element={
              <PrivateRoute requiredRole={"client"}>
                <PlaceOrder />
              </PrivateRoute>
            }
          />

          <Route path="/verify" element={<Verify />} />
          <Route
            path="/myorders"
            element={
              <PrivateRoute requiredRole={"client"}>
                <MyOrders />
              </PrivateRoute>
            }
          />
        </Routes>
      </div>
      <Footer />
    </>
  );
};

export default App;
