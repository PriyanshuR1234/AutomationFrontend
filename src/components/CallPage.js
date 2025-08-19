import React, { useEffect, useState } from 'react';
import './CallPage.css';
import apiService from '../services/api';

function CallPage({ onEndCall, onStopCall }) {
  const [status, setStatus] = useState('connecting');
  const [error, setError] = useState(null);

  useEffect(() => {
    // Start the call when the component mounts
    const startCall = async () => {
      try {
        setStatus('connecting');
        const response = await apiService.startCall();
        setStatus('connected');
        console.log(response.message);
      } catch (err) {
        setStatus('error');
        setError(err.message || 'Failed to connect to the voice service');
        console.error('Error starting call:', err);
      }
    };

    startCall();

    // Clean up function to end the call when component unmounts
    return () => {
      apiService.endCall().catch(err => console.error('Error ending call:', err));
    };
  }, []);

  const handleStopCall = async () => {
    try {
      setStatus('stopping');
      const response = await apiService.stopCall();
      console.log(response.message);
      onStopCall();
    } catch (err) {
      setError(err.message || 'Failed to stop the call');
      console.error('Error stopping call:', err);
    }
  };

  const handleEndCall = async () => {
    try {
      setStatus('ending');
      await apiService.endCall();
      // Always call onEndCall to return to main page, even if there's an error
      onEndCall();
    } catch (err) {
      console.error('Error ending call:', err);
      // Still call onEndCall to ensure we return to the main page
      onEndCall();
    }
  };

  return (
    <div className="call-page-container">
      {/* AI Frame Video in Infinite Loop */}
      <div className="ai-video-container">
        <video 
          src="/ai_frame.mp4" 
          autoPlay 
          loop 
          muted 
          playsInline 
          className="ai-frame-video" 
        />
      </div>
      
      <h1>Voice Booking Call</h1>
      
      {/* Infinite Loop Moving Elements */}
      <div className="moving-elements-container">
        <div className="moving-element element-1">🌟</div>
        <div className="moving-element element-2">🌟</div>
        <div className="moving-element element-3">🌟</div>
        <div className="moving-element element-4">🌟</div>
        <div className="moving-element element-5">🌟</div>
        <div className="moving-element element-6">🌟</div>
        <div className="moving-element element-7">🌟</div>
        <div className="moving-element element-8">🌟</div>
      </div>
      
      <div className="call-status">
        {status === 'connecting' && <p>Connecting to voice service...</p>}
        {status === 'connected' && <p>Connected! Speak now to book your ride.</p>}
        {status === 'stopping' && <p>Pausing voice recognition...</p>}
        {status === 'ending' && <p>Ending call...</p>}
        {status === 'error' && <p className="error-message">{error}</p>}
      </div>
      
      <div className="call-buttons">
        <button className="stop-button" onClick={handleStopCall} disabled={status !== 'connected'}>Stop Call</button>
        <button className="end-button" onClick={handleEndCall}>End Call</button>
      </div>
    </div>
  );
}

export default CallPage;
