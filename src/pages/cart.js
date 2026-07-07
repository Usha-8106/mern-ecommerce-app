import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

function Cart() {
  const [cartItems, setCartItems] = useState([]);

  useEffect(() => {
    const cart = JSON.parse(localStorage.getItem('cart') || '[]');
    setCartItems(cart);
  }, []);

  const updateQuantity = (id, newQuantity) => {
    if (newQuantity < 1) return;
    const updated = cartItems.map(item => 
      item._id === id ? { ...item, quantity: newQuantity } : item
    );
    setCartItems(updated);
    localStorage.setItem('cart', JSON.stringify(updated));
  };

  const removeItem = (id) => {
    const updated = cartItems.filter(item => item._id !== id);
    setCartItems(updated);
    localStorage.setItem('cart', JSON.stringify(updated));
  };

  const getTotal = () => {
    return cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);
  };

  if (cartItems.length === 0) {
    return (
      <div className="container" style={{ textAlign: 'center', padding: '50px 0' }}>
        <h2>Your Cart is Empty 🛒</h2>
        <Link to="/products" className="btn">Start Shopping</Link>
      </div>
    );
  }

  return (
    <div className="container">
      <h2>Shopping Cart</h2>
      {cartItems.map(item => (
        <div key={item._id} className="cart-item">
          <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
            <img src={item.image || 'https://via.placeholder.com/50'} alt={item.name} />
            <div>
              <h4>{item.name}</h4>
              <div>${item.price}</div>
            </div>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
            <input
              type="number"
              min="1"
              value={item.quantity}
              onChange={(e) => updateQuantity(item._id, parseInt(e.target.value))}
              style={{ width: '60px', padding: '5px' }}
            />
            <button onClick={() => removeItem(item._id)} className="btn btn-danger">
              Remove
            </button>
          </div>
        </div>
      ))}
      <div className="cart-total">
        <strong>Total: ${getTotal().toFixed(2)}</strong>
        <br />
        <Link to="/checkout" className="btn btn-success" style={{ fontSize: '18px' }}>
          Proceed to Checkout
        </Link>
      </div>
    </div>
  );
}

export default Cart;