import React from 'react';
import './taskpopup.css';

const TaskPopup = ({ task, onClose, onViewBids, onFinishTask }) => {
  const {
    id,
    title,
    description,
    status,
    priority,
    amount,
    deadline,
    assignedTo,
    createdAt,
    bids
  } = task;

  const getStatusColor = (status) => {
    switch (status.toLowerCase()) {
      case 'open': return '#28a745';
      case 'in progress': return '#ffc107';
      case 'completed': return '#007bff';
      default: return '#6c757d';
    }
  };

  const getPriorityColor = (priority) => {
    switch (priority.toLowerCase()) {
      case 'high': return '#dc3545';
      case 'medium': return '#ffc107';
      case 'low': return '#28a745';
      default: return '#6c757d';
    }
  };

  return (
    <div className="popup-overlay" onClick={onClose}>
      <div className="popup-content" onClick={(e) => e.stopPropagation()}>
        <div className="popup-header">
          <h2 className="popup-title">{title}</h2>
          <button className="close-btn" onClick={onClose}>×</button>
        </div>

        <div className="popup-body">
          <div className="task-id">ID: <span className="id-value">{id}</span></div>

          <div className="task-section">
            <h3>Details</h3>
            <p className="description">{description}</p>
          </div>

          <div className="status-grid">
            <div className="status-item">
              <span className="status-label">Status:</span>
              <span className="status-badge" style={{ backgroundColor: getStatusColor(status) }}>
                {status}
              </span>
            </div>
            
            <div className="status-item">
              <span className="status-label">Priority:</span>
              <span className="priority-badge" style={{ backgroundColor: getPriorityColor(priority) }}>
                {priority}
              </span>
            </div>

            <div className="status-item">
              <span className="status-label">Amount:</span>
              <span className="amount">${amount.toLocaleString()}</span>
            </div>

            <div className="status-item">
              <span className="status-label">Deadline:</span>
              <span className="deadline">{deadline}</span>
            </div>
          </div>

          <div className="assignee-section">
            <div className="assignee-info">
              <span className="label">Assigned to:</span>
              <span className="assignee-name">{assignedTo}</span>
            </div>
            <div className="created-info">
              <span className="label">Created:</span>
              <span className="created-date">{createdAt}</span>
            </div>
          </div>

          <div className="bids-section">
            <div className="bids-count">
              <span className="bids-number">{bids}</span>
              <span className="bids-label">Bids</span>
            </div>
          </div>
        </div>

        <div className="popup-footer">
          {task.status === 'pending' ? (
            <button className="action-btn primary" style={{backgroundColor: '#10b981', borderColor: '#10b981'}} onClick={() => { onFinishTask(task.id); onClose(); }}>Finish Task</button>
          ) : task.status === 'open' ? (
            <button className="action-btn primary" onClick={() => alert('Task Action')}>Accept Task</button>
          ) : null}
          {task.status === 'open' && task.bids > 0 && (
            <button className="action-btn secondary" onClick={() => { onClose(); onViewBids(); }}>View Bids</button>
          )}
        </div>
      </div>
    </div>
  );
};

export default TaskPopup;