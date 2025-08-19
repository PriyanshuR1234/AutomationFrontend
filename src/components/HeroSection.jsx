import React from 'react';
import './HeroSection.css';

const HeroSection = ({ onStartVoiceBooking }) => (
  <section className="hero-section">
    <h1>Book a Ride Instantly with Voice!</h1>
    <h2>Let our AI assistant handle your ride booking. No typing, just talk!</h2>
    <button className="voice-btn" onClick={onStartVoiceBooking}>Start Voice Booking</button>
  </section>
);

export default HeroSection;