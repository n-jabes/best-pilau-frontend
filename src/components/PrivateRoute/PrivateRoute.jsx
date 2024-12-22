import React from 'react';
import { useContext } from 'react';
import { StoreContext } from '../../context/StoreContext';
import { Navigate } from 'react-router-dom';

const PrivateRoute = ({ children, requiredRole }) => {
  const { token, userRole } = useContext(StoreContext);

  // Check if the user is logged in
  if (!token) {
    return <Navigate to="/" />;
  }

  // Check if the user has the required role (if specified)
  if (requiredRole && userRole !== requiredRole) {
    console.log('Wrong role: ', userRole);
    return <Navigate to="/" />;
  }

  return children;
};

export default PrivateRoute;
