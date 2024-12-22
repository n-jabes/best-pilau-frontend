import React, { useContext } from 'react';
import './AdminNavbar.css';
import { assets } from '../../assets/assets';
import { useNavigate } from 'react-router-dom';
import { StoreContext } from '../../context/StoreContext';

const AdminNavbar = () => {
  const navigate = useNavigate();
  const { token, setToken } = useContext(StoreContext);

  const logout = () => {
    localStorage.removeItem('token');
    setToken('');
    navigate('/');
  };
  return (
    <div className="admin-navbar">
      <img className="logo" src={assets.admin_logo} alt="" />
      <img className="profile" src={assets.profile_icon} alt="" />
      <div className="navbar-profile">
            <img src={assets.profile_icon} alt="" />
            <ul className="navbar-profile-dropdown">
              <li onClick={()=>navigate('/myorders')}>
                <img src={assets.bag_icon} alt="" />
                <p>Orders</p>
              </li>
              <hr />
              <li onClick={logout}>
                <img src={assets.logout_icon} alt="" />
                <p>Logout</p>
              </li>
            </ul>
          </div>
    </div>
  );
};

export default AdminNavbar;
