// src/pages/AdminDashboard.jsx
import React from 'react';
import { useNavigate } from 'react-router-dom';
import '../styles/AdminDashboard.css';

const AdminDashboard = () => {
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem('user') || '{}');

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    navigate('/login');
  };

  return (
    <div className="admin-dashboard">
      {/* Sidebar */}
      <div className="admin-sidebar">
        <div className="admin-logo">
          <h2>DIH Ethiopia</h2>
          <p>Administration</p>
        </div>

        <nav className="admin-nav">
          <a href="#" className="nav-item active">
            <span>📊</span> Dashboard
          </a>
          <a href="#" className="nav-item">
            <span>👥</span> Users
          </a>
          <a href="#" className="nav-item">
            <span>🚀</span> Innovators
          </a>
          <a href="#" className="nav-item">
            <span>👨‍🏫</span> Mentors
          </a>
          <a href="#" className="nav-item">
            <span>💰</span> Investors
          </a>
          <a href="#" className="nav-item">
            <span>📁</span> Projects
          </a>
          <a href="#" className="nav-item">
            <span>📈</span> Reports
          </a>
          <a href="#" className="nav-item">
            <span>⚙️</span> Settings
          </a>
        </nav>

        <div className="sidebar-footer">
          <div className="admin-info">
            <div className="admin-avatar">👨‍💼</div>
            <div>
              <p>{user.fullName}</p>
              <small>Administrator</small>
            </div>
          </div>
          <button onClick={handleLogout} className="logout-btn">
            Logout
          </button>
        </div>
      </div>

      {/* Main Content */}
      <div className="admin-main">
        <div className="admin-header">
          <h1>Welcome back, {user.fullName?.split(" ")[0] || "Admin"}</h1>
          <p>Digital Innovation Hub Ethiopia • Admin Portal</p>
        </div>

        <div className="dashboard-content">
          <div className="stats-grid">
            <div className="stat-card">
              <div className="stat-icon">👥</div>
              <h3>Total Users</h3>
              <p className="stat-number">248</p>
              <small>+12 this month</small>
            </div>
            <div className="stat-card">
              <div className="stat-icon">🚀</div>
              <h3>Active Projects</h3>
              <p className="stat-number">47</p>
              <small>18 in review</small>
            </div>
            <div className="stat-card">
              <div className="stat-icon">👨‍🏫</div>
              <h3>Mentors</h3>
              <p className="stat-number">32</p>
              <small>4 new</small>
            </div>
            <div className="stat-card">
              <div className="stat-icon">💰</div>
              <h3>Investors</h3>
              <p className="stat-number">18</p>
              <small>2 pending</small>
            </div>
          </div>

          <div className="recent-section">
            <h2>Recent Activity</h2>
            <div className="activity-list">
              <p>✅ New admin login detected</p>
              <p>📌 System is ready for customization</p>
              <p>💡 You can now add more features (User Management, etc.)</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;