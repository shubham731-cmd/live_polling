import React, { useEffect, useRef } from 'react';
import { useSelector } from 'react-redux';

const MessageList = () => {
  const { messages } = useSelector(state => state.chat);
  const { name: currentUser } = useSelector(state => state.user);
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(scrollToBottom, [messages]);

  const formatTime = (timestamp) => {
    return new Date(timestamp).toLocaleTimeString([], { 
      hour: '2-digit', 
      minute: '2-digit' 
    });
  };

  const getRoleIcon = (role) => {
    return role === 'teacher' ? '👩‍🏫' : '👨‍🎓';
  };

  const getRoleClass = (role) => {
    return role === 'teacher' ? 'teacher' : 'student';
  };

  if (messages.length === 0) {
    return (
      <div className="messages-container">
        <div className="no-messages">
          <p>💭 No messages yet</p>
          <p>Start the conversation!</p>
        </div>
        <div ref={messagesEndRef} />
      </div>
    );
  }

  return (
    <div className="messages-container">
      {messages.map((message, index) => {
        const isOwnMessage = message.senderName === currentUser;

        return (
          <div 
            key={index} 
            className={`message ${getRoleClass(message.senderRole)} ${isOwnMessage ? 'own' : ''}`}
          >
            <div className="message-header">
              <span className="sender-info">
                <span className="role-icon">{getRoleIcon(message.senderRole)}</span>
                <span className="sender-name">{message.senderName}</span>
              </span>
              <span className="message-time">{formatTime(message.timestamp)}</span>
            </div>
            <div className="message-content">
              {message.message}
            </div>
          </div>
        );
      })}
      <div ref={messagesEndRef} />
    </div>
  );
};

export default MessageList;