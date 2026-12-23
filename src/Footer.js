
import React from 'react';

export default function Footer() {
  return (
    <footer className="footer" id="content">

      <div className="footer-container">

        {/* Brand Section */}
        <div className="footer-brand">
          <h2>Nexora<span></span></h2>
          <p>
            Where Businesses Build Their Identity.
            Explore, connect and discover creative business portfolios.
          </p>
        </div>

        {/* Quick Links */}
        <div className="footer-links">
          <h3>Quick Links</h3>
          <a href="#home">Home</a>
          <a href="#portfolio">Portfolio</a>
          <a href="#businesses">Businesses</a>
          <a href="#about">About Us</a>
          <a href="#contact">Contact</a>
        </div>

        {/* Services */}
        <div className="footer-links">
          <h3>Our Services</h3>
          <a href="#portfolio">Portfolio Showcase</a>
          <a href="#businesses">Business Profiles</a>
          <a href="#contact">Business Promotion</a>
          <a href="#contact">Get in Touch</a>
        </div>

        {/* Contact */}
        <div className="footer-contact">
          <h3>Contact Us</h3>
          <p>✉ hello@nexora.com</p>
          <p>☎ +91 98765 43210</p>
          <p>⌖ Surat, Gujarat, India</p>
        </div>

      </div>

      {/* Bottom Footer */}
      <div className="footer-bottom">
        <p>© 2026 Nexora. All Rights Reserved.</p>

        <div className="footer-social">
          <a href="#content">Instagram</a>
          <a href="#content">LinkedIn</a>
          <a href="#content">Facebook</a>
        </div>
      </div>

    </footer>
  );
}
