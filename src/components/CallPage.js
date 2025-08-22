import React, { useEffect, useRef, useState } from 'react';
import './CallPage.css';
import apiService from '../services/api';

function CallPage({ onEndCall, onStopCall }) {
  const [status, setStatus] = useState('idle');
  const [error, setError] = useState(null);
  const [started, setStarted] = useState(false);

  const recognitionRef = useRef(null);
  const listeningTimeoutRef = useRef(null);
  const isSpeakingRef = useRef(false);
  const isRecognitionRunningRef = useRef(false);
  const queueListenRef = useRef(() => {});
  const messageRepeatIntervalRef = useRef(null);
  const hasSpokenInitialMessage = useRef(false);
  const [countdown, setCountdown] = useState(null);

  const speakImmediate = (text) => {
    if (!text) return;
    try {
      const utterance = new SpeechSynthesisUtterance(text);
      isSpeakingRef.current = true;
      try { recognitionRef.current && recognitionRef.current.stop(); } catch {}
      utterance.onstart = () => {
        console.log('🔊 Speaking (init message)...');
      };
      utterance.onend = () => {
        console.log('✅ Done speaking (init message)');
        isSpeakingRef.current = false;
        setCountdown(0);
        const countdownInterval = setInterval(() => {
          setCountdown(prev => {
            if (prev <= 1) {
              clearInterval(countdownInterval);
              setCountdown(null);
              try { queueListenRef.current && queueListenRef.current(); } catch {}
              return null;
            }
            return prev - 1;
          });
        }, 1000);
      };
      utterance.onerror = () => {
        isSpeakingRef.current = false;
        try { queueListenRef.current && queueListenRef.current(); } catch {}
      };
      window.speechSynthesis.speak(utterance);
    } catch {}
  };

  const unlockTTS = () => {
    try {
      const u = new SpeechSynthesisUtterance('Starting');
      u.rate = 1.1;
      u.volume = 0.5;
      window.speechSynthesis.speak(u);
    } catch {}
  };

  useEffect(() => {
    return () => {
      cleanupRecognition();
      window.speechSynthesis.cancel();
      setCountdown(null);
    };
  }, []);

  useEffect(() => {
    if (!started || status === 'error') return;

    setCountdown(null);

    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRecognition) {
      setError('Web Speech API not supported in this browser');
      setStatus('error');
      return;
    }

    const recognition = new SpeechRecognition();
    recognition.continuous = false;
    recognition.interimResults = true;
    recognition.maxAlternatives = 1;
    recognition.lang = 'en-IN';
    recognitionRef.current = recognition;

    const startListening = () => {
      if (isSpeakingRef.current || isRecognitionRunningRef.current) return;
      try {
        if (listeningTimeoutRef.current) {
          clearTimeout(listeningTimeoutRef.current);
          listeningTimeoutRef.current = null;
        }
        recognition.start();
        console.log('🎙️ Listening for 5 seconds...');
        listeningTimeoutRef.current = setTimeout(() => {
          try { recognition.stop(); } catch {}
          console.log('⏹️ Stopped listening after 5 sec');
          listeningTimeoutRef.current = null;
        }, 5000);
      } catch (e) {
        return;
      }
    };

    const queueListen = () => {
      if (!started) return;
      if (isSpeakingRef.current) return;

      const delay = status === 'connected' ? 2000 : 1500;
      setTimeout(startListening, delay);
    };

    queueListenRef.current = queueListen;

    const safeStopRecognition = () => {
      try { recognition.stop(); } catch {}
      isRecognitionRunningRef.current = false;
      if (listeningTimeoutRef.current) {
        clearTimeout(listeningTimeoutRef.current);
        listeningTimeoutRef.current = null;
      }
    };

    // ✅ updated pipeline: recognition → backend → speak
    recognition.onresult = async (event) => {
      const resultIndex = event.resultIndex || event.results.length - 1;
      const lastResult = event.results[resultIndex];
      const transcript = lastResult[0].transcript;
      const isFinal = lastResult.isFinal;
      console.log('🎤 Recognized:', transcript, '| final:', isFinal);

      if (!isFinal) return;

      try {
        const res = await fetch("http://localhost:8000/api/receive-text", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ text: transcript }),
        });

        const data = await res.json();
        console.log("🤖 Backend replied:", data.response);

        const utterance = new SpeechSynthesisUtterance(data.response);
        utterance.onstart = () => {
          console.log("🔊 Speaking...");
          try { recognition.stop(); } catch {}
          if (listeningTimeoutRef.current) {
            clearTimeout(listeningTimeoutRef.current);
            listeningTimeoutRef.current = null;
          }
        };
        utterance.onend = () => {
          console.log("✅ Done speaking");
          queueListenRef.current && queueListenRef.current();
        };
        window.speechSynthesis.cancel();
        window.speechSynthesis.speak(utterance);
      } catch (err) {
        console.error("❌ Error sending to backend:", err);
        queueListenRef.current && queueListenRef.current();
      }
    };

    recognition.onerror = (e) => {
      if (e && e.error === "aborted") {
        return; // ignore manual stop warnings
      }
      console.warn('⚠️ recognition.onerror:', e && e.error);
      isRecognitionRunningRef.current = false;
    };

    recognition.onstart = () => {
      isRecognitionRunningRef.current = true;
      console.log('🎙️ Listening...');
      if (status === 'connected') {
        setStatus('listening');
      }
    };

    recognition.onend = () => {
      isRecognitionRunningRef.current = false;
      if (listeningTimeoutRef.current) {
        clearTimeout(listeningTimeoutRef.current);
        listeningTimeoutRef.current = null;
      }
      if (status === 'listening') {
        setStatus('connected');
      }
      queueListen();
    };

    recognition.onaudiostart = () => console.log('🎧 Audio capturing started');
    //recognition.onaudioend = () => console.log('🎧 Audio capturing ended');
    //recognition.onsoundstart = () => console.log('🔊 Sound detected');
   // recognition.onsoundend = () => console.log('🔇 Sound ended');
    //recognition.onspeechstart = () => console.log('🗣️ Speech detected');
    //recognition.onspeechend = () => console.log('🤐 Speech ended');
    //recognition.onnomatch = () => console.log('🚫 No recognition match');

    queueListen();

    return () => {
      safeStopRecognition();
    };
  }, [started, status]);

  const cleanupRecognition = () => {
    try { recognitionRef.current && recognitionRef.current.stop(); } catch {}
    if (listeningTimeoutRef.current) {
      clearTimeout(listeningTimeoutRef.current);
      listeningTimeoutRef.current = null;
    }
    if (messageRepeatIntervalRef.current) {
      clearInterval(messageRepeatIntervalRef.current);
      messageRepeatIntervalRef.current = null;
    }
  };

  const handleStop = () => {
    setStarted(false);
    setStatus('stopping');
    cleanupRecognition();
    if (onStopCall) onStopCall();
  };

  const handleStart = async () => {
    try {
      setStatus('connecting');
      unlockTTS();
      const resp = await apiService.startCall();
      const startMsg = resp.response || resp.message;
      console.log(startMsg);
      isSpeakingRef.current = true;
      speakImmediate(startMsg);
      setStatus('connected');
    } catch (e) {
      console.warn('Backend start failed (continuing):', e);
      const fallbackMsg = "Nova is standing by. Say 'wake up Nova' to start.";
      isSpeakingRef.current = true;
      speakImmediate(fallbackMsg);
      startRepeatingMessage(fallbackMsg);
      setStatus('waiting_for_backend');
    }
    setStarted(true);
  };

  const startRepeatingMessage = (message) => {
    const repeatInterval = setInterval(() => {
      if (isSpeakingRef.current) return;
      apiService.getStatus().then(() => {
        clearInterval(repeatInterval);
        messageRepeatIntervalRef.current = null;
        if (!isSpeakingRef.current) {
          isSpeakingRef.current = true;
          speakImmediate("Backend connected! Nova is now ready to assist you.");
        }
      }).catch(() => {
        if (!isSpeakingRef.current) {
          isSpeakingRef.current = true;
          speakImmediate(message);
        }
      });
    }, 5000);
    messageRepeatIntervalRef.current = repeatInterval;
  };

  const handleEnd = () => {
    setStarted(false);
    setStatus('ending');
    cleanupRecognition();
    onEndCall();
  };

  return (
    <div className="call-page-container">
      <div className="ai-video-container">
        <video src="/ai_frame.mp4" autoPlay loop muted playsInline className="ai-frame-video" />
      </div>

      <h1>Voice Booking Call</h1>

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
        {status === 'connecting' && <p>Connecting to backend...</p>}
        {status === 'connected' && <p>✅ Backend connected! Nova is ready.</p>}
        {status === 'listening' && <p>🎙️ Nova is listening... Speak now!</p>}
        {status === 'waiting_for_backend' && <p>⏳ Waiting for backend connection...</p>}
        {started && status !== 'stopping' && status !== 'waiting_for_backend' && status !== 'listening' && <p>Listening → backend → speaking loop active</p>}
        {status === 'stopping' && <p>Paused</p>}
        {status === 'error' && <p className="error-message">{error}</p>}
        {countdown && <p className="countdown">⏰ Nova will start listening in {countdown} seconds...</p>}
      </div>

      <div className="call-buttons">
        {!started ? (
          <button className="stop-button" onClick={handleStart}>Start</button>
        ) : (
          <button className="stop-button" onClick={handleStop}>Stop Call</button>
        )}
        <button className="end-button" onClick={handleEnd}>End Call</button>
        {status === 'waiting_for_backend' && (
          <button 
            className="stop-button" 
            onClick={async () => {
              try {
                await apiService.getStatus();
                setStatus('connected');
                if (messageRepeatIntervalRef.current) {
                  clearInterval(messageRepeatIntervalRef.current);
                  messageRepeatIntervalRef.current = null;
                }
                speakImmediate("Backend connected! Nova is now ready to assist you.");
              } catch (e) {
                speakImmediate("Backend still not responding. Please check if the server is running.");
              }
            }}
            style={{ marginLeft: '10px' }}
          >
            Check Backend
          </button>
        )}
      </div>
    </div>
  );
}

export default CallPage;
