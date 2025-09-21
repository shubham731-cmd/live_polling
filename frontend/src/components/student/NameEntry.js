import React, { useState } from 'react';
import { useDispatch } from 'react-redux';
import { setUserName } from '../../redux/slices/userSlice';
import '../../styles/components/Poll.css';

const NameEntry = () => {
  const [name, setName] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const dispatch = useDispatch();

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!name.trim()) {
      alert('Please enter your name');
      return;
    }

    if (name.trim().length < 2) {
      alert('Name must be at least 2 characters long');
      return;
    }

    if (name.trim().length > 50) {
      alert('Name must be less than 50 characters');
      return;
    }

    setIsSubmitting(true);

    try {
      dispatch(setUserName(name.trim()));
    } catch (error) {
      console.error('Error setting name:', error);
      alert('Failed to set name. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="name-entry">
      <div className="name-entry-container">
        <div className="welcome-section">
          <h1>👋 Welcome to Live Polling!</h1>
          <p>Enter your name to join the session and start participating in polls.</p>
        </div>

        <form onSubmit={handleSubmit} className="name-form">
          <div className="form-group">
            <label htmlFor="studentName">Your Name</label>
            <input
              id="studentName"
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Enter your full name"
              maxLength={50}
              required
              autoFocus
              disabled={isSubmitting}
            />
            <small className="helper-text">
              This name will be visible to your teacher and classmates
            </small>
          </div>

          <button
            type="submit"
            className="btn btn-primary btn-large"
            disabled={isSubmitting || !name.trim()}
          >
            {isSubmitting ? 'Joining...' : 'Join Session'}
          </button>
        </form>

        <div className="entry-tips">
          <h3>📝 Quick Tips:</h3>
          <ul>
            <li>Use your real name for easy identification</li>
            <li>Make sure you have a stable internet connection</li>
            <li>Keep this tab open to receive polls</li>
            <li>You can chat with your teacher and classmates</li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default NameEntry;