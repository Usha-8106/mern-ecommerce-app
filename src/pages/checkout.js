import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import API from '../api';

function Checkout() {
  const [shippingAddress, setShippingAddress] = useState({
    address: '',
    city: '',
    state: '',
    zipCode: '',
    country: ''
  });
  const [paymentMethod, setPaymentMethod] = useState('PayPal');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    const cart = JSON.parse(localStorage.getItem('cart') || '[]');
    const orderItems = cart.map(item => ({
      name: item.name,
      quantity: item.quantity,
      image: item.image,
      price: item.price,
      product: item._id
    }));

    const itemsPrice = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
    const taxPrice = itemsPrice * 0.1;
    const shippingPrice = itemsPrice > 100 ? 0 : 10;
    const totalPrice = itemsPrice + taxPrice + shippingPrice;

    try {
      const response = await API.post('/orders', {
        orderItems,
        shippingAddress,
        paymentMethod,
        itemsPrice,
        taxPrice,
        shippingPrice,
        totalPrice
      });

      localStorage.removeItem('cart');
      alert('Order placed successfully! 🎉');
      navigate('/orders');
    } catch (error) {
      alert('Error placing order');
      setLoading(false);
    }
  };

  return (
    <div className="container">
      <div style={{ maxWidth: '600px', margin: '0 auto' }}>
        <h2>Checkout</h2>
        <form onSubmit={handleSubmit}>
          <h3>Shipping Address</h3>
          <div className="form-group">
            <label>Address</label>
            <input
              type="text"
              required
              value={shippingAddress.address}
              onChange={(e) => setShippingAddress({...shippingAddress, address: e.target.value})}
            />
          </div>
          <div className="form-group">
            <label>City</label>
            <input
              type="text"
              required
              value={shippingAddress.city}
              onChange={(e) => setShippingAddress({...shippingAddress, city: e.target.value})}
            />
          </div>
          <div className="form-group">
            <label>State</label>
            <input
              type="text"
              required
              value={shippingAddress.state}
              onChange={(e) => setShippingAddress({...shippingAddress, state: e.target.value})}
            />
          </div>
          <div className="form-group">
            <label>Zip Code</label>
            <input
              type="text"
              required
              value={shippingAddress.zipCode}
              onChange={(e) => setShippingAddress({...shippingAddress, zipCode: e.target.value})}
            />
          </div>
          <div className="form-group">
            <label>Country</label>
            <input
              type="text"
              required
              value={shippingAddress.country}
              onChange={(e) => setShippingAddress({...shippingAddress, country: e.target.value})}
            />
          </div>

          <h3>Payment Method</h3>
          <div className="form-group">
            <select
              value={paymentMethod}
              onChange={(e) => setPaymentMethod(e.target.value)}
            >
              <option value="PayPal">PayPal</option>
              <option value="Credit Card">Credit Card</option>
              <option value="Debit Card">Debit Card</option>
            </select>
          </div>

          <button type="submit" className="btn btn-success" disabled={loading} style={{ width: '100%' }}>
            {loading ? 'Placing Order...' : 'Place Order'}
          </button>
        </form>
      </div>
    </div>
  );
}

export default Checkout;