import React from 'react';
import './settings.css';

const SettingsContent = () => (
  <div className="settings-card">
    <div className="settings-header">
      <h2 className="settings-subtitle">Settings</h2>
    </div>
    <div className="settings-list">
      <div className="setting-item">
        <div className="setting-info">
          <div className="setting-title">Email Notifications</div>
          <div className="setting-description">Receive email for new messages and tasks updates</div>
        </div>
        <label className="toggle-switch">
          <input type="checkbox" defaultChecked />
          <span className="toggle-slider"></span>
        </label>
      </div>

      <div className="setting-item">
        <div className="setting-info">
          <div className="setting-title">Push Notifications</div>
          <div className="setting-description">Receive notifications on your device</div>
        </div>
        <label className="toggle-switch">
          <input type="checkbox" />
          <span className="toggle-slider"></span>
        </label>
      </div>
      
      <div className="setting-item">
        <div className="setting-info">
          <div className="setting-title">Private Profile</div>
          <div className="setting-description">Hide your profile from public view</div>
        </div>
        <label className="toggle-switch">
          <input type="checkbox" />
          <span className="toggle-slider"></span>
        </label>
      </div>
    </div>
  </div>
);

export default SettingsContent;
