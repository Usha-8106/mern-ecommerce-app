import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import API from '../api';

function ProductDetails() {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    getProduct();
  }, [id]);

  const getProduct = async () => {
    try {
      const response = await API.get(`/products/${id}`);
      setProduct(response.data);
      setLoading(false);
    } catch (error) {
      console.error('Error fetching product');
      setLoading(false);
      navigate('/products');
    }
  };

  const addToCart = () => {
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
  if (!product) return <div className="container">Product not found</div>;

  return (
    <div className="container">
      <div style={{ display: 'flex', gap: '40px', marginTop: '30px' }}>
        <div style={{ flex: 1 }}>
          <img 
            src={product.image || 'https://via.placeholder.com/400'} 
            alt={product.name}
            style={{ width: '100%', maxWidth: '400px', borderRadius: '10px' }}
          />
        </div>
        <div style={{ flex: 1 }}>
          <h1>{product.name}</h1>
          <p style={{ fontSize: '18px', margin: '20px 0' }}>{product.description}</p>
          <div className="price" style={{ fontSize: '28px' }}>${product.price}</div>
          <p>Category: {product.category}</p>
          <p>In Stock: {product.countInStock > 0 ? '✅ Yes' : '❌ No'}</p>
          <button onClick={addToCart} className="btn" style={{ fontSize: '18px', padding: '12px 30px' }}>
            Add to Cart 🛒
          </button>
          <br />
          <button onClick={() => navigate(-1)} className="btn" style={{ marginTop: '10px' }}>
            Go Back
          </button>
        </div>
      </div>
    </div>
  );
}

export default ProductDetails;