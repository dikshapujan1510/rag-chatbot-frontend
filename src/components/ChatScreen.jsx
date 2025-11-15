import React, { useState, useRef, useEffect } from 'react';
import Message from './Message';
import chatService from '../services/chatService';
import '../styles/ChatScreen.scss';

const ChatScreen = ({ sessionId, onClearSession }) => {
  const [messages, setMessages] = useState([]);
  const [inputValue, setInputValue] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [initialized, setInitialized] = useState(false);
  const messagesEndRef = useRef(null);

  // Fetch history on mount
  useEffect(() => {
    if (sessionId) {
      fetchHistory();
      checkInitialization();
    }
  }, [sessionId]);

  // Auto-scroll to bottom
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const checkInitialization = async () => {
    try {
      const health = await chatService.getHealth();
      setInitialized(health.vectorStore && health.vectorStore.totalDocuments > 0);

      if (!initialized && health.vectorStore.totalDocuments === 0) {
        console.log('Vector store not initialized, initializing...');
        await chatService.initializeVectorStore();
        setInitialized(true);
      }
    } catch (err) {
      console.error('Error checking initialization:', err);
    }
  };

  const fetchHistory = async () => {
    try {
      const data = await chatService.getHistory(sessionId);
      setMessages(data.messages);
    } catch (err) {
      console.error('Error fetching history:', err);
    }
  };

  const handleSendMessage = async (e) => {
    e.preventDefault();

    if (!inputValue.trim()) return;

    if (!initialized) {
      setError('Vector store not initialized. Please wait...');
      return;
    }

    setError('');
    const userMessage = inputValue;
    setInputValue('');

    // Add user message to UI immediately
    setMessages((prev) => [
      ...prev,
      {
        role: 'user',
        content: userMessage,
        timestamp: new Date().toISOString(),
      },
    ]);

    setLoading(true);

    try {
      const response = await chatService.sendMessage(userMessage, sessionId);

      setMessages((prev) => [
        ...prev,
        {
          role: 'assistant',
          content: response.answer,
          sources: response.sources,
          timestamp: new Date().toISOString(),
        },
      ]);
    } catch (err) {
      setError('Failed to send message. Please try again.');
      console.error('Error sending message:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleResetSession = async () => {
    if (window.confirm('Are you sure you want to clear this chat history?')) {
      try {
        await chatService.clearSession(sessionId);
        setMessages([]);
        setError('');
      } catch (err) {
        setError('Failed to clear session. Please try again.');
        console.error('Error clearing session:', err);
      }
    }
  };

  return (
    <div className="chat-screen">
      <div className="chat-screen__header">
        <h1>🤖 News Chatbot</h1>
        <div className="chat-screen__header-actions">
          <span className="chat-screen__session-id">Session: {sessionId?.slice(0, 8)}...</span>
          <button
            className="chat-screen__reset-btn"
            onClick={handleResetSession}
            title="Clear chat history"
          >
            🔄 Reset
          </button>
          <button
            className="chat-screen__new-session-btn"
            onClick={onClearSession}
            title="Start new session"
          >
            ➕ New Session
          </button>
        </div>
      </div>

      <div className="chat-screen__messages">
        {messages.length === 0 && (
          <div className="chat-screen__welcome">
            <h2>Welcome to News Chatbot!</h2>
            <p>Ask me anything about the latest news. I'll search relevant articles and provide answers.</p>
            <div className="chat-screen__info">
              <p>💡 Example questions:</p>
              <ul>
                <li>What are the latest technology trends?</li>
                <li>What's happening in the stock market?</li>
                <li>Tell me about recent business news</li>
              </ul>
            </div>
          </div>
        )}
        {messages.map((msg, idx) => (
          <Message
            key={idx}
            message={msg.content}
            isUser={msg.role === 'user'}
            sources={msg.sources}
          />
        ))}
        {loading && (
          <div className="chat-screen__typing">
            <span></span>
            <span></span>
            <span></span>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      {error && <div className="chat-screen__error">{error}</div>}

      <form onSubmit={handleSendMessage} className="chat-screen__input-form">
        <input
          type="text"
          className="chat-screen__input"
          placeholder="Ask a question about the news..."
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          disabled={loading || !initialized}
        />
        <button
          type="submit"
          className="chat-screen__submit-btn"
          disabled={loading || !initialized || !inputValue.trim()}
        >
          {loading ? '⏳ Sending...' : '📤 Send'}
        </button>
      </form>
    </div>
  );
};

export default ChatScreen;
