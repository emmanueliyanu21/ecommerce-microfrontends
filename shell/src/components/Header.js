import React from 'react';
import { Link, useLocation } from 'react-router-dom';

function Header() {
  const location = useLocation();
  
  const isActive = (path) => location.pathname === path ? 'active' : '';
  
  return (
    <header className="header">
      <div className="header-container">
        <Link to="/" className="logo">
          <span className="logo-icon">🛒</span>
          <span className="logo-text">MicroMart</span>
        </Link>
        
        <nav className="nav">
          <Link to="/products" className={`nav-link ${isActive('/products')}`}>
            Products
          </Link>
          <Link to="/cart" className={`nav-link ${isActive('/cart')}`}>
            Cart
          </Link>
          <Link to="/orders" className={`nav-link ${isActive('/orders')}`}>
            Orders
          </Link>
          <Link to="/profile" className={`nav-link ${isActive('/profile')}`}>
            Profile
          </Link>
        </nav>
        
        <div className="header-actions">
          <button className="icon-button">
            <span className="cart-badge">3</span>
            🛒
          </button>
          <button className="icon-button">👤</button>
        </div>
      </div>
    </header>
  );
}

export default Header;
