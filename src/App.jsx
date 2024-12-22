import React, { useContext, useState } from 'react';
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
import { StoreContext } from './context/StoreContext';
import Add from './pages/Add/Add';
import List from './pages/List/List';
import Orders from './pages/Orders/Orders';
import { ToastContainer } from 'react-toastify';
import Sidebar from './components/Sidebar/Sidebar';
import AdminNavbar from './components/AdminNavbar/AdminNavbar';
import Dashboard from './pages/Dashboard/Dashboard';

const App = () => {
  const url = 'https://best-pilau-backend.onrender.com'; // Backend URL for admin routes
  const { userRole } = useContext(StoreContext); // Determine user role
  const [showLogin, setShowLogin] = useState(false);

  return (
    <>
      {showLogin && <LoginPopup setShowLogin={setShowLogin} />}
      <>
        {userRole === 'admin' ? (
          <>
            <ToastContainer />
            <AdminNavbar />
            <hr />
            <div className="app-content">
              <Sidebar />
              <Routes>
                <Route path="/dashboard" element={<Dashboard url={url} />} />
                <Route path="/add" element={<Add url={url} />} />
                <Route path="/list" element={<List url={url} />} />
                <Route path="/orders" element={<Orders url={url} />} />
              </Routes>
            </div>
          </>
        ) : (
          <>
            <div className="app">
              <Navbar showLogin={showLogin} setShowLogin={setShowLogin} />

              <Routes>
                <Route path="/" element={<Home />} />
                <Route
                  path="/cart"
                  element={
                    <Cart showLogin={showLogin} setShowLogin={setShowLogin} />
                  }
                />
                <Route
                  path="/order"
                  element={
                    <PrivateRoute requiredRole="client">
                      <PlaceOrder />
                    </PrivateRoute>
                  }
                />
                <Route path="/verify" element={<Verify />} />
                <Route
                  path="/myorders"
                  element={
                    <PrivateRoute requiredRole="client">
                      <MyOrders />
                    </PrivateRoute>
                  }
                />
              </Routes>
            </div>
            <Footer />
          </>
        )}
      </>
    </>
  );
};

export default App;
