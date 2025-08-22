const API_URL = 'http://localhost:8000/api';

const apiService = {
  // Get Nova status
  getStatus: async () => {
    try {
      const response = await fetch(`${API_URL}/status`, {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
        },
      });
      
      if (!response.ok) {
        throw new Error(`Server responded with status: ${response.status}`);
      }
      
      return await response.json();
    } catch (error) {
      console.error('Error getting status:', error);
      throw error;
    }
  },

  // Start Nova
  startCall: async () => {
    try {
      const response = await fetch(`${API_URL}/start`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
      });
      
      if (!response.ok) {
        throw new Error(`Server responded with status: ${response.status}`);
      }
      
      return await response.json();
    } catch (error) {
      console.error('Error starting call:', error);
      throw error;
    }
  },

  // Send recognized text to backend
  sendText: async (text) => {
    try {
      const response = await fetch(`${API_URL}/receive-text`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ text }),
      });

      if (!response.ok) {
        throw new Error(`Server responded with status: ${response.status}`);
      }

      return await response.json();
    } catch (error) {
      console.error('Error sending text:', error);
      throw error;
    }
  },
  
  // Stop/end are handled on the frontend (no-op placeholders if needed later)
  
  endCall: async () => ({ message: 'Call ended on frontend' }),

  // Text-to-speech
  speak: async (text, language = 'en') => {
    try {
      const response = await fetch(`${API_URL}/speak`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ text, language }),
      });
      
      if (!response.ok) {
        throw new Error(`Server responded with status: ${response.status}`);
      }
      
      return await response.json();
    } catch (error) {
      console.error('Error with text-to-speech:', error);
      throw error;
    }
  },

  // Speech-to-text is handled by Web Speech API on the frontend

  // Conversation is driven via sendText()

  // Health check
  healthCheck: async () => {
    try {
      const response = await fetch(`${API_URL}/health`, {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
        },
      });
      
      if (!response.ok) {
        throw new Error(`Server responded with status: ${response.status}`);
      }
      
      return await response.json();
    } catch (error) {
      console.error('Error with health check:', error);
      throw error;
    }
  },
};

export default apiService;