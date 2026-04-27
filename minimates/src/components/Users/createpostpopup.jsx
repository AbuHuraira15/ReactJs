// CreateTaskPopup.jsx
import React, { useState, useEffect } from 'react';
import './createpostpopup.css';

const CreateTaskPopup = ({ onClose, onTaskCreated }) => {
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    priority: 'medium',
    amount: '',
    deadline: '',
    category: ''
  });
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Set default deadline to 7 days from now
  useEffect(() => {
    const defaultDeadline = new Date();
    defaultDeadline.setDate(defaultDeadline.getDate() + 7);
    const formattedDate = defaultDeadline.toISOString().split('T')[0];
    setFormData(prev => ({ ...prev, deadline: formattedDate }));
  }, []);

  const categories = [
    'Plumbing', 'Cleaning', 'Electrical', 'Painting', 'Delivery', 
    'Furniture Assembly', 'Car Service', 'Gardening', 'Other'
  ];

  const priorities = ['low', 'medium', 'high'];

  const validateForm = () => {
    const newErrors = {};

    if (!formData.title.trim()) {
      newErrors.title = 'Task title is required';
    }

    if (!formData.description.trim()) {
      newErrors.description = 'Description is required';
    }

    if (!formData.amount || formData.amount <= 0) {
      newErrors.amount = 'Valid amount is required';
    }

    if (!formData.deadline) {
      newErrors.deadline = 'Deadline is required';
    } else {
      const today = new Date();
      today.setHours(0, 0, 0, 0);
      const deadlineDate = new Date(formData.deadline);
      if (deadlineDate <= today) {
        newErrors.deadline = 'Deadline must be in the future';
      }
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    // Clear error when user starts typing
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!validateForm()) {
      return;
    }

    setIsSubmitting(true);
    
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      // Create new task object
      const newTask = {
        id: `#TASK${Math.floor(Math.random() * 1000).toString().padStart(3, '0')}`,
        title: formData.title,
        description: formData.description,
        status: 'open',
        priority: formData.priority,
        amount: parseInt(formData.amount),
        deadline: formData.deadline,
        assignedTo: null,
        createdAt: 'Just now',
        bids: 0,
        category: formData.category
      };

      // Notify parent component
      onTaskCreated?.(newTask);
      
      // Reset form
      setFormData({
        title: '',
        description: '',
        priority: 'medium',
        amount: '',
        deadline: '',
        category: ''
      });
      
      // Close popup
      onClose();
      
    } catch (error) {
      console.error('Error creating task:', error);
      alert('Failed to create task. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleOverlayClick = (e) => {
    if (e.target === e.currentTarget) {
      onClose();
    }
  };

  return (
    <div className="create-task-overlay" onClick={handleOverlayClick}>
      <div className="create-task-popup">
        <div className="popup-header">
          <h2>📝 Create New Task</h2>
          <button className="close-btn" onClick={onClose}>
            ×
          </button>
        </div>

        <form className="task-form" onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="title">Task Title *</label>
            <input
              id="title"
              type="text"
              name="title"
              placeholder="e.g., Emergency Plumbing Repair"
              value={formData.title}
              onChange={handleInputChange}
              className={errors.title ? 'error' : ''}
              maxLength={100}
            />
            {errors.title && <span className="error-message">{errors.title}</span>}
          </div>

          <div className="form-group">
            <label htmlFor="category">Category</label>
            <select
              id="category"
              name="category"
              value={formData.category}
              onChange={handleInputChange}
            >
              <option value="">Select a category</option>
              {categories.map(cat => (
                <option key={cat} value={cat}>{cat}</option>
              ))}
            </select>
          </div>

          <div className="form-group">
            <label htmlFor="description">Description *</label>
            <textarea
              id="description"
              name="description"
              placeholder="Describe the task in detail..."
              value={formData.description}
              onChange={handleInputChange}
              rows={4}
              className={errors.description ? 'error' : ''}
              maxLength={500}
            />
            {errors.description && <span className="error-message">{errors.description}</span>}
          </div>

          <div className="form-row">
            <div className="form-group">
              <label htmlFor="amount">Budget (BDT) *</label>
              <input
                id="amount"
                type="number"
                name="amount"
                placeholder="2500"
                value={formData.amount}
                onChange={handleInputChange}
                min="100"
                className={errors.amount ? 'error' : ''}
              />
              {errors.amount && <span className="error-message">{errors.amount}</span>}
            </div>

            <div className="form-group">
              <label htmlFor="deadline">Deadline *</label>
              <input
                id="deadline"
                type="date"
                name="deadline"
                value={formData.deadline}
                onChange={handleInputChange}
                className={errors.deadline ? 'error' : ''}
              />
              {errors.deadline && <span className="error-message">{errors.deadline}</span>}
            </div>
          </div>

          <div className="form-group">
            <label>Priority</label>
            <div className="priority-selector">
              {priorities.map(priority => (
                <label key={priority} className="priority-option">
                  <input
                    type="radio"
                    name="priority"
                    value={priority}
                    checked={formData.priority === priority}
                    onChange={handleInputChange}
                  />
                  <span className={`priority-badge priority-${priority}`}>
                    {priority.charAt(0).toUpperCase() + priority.slice(1)}
                  </span>
                </label>
              ))}
            </div>
          </div>

          <div className="form-actions">
            <button
              type="button"
              className="btn-secondary"
              onClick={onClose}
              disabled={isSubmitting}
            >
              Cancel
            </button>
            <button
              type="submit"
              className="btn-primary"
              disabled={isSubmitting}
            >
              {isSubmitting ? (
                <>
                  <span className="spinner"></span>
                  Creating Task...
                </>
              ) : (
                'Create Task'
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default CreateTaskPopup;