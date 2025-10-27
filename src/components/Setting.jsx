// Settings.jsx - With Fixed Icon Colors
import React, { useState, useEffect } from 'react';
import { 
  FaBell, 
  FaShieldAlt, 
  FaGlobe, 
  FaUser,
  FaMapMarkerAlt,
  FaUsers,
  FaSearch,
  FaExchangeAlt,
  FaSave,
  FaSignOutAlt,
  FaEnvelope,
  FaPhone,
  FaUserCircle,
  FaLock,
  FaTrash,
  FaCog,
  FaEye,
  FaCheckCircle,
  FaExclamationTriangle,
  FaCommentAlt,
  FaMap,
  FaUserFriends
} from 'react-icons/fa';
import Navbar from './navbar';
import Footer from './Footer';
import './Style/Setting.css';

const Settings = () => {
  const [settings, setSettings] = useState({
    // Profile
    username: 'john_doe',
    email: 'john@example.com',
    phone: '+1 234 567 8900',
    emailVerified: true,
    phoneVerified: false,
    
    // Notifications
    emailNotifications: true,
    pushNotifications: true,
    communityNotifications: true,
    barterNotifications: true,
    missingAlerts: true,
    urgentAlertsOnly: false,
    
    // Privacy
    profileVisibility: 'community',
    locationSharing: true,
    dataSharing: false,
    allowMessages: true,
    showInCommunity: true,
    
    // Map Settings
    showAidPoints: true,
    showCommunityResources: true,
    showShelters: false,
    autoCenterMap: true,
    mapRefreshRate: 30,
    
    // Community Settings
    joinPublicGroups: false,
    
    // Missing Persons Alerts
    alertRadius: 50,
    
    // Barter Settings
    showBarterOffers: true,
    barterRadius: 25,
    autoExpireOffers: true,
  });

  const [activeTab, setActiveTab] = useState('profile');
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    const savedSettings = localStorage.getItem('togetherAidSettings');
    if (savedSettings) {
      setSettings(JSON.parse(savedSettings));
    }
  }, []);

  const handleSettingChange = (key, value) => {
    setSettings(prev => ({
      ...prev,
      [key]: value
    }));
  };

  const handleSave = () => {
    localStorage.setItem('togetherAidSettings', JSON.stringify(settings));
    
    const saveBtn = document.querySelector('.save-btn');
    if (saveBtn) {
      saveBtn.style.background = '#10b981';
      saveBtn.innerHTML = '<FaSave style={{ color: "inherit" }} /> Saved!';
      setTimeout(() => {
        saveBtn.style.background = '';
        saveBtn.innerHTML = '<FaSave style={{ color: "inherit" }} /> Save Changes';
      }, 2000);
    }
  };

  const handleReset = () => {
    if (window.confirm('Are you sure you want to reset all settings to default values?')) {
      const defaultSettings = {
        username: 'john_doe',
        email: 'john@example.com',
        phone: '+1 234 567 8900',
        emailVerified: true,
        phoneVerified: false,
        emailNotifications: true,
        pushNotifications: true,
        communityNotifications: true,
        barterNotifications: true,
        missingAlerts: true,
        urgentAlertsOnly: false,
        profileVisibility: 'community',
        locationSharing: true,
        dataSharing: false,
        allowMessages: true,
        showInCommunity: true,
        showAidPoints: true,
        showCommunityResources: true,
        showShelters: false,
        autoCenterMap: true,
        mapRefreshRate: 30,
        joinPublicGroups: false,
        alertRadius: 50,
        showBarterOffers: true,
        barterRadius: 25,
        autoExpireOffers: true,
      };
      setSettings(defaultSettings);
    }
  };

  const tabs = [
    {
      section: 'Account',
      items: [
        { id: 'profile', label: 'Profile', icon: <FaUser style={{ color: '#64748b' }} /> },
        { id: 'security', label: 'Security', icon: <FaLock style={{ color: '#64748b' }} />, badge: '2FA' },
      ]
    },
    {
      section: 'Preferences', 
      items: [
        { id: 'notifications', label: 'Notifications', icon: <FaBell style={{ color: '#64748b' }} /> },
        { id: 'privacy', label: 'Privacy', icon: <FaEye style={{ color: '#64748b' }} /> },
      ]
    },
    {
      section: 'Features',
      items: [
        { id: 'map', label: 'Map', icon: <FaMapMarkerAlt style={{ color: '#64748b' }} /> },
        { id: 'community', label: 'Community', icon: <FaUsers style={{ color: '#64748b' }} /> },
        { id: 'barter', label: 'Barter', icon: <FaExchangeAlt style={{ color: '#64748b' }} /> },
      ]
    }
  ];

  return (
    <div className="settings-page">
      <Navbar />
      
      <div className="settings-container">
        <div className="settings-card">
          <div style={{display: 'flex', flexDirection: 'column', width: '100%'}}>
            {/* Header with Search */}
            <div className="settings-header">
              <div className="header-content">
                <h1>Settings</h1>
                <p>Manage your account preferences and settings</p>
              </div>
              
              <div className="search-box">
                <FaSearch style={{ color: '#64748b' }} />
                <input 
                  type="text" 
                  placeholder="Search settings..." 
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
              </div>
            </div>

            <div className="settings-layout">
              {/* Enhanced Sidebar */}
              <div className="settings-sidebar">
                {tabs.map((section, index) => (
                  <div key={index} className="sidebar-section">
                    <h3>{section.section}</h3>
                    {section.items.map((tab) => (
                      <button
                        key={tab.id}
                        className={`sidebar-tab ${activeTab === tab.id ? 'active' : ''}`}
                        onClick={() => setActiveTab(tab.id)}
                      >
                        {React.cloneElement(tab.icon, { 
                          style: { 
                            color: activeTab === tab.id ? '#3b82f6' : '#64748b',
                            fontSize: '1rem',
                            width: '20px'
                          }
                        })}
                        <span className="tab-label">{tab.label}</span>
                        {tab.badge && <span className="tab-badge">{tab.badge}</span>}
                      </button>
                    ))}
                  </div>
                ))}
              </div>

              {/* Main Content */}
              <div className="settings-content">
                {/* Profile Settings */}
                {activeTab === 'profile' && (
                  <div className="tab-content">
                    <div className="content-header">
                      <h2>Profile Settings</h2>
                      <div className="content-actions">
                        <button className="btn btn-secondary" onClick={handleReset}>
                          Reset
                        </button>
                        <button className="btn btn-primary save-btn" onClick={handleSave}>
                          <FaSave style={{ color: 'inherit' }} /> Save Changes
                        </button>
                      </div>
                    </div>

                    <div className="settings-grid">
                      <div className="profile-header">
                        <div className="avatar">
                          <FaUserCircle style={{ color: 'white' }} />
                        </div>
                        <div className="profile-info">
                          <h3>{settings.username}</h3>
                          <p>Community Member since 2024</p>
                        </div>
                      </div>

                      <div className="setting-card">
                        <div className="setting-card-header">
                          <div>
                            <h3>Personal Information</h3>
                            <p>Update your personal details and contact information</p>
                          </div>
                        </div>
                        
                        <div className="form-group">
                          <label>Username</label>
                          <div className="input-with-icon">
                            <FaUser style={{ color: '#64748b', position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)', zIndex: 1 }} />
                            <input 
                              type="text" 
                              value={settings.username}
                              onChange={(e) => handleSettingChange('username', e.target.value)}
                              className="setting-input"
                              style={{paddingLeft: '3rem'}}
                            />
                          </div>
                        </div>

                        <div className="form-group">
                          <label>Email Address</label>
                          <div className="input-with-icon">
                            <FaEnvelope style={{ color: '#64748b', position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)', zIndex: 1 }} />
                            <input 
                              type="email" 
                              value={settings.email}
                              onChange={(e) => handleSettingChange('email', e.target.value)}
                              className="setting-input"
                              style={{paddingLeft: '3rem', paddingRight: '100px'}}
                            />
                            <span className={`status-badge ${settings.emailVerified ? 'status-verified' : 'status-pending'}`}>
                              {settings.emailVerified ? <FaCheckCircle /> : <FaExclamationTriangle />}
                              {settings.emailVerified ? 'Verified' : 'Unverified'}
                            </span>
                          </div>
                        </div>

                        <div className="form-group">
                          <label>Phone Number</label>
                          <div className="input-with-icon">
                            <FaPhone style={{ color: '#64748b', position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)', zIndex: 1 }} />
                            <input 
                              type="tel" 
                              value={settings.phone}
                              onChange={(e) => handleSettingChange('phone', e.target.value)}
                              className="setting-input"
                              style={{paddingLeft: '3rem', paddingRight: '100px'}}
                            />
                            <span className={`status-badge ${settings.phoneVerified ? 'status-verified' : 'status-pending'}`}>
                              {settings.phoneVerified ? <FaCheckCircle /> : <FaExclamationTriangle />}
                              {settings.phoneVerified ? 'Verified' : 'Verify'}
                            </span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {/* Security Settings */}
                {activeTab === 'security' && (
                  <div className="tab-content">
                    <div className="content-header">
                      <h2>Security Settings</h2>
                    </div>

                    <div className="settings-grid">
                      <div className="setting-card">
                        <div className="setting-card-header">
                          <div>
                            <h3>Authentication</h3>
                            <p>Manage your account security and access</p>
                          </div>
                        </div>
                        
                        <div className="toggle-item">
                          <div className="toggle-label">
                            <span>Two-Factor Authentication</span>
                            <p>Add an extra layer of security to your account</p>
                          </div>
                          <label className="toggle-switch">
                            <input type="checkbox" />
                            <span className="toggle-slider"></span>
                          </label>
                        </div>

                        <div className="toggle-item">
                          <div className="toggle-label">
                            <span>Login Notifications</span>
                            <p>Get notified when someone logs into your account</p>
                          </div>
                          <label className="toggle-switch">
                            <input type="checkbox" checked={true} />
                            <span className="toggle-slider"></span>
                          </label>
                        </div>
                      </div>

                      <div className="setting-card danger-zone">
                        <div className="setting-card-header">
                          <div>
                            <h3>Danger Zone</h3>
                            <p>Irreversible and destructive actions</p>
                          </div>
                        </div>
                        
                        <div style={{display: 'flex', gap: '1rem', flexDirection: 'column'}}>
                          <button className="btn btn-secondary" style={{justifyContent: 'center'}}>
                            <FaSignOutAlt style={{ color: 'inherit' }} /> Sign Out All Devices
                          </button>
                          <button className="btn btn-danger" style={{justifyContent: 'center'}}>
                            <FaTrash style={{ color: 'inherit' }} /> Delete Account
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {/* Notifications Settings */}
                {activeTab === 'notifications' && (
                  <div className="tab-content">
                    <div className="content-header">
                      <h2>Notification Settings</h2>
                    </div>

                    <div className="settings-grid">
                      <div className="setting-card">
                        <div className="setting-card-header">
                          <div>
                            <h3>Email Notifications</h3>
                            <p>Control which emails you receive from Together Aid</p>
                          </div>
                        </div>
                        
                        <div className="toggle-item">
                          <div className="toggle-label">
                            <span>Email Notifications</span>
                            <p>Receive important updates and announcements via email</p>
                          </div>
                          <label className="toggle-switch">
                            <input
                              type="checkbox"
                              checked={settings.emailNotifications}
                              onChange={(e) => handleSettingChange('emailNotifications', e.target.checked)}
                            />
                            <span className="toggle-slider"></span>
                          </label>
                        </div>
                      </div>

                      <div className="setting-card">
                        <div className="setting-card-header">
                          <div>
                            <h3>Push Notifications</h3>
                            <p>Manage notifications that appear on your device</p>
                          </div>
                        </div>
                        
                        <div className="toggle-item">
                          <div className="toggle-label">
                            <span>Push Notifications</span>
                            <p>Receive real-time alerts on your device</p>
                          </div>
                          <label className="toggle-switch">
                            <input
                              type="checkbox"
                              checked={settings.pushNotifications}
                              onChange={(e) => handleSettingChange('pushNotifications', e.target.checked)}
                            />
                            <span className="toggle-slider"></span>
                          </label>
                        </div>

                        <div className="toggle-item">
                          <div className="toggle-label">
                            <span>Community Updates</span>
                            <p>Get notified about community activities and events</p>
                          </div>
                          <label className="toggle-switch">
                            <input
                              type="checkbox"
                              checked={settings.communityNotifications}
                              onChange={(e) => handleSettingChange('communityNotifications', e.target.checked)}
                            />
                            <span className="toggle-slider"></span>
                          </label>
                        </div>

                        <div className="toggle-item">
                          <div className="toggle-label">
                            <span>Barter Opportunities</span>
                            <p>Notifications for new barter offers in your area</p>
                          </div>
                          <label className="toggle-switch">
                            <input
                              type="checkbox"
                              checked={settings.barterNotifications}
                              onChange={(e) => handleSettingChange('barterNotifications', e.target.checked)}
                            />
                            <span className="toggle-slider"></span>
                          </label>
                        </div>

                        <div className="toggle-item">
                          <div className="toggle-label">
                            <span>Missing Persons Alerts</span>
                            <p>Emergency alerts for missing persons in your area</p>
                          </div>
                          <label className="toggle-switch">
                            <input
                              type="checkbox"
                              checked={settings.missingAlerts}
                              onChange={(e) => handleSettingChange('missingAlerts', e.target.checked)}
                            />
                            <span className="toggle-slider"></span>
                          </label>
                        </div>

                        <div className="toggle-item">
                          <div className="toggle-label">
                            <span>Urgent Alerts Only</span>
                            <p>Only receive notifications for urgent situations</p>
                          </div>
                          <label className="toggle-switch">
                            <input
                              type="checkbox"
                              checked={settings.urgentAlertsOnly}
                              onChange={(e) => handleSettingChange('urgentAlertsOnly', e.target.checked)}
                            />
                            <span className="toggle-slider"></span>
                          </label>
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {/* Privacy Settings */}
                {activeTab === 'privacy' && (
                  <div className="tab-content">
                    <div className="content-header">
                      <h2>Privacy Settings</h2>
                    </div>

                    <div className="settings-grid">
                      <div className="setting-card">
                        <div className="setting-card-header">
                          <div>
                            <h3>Profile Visibility</h3>
                            <p>Control who can see your profile and information</p>
                          </div>
                        </div>
                        
                        <div className="form-group">
                          <label>Profile Visibility</label>
                          <select 
                            value={settings.profileVisibility}
                            onChange={(e) => handleSettingChange('profileVisibility', e.target.value)}
                            className="setting-select"
                          >
                            <option value="public">Public - Anyone can see</option>
                            <option value="community">Community - Members only</option>
                            <option value="private">Private - Only you</option>
                          </select>
                        </div>

                        <div className="toggle-item">
                          <div className="toggle-label">
                            <span>Show in Community Directory</span>
                            <p>Allow other community members to find your profile</p>
                          </div>
                          <label className="toggle-switch">
                            <input
                              type="checkbox"
                              checked={settings.showInCommunity}
                              onChange={(e) => handleSettingChange('showInCommunity', e.target.checked)}
                            />
                            <span className="toggle-slider"></span>
                          </label>
                        </div>
                      </div>

                      <div className="setting-card">
                        <div className="setting-card-header">
                          <div>
                            <h3>Communication</h3>
                            <p>Manage how others can contact you</p>
                          </div>
                        </div>
                        
                        <div className="toggle-item">
                          <div className="toggle-label">
                            <span>Allow Direct Messages</span>
                            <p>Let other community members send you messages</p>
                          </div>
                          <label className="toggle-switch">
                            <input
                              type="checkbox"
                              checked={settings.allowMessages}
                              onChange={(e) => handleSettingChange('allowMessages', e.target.checked)}
                            />
                            <span className="toggle-slider"></span>
                          </label>
                        </div>
                      </div>

                      <div className="setting-card">
                        <div className="setting-card-header">
                          <div>
                            <h3>Location & Data</h3>
                            <p>Control your location sharing and data usage</p>
                          </div>
                        </div>
                        
                        <div className="toggle-item">
                          <div className="toggle-label">
                            <span>Location Sharing</span>
                            <p>Allow access to your location for map features</p>
                          </div>
                          <label className="toggle-switch">
                            <input
                              type="checkbox"
                              checked={settings.locationSharing}
                              onChange={(e) => handleSettingChange('locationSharing', e.target.checked)}
                            />
                            <span className="toggle-slider"></span>
                          </label>
                        </div>

                        <div className="toggle-item">
                          <div className="toggle-label">
                            <span>Data Sharing for Analytics</span>
                            <p>Help us improve by sharing anonymous usage data</p>
                          </div>
                          <label className="toggle-switch">
                            <input
                              type="checkbox"
                              checked={settings.dataSharing}
                              onChange={(e) => handleSettingChange('dataSharing', e.target.checked)}
                            />
                            <span className="toggle-slider"></span>
                          </label>
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {/* Map Settings */}
                {activeTab === 'map' && (
                  <div className="tab-content">
                    <div className="content-header">
                      <h2>Map Settings</h2>
                    </div>

                    <div className="settings-grid">
                      <div className="setting-card">
                        <div className="setting-card-header">
                          <div>
                            <h3>Map Display</h3>
                            <p>Customize what you see on the map</p>
                          </div>
                        </div>
                        
                        <div className="toggle-item">
                          <div className="toggle-label">
                            <span>Show Aid Points</span>
                            <p>Display aid locations and resources on map</p>
                          </div>
                          <label className="toggle-switch">
                            <input
                              type="checkbox"
                              checked={settings.showAidPoints}
                              onChange={(e) => handleSettingChange('showAidPoints', e.target.checked)}
                            />
                            <span className="toggle-slider"></span>
                          </label>
                        </div>

                        <div className="toggle-item">
                          <div className="toggle-label">
                            <span>Show Community Resources</span>
                            <p>Display community centers and gathering points</p>
                          </div>
                          <label className="toggle-switch">
                            <input
                              type="checkbox"
                              checked={settings.showCommunityResources}
                              onChange={(e) => handleSettingChange('showCommunityResources', e.target.checked)}
                            />
                            <span className="toggle-slider"></span>
                          </label>
                        </div>

                        <div className="toggle-item">
                          <div className="toggle-label">
                            <span>Show Shelters</span>
                            <p>Display emergency shelters and safe locations</p>
                          </div>
                          <label className="toggle-switch">
                            <input
                              type="checkbox"
                              checked={settings.showShelters}
                              onChange={(e) => handleSettingChange('showShelters', e.target.checked)}
                            />
                            <span className="toggle-slider"></span>
                          </label>
                        </div>

                        <div className="toggle-item">
                          <div className="toggle-label">
                            <span>Auto-center Map</span>
                            <p>Automatically center map on your location</p>
                          </div>
                          <label className="toggle-switch">
                            <input
                              type="checkbox"
                              checked={settings.autoCenterMap}
                              onChange={(e) => handleSettingChange('autoCenterMap', e.target.checked)}
                            />
                            <span className="toggle-slider"></span>
                          </label>
                        </div>

                        <div className="form-group">
                          <label>Map Refresh Rate</label>
                          <select 
                            value={settings.mapRefreshRate}
                            onChange={(e) => handleSettingChange('mapRefreshRate', parseInt(e.target.value))}
                            className="setting-select"
                          >
                            <option value={15}>15 seconds</option>
                            <option value={30}>30 seconds</option>
                            <option value={60}>1 minute</option>
                            <option value={300}>5 minutes</option>
                          </select>
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {/* Community Settings */}
                {activeTab === 'community' && (
                  <div className="tab-content">
                    <div className="content-header">
                      <h2>Community Settings</h2>
                    </div>

                    <div className="settings-grid">
                      <div className="setting-card">
                        <div className="setting-card-header">
                          <div>
                            <h3>Community Features</h3>
                            <p>Manage your community interactions</p>
                          </div>
                        </div>
                        
                        <div className="toggle-item">
                          <div className="toggle-label">
                            <span>Join Public Groups Automatically</span>
                            <p>Automatically join public community groups in your area</p>
                          </div>
                          <label className="toggle-switch">
                            <input
                              type="checkbox"
                              checked={settings.joinPublicGroups}
                              onChange={(e) => handleSettingChange('joinPublicGroups', e.target.checked)}
                            />
                            <span className="toggle-slider"></span>
                          </label>
                        </div>

                        <div className="toggle-item">
                          <div className="toggle-label">
                            <span>Community Notifications</span>
                            <p>Receive notifications for community updates</p>
                          </div>
                          <label className="toggle-switch">
                            <input
                              type="checkbox"
                              checked={settings.communityNotifications}
                              onChange={(e) => handleSettingChange('communityNotifications', e.target.checked)}
                            />
                            <span className="toggle-slider"></span>
                          </label>
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {/* Barter Settings */}
                {activeTab === 'barter' && (
                  <div className="tab-content">
                    <div className="content-header">
                      <h2>Barter Settings</h2>
                    </div>

                    <div className="settings-grid">
                      <div className="setting-card">
                        <div className="setting-card-header">
                          <div>
                            <h3>Barter Preferences</h3>
                            <p>Customize your bartering experience</p>
                          </div>
                        </div>
                        
                        <div className="toggle-item">
                          <div className="toggle-label">
                            <span>Show Barter Offers</span>
                            <p>Display barter opportunities in your area</p>
                          </div>
                          <label className="toggle-switch">
                            <input
                              type="checkbox"
                              checked={settings.showBarterOffers}
                              onChange={(e) => handleSettingChange('showBarterOffers', e.target.checked)}
                            />
                            <span className="toggle-slider"></span>
                          </label>
                        </div>

                        <div className="toggle-item">
                          <div className="toggle-label">
                            <span>Auto-expire Old Offers</span>
                            <p>Automatically hide barter offers older than 30 days</p>
                          </div>
                          <label className="toggle-switch">
                            <input
                              type="checkbox"
                              checked={settings.autoExpireOffers}
                              onChange={(e) => handleSettingChange('autoExpireOffers', e.target.checked)}
                            />
                            <span className="toggle-slider"></span>
                          </label>
                        </div>

                        <div className="form-group">
                          <label>Barter Search Radius (kilometers)</label>
                          <select 
                            value={settings.barterRadius}
                            onChange={(e) => handleSettingChange('barterRadius', parseInt(e.target.value))}
                            className="setting-select"
                          >
                            <option value={5}>5 km</option>
                            <option value={10}>10 km</option>
                            <option value={25}>25 km</option>
                            <option value={50}>50 km</option>
                          </select>
                        </div>

                        <div className="form-group">
                          <label>Alert Radius for Missing Persons (kilometers)</label>
                          <select 
                            value={settings.alertRadius}
                            onChange={(e) => handleSettingChange('alertRadius', parseInt(e.target.value))}
                            className="setting-select"
                          >
                            <option value={10}>10 km</option>
                            <option value={25}>25 km</option>
                            <option value={50}>50 km</option>
                            <option value={100}>100 km</option>
                          </select>
                        </div>
                      </div>
                    </div>
                  </div>
                )}
                
              </div>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default Settings;