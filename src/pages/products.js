import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import API from '../api';

function Products() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getProducts();
  }, []);

  const getProducts = async () => {
    try {
      const response = await API.get('/products');
      setProducts(response.data);
      setLoading(false);
    } catch (error) {
      console.error('Error fetching products');
      setLoading(false);
    }
  };

  const addToCart = (product) => {
    const cart = JSON.parse(localStorage.getItem('cart') || '[]');
    const existing = cart.find(item => item._id === product._id);
    if (existing) {
      existing.quantity += 1;
    } else {
      cart.push({ ...product, quantity: 1 });
    }
    localStorage.setItem('cart', JSON.stringify(cart));
    alert('Added to cart!');
  };

  if (loading) return <div className="container">Loading...</div>;

  return (
    <div className="container">
      <h1>Our Products</h1>
      <div className="product-grid">
        {products.map(product => (
          <div key={product._id} className="product-card">
            <img 
              src={product.image || 'https://via.placeholder.com/250'} 
              alt={product.name} 
            />
            <h3>{product.name}</h3>
            <p>{product.description?.substring(0, 50)}...</p>
            <div className="price">${product.price}</div>
            <div>
              <Link to={`/product/${product._id}`} className="btn">
                View
              </Link>
              <button 
                onClick={() => addToCart(product)} 
                className="btn btn-success"
              >
                Add to Cart
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Products;