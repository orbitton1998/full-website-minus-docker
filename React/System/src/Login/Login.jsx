import React, { useState } from 'react';
import {useNavigate} from "react-router-dom" ;
import './Login.css';
import { useAuth } from '../context/AuthContext';

function Login(){
  const [formData, setFormData] = useState({
    email: '',
    password: ''
  });
  const [errors, setErrors] = useState({});
  const [successMessage, setSuccessMessage] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate() ; 
  const {login} = useAuth() ;

  const API_URL = 'http://localhost:5000';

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

  const handleRegisterClick=()=>{
        navigate("/register")

  }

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
      const response = await fetch(`${API_URL}/login`, {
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
        console.log("login response data :" , data)
        // localStorage.setItem("token" , data.token) ; 
        // localStorage.setItem("role_id" , data.user.role_id) ; 
        // localStorage.setItem("user_id" , data.user.user_id) ; 
        login(data.token , data.user) ;


        setSuccessMessage('Login successful! Redirecting...');
        setFormData({ email: '', password: '' });
        setErrors({});
        
        setTimeout(() => {
          console.log('Login successful:', data);
          navigate("/main")
          // Navigate to dashboard or home page
          // window.location.href = '/dashboard';
        }, 1500);
      } else {
        if (data.error) {
          if (data.error.includes('Email') || data.error.includes('incorrect')) {
            setErrors({ email: data.error, password: '' });
          } else if (data.error.includes('password')) {
            setErrors({ password: data.error });
          } else {
            setErrors({ email: data.error });
          }
        }
      }
    } catch (error) {
      setErrors({ 
        email: 'Connection error. Please check if the server is running.' 
      });
      console.error('Error:', error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="login-page">
      <div className="login-container">
        <h2>Welcome Back</h2>

        {successMessage && (
          <div className="success-message">
            {successMessage}
          </div>
        )}

        <form onSubmit={handleSubmit} className="login-form">
          <div className="form-group">
            <label htmlFor="email">Email</label>
            <input
              type="email"
              id="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="Enter your email"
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
              placeholder="Enter your password"
              className={errors.password ? 'error' : ''}
            />
            {errors.password && (
              <span className="error-message">{errors.password}</span>
            )}
          </div>

          <button
            type='submit'
            disabled={isLoading}
            className="login-btn"
          >
            {isLoading ? 'Logging in...' : 'Login'}
          </button>
        </form>

        <div className="register-link">
          Don't have an account?{' '}
          <span onClick={handleRegisterClick} className="link">
            Register here
          </span>
        </div>
      </div>
    </div>
  );
};

export default Login;