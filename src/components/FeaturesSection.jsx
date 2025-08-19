import React from 'react';
import './FeaturesSection.css';

const features = [
  { title: '🚗 One-Click Booking', desc: 'Book your ride in seconds with just your voice.' },
  { title: '🎙️ AI Voice Assistant', desc: 'No forms, no typing. Just speak and go.' },
  { title: '⚡ Fast & Reliable', desc: 'Get matched with the best rides instantly.' },
];

const FeaturesSection = () => (
  <section className="features-section">
    <div className="features-container">
      {features.map((f, i) => (
        <div className="feature-card" key={i}>
          <h3>{f.title}</h3>
          <p>{f.desc}</p>
        </div>
      ))}
    </div>
  </section>
);

export default FeaturesSection;