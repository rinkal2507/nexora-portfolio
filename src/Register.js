
import React, { useState } from 'react';
import './Register.css';

export default function Register() {
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    password: '',
    confirmPassword: ''
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  
const handleSubmit = async (e) => {
  e.preventDefault();

  if (formData.password !== formData.confirmPassword) {
    alert('Passwords do not match!');
    return;
  }

  try {
    const response = await fetch('http://localhost:5000/api/register', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        fullName: formData.fullName,
        email: formData.email,
        password: formData.password
      })
    });

    const data = await response.json();

    if (response.ok) {
      alert(data.message);

      setFormData({
        fullName: '',
        email: '',
        password: '',
        confirmPassword: ''
      });
    } else {
      alert(data.message);
    }

  } catch (error) {
    console.log(error);
    alert('Unable to connect to server!');
  }
};


  return (
    <section className="register-section">
      <div className="register-container">

        <div className="register-left">
          <h2>Nexora<span>.</span></h2>
          <h1>Start Your Journey With Us!</h1>
          <p>
            Create your account and discover a platform
            where businesses build their identity.
          </p>
        </div>

        <div className="register-right">
          <h2>Create Account</h2>
          <p>Enter your details to get started.</p>

          <form onSubmit={handleSubmit}>

            <div className="register-field">
              <label>Full Name</label>
              <input
                type="text"
                name="fullName"
                placeholder="Enter your full name"
                value={formData.fullName}
                onChange={handleChange}
                required
              />
            </div>

            <div className="register-field">
              <label>Email Address</label>
              <input
                type="email"
                name="email"
                placeholder="Enter your email"
                value={formData.email}
                onChange={handleChange}
                required
              />
            </div>

            <div className="register-field">
              <label>Password</label>
              <input
                type="password"
                name="password"
                placeholder="Create a password"
                value={formData.password}
                onChange={handleChange}
                required
              />
            </div>

            <div className="register-field">
              <label>Confirm Password</label>
              <input
                type="password"
                name="confirmPassword"
                placeholder="Confirm your password"
                value={formData.confirmPassword}
                onChange={handleChange}
                required
              />
            </div>

            <button type="submit" className="register-submit">
              Create Account
            </button>

          </form>

          <p className="register-login-text">
            Already have an account? <a href="/login">Login</a>
          </p>
        </div>

      </div>
    </section>
  );
}
