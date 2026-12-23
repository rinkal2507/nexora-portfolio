
import React, { useState } from 'react';
import './Contact.css';

export default function Contact() {

  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    subject: '',
    message: ''
  });

  // Loading state
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    setLoading(true);

    try {
      const response = await fetch('http://localhost:5000/api/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(formData)
      });

      const data = await response.json();

      if (response.ok) {

        alert('Success! ' + data.message);

        setFormData({
          fullName: '',
          email: '',
          subject: '',
          message: ''
        });

      } else {
        alert('Error! ' + data.message);
      }

    } catch (error) {
      console.log(error);
      alert('Unable to send message. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="contact-section" id="contact">

      <div className="contact-heading">
        <span className="contact-label">GET IN TOUCH</span>
        <h1>Let's Start a <span>Conversation</span></h1>
        <p>
          Have a project in mind or want to showcase your business?
          We'd love to hear from you.
        </p>
      </div>

      <div className="contact-container">

        {/* Contact Form */}
        <div className="contact-form-box">
          <h2>Send Us a Message</h2>
          <p>Fill in the details below and we'll get back to you.</p>

          <form onSubmit={handleSubmit}>

            <div className="contact-input-row">
              <div className="contact-field">
                <label>Full Name</label>
                <input
                  type="text"
                  name="fullName"
                  value={formData.fullName}
                  onChange={handleChange}
                  placeholder="Enter your name"
                  required
                />
              </div>

              <div className="contact-field">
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
            </div>

            <div className="contact-field">
              <label>Subject</label>
              <input
                type="text"
                name="subject"
                value={formData.subject}
                onChange={handleChange}
                placeholder="What is this about?"
                required
              />
            </div>

            <div className="contact-field">
              <label>Your Message</label>
              <textarea
                name="message"
                rows="5"
                value={formData.message}
                onChange={handleChange}
                placeholder="Write your message here..."
                required
              ></textarea>
            </div>

            <button
              type="submit"
              className="contact-submit"
              disabled={loading}
            >
              {loading ? (
                <>
                  <span className="spinner"></span>
                  Sending...
                </>
              ) : (
                <>
                  Send Message <span>↗</span>
                </>
              )}
            </button>

          </form>
        </div>

        {/* Contact Information */}
        <div className="contact-info-box">
          <h2>Contact Information</h2>
          <p className="contact-info-description">
            Feel free to reach out to us. We're always happy to connect.
          </p>

          <div className="contact-info-item">
            <div className="contact-info-icon">✉</div>
            <div>
              <h4>Email Us</h4>
              <p>hello@nexora.com</p>
            </div>
          </div>

          <div className="contact-info-item">
            <div className="contact-info-icon">☎</div>
            <div>
              <h4>Call Us</h4>
              <p>+91 98765 43210</p>
            </div>
          </div>

          <div className="contact-info-item">
            <div className="contact-info-icon">⌖</div>
            <div>
              <h4>Our Location</h4>
              <p>Surat, Gujarat, India</p>
            </div>
          </div>

          <div className="contact-social">
            <h4>Connect With Us</h4>
            <div className="contact-social-links">
              <a href="#contact">Instagram</a>
              <a href="#contact">LinkedIn</a>
              <a href="#contact">Facebook</a>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
