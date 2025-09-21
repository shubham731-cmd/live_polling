import React, { useState } from 'react';
import { useSelector } from 'react-redux';
import { createPoll } from '../../services/socketService';
import '../../styles/components/Poll.css';

const CreatePoll = ({ canCreate }) => {
  const [question, setQuestion] = useState('');
  const [options, setOptions] = useState(['', '']);
  const [timeLimit, setTimeLimit] = useState(60);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { students } = useSelector(state => state.user);

  const addOption = () => {
    if (options.length < 6) {
      setOptions([...options, '']);
    }
  };

  const removeOption = (index) => {
    if (options.length > 2) {
      setOptions(options.filter((_, i) => i !== index));
    }
  };

  const updateOption = (index, value) => {
    const newOptions = [...options];
    newOptions[index] = value;
    setOptions(newOptions);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!canCreate) {
      alert('Cannot create a new poll while students are still answering the current one.');
      return;
    }

    if (students.length === 0) {
      alert('No students are connected. Please wait for students to join.');
      return;
    }

    const validOptions = options.filter(opt => opt.trim());

    if (!question.trim()) {
      alert('Please enter a question');
      return;
    }

    if (validOptions.length < 2) {
      alert('Please provide at least 2 answer options');
      return;
    }

    setIsSubmitting(true);

    const pollData = {
      question: question.trim(),
      options: validOptions.map(opt => opt.trim()),
      timeLimit: parseInt(timeLimit),
      createdAt: new Date().toISOString(),
    };

    try {
      createPoll(pollData);

      // Reset form
      setQuestion('');
      setOptions(['', '']);
      setTimeLimit(60);

      alert('Poll created successfully!');
    } catch (error) {
      console.error('Error creating poll:', error);
      alert('Failed to create poll. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  if (!canCreate) {
    return (
      <div className="create-poll-disabled">
        <div className="disabled-message">
          <h3>🕐 Wait for Current Poll to Complete</h3>
          <p>
            You can only create a new poll when:
          </p>
          <ul>
            <li>No poll is currently active, OR</li>
            <li>All connected students have answered the current poll</li>
          </ul>
        </div>
      </div>
    );
  }

  return (
    <div className="create-poll">
      <h3>Create New Poll</h3>

      <form onSubmit={handleSubmit} className="poll-form">
        <div className="form-group">
          <label htmlFor="question">Poll Question *</label>
          <textarea
            id="question"
            value={question}
            onChange={(e) => setQuestion(e.target.value)}
            placeholder="Enter your poll question here..."
            rows={3}
            maxLength={500}
            required
          />
          <small className="char-count">{question.length}/500</small>
        </div>

        <div className="form-group">
          <label>Answer Options *</label>
          <div className="options-container">
            {options.map((option, index) => (
              <div key={index} className="option-input-group">
                <input
                  type="text"
                  value={option}
                  onChange={(e) => updateOption(index, e.target.value)}
                  placeholder={`Option ${index + 1}`}
                  maxLength={200}
                  required
                />
                {options.length > 2 && (
                  <button
                    type="button"
                    className="btn btn-danger btn-sm"
                    onClick={() => removeOption(index)}
                    title="Remove option"
                  >
                    ✕
                  </button>
                )}
              </div>
            ))}
          </div>

          {options.length < 6 && (
            <button
              type="button"
              className="btn btn-secondary btn-sm"
              onClick={addOption}
            >
              + Add Option
            </button>
          )}
        </div>

        <div className="form-group">
          <label htmlFor="timeLimit">Time Limit (seconds)</label>
          <select
            id="timeLimit"
            value={timeLimit}
            onChange={(e) => setTimeLimit(e.target.value)}
          >
            <option value={30}>30 seconds</option>
            <option value={60}>1 minute</option>
            <option value={120}>2 minutes</option>
            <option value={300}>5 minutes</option>
            <option value={600}>10 minutes</option>
          </select>
        </div>

        <div className="form-actions">
          <button
            type="submit"
            className="btn btn-primary btn-large"
            disabled={isSubmitting}
          >
            {isSubmitting ? 'Creating Poll...' : 'Create Poll'}
          </button>
        </div>
      </form>
    </div>
  );
};

export default CreatePoll;