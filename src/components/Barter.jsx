// components/Barter.jsx
import React, { useState, useEffect } from 'react';
import Navbar from './navbar';
import Footer from './Footer';
import './Style/Barter.css';

function Barter() {
  const [activeTab, setActiveTab] = useState('browse');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [urgencyFilter, setUrgencyFilter] = useState('all');
  const [userLocation, setUserLocation] = useState('Disaster Area');
  const [searchTerm, setSearchTerm] = useState('');

  // Simulate user location detection
  useEffect(() => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          setUserLocation(`Lat: ${position.coords.latitude.toFixed(4)}, Lng: ${position.coords.longitude.toFixed(4)}`);
        },
        () => {
          setUserLocation('Disaster Area - Location Unknown');
        }
      );
    }
  }, []);

  // Disaster relief specific items
  const barterItems = [
    {
      id: 1,
      title: "Bottled Water (24-pack)",
      description: "Sealed bottled water, unopened. Essential for hydration.",
      category: "food-water",
      urgency: "critical",
      image: "https://images.unsplash.com/photo-1548839140-29a749e1cf4d?w=400",
      owner: "Survivor A",
      location: "Zone 1 - Shelter A",
      distance: "0.5km",
      availableUntil: "2 hours",
      lookingFor: ["medical supplies", "baby formula", "batteries"],
      contact: "Signal available",
      verified: true
    },
    {
      id: 2,
      title: "First Aid Kit - Complete",
      description: "Full first aid kit with bandages, antiseptics, pain relievers.",
      category: "medical",
      urgency: "critical",
      image: "https://images.unsplash.com/photo-1559757148-5c350d0d3c56?w=400",
      owner: "Medical Volunteer",
      location: "Medical Tent B",
      distance: "1.2km",
      availableUntil: "6 hours",
      lookingFor: ["antibiotics", "insulin", "water purification"],
      contact: "Radio channel 5",
      verified: true
    },
    {
      id: 3,
      title: "Portable Generator",
      description: "Gas-powered generator, half tank left. Powers medical equipment.",
      category: "tools-power",
      urgency: "high",
      image: "https://images.unsplash.com/photo-1621905252507-b35492cc74b4?w=400",
      owner: "Rescue Team C",
      location: "Command Center",
      distance: "2.1km",
      availableUntil: "24 hours",
      lookingFor: ["fuel", "medical equipment", "communication devices"],
      contact: "Command frequency",
      verified: true
    },
    {
      id: 4,
      title: "Baby Formula & Diapers",
      description: "Enough for 1 week. Unopened, sterile packaging.",
      category: "family",
      urgency: "critical",
      image: "https://images.unsplash.com/photo-1584839404047-5f65d5c45ad1?w=400",
      owner: "Family Shelter",
      location: "Family Zone",
      distance: "0.8km",
      availableUntil: "12 hours",
      lookingFor: ["pediatric medicine", "clean water", "blankets"],
      contact: "Ask at shelter desk",
      verified: false
    },
    {
      id: 5,
      title: "Emergency Blankets (10-pack)",
      description: "Thermal emergency blankets, never opened.",
      category: "shelter",
      urgency: "high",
      image: "https://images.unsplash.com/photo-1558618047-3c8c76ca7d13?w=400",
      owner: "Relief Worker",
      location: "Distribution Center",
      distance: "1.5km",
      availableUntil: "8 hours",
      lookingFor: ["water", "food", "first aid supplies"],
      contact: "Distribution queue",
      verified: true
    },
    {
      id: 6,
      title: "Canned Food Supply",
      description: "Mixed canned goods - vegetables, fruits, meats. 2-week supply.",
      category: "food-water",
      urgency: "high",
      image: "https://images.unsplash.com/photo-1542838132-92c53300491e?w=400",
      owner: "Community Kitchen",
      location: "Main Shelter",
      distance: "0.3km",
      availableUntil: "48 hours",
      lookingFor: ["cooking fuel", "water containers", "vitamins"],
      contact: "Kitchen area",
      verified: true
    },
    {
      id: 7,
      title: "Medical Consultation",
      description: "Emergency medical consultation and basic treatment.",
      category: "services",
      urgency: "critical",
      image: "https://images.unsplash.com/photo-1532938911079-1b06ac7ceec7?w=400",
      owner: "Dr. Chen - Volunteer",
      location: "Medical Tent A",
      distance: "0.7km",
      availableUntil: "4 hours",
      lookingFor: ["medical supplies", "transportation assistance", "communication"],
      contact: "Urgent cases only",
      verified: true
    },
    {
      id: 8,
      title: "Water Purification Tablets",
      description: "100 tablets - makes 500L safe drinking water.",
      category: "food-water",
      urgency: "critical",
      image: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=400",
      owner: "Relief Organization",
      location: "Aid Station 2",
      distance: "1.8km",
      availableUntil: "24 hours",
      lookingFor: ["containers", "medical supplies", "batteries"],
      contact: "Aid station counter",
      verified: true
    }
  ];

  const categories = [
    { id: 'all', name: 'All Items', icon: '🆘', color: '#dc3545' },
    { id: 'food-water', name: 'Food & Water', icon: '💧', color: '#28a745' },
    { id: 'medical', name: 'Medical Supplies', icon: '🏥', color: '#dc3545' },
    { id: 'shelter', name: 'Shelter & Clothing', icon: '🏠', color: '#fd7e14' },
    { id: 'tools-power', name: 'Tools & Power', icon: '🔧', color: '#6f42c1' },
    { id: 'family', name: 'Family Care', icon: '👨‍👩‍👧‍👦', color: '#e83e8c' },
    { id: 'services', name: 'Services', icon: '🛠️', color: '#20c997' },
    { id: 'communication', name: 'Communication', icon: '📱', color: '#17a2b8' }
  ];

  const urgencyLevels = [
    { id: 'all', name: 'All Urgencies', color: '#6c757d' },
    { id: 'critical', name: 'Critical', color: '#dc3545' },
    { id: 'high', name: 'High', color: '#fd7e14' },
    { id: 'medium', name: 'Medium', color: '#ffc107' },
    { id: 'low', name: 'Low', color: '#28a745' }
  ];

  // Filter items based on selections
  const filteredItems = barterItems.filter(item => {
    const categoryMatch = selectedCategory === 'all' || item.category === selectedCategory;
    const urgencyMatch = urgencyFilter === 'all' || item.urgency === urgencyFilter;
    const searchMatch = searchTerm === '' || 
      item.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.lookingFor.some(need => need.toLowerCase().includes(searchTerm.toLowerCase()));
    
    return categoryMatch && urgencyMatch && searchMatch;
  });

  const getUrgencyBadge = (urgency) => {
    const level = urgencyLevels.find(u => u.id === urgency);
    return {
      text: level?.name || 'Unknown',
      color: level?.color || '#6c757d'
    };
  };

  return (
    <>
      <Navbar />
      <div className="barter-page">
        {/* Emergency Alert Banner */}
        <div className="emergency-alert">
          <div className="alert-content">
            <span className="alert-icon">🚨</span>
            <div className="alert-text">
              <strong>DISASTER RELIEF MODE ACTIVE</strong>
              <span>Trade essential items safely. Priority given to critical needs.</span>
            </div>
            <div className="location-display">
              <span className="location-icon">📍</span>
              {userLocation}
            </div>
          </div>
        </div>

        <div className="barter-container">
          {/* Sidebar */}
          <div className="barter-sidebar">
            <div className="sidebar-header">
              <h2>🔄 Disaster Relief Barter</h2>
              <p>Trade essential items safely</p>
            </div>

            {/* Quick Stats */}
            <div className="relief-stats">
              <div className="stat-card critical">
                <div className="stat-number">
                  {barterItems.filter(item => item.urgency === 'critical').length}
                </div>
                <div className="stat-label">Critical Needs</div>
              </div>
              <div className="stat-card total">
                <div className="stat-number">{barterItems.length}</div>
                <div className="stat-label">Total Items</div>
              </div>
              <div className="stat-card verified">
                <div className="stat-number">
                  {barterItems.filter(item => item.verified).length}
                </div>
                <div className="stat-label">Verified Sources</div>
              </div>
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
                ➕ Request Item
              </button>
              <button 
                className={`tab-button ${activeTab === 'offer' ? 'active' : ''}`}
                onClick={() => setActiveTab('offer')}
              >
                💝 Offer Help
              </button>
              <button 
                className={`tab-button ${activeTab === 'my' ? 'active' : ''}`}
                onClick={() => setActiveTab('my')}
              >
                👤 My Requests
              </button>
            </div>

            {/* Search Filter */}
            <div className="search-filter">
              <input
                type="text"
                placeholder="🔍 Search for items..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="search-input"
              />
            </div>

            {/* Urgency Filter */}
            <div className="filter-section">
              <h4>Urgency Level</h4>
              <div className="urgency-filters">
                {urgencyLevels.map(level => (
                  <button
                    key={level.id}
                    className={`urgency-filter ${urgencyFilter === level.id ? 'active' : ''}`}
                    style={{ 
                      borderColor: level.color,
                      background: urgencyFilter === level.id ? level.color : 'transparent'
                    }}
                    onClick={() => setUrgencyFilter(level.id)}
                  >
                    {level.name}
                  </button>
                ))}
              </div>
            </div>

            {/* Categories */}
            <div className="categories-section">
              <h4>Item Categories</h4>
              <div className="categories-list">
                {categories.map(category => (
                  <button
                    key={category.id}
                    className={`category-button ${selectedCategory === category.id ? 'active' : ''}`}
                    style={{ 
                      borderColor: category.color,
                      background: selectedCategory === category.id ? category.color : 'transparent'
                    }}
                    onClick={() => setSelectedCategory(category.id)}
                  >
                    <span className="category-icon">{category.icon}</span>
                    <span className="category-name">{category.name}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Safety Tips */}
            <div className="safety-tips">
              <h4>🛡️ Safety First</h4>
              <ul>
                <li>Meet in designated safe zones</li>
                <li>Verify items before trading</li>
                <li>Use official communication channels</li>
                <li>Report suspicious activity</li>
              </ul>
            </div>
          </div>

          {/* Main Content */}
          <div className="barter-main">
            {activeTab === 'browse' && (
              <div className="browse-section">
                <div className="section-header">
                  <h1>Available Relief Items</h1>
                  <p>Found {filteredItems.length} items matching your criteria</p>
                </div>

                {filteredItems.length === 0 ? (
                  <div className="no-results">
                    <div className="no-results-icon">🔍</div>
                    <h3>No items found</h3>
                    <p>Try adjusting your filters or check back later for new items</p>
                  </div>
                ) : (
                  <div className="items-grid">
                    {filteredItems.map(item => (
                      <div key={item.id} className="item-card">
                        <div className="item-header">
                          <div 
                            className="urgency-badge"
                            style={{ backgroundColor: getUrgencyBadge(item.urgency).color }}
                          >
                            {getUrgencyBadge(item.urgency).text}
                          </div>
                          {item.verified && <div className="verified-badge">✅ Verified</div>}
                        </div>
                        
                        <div className="item-image">
                          <img src={item.image} alt={item.title} />
                          <div className="item-category">{categories.find(cat => cat.id === item.category)?.name}</div>
                        </div>
                        
                        <div className="item-content">
                          <h3>{item.title}</h3>
                          <p className="item-description">{item.description}</p>
                          
                          <div className="item-meta">
                            <div className="meta-item">
                              <span className="meta-icon">👤</span>
                              <span>{item.owner}</span>
                            </div>
                            <div className="meta-item">
                              <span className="meta-icon">📍</span>
                              <span>{item.location}</span>
                            </div>
                            <div className="meta-item">
                              <span className="meta-icon">📏</span>
                              <span>{item.distance} away</span>
                            </div>
                            <div className="meta-item">
                              <span className="meta-icon">⏰</span>
                              <span>Available: {item.availableUntil}</span>
                            </div>
                          </div>

                          <div className="contact-info">
                            <strong>Contact:</strong> {item.contact}
                          </div>

                          <div className="looking-for">
                            <strong>Looking for:</strong>
                            <div className="trade-tags">
                              {item.lookingFor.map((need, index) => (
                                <span key={index} className="trade-tag">{need}</span>
                              ))}
                            </div>
                          </div>

                          <div className="item-actions">
                            <button className="trade-button emergency-trade">
                              🚨 Request Trade
                            </button>
                            <button className="message-button">
                              📞 Contact
                            </button>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}

            {activeTab === 'add' && (
              <div className="add-item-section">
                <div className="section-header">
                  <h1>Request Essential Item</h1>
                  <p>Let others know what you urgently need</p>
                </div>

                <div className="emergency-form">
                  <div className="form-group">
                    <label>What do you need? *</label>
                    <input type="text" placeholder="e.g., Insulin, Baby Formula, Water..." />
                  </div>

                  <div className="form-group">
                    <label>Urgency Level *</label>
                    <div className="urgency-selector">
                      {urgencyLevels.filter(level => level.id !== 'all').map(level => (
                        <label key={level.id} className="urgency-option">
                          <input type="radio" name="urgency" value={level.id} />
                          <span 
                            className="urgency-dot"
                            style={{ backgroundColor: level.color }}
                          ></span>
                          {level.name}
                        </label>
                      ))}
                    </div>
                  </div>

                  <div className="form-group">
                    <label>Category *</label>
                    <select>
                      <option value="">Select category</option>
                      {categories.filter(cat => cat.id !== 'all').map(category => (
                        <option key={category.id} value={category.id}>
                          {category.icon} {category.name}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="form-group">
                    <label>Description *</label>
                    <textarea 
                      placeholder="Describe why you need this item, medical condition if applicable, and any urgent details..." 
                      rows="4"
                    ></textarea>
                  </div>

                  <div className="form-group">
                    <label>What can you offer in return?</label>
                    <input type="text" placeholder="Items or services you can trade..." />
                  </div>

                  <div className="form-group">
                    <label>Your Location *</label>
                    <input type="text" placeholder="Current shelter or coordinates" />
                  </div>

                  <div className="form-group">
                    <label>Contact Method *</label>
                    <select>
                      <option value="">How can people reach you?</option>
                      <option value="shelter">At Shelter</option>
                      <option value="radio">Radio Channel</option>
                      <option value="volunteer">Through Volunteer</option>
                      <option value="signal">Signal/Codes</option>
                    </select>
                  </div>

                  <div className="form-note">
                    <p>🚨 <strong>Emergency Note:</strong> Critical requests are prioritized and shared with relief organizations.</p>
                  </div>

                  <button className="submit-button emergency-submit">
                    🚨 Submit Urgent Request
                  </button>
                </div>
              </div>
            )}

            {activeTab === 'offer' && (
              <div className="offer-help-section">
                <div className="section-header">
                  <h1>Offer Help & Resources</h1>
                  <p>Share what you can provide to help others</p>
                </div>

                <div className="help-categories">
                  <div className="help-card medical">
                    <div className="help-icon">🏥</div>
                    <h3>Medical Supplies</h3>
                    <p>Medications, first aid, equipment</p>
                    <button className="help-button">Offer Medical Help</button>
                  </div>
                  
                  <div className="help-card food">
                    <div className="help-icon">💧</div>
                    <h3>Food & Water</h3>
                    <p>Non-perishable food, clean water</p>
                    <button className="help-button">Share Supplies</button>
                  </div>
                  
                  <div className="help-card shelter">
                    <div className="help-icon">🏠</div>
                    <h3>Shelter & Clothing</h3>
                    <p>Blankets, clothes, temporary shelter</p>
                    <button className="help-button">Provide Shelter</button>
                  </div>
                  
                  <div className="help-card services">
                    <div className="help-icon">🛠️</div>
                    <h3>Skills & Services</h3>
                    <p>Medical, repair, communication skills</p>
                    <button className="help-button">Offer Services</button>
                  </div>
                </div>

                <div className="volunteer-info">
                  <h3>Join Relief Efforts</h3>
                  <p>Connect with official relief organizations and volunteer teams</p>
                  <button className="volunteer-button">🤝 Volunteer Now</button>
                </div>
              </div>
            )}

            {activeTab === 'my' && (
              <div className="my-items-section">
                <div className="section-header">
                  <h1>My Relief Activities</h1>
                  <p>Manage your requests and offers</p>
                </div>

                <div className="activity-tabs">
                  <button className="activity-tab active">My Requests (2)</button>
                  <button className="activity-tab">My Offers (1)</button>
                  <button className="activity-tab">Trade History</button>
                </div>

                <div className="my-requests">
                  <div className="request-item urgent">
                    <div className="request-status">🆘 URGENT</div>
                    <h4>Insulin for Diabetes</h4>
                    <p>Need insulin pens, type 1 diabetic. Critical condition.</p>
                    <div className="request-meta">
                      <span>📍 Medical Tent A</span>
                      <span>⏰ Posted 2 hours ago</span>
                    </div>
                    <div className="request-actions">
                      <button className="edit-button">Edit</button>
                      <button className="cancel-button">Cancel</button>
                    </div>
                  </div>

                  <div className="empty-state">
                    <div className="empty-icon">📦</div>
                    <h3>No Active Offers</h3>
                    <p>You haven't offered any items yet. Consider sharing resources to help others.</p>
                    <button 
                      className="add-first-item-button"
                      onClick={() => setActiveTab('offer')}
                    >
                      💝 Start Helping Others
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
      <Footer />
    </>
  );
}

export default Barter;