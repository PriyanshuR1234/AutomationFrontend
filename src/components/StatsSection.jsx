import React from 'react';
import './StatsSection.css';

const stats = [
  { value: '10K+', label: 'Rides Booked', icon: '🚕' },
  { value: '4.5', label: 'Average Rating', showStars: true },
  { value: '30s', label: 'Avg. Booking Time', icon: '⏱️' },
  { value: '100+', label: 'Cities Covered', icon: '🌆' },
];

const StatsSection = () => (
  <section className="stats-section">
    <div className="stats-container">
      {stats.map((s, i) => (
        <div className="stat-card" key={i}>
          {s.icon && <div className="stat-icon">{s.icon}</div>}
          <div className="stat-value">{s.value}</div>
          {s.showStars && (
            <div className="star-rating">
              <span className="star">★</span>
              <span className="star">★</span>
              <span className="star">★</span>
              <span className="star">★</span>
              <span className="star half">★</span>
            </div>
          )}
          <div className="stat-label">{s.label}</div>
        </div>
      ))}
    </div>
  </section>
);

export default StatsSection;