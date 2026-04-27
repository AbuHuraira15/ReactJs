import React, { useState, useMemo, useCallback } from "react";
import TaskNavBar from "./tasklist";
import TaskPopup from "./taskpopup";
import ViewBidsPopup from "./viewBids";
import './taskpage.css';
import CreateTaskPopup from './createpostpopup';
import { useMessages } from './useMessages';
import MessagesContainer from './MessagesContainer';

const TasksPage = ({ tasks, setTasks }) => {
  const [activeFilter, setActiveFilter] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedTask, setSelectedTask] = useState(null); // Details popup
  const [showBidsPopup, setShowBidsPopup] = useState(false);
  const [selectedTaskForBids, setSelectedTaskForBids] = useState(null); // Bids popup
  const [showCreatePopup, setShowCreatePopup] = useState(false);
  const { messages, success, removeMessage } = useMessages();

  // Calculate task counts
  const taskCounts = useMemo(() => {
    const counts = { open: 0, pending: 0, completed: 0 };
    tasks.forEach(task => {
      counts[task.status]++;
    });
    return counts;
  }, [tasks]);

  // Filter tasks based on active filter and search
  const filteredTasks = useMemo(() => {
    return tasks.filter(task => {
      if (activeFilter !== 'all' && task.status !== activeFilter) {
        return false;
      }
      if (searchTerm && !task.title.toLowerCase().includes(searchTerm.toLowerCase())) {
        return false;
      }
      return true;
    });
  }, [activeFilter, searchTerm, tasks]);

  // Format currency
  const formatCurrency = useCallback((amount) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'BDT',
      minimumFractionDigits: 0
    }).format(amount);
  }, []);

  // Get status config
  const getStatusConfig = (status) => {
    const config = {
      open: { label: 'Open', color: '#3b82f6', bg: 'rgba(59,130,246,0.1)' },
      pending: { label: 'Pending', color: '#f59e0b', bg: 'rgba(245,158,11,0.1)' },
      completed: { label: 'Completed', color: '#10b981', bg: 'rgba(16,185,129,0.1)' }
    };
    return config[status] || config.open;
  };

  // Get priority badge
  const getPriorityBadge = (priority) => {
    const badges = {
      high: { label: 'High', color: '#ef4444' },
      medium: { label: 'Medium', color: '#f59e0b' },
      low: { label: 'Low', color: '#10b981' }
    };
    return badges[priority] || badges.low;
  };

  // Details popup handlers
  const handleViewDetails = useCallback((task) => {
    setSelectedTask(task);
  }, []);

  const handleCloseDetailsPopup = useCallback(() => {
    setSelectedTask(null);
  }, []);

  // Bids popup handlers
  const handleViewBids = useCallback((task) => {
    setSelectedTaskForBids(task);
    setShowBidsPopup(true);
  }, []);

  const handleCloseBidsPopup = useCallback(() => {
    setShowBidsPopup(false);
    setSelectedTaskForBids(null);
  }, []);

  const handleAcceptBid = useCallback((taskId, bid) => {
    setTasks(prevTasks => prevTasks.map(t => 
      t.id === taskId 
        ? { ...t, status: 'pending', assignedTo: bid.userName } 
        : t
    ));
    setShowBidsPopup(false);
    setSelectedTaskForBids(null);
    if (selectedTask && selectedTask.id === taskId) {
      setSelectedTask(prev => ({ ...prev, status: 'pending', assignedTo: bid.userName }));
    }
    success("Offer Accepted", `You have assigned this task to ${bid.userName}.`);
  }, [selectedTask, setTasks, success]);

  const handleFinishTask = useCallback((taskId) => {
    setTasks(prevTasks => prevTasks.map(t => 
      t.id === taskId 
        ? { ...t, status: 'completed' } 
        : t
    ));
    if (selectedTask && selectedTask.id === taskId) {
      setSelectedTask(prev => ({ ...prev, status: 'completed' }));
    }
    success("Task Finished", "Task has successfully been marked as completed!");
  }, [selectedTask, setTasks, success]);

  return (
    <div className="tasks-page">
      {/* Task Navigation Bar */}
      <TaskNavBar
        activeFilter={activeFilter}
        onFilterChange={setActiveFilter}
        taskCounts={taskCounts}
        totalTasks={tasks.length}
      />

      {/* Tasks Header */}
      <div className="tasks-header">
        <div className="header-left">
          <div className="stats-overview">
            <div className="stat-item">
              <span className="stat-number">{tasks.length}</span>
              <span className="stat-label">Total Tasks</span>
            </div>
            <div className="stat-item">
              <span className="stat-number">{taskCounts.open}</span>
              <span className="stat-label">Open</span>
            </div>
          </div>
          <div className="search-container">
            <input
              type="text"
              className="task-search"
              placeholder="Search tasks..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
        </div>
        <button
          className="create-task-btn"
          onClick={() => setShowCreatePopup(true)}
        >
          ➕ Create New Task
        </button>
      </div>

      {/* Tasks List */}
      <div className="tasks-list">
        {filteredTasks.length > 0 ? (
          <div className="tasks-grid">
            {filteredTasks.map((task) => (
              <div key={task.id} className="task-card">
                <div className="task-header">
                  <div className="task-id">{task.id}</div>
                  <div className="task-status" style={{
                    backgroundColor: getStatusConfig(task.status).bg,
                    color: getStatusConfig(task.status).color
                  }}>
                    {getStatusConfig(task.status).label}
                  </div>
                </div>

                <h3 className="task-title">{task.title}</h3>
                <p className="task-description">{task.description}</p>

                <div className="task-meta">
                  <div className="meta-item">
                    <span className="meta-label">Amount</span>
                    <span className="meta-value">{formatCurrency(task.amount)}</span>
                  </div>
                  <div className="meta-item">
                    <span className="meta-label">Deadline</span>
                    <span className="meta-value">{task.deadline}</span>
                  </div>
                  <div className="meta-item">
                    <span className="meta-label">Bids</span>
                    <span className="meta-value bids-count">{task.bids}</span>
                  </div>
                </div>

                <div className="task-footer">
                  {task.assignedTo ? (
                    <div className="assigned-to">
                      <span className="assignee-avatar">{task.assignedTo.charAt(0)}</span>
                      <span className="assignee-name">{task.assignedTo}</span>
                    </div>
                  ) : (
                    <span className="unassigned">Not Assigned</span>
                  )}
                  <div className="task-actions">
                    <span className="priority-badge" style={{ color: getPriorityBadge(task.priority).color }}>
                      {getPriorityBadge(task.priority).label}
                    </span>
                    <div className="task-buttons">
                      {task.status === 'pending' && (
                        <button
                          className="action-btn"
                          style={{ backgroundColor: '#10b981', color: 'white', borderColor: '#10b981' }}
                          onClick={() => handleFinishTask(task.id)}
                        >
                          Finish Task
                        </button>
                      )}
                      <button
                        className="action-btn primary"
                        onClick={() => handleViewDetails(task)}
                      >
                        Details
                      </button>
                      {task.status === 'open' && task.bids > 0 && (
                        <button
                          className="action-btn bids"
                          onClick={() => handleViewBids(task)}
                        >
                          {task.bids} Bids
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="empty-state">
            <div className="empty-icon">📭</div>
            <h3>No tasks found</h3>
            <p>
              {searchTerm
                ? `No tasks match "${searchTerm}"`
                : `No ${activeFilter} tasks available`
              }
            </p>
            <button className="btn-primary large" onClick={() => alert('Open Create Task Form')}>Create First Task</button>
          </div>
        )}
      </div>

      {/* Details Popup */}
      {selectedTask && (
        <TaskPopup
          task={selectedTask}
          onClose={handleCloseDetailsPopup}
          onFinishTask={handleFinishTask}
          onViewBids={() => {
            handleCloseDetailsPopup();
            handleViewBids(selectedTask);
          }}
        />
      )}

      {/* Bids Popup */}
      {showBidsPopup && selectedTaskForBids && (
        <ViewBidsPopup
          task={selectedTaskForBids}
          onClose={handleCloseBidsPopup}
          onAcceptBid={(bid) => handleAcceptBid(selectedTaskForBids.id, bid)}
        />
      )}
      {/* Create Task Popup */}
      {showCreatePopup && (
        <CreateTaskPopup
          onClose={() => setShowCreatePopup(false)}
          onTaskCreated={(newTask) => {
            setTasks(prev => [newTask, ...prev]);
            setActiveFilter('all');
            success("Task Created", `Successfully posted "${newTask.title}"`);
          }}
        />
      )}

      {/* Toast Notifications container */}
      <MessagesContainer messages={messages} onCloseMessage={removeMessage} />
    </div>
  );
};

export default TasksPage;