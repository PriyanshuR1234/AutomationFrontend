import React from 'react';
import './CallBotSection.css';

const CallBotSection = ({ onStartVoiceBooking }) => (
  <section className="callbot-section">
    <div className="callbot-container">
      <div className="callbot-image-container">
        <img src="/call_bot.png" alt="AI Voice Assistant" className="callbot-image" />
      </div>
      <div className="callbot-content">
        <h2>Meet Your Voice Assistant</h2>
        <p>Our AI-powered voice assistant is ready to help you book rides anytime, anywhere. Just speak naturally and let our technology do the rest! 🎙️</p>
        <button className="try-now-btn" onClick={onStartVoiceBooking}>Start Voice Booking</button>
      </div>
    </div>
  </section>
);

export default CallBotSection;