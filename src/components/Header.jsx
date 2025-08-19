import React from 'react';
import './Header.css';

const Header = () => {
  const scrollToSection = (e) => {
    e.preventDefault();
    const targetId = e.target.getAttribute('href');
    const targetElement = document.querySelector(targetId);
    
    if (targetElement) {
      window.scrollTo({
        top: targetElement.offsetTop - 80, // Offset for header height
        behavior: 'smooth'
      });
    }
  };

  return (
    <header className="header">
      <div className="logo">RideAI</div>
      <nav className="nav-links">
        <a href="#home" onClick={scrollToSection}>Home</a>
        <a href="#stats" onClick={scrollToSection}>Stats</a>
        <a href="#ai-booking" onClick={scrollToSection}>AI Booking</a>
        <a href="#how-it-works" onClick={scrollToSection}>How it Works</a>
        <a href="#testimonials" onClick={scrollToSection}>Testimonials</a>
      </nav>
      <div className="header-actions">
        <button className="login-btn">Login</button>
        <button className="signup-btn">Sign up</button>
      </div>
    </header>
  );
};

export default Header;