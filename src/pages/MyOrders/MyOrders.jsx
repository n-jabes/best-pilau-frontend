import React, { useContext, useEffect, useState } from 'react';
import './MyOrders.css';
import { StoreContext } from './../../context/StoreContext';
import axios from 'axios';
import { assets } from './../../assets/assets';
import { FaSearch, FaTimes } from 'react-icons/fa'; // Importing icons
import { MdFilterList } from 'react-icons/md';

const MyOrders = () => {
  const { url, token } = useContext(StoreContext);
  const [data, setData] = useState([]);
  const [filteredData, setFilteredData] = useState([]); // To manage filtered orders
  const [filterInput, setFilterInput] = useState(''); // Input value for filtering
  const [selectedStatus, setSelectedStatus] = useState(''); // Track selected status
  const [showSearchInput, setShowSearchInput] = useState(false); // Toggle search input visibility

  const fetchOrders = async () => {
    const response = await axios.post(
      `${url}/api/order/userorders`,
      {},
      { headers: { token } }
    );

    setData(response.data.data);
    setFilteredData(response.data.data); // Initialize filtered data
  };

  useEffect(() => {
    if (token) {
      fetchOrders();
    }
  }, [token]);

  const handleFilterChange = (e) => {
    const value = e.target.value.toLowerCase();
    setFilterInput(value);
    applyFilters(value, selectedStatus);
  };

  const handleStatusFilter = (status) => {
    setSelectedStatus(status);
    applyFilters(filterInput, status);
  };

  const applyFilters = (textFilter, statusFilter) => {
    let filtered = data;

    if (textFilter) {
      filtered = filtered.filter(
        (order) =>
          order.items.some((item) =>
            item.name.toLowerCase().includes(textFilter)
          )
      );
    }

    if (statusFilter) {
      filtered = filtered.filter((order) => order.status === statusFilter);
    }

    setFilteredData(filtered);
  };

  const handleReset = () => {
    setFilterInput('');
    setSelectedStatus('');
    setFilteredData(data);
  };

  return (
    <div className="my-orders">
      <div className="my-orders-header">
        <h2>My Orders</h2>
        <div className="filter-controls">
          <div className="status-filter">
            <MdFilterList className="status-filter-icon" />
            <ul className="status-filter-dropdown">
              {['Food Processing', 'Out For Delivery', 'Delivered'].map(
                (status, index) => (
                  <div key={index}>
                    <li onClick={() => handleStatusFilter(status)}>
                      <p>{status}</p>
                    </li>
                    {index < 2 ? <hr /> : <></>}
                  </div>
                )
              )}
            </ul>
          </div>

          <FaSearch
            onClick={() => setShowSearchInput(!showSearchInput)}
            className="filter-icon"
          />
          {showSearchInput && (
            <input
              type="text"
              placeholder="Search orders..."
              value={filterInput}
              onChange={handleFilterChange}
              className="filter-input"
            />
          )}

          {(filterInput || selectedStatus) && (
            <FaTimes className="reset-icon" onClick={handleReset} />
          )}
        </div>
      </div>

      <div className="container">
        {filteredData.length > 0 ? (
          filteredData.map((order, index) => (
            <div key={index} className="my-orders-order">
              <img src={assets.parcel_icon} alt="" />
              <p>
                {order.items.map((item, index) => {
                  if (index === order.items.length - 1) {
                    return item.name + ' x ' + item.quantity;
                  } else {
                    return item.name + ' x ' + item.quantity + ', ';
                  }
                })}
              </p>
              <p>${order.amount}.00 </p>
              <p>Items: {order.items.length}</p>
              <p>
                <span
                  className={
                    order.status === 'Food Processing'
                      ? 'tomato-span'
                      : order.status === 'Out For Delivery'
                      ? 'orange-span'
                      : 'green-span'
                  }
                >
                  &#x25cf;
                </span>{' '}
                <b>{order.status}</b>
              </p>
              <button onClick={fetchOrders}>Track Order</button>
            </div>
          ))
        ) : (
          <div className="no-results">
            <p>No results found</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default MyOrders;
