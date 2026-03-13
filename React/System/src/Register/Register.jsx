import React, { useState } from 'react';
import './Register.css'
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';


function Register(){
  const [formData, setFormData] = useState({
    first_name: '',
    last_name: '',
    email: '',
    password: '',
    confirm_password: ''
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

    function containsDigitOrSymbol(str) {
  return [...str].some(char => {
    // digit check
    if (char >= '0' && char <= '9') return true;
    // symbol check (not a letter or number)
    if (!/[a-zA-Z0-9]/.test(char)) return true;
    return false;
  });
}




  const validateForm = () => {
    const newErrors = {};

    if (!formData.first_name.trim()) {
      newErrors.first_name = 'First name is required';
    }
    else if (containsDigitOrSymbol (formData.first_name)){
        newErrors.first_name = 'First name can\'t contain digits or symbols';
    }

    if (!formData.last_name.trim()) {
      newErrors.last_name = 'Last name is required';
    }
    else if (containsDigitOrSymbol (formData.last_name)){
        newErrors.last_name = 'Last name can\'t contain digits or symbols';

    }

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

    if (!formData.confirm_password) {
      newErrors.confirm_password = 'Please confirm your password';
    } else if (formData.password !== formData.confirm_password) {
      newErrors.confirm_password = 'Passwords do not match';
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
      const response = await fetch(`${API_URL}/register`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          first_name: formData.first_name.trim(),
          last_name: formData.last_name.trim(),
          email: formData.email.trim(),
          password: formData.password
        })
      });

      const data = await response.json();

      if (response.ok) {
        if (data.token && data.user){
            login(data.token , data.user)
        }

        setSuccessMessage('Registration successful! Redirecting to Vacations...');
        setFormData({
          first_name: '',
          last_name: '',
          email: '',
          password: '',
          confirm_password: ''
        });
        setErrors({});
        
        setTimeout(() => {
          console.log('Registration successful:', data);
          navigate('/main')
          // Navigate to login page
          // window.location.href = '/login';
        }, 2000);
      } else {
        if (data.error) {
          if (data.error.includes('email')) {
            setErrors({ email: data.error });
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

  const handleLoginClick = () => {
    // Navigate to login page
    // window.location.href = '/login';
    // alert('Navigate to login page');
    navigate('/')
  };

  return (
    <div className="register-page">
      <div className="register-container">
        <h2>Create Account</h2>

        {successMessage && (
          <div className="success-message">
            {successMessage}
          </div>
        )}

        <form onSubmit = {handleSubmit} className="register-form">
          <div className="form-row-two">
            <div className="form-group">
              <label htmlFor="first_name">First Name</label>
              <input
                type="text"
                id="first_name"
                name="first_name"
                value={formData.first_name}
                onChange={handleChange}
                placeholder="Enter your first name"
                className={errors.first_name ? 'error' : ''}
              />
              {errors.first_name && (
                <span className="error-message">{errors.first_name}</span>
              )}
            </div>

            <div className="form-group">
              <label htmlFor="last_name">Last Name</label>
              <input
                type="text"
                id="last_name"
                name="last_name"
                value={formData.last_name}
                onChange={handleChange}
                placeholder="Enter your last name"
                className={errors.last_name ? 'error' : ''}
              />
              {errors.last_name && (
                <span className="error-message">{errors.last_name}</span>
              )}
            </div>
          </div>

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

          <div className="form-group">
            <label htmlFor="confirm_password">Confirm Password</label>
            <input
              type="password"
              id="confirm_password"
              name="confirm_password"
              value={formData.confirm_password}
              onChange={handleChange}
              placeholder="Confirm your password"
              className={errors.confirm_password ? 'error' : ''}
            />
            {errors.confirm_password && (
              <span className="error-message">{errors.confirm_password}</span>
            )}
          </div>

          <button
            type = "submit"
            disabled={isLoading}
            className="register-btn"
          >
            {isLoading ? 'Creating Account...' : 'Register'}
          </button>
        </form>

        <div className="login-link">
          Already have an account?{' '}
          <span onClick={handleLoginClick} className="link">
            Login here
          </span>
        </div>
      </div>
    </div>
  );
};

export default Register;