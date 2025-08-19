import React from 'react';
import './GallerySection.css';

const GallerySection = () => (
  <section className="gallery-section">
    <h2>Our Rides & Happy Customers</h2>
    <div className="gallery-container">
      <div className="gallery-card">
        <div className="gallery-image">
          <img src="/ride-photo1.jpg" alt="Comfortable ride experience" />
        </div>
        <div className="gallery-review">
          <p>"The ride was incredibly smooth and comfortable. The driver was professional and arrived on time!"</p>
          <span>- Michael, Business Traveler</span>
        </div>
      </div>
      
      <div className="gallery-card">
        <div className="gallery-image">
          <img src="/ride-photo2.jpg" alt="Family ride experience" />
        </div>
        <div className="gallery-review">
          <p>"Perfect for family trips! We booked through voice command and the whole experience was seamless."</p>
          <span>- Sarah, Family Traveler</span>
        </div>
      </div>
    </div>
  </section>
);

export default GallerySection;