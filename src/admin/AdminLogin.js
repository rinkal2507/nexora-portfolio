
import React, { useState } from 'react';
import './AdminLogin.css';
import { useNavigate } from 'react-router-dom';

export default function AdminLogin() {
  const [showPassword, setShowPassword] = useState(false);
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    email: '',
    password: ''
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

 
const handleSubmit = async (e) => {
  e.preventDefault();

  try {
    const response = await fetch('http://localhost:5000/api/admin/login', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(formData)
    });

    const data = await response.json();

    if (response.ok) {
      // Store admin authentication token
      localStorage.setItem('adminToken', data.token);

      alert('Admin login successful!');

      // Redirect to admin dashboard
      navigate('/admin-dashboard');

    } else {
      alert(data.message || 'Invalid email or password');
    }

  } catch (error) {
    console.error('Admin Login Error:', error);

    alert('Unable to connect to the server. Please try again.');
  }
};


  return (
    <div className="admin-login-page">

      <div className="admin-login-card">

        {/* Left Side */}
        <div className="admin-login-left">

          <div className="admin-brand">
            <div className="admin-brand-icon">N</div>
            <span>NEXORA <small>ADMIN</small></span>
          </div>

          <div className="admin-welcome">
            <span className="admin-tag">CONTROL CENTER</span>

            <h1>
              Manage Your
              <span> Digital World.</span>
            </h1>

            <p>
              Welcome to your administration workspace.
              Manage portfolios, businesses, users and
              website inquiries from one place.
            </p>
          </div>

          <div className="admin-visual">
            <div className="visual-circle circle-a"></div>
            <div className="visual-circle circle-b"></div>
            <div className="visual-circle circle-c"></div>

            <div className="visual-content">
              <div className="visual-icon">✦</div>
              <h2>Everything<br />Under Control.</h2>
              <p>One platform. Complete control.</p>
            </div>
          </div>

          <div className="admin-left-footer">
            © 2026 Nexora. All rights reserved.
          </div>

        </div>

        {/* Right Side */}
        <div className="admin-login-right">

          <div className="admin-login-heading">
            <span className="admin-login-label">
              ADMINISTRATOR ACCESS
            </span>

            <h2>Welcome Back!</h2>

            <p>
              Sign in to access your admin dashboard.
            </p>
          </div>

          <form onSubmit={handleSubmit}>

            <div className="admin-form-group">
              <label>Email Address</label>

              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="admin@example.com"
                required
              />
            </div>

            <div className="admin-form-group">
              <label>Password</label>

              <div className="admin-password-box">
                <input
                  type={showPassword ? 'text' : 'password'}
                  name="password"
                  value={formData.password}
                  onChange={handleChange}
                  placeholder="Enter your password"
                  required
                />

                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                >
                  {showPassword ? 'Hide' : 'Show'}
                </button>
              </div>
            </div>

            <div className="admin-login-options">
              <label>
                <input type="checkbox" />
                Remember me
              </label>

              <a href="/admin/forgot-password">
                Forgot Password?
              </a>
            </div>

            <button type="submit" className="admin-login-btn">
              Sign In to Dashboard
              <span>→</span>
            </button>

          </form>

          <div className="admin-security-note">
            <span>🔒</span>
            Secure access for authorized administrators only.
          </div>

          <div className="admin-back-home">
            <a href="/">← Back to Nexora Website</a>
          </div>

        </div>

      </div>

    </div>
  );
}
