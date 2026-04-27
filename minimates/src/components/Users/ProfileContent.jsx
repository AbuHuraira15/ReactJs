import React from 'react';
import './profile.css';
import { useMessages } from './useMessages';
import MessagesContainer from './MessagesContainer';

const ProfileContent = ({ user, setUser, editing = true }) => {
  const { messages, success, removeMessage } = useMessages();
  const handleSave = (e) => {
    e.preventDefault();
    const fd = new FormData(e.target);
    const updatedUser = { 
      ...user, 
      fullname: fd.get('fullname'), 
      email: fd.get('email'),
      phone: fd.get('phone'),
      address: fd.get('address')
    };
    setUser(updatedUser);
    success('Profile Synced', 'Your changes have been safely captured and updated.');
  };

  if (!user) return null;

  if (!editing) {
    return (
      <div className="profile-card">
        <h2 className="profile-subtitle">Personal Info</h2>
        <div className="profile-info-grid">
          <div className="info-group">
            <label>Full Name</label>
            <p>{user.fullname}</p>
          </div>
          <div className="info-group">
            <label>Email Address</label>
            <p>{user.email || 'N/A'}</p>
          </div>
          <div className="info-group">
            <label>Phone Number</label>
            <p>{user.phone || 'N/A'}</p>
          </div>
          <div className="info-group">
            <label>Address</label>
            <p>{user.address || 'N/A'}</p>
          </div>
          <div className="info-group">
            <label>Account Role</label>
            <p className="profile-role">{user.role}</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="profile-card">
      <h2 className="profile-subtitle">Edit Profile</h2>
      <form className="profile-form" onSubmit={handleSave}>
        <div className="form-group">
          <label>Full Name</label>
          <input type="text" name="fullname" defaultValue={user.fullname} required />
        </div>
        <div className="form-group">
          <label>Email Address</label>
          <input type="email" name="email" defaultValue={user.email} required />
        </div>
        <div className="form-group">
          <label>Phone Number</label>
          <input type="text" name="phone" defaultValue={user.phone} />
        </div>
        <div className="form-group">
          <label>Address</label>
          <input type="text" name="address" defaultValue={user.address} />
        </div>
        
        <div className="form-actions">
          <button type="submit" className="btn-save-profile">Save Changes</button>
        </div>
      </form>
      <MessagesContainer messages={messages} onCloseMessage={removeMessage} />
    </div>
  );
};

export default ProfileContent;
