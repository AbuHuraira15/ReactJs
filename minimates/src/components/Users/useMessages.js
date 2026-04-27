// useMessages.js
import { useState, useCallback } from 'react';
import { v4 as uuidv4 } from 'uuid'; // npm install uuid @types/uuid

export const useMessages = () => {
  const [messages, setMessages] = useState([]);

  const addMessage = useCallback((type, title, message, options = {}) => {
    const id = uuidv4();
    const messageObj = {
      id,
      type,
      title,
      message,
      duration: options.duration || 5000,
      showCloseButton: options.showCloseButton !== false
    };
    
    setMessages(prev => [messageObj, ...prev]);
    return id;
  }, []);

  const removeMessage = useCallback((id) => {
    setMessages(prev => prev.filter(msg => msg.id !== id));
  }, []);

  const clearMessages = useCallback(() => {
    setMessages([]);
  }, []);

  // Convenience methods
  const success = (title, message, options) => 
    addMessage('success', title, message, options);
  
  const error = (title, message, options) => 
    addMessage('error', title, message, options);
  
  const warning = (title, message, options) => 
    addMessage('warning', title, message, options);
  
  const info = (title, message, options) => 
    addMessage('info', title, message, options);

  return {
    messages,
    addMessage,
    removeMessage,
    clearMessages,
    success,
    error,
    warning,
    info
  };
};