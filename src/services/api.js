const API_URL = 'http://localhost:5000/api';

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
  
  // Stop Nova
  stopCall: async () => {
    try {
      const response = await fetch(`${API_URL}/stop`, {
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
      console.error('Error stopping call:', error);
      throw error;
    }
  },
  
  // End call (same as stop for now)
  endCall: async () => {
    try {
      const response = await fetch(`${API_URL}/stop`, {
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
      console.error('Error ending call:', error);
      return { message: "Call ended on frontend" };
    }
  },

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

  // Speech-to-text
  listen: async (language = 'en-IN', timeout = 8) => {
    try {
      const response = await fetch(`${API_URL}/listen`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ language, timeout }),
      });
      
      if (!response.ok) {
        throw new Error(`Server responded with status: ${response.status}`);
      }
      
      return await response.json();
    } catch (error) {
      console.error('Error with speech recognition:', error);
      throw error;
    }
  },

  // Process voice commands
  processCommand: async (command) => {
    try {
      const response = await fetch(`${API_URL}/command`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ command }),
      });
      
      if (!response.ok) {
        throw new Error(`Server responded with status: ${response.status}`);
      }
      
      return await response.json();
    } catch (error) {
      console.error('Error processing command:', error);
      throw error;
    }
  },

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