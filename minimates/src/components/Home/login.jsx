import React from "react";
import './login.css';
import Nav from './nav'
import Footer from "./footer";
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import apple from '../images/apple.png'
import google from '../images/google.png'

const Login = () => {
  const navigate = useNavigate();
  const [mobile, setMobile] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);
  const [loading, setLoading] = useState(false);
  const [mobileError, setMobileError] = useState('');

  const handleMobileChange = (e) => {
    const value = e.target.value.replace(/\D/g, '').slice(0, 10);
    setMobile(value);
    
    if (value.length === 10) {
      setMobileError('');
    } else {
      setMobileError('Enter valid 10-digit mobile number');
    }
  };

  const togglePassword = () => {
    setShowPassword(!showPassword);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (mobile.length !== 10 || password.length < 6) {
      alert('Please enter valid mobile number and password');
      return;
    }

    setLoading(true);
    
    // Simulate API call
    try {
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      // Setup a mock user if none exists in localStorage, or update it
      const existingUser = JSON.parse(localStorage.getItem('user') || '{}');
      if (!existingUser.fullname) {
        localStorage.setItem('user', JSON.stringify({
          fullname: 'Demo User',
          phone: mobile,
          role: 'client',
          email: 'demo@minimates.com'
        }));
      }

      alert('Login successful!');
      navigate('/user');
    } catch (error) {
      console.error('Login error:', error);
      alert('Login failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
    <Nav />
    <div className="login-container">
      {/* Left Side - Branding */}
      <div className="login-left">
        <div className="brand">
          <div className="logo">
            <span className="logo-icon">🚀</span>
            <h2>Minimates</h2>
          </div>
          <h1>Welcome Back!</h1>
          <p>Login to continue managing your tasks and helpers.</p>
          <div className="features">
            <div className="feature">
              <span>🔒</span><span>Secure Login</span>
            </div>
            <div className="feature">
              <span>⚡</span><span>Fast Access</span>
            </div>
            <div className="feature">
              <span>📱</span><span>Mobile First</span>
            </div>
          </div>
          <p className="signup-link">
            Don't have an account? <a href="/signup">Sign up here</a>
          </p>
        </div>
      </div>

      {/* Right Side - Form */}
      <div className="login-right">
        <div className="form-container">
          <div className="form-header">
            <h2>Login to Your Account</h2>
            <p>Enter your mobile number and password</p>
          </div>

          <form onSubmit={handleSubmit} className="login-form">
            <div className="input-group">
              <label htmlFor="mobile">Mobile Number</label>
              <div className="input-wrapper">
                <span className="input-icon"></span>
                <input
                  type="tel"
                  id="mobile"
                  value={mobile}
                  onChange={handleMobileChange}
                  placeholder="Enter 10-digit mobile number"
                  maxLength={10}
                  required
                  autoComplete="tel"
                />
              </div>
              {mobileError && <span className="error-message">{mobileError}</span>}
            </div>

            <div className="input-group">
              <label htmlFor="password">Password</label>
              <div className="input-wrapper">
                <span className="input-icon"></span>
                <input
                  type={showPassword ? 'text' : 'password'}
                  id="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter your password"
                  minLength={6}
                  required
                  autoComplete="current-password"
                />
                <button
                  type="button"
                  className="toggle-password"
                  onClick={togglePassword}
                >
                  {showPassword ? '🙈' : '👁️'}
                </button>
              </div>
            </div>

            <div className="form-options">
              <label className="checkbox-container">
                <input
                  type="checkbox"
                  checked={rememberMe}
                  onChange={(e) => setRememberMe(e.target.checked)}
                />
                <span className="checkmark"></span>
                Remember me
              </label>
              <a href="#" className="forgot-password">Forgot Password?</a>
            </div>

            <button 
              type="submit" 
              className="submit-btn"
              disabled={loading || mobile.length !== 10 || password.length < 6}
            >
              <span className="btn-text">{loading ? 'Logging in...' : 'Login'}</span>
              {loading && <div className="loading-spinner"></div>}
            </button>
          </form>

          <div className="form-divider">
            <span>or</span>
          </div>

          <div className="social-login">
            <button className="social-btn google-btn" type="button">
              <img src={google} alt="Google" />
              Continue with Google
            </button>
            <button className="social-btn apple-btn" type="button">
              <img src={apple} alt="Apple" />
              Continue with Apple
            </button>
          </div>
        </div>
      </div>
    </div>
    <Footer />
    </>
  );
};

export default Login;