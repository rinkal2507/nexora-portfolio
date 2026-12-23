
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './Login.css';

export default function Login() {
  const navigate = useNavigate();

  const [showPassword, setShowPassword] = useState(false);

  // Store email and password
  const [formData, setFormData] = useState({
    email: '',
    password: ''
  });

  // Handle input changes
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  // Login authentication
  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const response = await fetch('http://localhost:5000/api/login', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          email: formData.email,
          password: formData.password
        })
      });

      const data = await response.json();

      if (response.ok) {
        localStorage.setItem('token', data.token);
        localStorage.setItem('user', JSON.stringify(data.user));

        alert(data.message);
        navigate('/');
      } else {
        alert(data.message);
      }

    } catch (error) {
      console.log(error);
      alert('Unable to connect to server!');
    }
  };

  return (
    <section className="login-section">

      <div className="login-container">

        {/* Left Side */}
        <div className="login-left">
          <h1>Welcome to <span>Nexora.</span></h1>
          <p>
            Discover businesses, explore creative portfolios
            and connect with opportunities.
          </p>

          <div className="login-decoration">
            <div className="login-circle circle-one"></div>
            <div className="login-circle circle-two"></div>
            <div className="login-circle circle-three"></div>
            <h2>Build Your Identity.<br />Grow Your Business.</h2>
          </div>
        </div>

        {/* Right Side */}
        <div className="login-right">

          <div className="login-heading">
            <h2>Login to Your Account</h2>
            <p>Welcome back! Please enter your details.</p>
          </div>

          <form onSubmit={handleSubmit}>

            <div className="login-field">
              <label>Email Address</label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="Enter your email"
                required
              />
            </div>

            <div className="login-field">
              <label>Password</label>

              <div className="password-wrapper">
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
                  className="password-toggle"
                >
                  {showPassword ? 'Hide' : 'Show'}
                </button>
              </div>
            </div>

            <div className="login-options">
              <label className="remember-label">
                <input type="checkbox" />
                Remember me
              </label>

              <a href="/forgot-password">Forgot Password?</a>
            </div>

            <button type="submit" className="login-submit">
              Login
            </button>

          </form>

          <p className="register-text">
            Don't have an account?
            <a href="/register"> Create Account</a>
          </p>

        </div>
      </div>

    </section>
  );
}
