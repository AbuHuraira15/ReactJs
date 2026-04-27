// ProfilePage.jsx
import React, { useState, useEffect } from 'react';

import ProfileContent from './ProfileContent';
import './profilepage.css';

const ProfilePage = () => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [editing, setEditing] = useState(false);

  useEffect(() => {
    // Load user from localStorage (matches signup data structure)
    const storedUser = localStorage.getItem('user');
    if (storedUser) {
      const userData = JSON.parse(storedUser);
      setUser({
        fullname: userData.fullname || 'User Name',
        email: userData.email || '',
        phone: userData.phone || '',
        address: userData.address || '',
        role: userData.role || 'client',
        avatar: getAvatarInitials(userData.fullname || 'U')
      });
    } else {
      // Redirect to signup if no user
      window.location.href = '/signup';
    }
    setLoading(false);
  }, []);

  const getAvatarInitials = (name) => {
    if (!name) return '👤';
    const initials = name
      .split(' ')
      .map(n => n[0])
      .join('')
      .toUpperCase()
      .slice(0, 2);
    return initials || '👤';
  };

  const handleUserUpdate = (updatedUser) => {
    setUser(updatedUser);
    // Update localStorage to match signup structure
    const storedUser = JSON.parse(localStorage.getItem('user') || '{}');
    localStorage.setItem('user', JSON.stringify({
      ...storedUser,
      fullname: updatedUser.fullname,
      email: updatedUser.email,
      phone: updatedUser.phone,
      address: updatedUser.address,
      role: updatedUser.role
    }));
  };

  if (loading) {
    return (
      <div className="profile-loading">
        <div className="spinner-large"></div>
        <p>Loading your profile...</p>
      </div>
    );
  }

  return (
    <>
      <Nav />
      <div className="profile-page">
        <div className="profile-hero">
          <div className="profile-hero-content">
            <h1>My Profile</h1>
            <p>Manage your account information</p>
          </div>
        </div>

        <div className="profile-main">
          <div className="profile-sidebar">
            <div className="sidebar-nav">
              <button 
                className={`sidebar-item ${editing ? 'active' : ''}`}
                onClick={() => setEditing(false)}
              >
                <span className="sidebar-icon">👤</span>
                Personal Info
              </button>
              <button 
                className={`sidebar-item ${editing ? 'active' : ''}`}
                onClick={() => setEditing(true)}
              >
                <span className="sidebar-icon">✏️</span>
                Edit Profile
              </button>
              <button className="sidebar-item">
                <span className="sidebar-icon">🔐</span>
                Change Password
              </button>
              <button className="sidebar-item">
                <span className="sidebar-icon">📱</span>
                Phone Verification
              </button>
            </div>
          </div>

          <div className="profile-content">
            <ProfileContent 
              user={user} 
              setUser={handleUserUpdate}
              editing={editing}
            />
          </div>
        </div>
      </div>
      <Footer />
    </>
  );
};

export default ProfilePage;