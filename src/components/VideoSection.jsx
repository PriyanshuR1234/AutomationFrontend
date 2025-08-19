import React from 'react';
import './VideoSection.css';

const VideoSection = () => (
  <section className="video-section">
    <h2>Experience Effortless Ride Booking</h2>
    <p>RideAI makes booking your next ride as simple as a single voice command. Fast, secure, and hands-free!</p>
    <div className="video-wrapper">
      <video src="/video.mp4" autoPlay loop muted playsInline className="demo-video" />
    </div>
  </section>
);

export default VideoSection; 