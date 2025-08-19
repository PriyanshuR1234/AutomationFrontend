import React from 'react';
import './HowItWorksSection.css';

const steps = [
  { icon: '🎤', title: 'Start Voice Chat', desc: 'Click the button and speak your destination.' },
  { icon: '🤖', title: 'AI Books Ride', desc: 'Our AI assistant finds the best ride for you.' },
  { icon: '🚗', title: 'Enjoy Your Trip', desc: 'Hop in and enjoy a smooth journey!' },
];

const HowItWorksSection = () => (
  <section className="howitworks-section">
    <h2>How It Works</h2>
    <div className="steps-container">
      {steps.map((s, i) => (
        <div className="step-card" key={i}>
          <div className="step-icon">{s.icon}</div>
          <h3>{s.title}</h3>
          <p>{s.desc}</p>
        </div>
      ))}
    </div>
  </section>
);

export default HowItWorksSection; 