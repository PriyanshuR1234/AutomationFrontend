import React from 'react';
import './Footer.css';

const Footer = () => {
  const scrollToSection = (e) => {
    e.preventDefault();
    const targetId = e.target.getAttribute('href');
    const targetElement = document.querySelector(targetId);
    
    if (targetElement) {
      window.scrollTo({
        top: targetElement.offsetTop - 80,
        behavior: 'smooth'
      });
    }
  };

  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-section">
          <h3 className="footer-title">RideAI</h3>
          <p className="footer-description">
            Revolutionizing transportation with AI-powered ride services. Experience the future of mobility today.
          </p>
          <div className="social-icons">
            <a href="https://twitter.com" className="social-icon" aria-label="Twitter">
              <i className="fab fa-twitter"></i>
            </a>
            <a href="https://facebook.com" className="social-icon" aria-label="Facebook">
              <i className="fab fa-facebook-f"></i>
            </a>
            <a href="https://instagram.com" className="social-icon" aria-label="Instagram">
              <i className="fab fa-instagram"></i>
            </a>
            <a href="https://linkedin.com" className="social-icon" aria-label="LinkedIn">
              <i className="fab fa-linkedin-in"></i>
            </a>
          </div>
        </div>

        <div className="footer-section">
          <h3 className="footer-title">Quick Links</h3>
          <ul className="footer-links">
            <li><a href="#home" onClick={scrollToSection}>Home</a></li>
            <li><a href="#stats" onClick={scrollToSection}>Stats</a></li>
            <li><a href="#ai-booking" onClick={scrollToSection}>AI Booking</a></li>
            <li><a href="#how-it-works" onClick={scrollToSection}>How it Works</a></li>
            <li><a href="#testimonials" onClick={scrollToSection}>Testimonials</a></li>
          </ul>
        </div>

        <div className="footer-section">
          <h3 className="footer-title">Services</h3>
          <ul className="footer-links">
            <li><a href="#edit-ride" onClick={scrollToSection}>Voice Customization</a></li>
            <li><a href="#ai-booking" onClick={scrollToSection}>Smart Scheduling</a></li>
            <li><a href="#how-it-works" onClick={scrollToSection}>Route Optimization</a></li>
            <li><a href="#gallery" onClick={scrollToSection}>Ride Sharing</a></li>
            <li><a href="#stats" onClick={scrollToSection}>Corporate Solutions</a></li>
          </ul>
        </div>

        <div className="footer-section">
          <h3 className="footer-title">Contact Us</h3>
          <ul className="contact-info">
            <li>
              <i className="fas fa-map-marker-alt"></i>
              <span>123 Innovation Drive, Tech Valley, CA 94043</span>
            </li>
            <li>
              <i className="fas fa-phone-alt"></i>
              <span>+1 (555) 123-4567</span>
            </li>
            <li>
              <i className="fas fa-envelope"></i>
              <span>support@rideai.com</span>
            </li>
          </ul>
        </div>
      </div>

      <div className="footer-bottom">
        <p>&copy; {new Date().getFullYear()} RideAI. All rights reserved.</p>
        <div className="footer-bottom-links">
          <a href="/privacy-policy">Privacy Policy</a>
          <a href="/terms-of-service">Terms of Service</a>
          <a href="/cookie-policy">Cookie Policy</a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;