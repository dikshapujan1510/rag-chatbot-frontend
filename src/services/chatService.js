import axios from 'axios';

const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

class ChatService {
  async createSession() {
    try {
      const response = await axios.post(`${API_BASE_URL}/sessions`);
      return response.data;
    } catch (error) {
      console.error('Error creating session:', error);
      throw error;
    }
  }

  async sendMessage(query, sessionId) {
    try {
      const response = await axios.post(`${API_BASE_URL}/chat`, {
        query,
        sessionId,
      });
      return response.data;
    } catch (error) {
      console.error('Error sending message:', error);
      throw error;
    }
  }

  async getHistory(sessionId) {
    try {
      const response = await axios.get(`${API_BASE_URL}/sessions/${sessionId}/history`);
      return response.data;
    } catch (error) {
      console.error('Error fetching history:', error);
      throw error;
    }
  }

  async clearSession(sessionId) {
    try {
      const response = await axios.delete(`${API_BASE_URL}/sessions/${sessionId}`);
      return response.data;
    } catch (error) {
      console.error('Error clearing session:', error);
      throw error;
    }
  }

  async getHealth() {
    try {
      const response = await axios.get(`${API_BASE_URL}/health`);
      return response.data;
    } catch (error) {
      console.error('Error checking health:', error);
      throw error;
    }
  }

  async initializeVectorStore() {
    try {
      const response = await axios.post(`${API_BASE_URL}/init`);
      return response.data;
    } catch (error) {
      console.error('Error initializing vector store:', error);
      throw error;
    }
  }
}

export default new ChatService();
