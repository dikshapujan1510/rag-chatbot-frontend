import React from 'react';
import '../styles/Message.scss';

const Message = ({ message, isUser, sources }) => {
  return (
    <div className={`message message--${isUser ? 'user' : 'assistant'}`}>
      <div className="message__content">
        <p>{message}</p>
        {sources && sources.length > 0 && (
          <div className="message__sources">
            <p className="message__sources-title">📚 Sources:</p>
            <ul>
              {sources.map((source, idx) => (
                <li key={idx} className="message__source-item">
                  <strong>{source.title || 'Untitled'}</strong>
                  <br />
                  <small>{source.source}</small>
                  <br />
                  <small className="message__source-score">
                    Relevance: {(source.score * 100).toFixed(1)}%
                  </small>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
      <span className="message__timestamp">
        {new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
      </span>
    </div>
  );
};

export default Message;
