import React, { useState } from 'react';
import { sendMessage } from '../../services/socketService';

const MessageInput = ({ userName, userRole }) => {
  const [message, setMessage] = useState('');
  const [isSending, setIsSending] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!message.trim() || isSending) return;

    setIsSending(true);

    try {
      sendMessage(message.trim(), userName, userRole);
      setMessage('');
    } catch (error) {
      console.error('Error sending message:', error);
      alert('Failed to send message. Please try again.');
    } finally {
      setIsSending(false);
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSubmit(e);
    }
  };

  return (
    <form className="message-input-form" onSubmit={handleSubmit}>
      <div className="input-container">
        <textarea
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          onKeyPress={handleKeyPress}
          placeholder="Type your message..."
          rows={1}
          maxLength={500}
          disabled={isSending}
        />
        <button
          type="submit"
          className="send-btn"
          disabled={!message.trim() || isSending}
          title="Send message"
        >
          {isSending ? '⏳' : '📤'}
        </button>
      </div>
    </form>
  );
};

export default MessageInput;