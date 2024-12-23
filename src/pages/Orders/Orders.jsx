import React, { useContext, useEffect, useState } from 'react';
import './Orders.css';
import { toast } from 'react-toastify';
import axios from 'axios';
import { assets } from '../../assets/assets';
import { StoreContext } from '../../context/StoreContext';
import { FaSearch, FaTimes } from 'react-icons/fa'; // Importing icons
import { MdFilterList } from 'react-icons/md';

const Orders = ({ url }) => {
  const [orders, setOrders] = useState([]);
  const [filteredOrders, setFilteredOrders] = useState([]); // To manage filtered orders
  const { token } = useContext(StoreContext);
  const [loadingOrderId, setLoadingOrderId] = useState(null);
  const [filterInput, setFilterInput] = useState(''); // Input value for filtering
  const [selectedStatus, setSelectedStatus] = useState(''); // Track selected status
  const [showSearchInput, setShowSearchInput] = useState(false); // Toggle search input visibility

  const fetchAllOrders = async () => {
    const response = await axios.get(url + '/api/order/list', {
      headers: { token },
    });
    if (response.data.success) {
      setOrders(response.data.data);
      setFilteredOrders(response.data.data); // Initialize filteredOrders
    } else {
      toast.error('Error fetching orders!');
    }
  };

  useEffect(() => {
    fetchAllOrders();
  }, []);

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
    let filtered = orders;

    if (textFilter) {
      filtered = filtered.filter(
        (order) =>
          order.address.firstName.toLowerCase().includes(textFilter) ||
          order.address.lastName.toLowerCase().includes(textFilter) ||
          order.address.phone.toLowerCase().includes(textFilter) ||
          order.items.some((item) =>
            item.name.toLowerCase().includes(textFilter)
          )
      );
    }

    if (statusFilter) {
      filtered = filtered.filter((order) => order.status === statusFilter);
    }

    setFilteredOrders(filtered);
  };

  const handleReset = () => {
    setFilterInput('');
    setSelectedStatus('');
    setFilteredOrders(orders);
  };

  const statusHandler = async (event, orderId) => {
    setLoadingOrderId(orderId);
    const response = await axios.post(
      `${url}/api/order/status`,
      {
        orderId,
        status: event.target.value,
      },
      { headers: { token } }
    );

    if (response.data.success) {
      await fetchAllOrders();
    }
    setLoadingOrderId(null);
  };

  return (
    <div className="orders">
      <div className="orders-header">
        <div className="filter-section-inline">
          <h3>Order Page</h3>
          <div className="filter-controls">
            <div className="status-filter">
              <MdFilterList className="status-filter-icon" />
              <ul className="status-filter-dropdown">
                {['Food Processing', 'Out For Delivery', 'Delivered'].map(
                  (status, index) => (
                    <div key={index}>
                      <li
                        
                        onClick={() => handleStatusFilter(status)}
                      >
                        <p>{status}</p>
                      </li>
                      {index < 2 ? <hr/> : <></>}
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
      </div>
      <div className="order-list">
        {filteredOrders.length > 0 ? (
          filteredOrders.map((order, index) => (
            <div key={index} className="order-item">
              <img src={assets.parcel_icon} alt="" />
              <div>
                <p className="order-item-food">
                  {order.items.map((item, index) => {
                    if (index === order.items.length - 1) {
                      return item.name + ' x ' + item.quantity;
                    } else {
                      return item.name + ' x ' + item.quantity + ', ';
                    }
                  })}
                </p>
                <p className="order-item-name">
                  {order.address.firstName + ' ' + order.address.lastName}
                </p>
                <div className="order-item-address">
                  <p>{order.address.street + ', '}</p>
                  <p>
                    {order.address?.city +
                      ', ' +
                      order.address?.state +
                      ', ' +
                      order.address?.country +
                      ', ' +
                      order.address?.zipcode}
                  </p>
                </div>
                <p className="order-item-phone">{order.address?.phone}</p>
              </div>
              <p>Items: {order.items.length}</p>
              <p>RWF {order.amount}</p>
              {loadingOrderId === order._id ? (
                <div className="loader" />
              ) : (
                <select
                  onChange={(e) => statusHandler(e, order._id)}
                  value={order.status}
                  className={
                    order.status === 'Food Processing'
                      ? 'tomato-select'
                      : order.status === 'Out For Delivery'
                      ? 'orange-select'
                      : 'green-select'
                  }
                >
                  <option value="Food Processing">Food Processing</option>
                  <option value="Out For Delivery">Out For Delivery</option>
                  <option value="Delivered">Delivered</option>
                </select>
              )}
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

export default Orders;
