// MessagesContainer.jsx
import React, { useEffect } from 'react';
import Message from './Message';
import './messagescontainer.css';

const MessagesContainer = ({ messages, onCloseMessage }) => {
  useEffect(() => {
    // Auto-remove messages after duration
    messages.forEach(message => {
      if (message.duration) {
        setTimeout(() => {
          onCloseMessage(message.id);
        }, message.duration);
      }
    });
  }, [messages, onCloseMessage]);

  if (!messages.length) return null;

  return (
    <div className="messages-container">
      {messages.map(message => (
        <Message
          key={message.id}
          {...message}
          onClose={onCloseMessage}
        />
      ))}
    </div>
  );
};

export default MessagesContainer;