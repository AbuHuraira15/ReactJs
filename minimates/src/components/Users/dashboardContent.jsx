import React from "react";
import './dashboard.css';

// Dashboard Content
const DashboardContent = ({ onTabChange, tasks = [], user = {} }) => {
  const activeCount = tasks.filter(t => t.status === 'open' || t.status === 'pending').length;
  const completedCount = tasks.filter(t => t.status === 'completed').length;
  const pendingBids = tasks.filter(t => t.status === 'open').reduce((sum, t) => sum + (t.bids || 0), 0);

  const stats = [
    { title: 'Active Tasks', value: activeCount, change: '+1', trend: 'up', color: 'blue' },
    { title: 'Completed', value: completedCount, change: '+2', trend: 'up', color: 'green' },
    { title: 'Pending Bids', value: pendingBids, change: '0', trend: 'up', color: 'orange' },
  ];

  const recentTasks = tasks.slice(0, 3).map(t => ({
    id: t.id,
    title: t.title,
    status: t.status,
    amount: t.amount,
    date: t.createdAt
  }));

  const formatCurrency = (amount) => new Intl.NumberFormat('en-BD', {
    style: 'currency',
    currency: 'BDT',
    minimumFractionDigits: 0
  }).format(amount);

  return (
    <>
      <section className="stats-hero">
        <div className="welcome">
          <h2 className="welcome-title">Good Morning, {user.name ? user.name.split(' ')[0] : 'User'}!</h2>
          <p className="welcome-subtitle">Here's what's happening with your work today.</p>
        </div>
        <div className="quick-actions">
          <button className="quick-action primary" onClick={() => onTabChange('tasks')}>➕ Post Task</button>
          <button className="quick-action secondary" onClick={() => onTabChange('messages')}>💬 Messages</button>
        </div>
      </section>

      <div className="grid-container">
        <section className="stats-section">
          <div className="stats-grid">
            {stats.map((stat, index) => (
              <article key={index} className={`stat-card ${stat.color}`}>
                <div className="stat-header">
                  <h3>{stat.value}</h3>
                  <span className={`trend ${stat.trend}`}>{stat.change}</span>
                </div>
                <p>{stat.title}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="tasks-section">
          <div className="section-header">
            <h2>Recent Tasks</h2>
            <button onClick={() => onTabChange('tasks')} className="view-all" style={{background: 'none', border: 'none', cursor: 'pointer', fontSize: '1rem', fontWeight: '500'}}>View All →</button>
          </div>
          <div className="tasks-grid">
            {recentTasks.map(task => (
              <article key={task.id} className="task-card">
                <div className="task-header">
                  <span className="task-id">{task.id}</span>
                  <span className={`status-badge ${task.status}`}>
                    {task.status.replace('-', ' ').toUpperCase()}
                  </span>
                </div>
                <h3 className="task-title">{task.title}</h3>
                <div className="task-footer">
                  <div className="task-amount">{formatCurrency(task.amount)}</div>
                  <div className="task-date">{task.date}</div>
                </div>
              </article>
            ))}
          </div>
        </section>
      </div>
    </>
  );
};
export default DashboardContent