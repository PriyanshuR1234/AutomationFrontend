import React, { useState } from 'react';
import Header from './components/Header';
import HeroSection from './components/HeroSection';
import VideoSection from './components/VideoSection';
import CallBotSection from './components/CallBotSection';
import StatsSection from './components/StatsSection';
import FeaturesSection from './components/FeaturesSection';
import GallerySection from './components/GallerySection';
import HowItWorksSection from './components/HowItWorksSection';
import EditRideSection from './components/EditRideSection';
import TestimonialsSection from './components/TestimonialsSection';
import Footer from './components/Footer';
import CallPage from './components/CallPage';
import './App.css';

function App() {
  const [showCallPage, setShowCallPage] = useState(false);

  const handleStartVoiceBooking = () => {
    setShowCallPage(true);
  };

  const handleEndCall = () => {
    setShowCallPage(false);
  };

  const handleStopCall = () => {
    // Logic for stopping the call without ending it
    // For now, we'll just log to console
    console.log('Call stopped temporarily');
  };

  return (
    <div className="App">
      <Header />
      <section id="home"><HeroSection onStartVoiceBooking={handleStartVoiceBooking} /></section>
      <section id="video"><VideoSection /></section>
      <section id="callbot"><CallBotSection onStartVoiceBooking={handleStartVoiceBooking} /></section>
      <section id="stats"><StatsSection /></section>
      <section id="ai-booking"><FeaturesSection /></section>
      <section id="gallery"><GallerySection /></section>
      <section id="how-it-works"><HowItWorksSection /></section>
      <section id="edit-ride"><EditRideSection /></section>
      <section id="testimonials"><TestimonialsSection /></section>
      <Footer />
      {showCallPage && <CallPage onEndCall={handleEndCall} onStopCall={handleStopCall} />}
    </div>
  );
}

export default App;