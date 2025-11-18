import React, { useState } from 'react';
import './Cart.css';

const mockCartItems = [
  { id: 1, name: 'Wireless Headphones', price: 79.99, quantity: 1, image: '🎧' },
  { id: 2, name: 'Smart Watch', price: 199.99, quantity: 1, image: '⌚' },
  { id: 3, name: 'Bluetooth Speaker', price: 59.99, quantity: 2, image: '🔊' },
];

function Cart() {
  const [cartItems, setCartItems] = useState(mockCartItems);

  const updateQuantity = (id, delta) => {
    setCartItems(items =>
      items.map(item =>
        item.id === id
          ? { ...item, quantity: Math.max(1, item.quantity + delta) }
          : item
      )
    );
  };

  const removeItem = (id) => {
    setCartItems(items => items.filter(item => item.id !== id));
  };

  const subtotal = cartItems.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  const tax = subtotal * 0.10;
  const total = subtotal + tax;

  return (
    <div className="cart-container">
      <h1>🛒 Shopping Cart</h1>
      <p className="subtitle">
        This would be an Angular Micro Frontend
        <br />
        <span className="tech-note">(Simplified as React for demo purposes)</span>
      </p>

      {cartItems.length === 0 ? (
        <div className="empty-cart">
          <div className="empty-icon">🛒</div>
          <h2>Your cart is empty</h2>
          <p>Add some items to get started!</p>
          <a href="/products" className="shop-btn">Start Shopping</a>
        </div>
      ) : (
        <div className="cart-content">
          <div className="cart-items">
            {cartItems.map(item => (
              <div key={item.id} className="cart-item">
                <div className="item-image">{item.image}</div>
                <div className="item-details">
                  <h3>{item.name}</h3>
                  <p className="item-price">${item.price.toFixed(2)}</p>
                </div>
                <div className="item-quantity">
                  <button onClick={() => updateQuantity(item.id, -1)}>−</button>
                  <span>{item.quantity}</span>
                  <button onClick={() => updateQuantity(item.id, 1)}>+</button>
                </div>
                <div className="item-total">
                  ${(item.price * item.quantity).toFixed(2)}
                </div>
                <button className="remove-btn" onClick={() => removeItem(item.id)}>
                  🗑️
                </button>
              </div>
            ))}
          </div>

          <div className="cart-summary">
            <h2>Order Summary</h2>
            <div className="summary-line">
              <span>Subtotal</span>
              <span>${subtotal.toFixed(2)}</span>
            </div>
            <div className="summary-line">
              <span>Tax (10%)</span>
              <span>${tax.toFixed(2)}</span>
            </div>
            <div className="summary-line total">
              <span>Total</span>
              <span>${total.toFixed(2)}</span>
            </div>
            <button className="checkout-btn" onClick={() => window.location.href = '/checkout'}>
              Proceed to Checkout
            </button>
            <a href="/products" className="continue-shopping">Continue Shopping</a>
          </div>
        </div>
      )}
    </div>
  );
}

export default Cart;
