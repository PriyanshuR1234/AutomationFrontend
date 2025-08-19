import React from 'react';
import './EditRideSection.css';

const EditRideSection = () => (
  <section className="editride-section">
    <div className="editride-container">
      <div className="editride-content">
        <h2>Edit or Customize Your Ride</h2>
        <p className="editride-description">Change your pickup, drop, or preferences with a single voice command. Our AI makes it easy!</p>
        
        <div className="editride-features">
          <div className="editride-feature">
            <span className="feature-icon">🔄</span>
            <h3>Real-time Changes</h3>
            <p>Update your destination or route anytime during your journey</p>
          </div>
          
          <div className="editride-feature">
            <span className="feature-icon">⏱️</span>
            <h3>Schedule Adjustments</h3>
            <p>Easily modify pickup times with voice commands</p>
          </div>
          
          <div className="editride-feature">
            <span className="feature-icon">✨</span>
            <h3>Preference Settings</h3>
            <p>Customize music, temperature, and conversation preferences</p>
          </div>
        </div>
        
        <button className="try-customize-btn">Try Voice Customization</button>
      </div>
      
      <div className="editride-image-container">
        <img src="/edit_customize_image.png" alt="Customize Ride Interface" className="editride-image" />
      </div>
    </div>
  </section>
);

export default EditRideSection;