import React, { useState } from 'react';
import './Profile.css';

const mockUser = {
  name: 'John Doe',
  email: 'john.doe@example.com',
  phone: '+1 234 567 8900',
  avatar: '👤',
  memberSince: 'January 2023',
  totalOrders: 12,
  totalSpent: 1245.67
};

function Profile() {
  const [activeTab, setActiveTab] = useState('personal');
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState({
    name: mockUser.name,
    email: mockUser.email,
    phone: mockUser.phone,
    currentPassword: '',
    newPassword: '',
    confirmPassword: '',
  });

  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert('Profile updated successfully!');
    setIsEditing(false);
  };

  return (
    <div className="profile-container">
      <h1>👤 My Profile</h1>
      <p className="subtitle">Manage your account settings (React Micro Frontend)</p>

      <div className="profile-content">
        <div className="profile-sidebar">
          <div className="user-card">
            <div className="user-avatar">{mockUser.avatar}</div>
            <h2>{mockUser.name}</h2>
            <p className="user-email">{mockUser.email}</p>
            <div className="user-stats">
              <div className="stat">
                <span className="stat-value">{mockUser.totalOrders}</span>
                <span className="stat-label">Orders</span>
              </div>
              <div className="stat">
                <span className="stat-value">${mockUser.totalSpent}</span>
                <span className="stat-label">Total Spent</span>
              </div>
            </div>
            <p className="member-since">Member since {mockUser.memberSince}</p>
          </div>

          <nav className="profile-nav">
            <button
              className={activeTab === 'personal' ? 'active' : ''}
              onClick={() => setActiveTab('personal')}
            >
              📝 Personal Info
            </button>
            <button
              className={activeTab === 'security' ? 'active' : ''}
              onClick={() => setActiveTab('security')}
            >
              🔒 Security
            </button>
            <button
              className={activeTab === 'addresses' ? 'active' : ''}
              onClick={() => setActiveTab('addresses')}
            >
              📍 Addresses
            </button>
            <button
              className={activeTab === 'preferences' ? 'active' : ''}
              onClick={() => setActiveTab('preferences')}
            >
              ⚙️ Preferences
            </button>
          </nav>
        </div>

        <div className="profile-main">
          {activeTab === 'personal' && (
            <div className="tab-content">
              <div className="tab-header">
                <h2>Personal Information</h2>
                {!isEditing && (
                  <button className="edit-btn" onClick={() => setIsEditing(true)}>
                    ✏️ Edit
                  </button>
                )}
              </div>

              <form onSubmit={handleSubmit}>
                <div className="form-group">
                  <label>Full Name</label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    disabled={!isEditing}
                  />
                </div>

                <div className="form-group">
                  <label>Email Address</label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    disabled={!isEditing}
                  />
                </div>

                <div className="form-group">
                  <label>Phone Number</label>
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleInputChange}
                    disabled={!isEditing}
                  />
                </div>

                {isEditing && (
                  <div className="form-actions">
                    <button type="button" className="btn-cancel" onClick={() => setIsEditing(false)}>
                      Cancel
                    </button>
                    <button type="submit" className="btn-save">
                      Save Changes
                    </button>
                  </div>
                )}
              </form>
            </div>
          )}

          {activeTab === 'security' && (
            <div className="tab-content">
              <h2>Security Settings</h2>
              <form onSubmit={(e) => { e.preventDefault(); alert('Password updated!'); }}>
                <div className="form-group">
                  <label>Current Password</label>
                  <input type="password" name="currentPassword" />
                </div>
                <div className="form-group">
                  <label>New Password</label>
                  <input type="password" name="newPassword" />
                </div>
                <div className="form-group">
                  <label>Confirm New Password</label>
                  <input type="password" name="confirmPassword" />
                </div>
                <button type="submit" className="btn-save">
                  Update Password
                </button>
              </form>

              <div className="security-section">
                <h3>Two-Factor Authentication</h3>
                <p>Add an extra layer of security to your account</p>
                <button className="btn-secondary">Enable 2FA</button>
              </div>
            </div>
          )}

          {activeTab === 'addresses' && (
            <div className="tab-content">
              <h2>Saved Addresses</h2>
              <div className="address-list">
                <div className="address-card">
                  <div className="address-badge">Home</div>
                  <p className="address-name">John Doe</p>
                  <p>123 Main Street</p>
                  <p>Lagos, 100001</p>
                  <p>Nigeria</p>
                  <div className="address-actions">
                    <button>Edit</button>
                    <button>Delete</button>
                  </div>
                </div>
                <div className="address-card">
                  <div className="address-badge">Work</div>
                  <p className="address-name">John Doe</p>
                  <p>456 Office Plaza</p>
                  <p>Lagos, 100002</p>
                  <p>Nigeria</p>
                  <div className="address-actions">
                    <button>Edit</button>
                    <button>Delete</button>
                  </div>
                </div>
                <div className="address-card add-new">
                  <span className="add-icon">+</span>
                  <p>Add New Address</p>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'preferences' && (
            <div className="tab-content">
              <h2>Preferences</h2>
              <div className="preference-section">
                <h3>Email Notifications</h3>
                <label className="toggle-label">
                  <input type="checkbox" defaultChecked />
                  <span>Order updates</span>
                </label>
                <label className="toggle-label">
                  <input type="checkbox" defaultChecked />
                  <span>Promotional emails</span>
                </label>
                <label className="toggle-label">
                  <input type="checkbox" />
                  <span>Newsletter</span>
                </label>
              </div>

              <div className="preference-section">
                <h3>Language & Region</h3>
                <div className="form-group">
                  <label>Language</label>
                  <select>
                    <option>English</option>
                    <option>French</option>
                    <option>Spanish</option>
                  </select>
                </div>
                <div className="form-group">
                  <label>Currency</label>
                  <select>
                    <option>USD ($)</option>
                    <option>EUR (€)</option>
                    <option>NGN (₦)</option>
                  </select>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default Profile;
