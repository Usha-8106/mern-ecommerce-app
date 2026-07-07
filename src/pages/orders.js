import React, { useState, useEffect } from 'react';
import API from '../api';

function Orders() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getOrders();
  }, []);

  const getOrders = async () => {
    try {
      const response = await API.get('/orders/myorders');
      setOrders(response.data);
      setLoading(false);
    } catch (error) {
      console.error('Error fetching orders');
      setLoading(false);
    }
  };

  if (loading) return <div className="container">Loading...</div>;

  if (orders.length === 0) {
    return (
      <div className="container" style={{ textAlign: 'center', padding: '50px 0' }}>
        <h2>No Orders Yet</h2>
        <p>Start shopping to place your first order!</p>
      </div>
    );
  }

  return (
    <div className="container">
      <h2>My Orders</h2>
      {orders.map(order => (
        <div key={order._id} className="order-item">
          <div style={{ display: 'flex', justifyContent: 'space-between' }}>
            <div>
              <strong>Order ID:</strong> {order._id}
            </div>
            <div>
              <span className={`status-${order.status?.toLowerCase()}`}>
                {order.status || 'Pending'}
              </span>
            </div>
          </div>
          <div style={{ marginTop: '10px' }}>
            <strong>Total:</strong> ${order.totalPrice?.toFixed(2)}
          </div>
          <div>
            <strong>Items:</strong>
            <ul>
              {order.orderItems?.map((item, index) => (
                <li key={index}>
                  {item.name} x {item.quantity} = ${item.price * item.quantity}
                </li>
              ))}
            </ul>
          </div>
          <div style={{ marginTop: '10px', color: '#666' }}>
            Ordered: {new Date(order.createdAt).toLocaleDateString()}
          </div>
        </div>
      ))}
    </div>
  );
}

export default Orders;