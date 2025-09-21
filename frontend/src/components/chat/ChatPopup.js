import React, { useRef, useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { toggleChat, clearUnreadCount } from '../../redux/slices/chatSlice';
import MessageList from './MessageList';
import MessageInput from './MessageInput';
import '../../styles/components/Chat.css';

const ChatPopup = () => {
  const dispatch = useDispatch();
  const { isOpen, unreadCount } = useSelector(state => state.chat);
  const { name, role } = useSelector(state => state.user);
  const chatRef = useRef(null);

  const handleToggleChat = () => {
    dispatch(toggleChat());
    if (!isOpen) {
      dispatch(clearUnreadCount());
    }
  };

  // Close chat when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (chatRef.current && !chatRef.current.contains(event.target)) {
        if (isOpen) {
          dispatch(toggleChat());
        }
      }
    };

    if (isOpen) {
      document.addEventListener('mousedown', handleClickOutside);
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [isOpen, dispatch]);

  return (
    <>
      {/* Chat Toggle Button */}
      <button 
        className={`chat-toggle-btn ${isOpen ? 'active' : ''}`}
        onClick={handleToggleChat}
        title="Open Chat"
      >
        💬
        {unreadCount > 0 && (
          <span className="unread-badge">{unreadCount}</span>
        )}
      </button>

      {/* Chat Popup */}
      {isOpen && (
        <div className="chat-popup" ref={chatRef}>
          <div className="chat-header">
            <div className="chat-title">
              <span className="chat-icon">💬</span>
              <span>Live Chat</span>
            </div>
            <button 
              className="chat-close-btn"
              onClick={handleToggleChat}
              title="Close Chat"
            >
              ✕
            </button>
          </div>

          <div className="chat-content">
            <MessageList />
            <MessageInput userName={name} userRole={role} />
          </div>
        </div>
      )}
    </>
  );
};

export default ChatPopup;