import React, { Suspense, lazy } from 'react';
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import Header from './components/Header';
import ErrorBoundary from './components/ErrorBoundary';
import './App.css';

// Lazy load remote components
const ProductList = lazy(() => import('products/ProductList'));
const Cart = lazy(() => import('cart/Cart'));
const Checkout = lazy(() => import('checkout/Checkout'));
const Profile = lazy(() => import('profile/Profile'));
const Orders = lazy(() => import('orders/Orders'));

function App() {
  return (
    <BrowserRouter>
      <div className="app">
        <Header />
        <main className="main-content">
          <ErrorBoundary>
            <Suspense fallback={<div className="loading">Loading...</div>}>
              <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/products" element={<ProductList />} />
                <Route path="/cart" element={<Cart />} />
                <Route path="/checkout" element={<Checkout />} />
                <Route path="/profile" element={<Profile />} />
                <Route path="/orders" element={<Orders />} />
              </Routes>
            </Suspense>
          </ErrorBoundary>
        </main>
      </div>
    </BrowserRouter>
  );
}

function Home() {
  return (
    <div className="home">
      <div className="hero">
        <h1>Welcome to Micro Frontends Ecommerce</h1>
        <p>Built with Module Federation - React & Angular working together!</p>
        <div className="hero-features">
          <div className="feature">
            <h3>🛍️ Products (React)</h3>
            <p>Browse our catalog</p>
          </div>
          <div className="feature">
            <h3>🛒 Cart (Angular)</h3>
            <p>Manage your items</p>
          </div>
          <div className="feature">
            <h3>💳 Checkout (React)</h3>
            <p>Secure payment</p>
          </div>
          <div className="feature">
            <h3>👤 Profile (React)</h3>
            <p>Your account</p>
          </div>
          <div className="feature">
            <h3>📦 Orders (Angular)</h3>
            <p>Track your orders</p>
          </div>
        </div>
        <Link to="/products" className="cta-button">Start Shopping</Link>
      </div>
    </div>
  );
}

export default App;
