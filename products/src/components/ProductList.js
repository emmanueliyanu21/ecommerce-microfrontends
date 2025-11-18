import React, { useState } from 'react';
import './ProductList.css';

const mockProducts = [
  {
    id: 1,
    name: 'Wireless Headphones',
    price: 79.99,
    image: '🎧',
    description: 'Premium noise-cancelling headphones',
    stock: 15
  },
  {
    id: 2,
    name: 'Smart Watch',
    price: 199.99,
    image: '⌚',
    description: 'Fitness tracking and notifications',
    stock: 8
  },
  {
    id: 3,
    name: 'Laptop Backpack',
    price: 49.99,
    image: '🎒',
    description: 'Waterproof with USB charging port',
    stock: 23
  },
  {
    id: 4,
    name: 'Bluetooth Speaker',
    price: 59.99,
    image: '🔊',
    description: 'Portable with 12-hour battery',
    stock: 12
  },
  {
    id: 5,
    name: 'Wireless Mouse',
    price: 29.99,
    image: '🖱️',
    description: 'Ergonomic design, 6 months battery',
    stock: 30
  },
  {
    id: 6,
    name: 'USB-C Hub',
    price: 39.99,
    image: '🔌',
    description: '7-in-1 multiport adapter',
    stock: 18
  },
  {
    id: 7,
    name: 'Phone Stand',
    price: 19.99,
    image: '📱',
    description: 'Adjustable aluminum stand',
    stock: 45
  },
  {
    id: 8,
    name: 'Webcam HD',
    price: 89.99,
    image: '📷',
    description: '1080p with auto-focus',
    stock: 6
  }
];

function ProductList() {
  const [cart, setCart] = useState([]);
  const [filter, setFilter] = useState('all');
  const [sortBy, setSortBy] = useState('name');

  const addToCart = (product) => {
    setCart([...cart, product]);
    // In a real app, this would dispatch to a global state or event bus
    console.log('Added to cart:', product);
    alert(`${product.name} added to cart!`);
  };

  const filteredProducts = mockProducts.filter(product => {
    if (filter === 'low-stock') return product.stock < 10;
    if (filter === 'in-stock') return product.stock >= 10;
    return true;
  });

  const sortedProducts = [...filteredProducts].sort((a, b) => {
    if (sortBy === 'price-low') return a.price - b.price;
    if (sortBy === 'price-high') return b.price - a.price;
    return a.name.localeCompare(b.name);
  });

  return (
    <div className="products-container">
      <div className="products-header">
        <h1>🛍️ Product Catalog</h1>
        <p className="subtitle">Browse our amazing collection (React Micro Frontend)</p>
      </div>

      <div className="products-controls">
        <div className="filter-group">
          <label>Filter:</label>
          <select value={filter} onChange={(e) => setFilter(e.target.value)}>
            <option value="all">All Products</option>
            <option value="in-stock">In Stock</option>
            <option value="low-stock">Low Stock</option>
          </select>
        </div>

        <div className="filter-group">
          <label>Sort by:</label>
          <select value={sortBy} onChange={(e) => setSortBy(e.target.value)}>
            <option value="name">Name</option>
            <option value="price-low">Price: Low to High</option>
            <option value="price-high">Price: High to Low</option>
          </select>
        </div>
      </div>

      <div className="products-grid">
        {sortedProducts.map(product => (
          <div key={product.id} className="product-card">
            <div className="product-image">{product.image}</div>
            <h3 className="product-name">{product.name}</h3>
            <p className="product-description">{product.description}</p>
            <div className="product-footer">
              <div className="product-info">
                <span className="product-price">${product.price}</span>
                <span className={`product-stock ${product.stock < 10 ? 'low' : ''}`}>
                  {product.stock} in stock
                </span>
              </div>
              <button 
                className="add-to-cart-btn"
                onClick={() => addToCart(product)}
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

export default ProductList;
