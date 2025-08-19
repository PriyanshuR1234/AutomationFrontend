import React from 'react';
import './TestimonialsSection.css';

const testimonials = [
  { name: 'Alex', text: 'Booking a ride was never this easy. Just spoke and got my cab in minutes!' },
  { name: 'Priya', text: 'The AI assistant is super helpful and fast. Loved the experience!' },
];

const TestimonialsSection = () => (
  <section className="testimonials-section">
    <h2>What Our Users Say</h2>
    <div className="testimonials-container">
      {testimonials.map((t, i) => (
        <div className="testimonial-card" key={i}>
          <p>"{t.text}"</p>
          <span>- {t.name}</span>
        </div>
      ))}
    </div>
  </section>
);

export default TestimonialsSection; 