// src/App.jsx
import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

// Import Pages
import Home from './pages/Home';
import Login from './pages/Login';
import Register from './pages/Register';
import AdminDashboard from './pages/AdminDashboard';


function App() {
  return (
    <Router>
      <div className="app">
        
        
        <main>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            <Route path="/admin-dashboard" element={<AdminDashboard />} />
   
            {/* 404 Page */}
            <Route path="*" element={<NotFound />} />
          </Routes>
        </main>

       
      </div>
    </Router>
  );
}

// Simple 404 Component
const NotFound = () => {
  return (
    <div style={{ 
      textAlign: 'center', 
      padding: '100px 20px',
      minHeight: '70vh'
    }}>
      <h1>404 - Page Not Found</h1>
      <p>The page you're looking for doesn't exist.</p>
      <a href="/" style={{ color: '#1a472a', fontSize: '1.2rem' }}>
        ← Back to Home
      </a>
    </div>
  );
};

export default App;