import React from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import './Navbar.css';
import { useAuth } from '../context/AuthContext';

    const Navbar = () => {
    const navigate = useNavigate();
    const location = useLocation();
    
    // Check if user is logged in
    const { isAuthenticated, logout } = useAuth();

    const handleLogout = () => {
    logout();
    navigate('/');
    };

  const isActive = (path) => {
    return location.pathname === path ? 'active' : '';
  };

  return (
    <nav className="navbar">
      <div className="navbar-container">
        {/* Logo */}
        <div className="navbar-logo" onClick={() => navigate('/')}>
          <span className="logo-icon">✈️</span>
          <span className="logo-text">VacationHub</span>
        </div>

        {/* Navigation Links */}
        <div className="navbar-links">
          <button 
            className={`nav-link ${isActive('/')}`}
            onClick={() => navigate('/')}
          >
            🏠 Home
          </button>
          
          <button 
            className={`nav-link ${isActive('/about')}`}
            onClick={() => navigate('/about')}
          >
            ℹ️ About
          </button>

          {/* Show Stats only if logged in */}
          {isAuthenticated() && (
            <button 
              className={`nav-link ${isActive('/statistics')}`}
              onClick={() => navigate('/stats')}
            >
              📊 Stats
            </button>
          )}

          {/* Login/Logout */}
          {isAuthenticated() ? (
            <button 
              className="nav-link logout-btn"
              onClick={handleLogout}
            >
              🚪 Logout
            </button>
          ) : (
            <button 
              className={`nav-link login-btn ${isActive('/login')}`}
              onClick={() => navigate('/login')}
            >
              🔐 Login
            </button>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;