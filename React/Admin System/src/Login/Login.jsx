import React, { useEffect, useState } from 'react';
import { useNavigate } from "react-router-dom";
import './Login.css';
import { useAuth } from '../context/AuthContext';


function Login() {
  const [formData, setFormData] = useState({
    email: '',
    password: ''
  });
  const {login , user , isAuthenticated} = useAuth();
  const [errors, setErrors] = useState({});
  const [successMessage, setSuccessMessage] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();

  const API_URL = 'http://localhost:8000';

 


    useEffect(() => {
    // Redirect if not authenticated
    if (isAuthenticated()) {
        console.log("user logged in, redirecting to stats");
        navigate('/stats');
        return;
    }
    }, [isAuthenticated , navigate]);


  // Email validation matching backend logic
  const isEmailValid = (email) => {
    if ((email.match(/@/g) || []).length !== 1) return false;
    
    const atIndex = email.indexOf('@');
    const lastDotIndex = email.lastIndexOf('.');
    
    if (atIndex !== 0 && 
        atIndex + 1 < lastDotIndex && 
        /[a-zA-Z]/.test(email[atIndex + 1]) && 
        lastDotIndex !== email.length - 1) {
      return true;
    }
    return false;
  };

  const validateForm = () => {
    const newErrors = {};

    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!isEmailValid(formData.email)) {
      newErrors.email = 'Invalid email format';
    }

    if (!formData.password) {
      newErrors.password = 'Password is required';
    } else if (formData.password.length < 4) {
      newErrors.password = 'Password must be at least 4 characters';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }));
    }
    setSuccessMessage('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!validateForm()) return;

    setIsLoading(true);

    try {
      const response = await fetch(`${API_URL}/api/login/`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          email: formData.email.trim(),
          password: formData.password
        })
      });

      const data = await response.json();

      if (response.ok) {
        console.log("Login response data:", data);
        
            login(data.token , data.user) ;

        setSuccessMessage('Login successful! Redirecting...');
        setFormData({ email: '', password: '' });
        setErrors({});
        
        setTimeout(() => {
          console.log('Login successful:', data);
          navigate("/stats");
        }, 1500);
      } else {
        // Handle errors from Django backend
        if (data.error) {
          if (data.error.includes('Email') || data.error.includes('email')) {
            setErrors({ email: data.error, password: '' });
          } else if (data.error.includes('password') || data.error.includes('Password')) {
            setErrors({ password: data.error });
          } else if (data.error.includes('Admin') || data.error.includes('Denied')) {
            setErrors({ email: data.error });
          } else {
            setErrors({ email: data.error });
          }
        }
      }
    } catch (error) {
      setErrors({ 
        email: 'Connection error. Please check if the Django server is running on port 8000.' 
      });
      console.error('Error:', error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="admin-login-page">
      <div className="admin-login-container">
        <div className="admin-header">
          <div className="admin-icon">🔐</div>
          <h2>Admin Login</h2>
          <p className="admin-subtitle">Django Server Access</p>
        </div>

        {successMessage && (
          <div className="success-message">
            {successMessage}
          </div>
        )}

        <form onSubmit={handleSubmit} className="admin-login-form">
          <div className="form-group">
            <label htmlFor="email">Admin Email</label>
            <input
              type="email"
              id="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="Enter admin email"
              className={errors.email ? 'error' : ''}
            />
            {errors.email && (
              <span className="error-message">{errors.email}</span>
            )}
          </div>

          <div className="form-group">
            <label htmlFor="password">Password</label>
            <input
              type="password"
              id="password"
              name="password"
              value={formData.password}
              onChange={handleChange}
              placeholder="Enter password"
              className={errors.password ? 'error' : ''}
            />
            {errors.password && (
              <span className="error-message">{errors.password}</span>
            )}
          </div>

          <button
            type='submit'
            disabled={isLoading}
            className="admin-login-btn"
          >
            {isLoading ? 'Logging in...' : 'Login as Admin'}
          </button>
        </form>

        <div className="server-info">
          <span className="info-icon">ℹ️</span>
          <span className="info-text">Admin access only</span>
        </div>
      </div>
    </div>
  );
}

export default Login;