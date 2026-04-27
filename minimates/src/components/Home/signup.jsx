import React from "react";
import Nav from "./nav";
import Footer from "./footer";
import './signup.css';
import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';

const Signup = () => {
  const [formData, setFormData] = useState({
    fullname: '',
    email: '',
    phone: '',
    address: '',
    role: 'client',
    password: '',
    confirmPassword: ''
  });
  const [errors, setErrors] = useState({});
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  const validateForm = () => {
    const newErrors = {};

    if (!formData.fullname.trim() || formData.fullname.length < 2) {
      newErrors.fullname = 'Full name must be at least 2 characters';
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formData.email)) {
      newErrors.email = 'Enter valid email address';
    }

    const phoneRegex = /^[0-9]{10}$/;
    if (!phoneRegex.test(formData.phone.replace(/\D/g, ''))) {
      newErrors.phone = 'Enter valid 10-digit phone number';
    }

    if (formData.address.trim().length < 10) {
      newErrors.address = 'Address must be at least 10 characters';
    }

    if (formData.password.length < 6) {
      newErrors.password = 'Password must be at least 6 characters';
    }

    if (formData.password !== formData.confirmPassword) {
      newErrors.confirmPassword = 'Passwords do not match';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const togglePassword = (type) => {
    if (type === 'password') setShowPassword(!showPassword);
    if (type === 'confirm') setShowConfirmPassword(!showConfirmPassword);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!validateForm()) return;

    setLoading(true);
    
    try {
      await new Promise(resolve => setTimeout(resolve, 2000));
      localStorage.setItem('user', JSON.stringify(formData));
      alert('Signup successful!');
      navigate('/user');
    } catch (error) {
      console.error('Signup error:', error);
      alert('Signup failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
    <Nav />
    <div className="signup-container">
      {/* Left Branding */}
      <div className="signup-left">
        <div className="brand">
          <div className="logo">
            <span className="logo-icon">🚀</span>
            <h2>Minimates</h2>
          </div>
          <h1>Create Account</h1>
          <p>Join as Client or Worker - Complete your profile!</p>
          <div className="features">
            <div className="feature"><span>👥</span><span>Client or Worker</span></div>
            <div className="feature"><span>📍</span><span>Full Address</span></div>
            <div className="feature"><span>✅</span><span>Verified Users</span></div>
          </div>
          <p className="login-link">
            Already have account? <Link to="/login">Login here</Link>
          </p>
        </div>
      </div>

      {/* Right Form */}
      <div className="signup-right">
        <div className="form-container">
          <div className="form-header">
            <h2>Sign Up</h2>
            <p>Complete your profile in 1 minute</p>
          </div>

          <form onSubmit={handleSubmit} className="signup-form">
            {/* Full Name */}
            <div className="input-group">
              <label htmlFor="fullname">Full Name *</label>
              <input
                type="text"
                id="fullname"
                name="fullname"
                value={formData.fullname}
                onChange={handleChange}
                placeholder="John Doe"
                required
              />
              {errors.fullname && <span className="error">{errors.fullname}</span>}
            </div>

            {/* Email */}
            <div className="input-group">
              <label htmlFor="email">Email Address *</label>
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="john@example.com"
                required
              />
              {errors.email && <span className="error">{errors.email}</span>}
            </div>

            {/* Phone */}
            <div className="input-group">
              <label htmlFor="phone">Phone Number *</label>
              <input
                type="tel"
                id="phone"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                placeholder="9876543210"
                maxLength={10}
                required
              />
              {errors.phone && <span className="error">{errors.phone}</span>}
            </div>

            {/* Address - NEW FIELD */}
            <div className="input-group">
              <label htmlFor="address">Address *</label>
              <textarea
                id="address"
                name="address"
                value={formData.address}
                onChange={handleChange}
                placeholder="Enter your full address (street, city, state, pincode)"
                rows={3}
                required
              />
              {errors.address && <span className="error">{errors.address}</span>}
            </div>

            {/* Role Selection */}
            <div className="input-group">
              <label>Role *</label>
              <div className="role-buttons">
                <button
                  type="button"
                  className={`role-btn ${formData.role === 'client' ? 'active' : ''}`}
                  onClick={() => setFormData(prev => ({ ...prev, role: 'client' }))}
                >
                  👤 Client
                </button>
                <button
                  type="button"
                  className={`role-btn ${formData.role === 'worker' ? 'active' : ''}`}
                  onClick={() => setFormData(prev => ({ ...prev, role: 'worker' }))}
                >
                  👷 Worker
                </button>
              </div>
            </div>

            {/* Password */}
            <div className="input-group">
              <label htmlFor="password">Password *</label>
              <div className="password-wrapper">
                <input
                  type={showPassword ? 'text' : 'password'}
                  id="password"
                  name="password"
                  value={formData.password}
                  onChange={handleChange}
                  placeholder="Create password (6+ chars)"
                  minLength={6}
                  required
                />
                <button
                  type="button"
                  className="password-toggle"
                  onClick={() => togglePassword('password')}
                  aria-label="Toggle password visibility"
                >
                  {showPassword ? '🙈' : '👁️'}
                </button>
              </div>
              {errors.password && <span className="error">{errors.password}</span>}
            </div>

            {/* Confirm Password */}
            <div className="input-group">
              <label htmlFor="confirmPassword">Confirm Password *</label>
              <div className="password-wrapper">
                <input
                  type={showConfirmPassword ? 'text' : 'password'}
                  id="confirmPassword"
                  name="confirmPassword"
                  value={formData.confirmPassword}
                  onChange={handleChange}
                  placeholder="Confirm your password"
                  required
                />
                <button
                  type="button"
                  className="password-toggle"
                  onClick={() => togglePassword('confirm')}
                  aria-label="Toggle confirm password visibility"
                >
                  {showConfirmPassword ? '🙈' : '👁️'}
                </button>
              </div>
              {errors.confirmPassword && <span className="error">{errors.confirmPassword}</span>}
            </div>

            {/* Terms Checkbox */}
            <label className="checkbox-container">
              <input type="checkbox" required />
              <span className="checkmark"></span>
              I agree to <a href="#" target="_blank">Terms of Service</a> and 
              <a href="#" target="_blank"> Privacy Policy</a>
            </label>

            {/* Submit Button */}
            <button 
              type="submit" 
              className="submit-btn"
              disabled={loading}
            >
              {loading ? (
                <>
                  <div className="spinner"></div>
                  Creating Account...
                </>
              ) : (
                'Create Account'
              )}
            </button>
          </form>
        </div>
      </div>
    </div>
    <Footer />
    </>
  );
};

export default Signup;