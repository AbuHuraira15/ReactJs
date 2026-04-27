import React, { useState, useCallback, useMemo, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import './dashboard.css';
import Task from "./task";

import DashboardContent from "./dashboardContent";
import { mockTasks, mockMessages } from "./mockData";
import SettingsContent from "./settings";
import WalletContent from "./wallet";
import ProfileContent from "./ProfileContent";


const Dashboard = () => {
  const [activeTab, setActiveTab] = useState('Dashboard');
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const navigate = useNavigate();

  // GLOBAL LIFTED STATES
  const [tasks, setTasks] = useState(mockTasks);
  const [walletBalance, setWalletBalance] = useState(12450);
  const [messages] = useState(mockMessages);
  const [user, setUser] = useState({
    name: 'Sarah Johnson',
    role: 'Client',
    email: 'sarah@example.com',
    avatar: 'SJ'
  });

  useEffect(() => {
    const savedUser = localStorage.getItem('user');
    if (savedUser) {
      try {
        const parsed = JSON.parse(savedUser);
        setUser({
          name: parsed.fullname || 'Sarah Johnson',
          role: parsed.role ? parsed.role.charAt(0).toUpperCase() + parsed.role.slice(1) : 'Client',
          email: parsed.email || 'sarah@example.com',
          avatar: parsed.fullname ? parsed.fullname.charAt(0).toUpperCase() : 'SJ'
        });
      } catch (e) { console.error(e); }
    }
  }, []);

  const handleAcceptBid = useCallback((taskId, bid) => {
    setTasks(prevTasks => prevTasks.map(t => 
      t.id === taskId 
        ? { ...t, status: 'pending', assignedTo: bid.userName } 
        : t
    ));
  }, []);

  const handleFinishTask = useCallback((taskId) => {
    setTasks(prevTasks => prevTasks.map(t => 
      t.id === taskId 
        ? { ...t, status: 'completed' } 
        : t
    ));
    setWalletBalance(prev => prev + 500); // Add dummy money when task is completed
  }, []);

  // Menu items
  const menuItems = useMemo(() => [
    { id: 'Dashboard', label: 'Dashboard', icon: '📊' },
    { id: 'tasks', label: 'Tasks', icon: '📋', count: tasks.filter(t => t.status !== 'completed').length },
    { id: 'messages', label: 'Messages', icon: '💬', count: messages.filter(m => m.unread).length },
    { id: 'wallet', label: 'Wallet', icon: '💳' },
    { id: 'profile', label: 'Profile', icon: '👤' },
    { id: 'settings', label: 'Settings', icon: '⚙️' }
  ], [tasks, messages]);

  // Event handlers
  const handleTabChange = useCallback((tabId) => {
    setActiveTab(tabId);
    setSidebarOpen(false);
  }, []);

  const logout = useCallback(() => {
    localStorage.removeItem('user');
    navigate('/login', { replace: true });
  }, [navigate]);

  // Render dynamic content
  const renderContent = useCallback(() => {
    switch (activeTab) {
      case 'Dashboard':
        return <DashboardContent onTabChange={handleTabChange} tasks={tasks} user={user} />;
      case 'tasks':
        return <Task tasks={tasks} setTasks={setTasks} handleAcceptBid={handleAcceptBid} handleFinishTask={handleFinishTask} />;
      case 'messages':
        return <MessagesContent messages={messages} />;
      case 'wallet':
        return <WalletContent walletBalance={walletBalance} setWalletBalance={setWalletBalance} />;
      case 'profile':
        return <ProfileContent user={user} setUser={setUser} />;
      case 'settings':
        return <SettingsContent />;
      default:
        return <DashboardContent onTabChange={handleTabChange} tasks={tasks} user={user} />;
    }
  }, [activeTab, handleTabChange, tasks, messages, walletBalance, user, handleAcceptBid, handleFinishTask]);

  return (
    <div className="dashboard-wrapper">
      {/* Sidebar */}
      <aside className={`sidebar ${sidebarOpen ? 'open' : ''}`} aria-hidden={!sidebarOpen}>
        <div className="sidebar-header">
          <div className="user-card">
            <div className="avatar">{user.avatar}</div>
            <div>
              <h3>{user.name}</h3>
              <span className="role-badge">{user.role}</span>
            </div>
          </div>
          <button 
            className="sidebar-toggle" 
            onClick={() => setSidebarOpen(false)}
            aria-label="Close sidebar"
          >
            ×
          </button>
        </div>

        <nav className="sidebar-nav" role="navigation" aria-label="Main navigation">
          {menuItems.map(item => (
            <button
              key={item.id}
              className={`nav-item ${activeTab === item.id ? 'active' : ''}`}
              onClick={() => handleTabChange(item.id)}
              aria-current={activeTab === item.id ? 'page' : undefined}
            >
              <span className="nav-icon" aria-hidden="true">{item.icon}</span>
              <span className="nav-label">{item.label}</span>
              {item.count && <span className="nav-badge">{item.count}</span>}
            </button>
          ))}
        </nav>

        <div className="sidebar-footer">
          <button className="logout-btn" onClick={logout}>
            <span aria-hidden="true">🚪</span> Logout
          </button>
        </div>
      </aside>

      {/* Overlay */}
      {sidebarOpen && (
        <div 
          className="sidebar-overlay" 
          onClick={() => setSidebarOpen(false)}
          role="button"
          tabIndex={0}
          aria-label="Close sidebar"
          onKeyDown={(e) => e.key === 'Escape' && setSidebarOpen(false)}
        />
      )}

      {/* Main Content */}
      <div className="main-content">
        {/* Topbar */}
        <header className="topbar" role="banner">
          <button 
            className="menu-btn" 
            onClick={() => setSidebarOpen(true)}
            aria-label="Open sidebar"
            aria-expanded={sidebarOpen}
          >
            <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path d="M3 6h18M3 12h18M3 18h18" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
            </svg>
          </button>
          
          <div className="topbar-right">
            <div className="search-bar">
              <label htmlFor="global-search" className="sr-only">Search tasks, helpers</label>
              <input 
                id="global-search"
                type="text" 
                className="search-input"
                placeholder="Search tasks, helpers..."
              />
              <button className="search-btn" aria-label="Search" onClick={() => alert('Search triggered')}>
                🔍
              </button>
            </div>
            
            <div className="topbar-actions">
              <button className="action-btn notification" aria-label="4 notifications" onClick={() => alert('Opening notifications...')}>
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M18 8a6 6 0 1 0-12 0c0 7-3 9-3 9h18s-3-2-3-9z"/>
                  <circle cx="19" cy="6" r="2"/>
                </svg>
                <span className="badge">4</span>
              </button>
              
              <button className="action-btn profile" aria-label={`Profile: ${user.name}`} onClick={() => alert('Opening profile menu...')}>
                <div className="avatar-small">{user.avatar}</div>
              </button>
            </div>
          </div>
        </header>

        {/* Page Content */}
        <main className="page-content" role="main">
          <div className="content-header">
            <h1 className="page-title">
              {menuItems.find(item => item.id === activeTab)?.label || 'Dashboard'}
            </h1>
          </div>
          <div className="page-content-inner">
            {renderContent()}
          </div>
        </main>
      </div>
    </div>
  );
};



const MessagesContent = ({ messages }) => {
  const unreadCount = messages.filter(m => m.unread).length;
  return (
  <div className="content-card">
    <div className="content-header">
      <h2 className="content-subtitle">Messages ({unreadCount} unread)</h2>
    </div>
    <div className="messages-list">
      {messages.map(msg => (
        <div key={msg.id} className={`message-item ${msg.unread ? 'unread' : ''}`}>
          <div className="message-avatar">{msg.avatar}</div>
          <div className="message-content">
            <div className="message-meta">
              <span className="message-sender">{msg.sender}</span>
              <span className="message-time">{msg.time}</span>
            </div>
            <p>{msg.content}</p>
          </div>
        </div>
      ))}
    </div>
  </div>
)};

// Bottom components detached successfully
export default Dashboard;