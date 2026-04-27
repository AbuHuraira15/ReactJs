import './tasklist.css';
import React, { useState } from 'react';


const TaskNavBar = ({ 
  activeFilter = 'all', 
  onFilterChange, 
  taskCounts = {},
  totalTasks = 0 
}) => {
  const [hoveredTab, setHoveredTab] = useState(null);

  const filters = [
    { id: 'all', label: 'All Tasks', icon: '📋' },
    { id: 'open', label: 'Open', icon: '⭕', count: taskCounts.open || 0 },
    { id: 'pending', label: 'Pending', icon: '⏳', count: taskCounts.pending || 0 },
    { id: 'completed', label: 'Completed', icon: '✅', count: taskCounts.completed || 0 },
  ];

  const handleFilterClick = (filterId) => {
    onFilterChange?.(filterId);
  };

  const getTabClasses = (filterId) => {
    const baseClasses = 'task-tab';
    const isActive = activeFilter === filterId;
    const isHovered = hoveredTab === filterId;
    
    return `${baseClasses} ${isActive ? 'active' : ''} ${isHovered ? 'hover' : ''}`;
  };

  return (
    <nav className="task-nav-bar" role="navigation" aria-label="Task filters">
      <div className="task-nav-container">
        <div className="task-nav-left">
          <div className="task-stats">
            <span className="total-tasks">{totalTasks}</span>
            <span className="tasks-label">Total Tasks</span>
          </div>
        </div>

        <div className="task-nav-tabs">
          {filters.map((filter) => (
            <button
              key={filter.id}
              className={getTabClasses(filter.id)}
              onClick={() => handleFilterClick(filter.id)}
              onMouseEnter={() => setHoveredTab(filter.id)}
              onMouseLeave={() => setHoveredTab(null)}
              aria-pressed={activeFilter === filter.id}
              aria-label={`${filter.label} (${filter.count || 0})`}
              role="tab"
            >
              <span className="tab-icon" aria-hidden="true">{filter.icon}</span>
              <span className="tab-label">{filter.label}</span>
              {filter.count > 0 && (
                <span className="tab-count">
                  {filter.count}
                </span>
              )}
            </button>
          ))}
        </div>

        <div className="task-nav-right">
        </div>
      </div>

      {/* Active filter indicator */}
      <div 
        className="active-indicator"
        style={{
          '--active-position': `${Array.from(filters).findIndex(f => f.id === activeFilter) * 25}%`
        }}
      />
    </nav>
  );
};

export default TaskNavBar;