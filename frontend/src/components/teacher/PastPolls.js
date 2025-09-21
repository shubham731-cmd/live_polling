import React, { useState } from 'react';
import { useSelector } from 'react-redux';
import Modal from '../common/Modal';

const PastPolls = () => {
  const { pollHistory } = useSelector(state => state.poll);
  const [selectedPoll, setSelectedPoll] = useState(null);
  const [showDetailsModal, setShowDetailsModal] = useState(false);

  const viewPollDetails = (poll) => {
    setSelectedPoll(poll);
    setShowDetailsModal(true);
  };

  const calculateStats = (poll) => {
    if (!poll.results) return { totalVotes: 0, topAnswer: 'N/A' };

    const totalVotes = Object.values(poll.results).reduce((sum, count) => sum + count, 0);
    const topAnswer = Object.entries(poll.results)
      .sort(([,a], [,b]) => b - a)[0]?.[0] || 'N/A';

    return { totalVotes, topAnswer };
  };

  return (
    <div className="past-polls">
      <div className="past-polls-header">
        <h3>Poll History</h3>
        <span className="polls-count">{pollHistory.length} poll(s)</span>
      </div>

      {pollHistory.length === 0 ? (
        <div className="no-history">
          <h4>📚 No Past Polls</h4>
          <p>Previous polls will appear here after they are completed.</p>
        </div>
      ) : (
        <div className="polls-list">
          {pollHistory.map((poll, index) => {
            const stats = calculateStats(poll);
            return (
              <div key={poll.id || index} className="poll-history-item">
                <div className="poll-header">
                  <h4 className="poll-question">{poll.question}</h4>
                  <span className="poll-date">
                    {new Date(poll.createdAt).toLocaleString()}
                  </span>
                </div>

                <div className="poll-stats">
                  <div className="stat">
                    <span className="stat-label">Total Votes:</span>
                    <span className="stat-value">{stats.totalVotes}</span>
                  </div>
                  <div className="stat">
                    <span className="stat-label">Top Answer:</span>
                    <span className="stat-value">{stats.topAnswer}</span>
                  </div>
                  <div className="stat">
                    <span className="stat-label">Duration:</span>
                    <span className="stat-value">{poll.timeLimit}s</span>
                  </div>
                </div>

                <div className="poll-actions">
                  <button
                    className="btn btn-primary btn-sm"
                    onClick={() => viewPollDetails(poll)}
                  >
                    View Details
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}

      <Modal
        isOpen={showDetailsModal}
        onClose={() => setShowDetailsModal(false)}
        title="Poll Details"
        className="poll-details-modal"
      >
        {selectedPoll && (
          <div className="poll-details">
            <h4>{selectedPoll.question}</h4>

            <div className="poll-metadata">
              <p><strong>Created:</strong> {new Date(selectedPoll.createdAt).toLocaleString()}</p>
              <p><strong>Time Limit:</strong> {selectedPoll.timeLimit} seconds</p>
              <p><strong>Total Responses:</strong> {
                selectedPoll.results ? 
                Object.values(selectedPoll.results).reduce((sum, count) => sum + count, 0) : 
                0
              }</p>
            </div>

            <div className="detailed-results">
              <h5>Results:</h5>
              {selectedPoll.results && Object.keys(selectedPoll.results).length > 0 ? (
                <div className="results-breakdown">
                  {Object.entries(selectedPoll.results)
                    .sort(([,a], [,b]) => b - a)
                    .map(([option, votes]) => {
                      const total = Object.values(selectedPoll.results).reduce((sum, count) => sum + count, 0);
                      const percentage = total > 0 ? ((votes / total) * 100).toFixed(1) : 0;
                      return (
                        <div key={option} className="result-detail">
                          <span className="option">{option}</span>
                          <span className="votes">{votes} votes ({percentage}%)</span>
                        </div>
                      );
                    })}
                </div>
              ) : (
                <p>No responses recorded for this poll.</p>
              )}
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
};

export default PastPolls;