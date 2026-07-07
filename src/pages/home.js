import React from 'react';
import { Link } from 'react-router-dom';

function Home() {
  return (
    <div className="container">
      <div style={{ textAlign: 'center', padding: '50px 0' }}>
        <h1>Welcome to Our Shop 🛍️</h1>
        <p style={{ fontSize: '18px', margin: '20px 0' }}>
          Discover amazing products at great prices!
        </p>
        <Link to="/products" className="btn" style={{ fontSize: '18px', padding: '15px 30px' }}>
          Start Shopping
        </Link>
      </div>
      
      <div style={{ marginTop: '50px' }}>
        <h2>Featured Categories</h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))', gap: '20px', marginTop: '20px' }}>
          {['Electronics', 'Clothing', 'Books', 'Home & Garden'].map(category => (
            <div key={category} style={{
              background: 'white',
              padding: '30px',
              textAlign: 'center',
              borderRadius: '10px',
              boxShadow: '0 2px 5px rgba(0,0,0,0.1)'
            }}>
              <h3>{category}</h3>
              <Link to={`/products?category=${category}`} className="btn">
                Browse
              </Link>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default Home;