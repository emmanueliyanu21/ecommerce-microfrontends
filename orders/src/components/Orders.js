import React, { useState } from 'react';
import './Orders.css';

const mockOrders = [
  {
    id: 'ORD-12345',
    date: '2024-10-25',
    status: 'Delivered',
    total: 399.97,
    items: [
      { name: 'Wireless Headphones', quantity: 1, price: 79.99, image: '🎧' },
      { name: 'Smart Watch', quantity: 1, price: 199.99, image: '⌚' },
      { name: 'Bluetooth Speaker', quantity: 2, price: 59.99, image: '🔊' },
    ]
  },
  {
    id: 'ORD-12344',
    date: '2024-10-20',
    status: 'In Transit',
    total: 149.98,
    items: [
      { name: 'Laptop Backpack', quantity: 1, price: 49.99, image: '🎒' },
      { name: 'Wireless Mouse', quantity: 1, price: 29.99, image: '🖱️' },
      { name: 'USB-C Hub', quantity: 1, price: 39.99, image: '🔌' },
      { name: 'Phone Stand', quantity: 1, price: 19.99, image: '📱' },
    ]
  },
  {
    id: 'ORD-12343',
    date: '2024-10-15',
    status: 'Processing',
    total: 89.99,
    items: [
      { name: 'Webcam HD', quantity: 1, price: 89.99, image: '📷' },
    ]
  },
];

function Orders() {
  const [filter, setFilter] = useState('all');
  const [expandedOrder, setExpandedOrder] = useState(null);

  const filteredOrders = mockOrders.filter(order => {
    if (filter === 'all') return true;
    return order.status.toLowerCase() === filter.toLowerCase();
  });

  const getStatusClass = (status) => {
    switch (status.toLowerCase()) {
      case 'delivered': return 'status-delivered';
      case 'in transit': return 'status-transit';
      case 'processing': return 'status-processing';
      default: return '';
    }
  };

  const toggleOrderDetails = (orderId) => {
    setExpandedOrder(expandedOrder === orderId ? null : orderId);
  };

  return (
    <div className="orders-container">
      <h1>📦 My Orders</h1>
      <p className="subtitle">
        This would be an Angular Micro Frontend
        <br />
        <span className="tech-note">(Simplified as React for demo purposes)</span>
      </p>

      <div className="orders-filters">
        <button 
          className={filter === 'all' ? 'active' : ''}
          onClick={() => setFilter('all')}
        >
          All Orders
        </button>
        <button 
          className={filter === 'delivered' ? 'active' : ''}
          onClick={() => setFilter('delivered')}
        >
          Delivered
        </button>
        <button 
          className={filter === 'in transit' ? 'active' : ''}
          onClick={() => setFilter('in transit')}
        >
          In Transit
        </button>
        <button 
          className={filter === 'processing' ? 'active' : ''}
          onClick={() => setFilter('processing')}
        >
          Processing
        </button>
      </div>

      <div className="orders-list">
        {filteredOrders.length === 0 ? (
          <div className="no-orders">
            <div className="empty-icon">📦</div>
            <h2>No orders found</h2>
            <p>Try adjusting your filters or start shopping!</p>
          </div>
        ) : (
          filteredOrders.map(order => (
            <div key={order.id} className="order-card">
              <div className="order-header" onClick={() => toggleOrderDetails(order.id)}>
                <div className="order-info">
                  <h3>Order {order.id}</h3>
                  <p className="order-date">{new Date(order.date).toLocaleDateString()}</p>
                </div>
                <div className="order-status-container">
                  <span className={`order-status ${getStatusClass(order.status)}`}>
                    {order.status}
                  </span>
                  <span className="order-total">${order.total.toFixed(2)}</span>
                </div>
                <button className="expand-btn">
                  {expandedOrder === order.id ? '▼' : '▶'}
                </button>
              </div>

              {expandedOrder === order.id && (
                <div className="order-details">
                  <h4>Order Items</h4>
                  <div className="order-items">
                    {order.items.map((item, index) => (
                      <div key={index} className="order-item">
                        <span className="item-image">{item.image}</span>
                        <div className="item-info">
                          <p className="item-name">{item.name}</p>
                          <p className="item-quantity">Qty: {item.quantity}</p>
                        </div>
                        <span className="item-price">${(item.price * item.quantity).toFixed(2)}</span>
                      </div>
                    ))}
                  </div>
                  <div className="order-actions">
                    <button className="btn-secondary">Track Order</button>
                    <button className="btn-secondary">View Invoice</button>
                    <button className="btn-primary">Buy Again</button>
                  </div>
                </div>
              )}
            </div>
          ))
        )}
      </div>
    </div>
  );
}

export default Orders;
