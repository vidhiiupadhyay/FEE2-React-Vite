// components/Barter.jsx
import React, { useState } from 'react';
import Navbar from './navbar';
import Footer from './Footer';
import './Style/Barter.css';

function Barter() {
  const [activeTab, setActiveTab] = useState('browse');
  const [selectedCategory, setSelectedCategory] = useState('all');

  // Sample barter items data
  const barterItems = [
    {
      id: 1,
      title: "Vintage Camera",
      description: "Like new vintage camera from 1980s. Works perfectly.",
      category: "electronics",
      image: "https://images.unsplash.com/photo-1502920917128-1aa500764cbd?w=400",
      owner: "John D.",
      location: "New York, NY",
      lookingFor: ["laptop", "guitar", "bicycle"]
    },
    {
      id: 2,
      title: "Handmade Wooden Chair",
      description: "Beautiful handmade wooden chair, perfect for reading nook.",
      category: "furniture",
      image: "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=400",
      owner: "Sarah M.",
      location: "Brooklyn, NY",
      lookingFor: ["books", "plant", "art supplies"]
    },
    {
      id: 3,
      title: "Professional Guitar",
      description: "Acoustic guitar in excellent condition. Barely used.",
      category: "instruments",
      image: "https://images.unsplash.com/photo-1564186763535-ebb21ef5277f?w=400",
      owner: "Mike R.",
      location: "Queens, NY",
      lookingFor: ["camera", "tablet", "bike"]
    },
    {
      id: 4,
      title: "Designer Handbag",
      description: "Genuine leather handbag, used but well maintained.",
      category: "fashion",
      image: "https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=400",
      owner: "Emma L.",
      location: "Manhattan, NY",
      lookingFor: ["jewelry", "watch", "shoes"]
    },
    {
      id: 5,
      title: "Complete Tool Set",
      description: "Professional tool set with 150+ pieces. Great condition.",
      category: "tools",
      image: "https://images.unsplash.com/photo-1572981779307-38f8b0456222?w=400",
      owner: "David K.",
      location: "Bronx, NY",
      lookingFor: ["gardening tools", "cookware", "electronics"]
    },
    {
      id: 6,
      title: "Antique Books Collection",
      description: "Collection of 20 antique books from early 1900s.",
      category: "books",
      image: "https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?w=400",
      owner: "Prof. Wilson",
      location: "Staten Island, NY",
      lookingFor: ["vintage items", "art", "musical instruments"]
    }
  ];

  const categories = [
    { id: 'all', name: 'All Items', icon: '📦' },
    { id: 'electronics', name: 'Electronics', icon: '📱' },
    { id: 'furniture', name: 'Furniture', icon: '🪑' },
    { id: 'instruments', name: 'Instruments', icon: '🎸' },
    { id: 'fashion', name: 'Fashion', icon: '👕' },
    { id: 'tools', name: 'Tools', icon: '🛠️' },
    { id: 'books', name: 'Books', icon: '📚' }
  ];

  const filteredItems = selectedCategory === 'all' 
    ? barterItems 
    : barterItems.filter(item => item.category === selectedCategory);

  return (
    <>
      <Navbar />
      <div className="barter-page">
        {/* Sidebar */}
        <div className="barter-sidebar">
          <div className="sidebar-header">
            <h2>🔄 Barter System</h2>
            <p>Trade items without money</p>
          </div>

          {/* Navigation Tabs */}
          <div className="barter-tabs">
            <button 
              className={`tab-button ${activeTab === 'browse' ? 'active' : ''}`}
              onClick={() => setActiveTab('browse')}
            >
              📋 Browse Items
            </button>
            <button 
              className={`tab-button ${activeTab === 'add' ? 'active' : ''}`}
              onClick={() => setActiveTab('add')}
            >
              ➕ Add Item
            </button>
            <button 
              className={`tab-button ${activeTab === 'my' ? 'active' : ''}`}
              onClick={() => setActiveTab('my')}
            >
              👤 My Items
            </button>
          </div>

          {/* Categories */}
          <div className="categories-section">
            <h3>Categories</h3>
            <div className="categories-list">
              {categories.map(category => (
                <button
                  key={category.id}
                  className={`category-button ${selectedCategory === category.id ? 'active' : ''}`}
                  onClick={() => setSelectedCategory(category.id)}
                >
                  <span className="category-icon">{category.icon}</span>
                  <span className="category-name">{category.name}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Stats */}
          <div className="barter-stats">
            <div className="stat-card">
              <div className="stat-number">{barterItems.length}</div>
              <div className="stat-label">Items Available</div>
            </div>
            <div className="stat-card">
              <div className="stat-number">24</div>
              <div className="stat-label">Successful Trades</div>
            </div>
          </div>
        </div>

        {/* Main Content */}
        <div className="barter-main">
          {activeTab === 'browse' && (
            <div className="browse-section">
              <div className="section-header">
                <h2>Available Items for Trade</h2>
                <p>Found {filteredItems.length} items in {categories.find(cat => cat.id === selectedCategory)?.name}</p>
              </div>

              <div className="items-grid">
                {filteredItems.map(item => (
                  <div key={item.id} className="item-card">
                    <div className="item-image">
                      <img src={item.image} alt={item.title} />
                      <div className="item-category">{item.category}</div>
                    </div>
                    <div className="item-content">
                      <h3>{item.title}</h3>
                      <p className="item-description">{item.description}</p>
                      
                      <div className="item-meta">
                        <div className="item-owner">
                          <span className="owner-avatar">👤</span>
                          <span>{item.owner}</span>
                        </div>
                        <div className="item-location">
                          <span className="location-icon">📍</span>
                          <span>{item.location}</span>
                        </div>
                      </div>

                      <div className="looking-for">
                        <strong>Looking for:</strong>
                        <div className="trade-tags">
                          {item.lookingFor.map((item, index) => (
                            <span key={index} className="trade-tag">{item}</span>
                          ))}
                        </div>
                      </div>

                      <div className="item-actions">
                        <button className="trade-button">🔄 Propose Trade</button>
                        <button className="message-button">💬 Message</button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'add' && (
            <div className="add-item-section">
              <div className="section-header">
                <h2>Add Item for Trade</h2>
                <p>List your item and specify what you're looking for</p>
              </div>

              <div className="add-item-form">
                <div className="form-group">
                  <label>Item Title</label>
                  <input type="text" placeholder="e.g., Vintage Camera" />
                </div>

                <div className="form-group">
                  <label>Description</label>
                  <textarea placeholder="Describe your item in detail..." rows="4"></textarea>
                </div>

                <div className="form-group">
                  <label>Category</label>
                  <select>
                    <option value="">Select a category</option>
                    {categories.filter(cat => cat.id !== 'all').map(category => (
                      <option key={category.id} value={category.id}>
                        {category.icon} {category.name}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="form-group">
                  <label>Item Image URL</label>
                  <input type="url" placeholder="https://example.com/image.jpg" />
                </div>

                <div className="form-group">
                  <label>What are you looking for?</label>
                  <div className="tags-input">
                    <input type="text" placeholder="Add items you want to trade for..." />
                    <small>Separate multiple items with commas</small>
                  </div>
                </div>

                <div className="form-group">
                  <label>Your Location</label>
                  <input type="text" placeholder="City, State" />
                </div>

                <button className="submit-button">➕ List Item for Trade</button>
              </div>
            </div>
          )}

          {activeTab === 'my' && (
            <div className="my-items-section">
              <div className="section-header">
                <h2>My Items</h2>
                <p>Manage your listed items and trade requests</p>
              </div>

              <div className="my-items-list">
                <div className="empty-state">
                  <div className="empty-icon">📦</div>
                  <h3>No Items Listed Yet</h3>
                  <p>You haven't listed any items for trade. Start by adding your first item!</p>
                  <button 
                    className="add-first-item-button"
                    onClick={() => setActiveTab('add')}
                  >
                    ➕ Add Your First Item
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
      <Footer />
    </>
  );
}

export default Barter;