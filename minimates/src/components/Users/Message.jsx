// Message.jsx
import React from 'react';
import './message.css';

const Message = ({ 
  id, 
  type = 'info', 
  title, 
  message, 
  onClose, 
  showCloseButton = true 
}) => {
  const getTypeConfig = (type) => {
    const configs = {
      success: { 
        icon: '✅', 
        bg: 'rgba(16, 185, 129, 0.1)', 
        border: '#10b981',
        color: '#059669'
      },
      error: { 
        icon: '❌', 
        bg: 'rgba(239, 68, 68, 0.1)', 
        border: '#ef4444',
        color: '#dc2626'
      },
      warning: { 
        icon: '⚠️', 
        bg: 'rgba(245, 158, 11, 0.1)', 
        border: '#f59e0b',
        color: '#d97706'
      },
      info: { 
        icon: 'ℹ️', 
        bg: 'rgba(59, 130, 246, 0.1)', 
        border: '#3b82f6',
        color: '#1d4ed8'
      }
    };
    return configs[type] || configs.info;
  };

  const config = getTypeConfig(type);

  return (
    <div 
      className="message"
      style={{
        '--message-bg': config.bg,
        '--message-border': config.border,
        '--message-color': config.color
      }}
    >
      <div className="message-icon">{config.icon}</div>
      <div className="message-content">
        <div className="message-title">{title}</div>
        <div className="message-text">{message}</div>
      </div>
      {showCloseButton && (
        <button className="message-close" onClick={() => onClose(id)}>
          ×
        </button>
      )}
    </div>
  );
};

export default Message;