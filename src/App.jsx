import React, { useState, useEffect } from 'react';
import ChatScreen from './components/ChatScreen';
import chatService from './services/chatService';
import './styles/App.scss';

const App = () => {
  const [sessionId, setSessionId] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    // Check if session exists in localStorage
    const savedSessionId = localStorage.getItem('chatSessionId');

    if (savedSessionId) {
      setSessionId(savedSessionId);
      setLoading(false);
    } else {
      createNewSession();
    }
  }, []);

  const createNewSession = async () => {
    try {
      setLoading(true);
      setError('');
      const data = await chatService.createSession();
      setSessionId(data.sessionId);
      localStorage.setItem('chatSessionId', data.sessionId);
    } catch (err) {
      setError('Failed to create session. Please refresh the page.');
      console.error('Error creating session:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleClearSession = () => {
    localStorage.removeItem('chatSessionId');
    createNewSession();
  };

  if (loading) {
    return (
      <div className="app app--loading">
        <div className="app__spinner">
          <h1>Initializing Chatbot...</h1>
          <div className="spinner"></div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="app app--error">
        <div className="error-container">
          <h1>Error</h1>
          <p>{error}</p>
          <button onClick={createNewSession} className="error-btn">
            Try Again
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="app">
      <ChatScreen sessionId={sessionId} onClearSession={handleClearSession} />
    </div>
  );
};

export default App;
