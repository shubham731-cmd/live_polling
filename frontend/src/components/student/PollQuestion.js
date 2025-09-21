import React, { useState, useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { submitAnswer } from '../../services/socketService';
import { submitAnswer as submitAnswerAction } from '../../redux/slices/pollSlice';
import Timer from '../common/Timer';

const PollQuestion = () => {
  const dispatch = useDispatch();
  const { currentPoll, timeRemaining } = useSelector(state => state.poll);
  const [selectedOption, setSelectedOption] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    // Reset selection when new poll arrives
    setSelectedOption('');
    setIsSubmitting(false);
  }, [currentPoll]);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!selectedOption) {
      alert('Please select an answer before submitting');
      return;
    }

    setIsSubmitting(true);

    try {
      submitAnswer(selectedOption);
      dispatch(submitAnswerAction());
    } catch (error) {
      console.error('Error submitting answer:', error);
      alert('Failed to submit answer. Please try again.');
      setIsSubmitting(false);
    }
  };

  if (!currentPoll) return null;

  const isTimeUp = timeRemaining <= 0;

  return (
    <div className="poll-question">
      <div className="question-header">
        <Timer />
        <div className="question-status">
          {isTimeUp ? "⏰ Time's up!" : '📝 Answer the question below'}
        </div>
      </div>

      <div className="question-container">
        <h2 className="question-text">{currentPoll.question}</h2>

        <form onSubmit={handleSubmit} className="answer-form">
          <div className="options-list">
            {currentPoll.options.map((option, index) => (
              <label 
                key={index} 
                className={`option-label ${selectedOption === option ? 'selected' : ''} ${isTimeUp || isSubmitting ? 'disabled' : ''}`}
              >
                <input
                  type="radio"
                  name="pollOption"
                  value={option}
                  checked={selectedOption === option}
                  onChange={(e) => setSelectedOption(e.target.value)}
                  disabled={isTimeUp || isSubmitting}
                />
                <span className="option-text">{option}</span>
                <span className="option-indicator"></span>
              </label>
            ))}
          </div>

          {!isTimeUp && (
            <div className="submit-section">
              <button
                type="submit"
                className="btn btn-primary btn-large"
                disabled={!selectedOption || isSubmitting}
              >
                {isSubmitting ? 'Submitting...' : 'Submit Answer'}
              </button>
            </div>
          )}

          {isTimeUp && (
            <div className="time-up-message">
              <h3>⏰ Time's Up!</h3>
              <p>The polling period has ended. Results will be shown shortly.</p>
            </div>
          )}
        </form>

        <div className="poll-info">
          <div className="info-item">
            <span className="info-label">Time Limit:</span>
            <span className="info-value">{currentPoll.timeLimit} seconds</span>
          </div>
          <div className="info-item">
            <span className="info-label">Options:</span>
            <span className="info-value">{currentPoll.options.length}</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PollQuestion;