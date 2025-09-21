import React, { useMemo } from 'react';
import { useSelector } from 'react-redux';

const PollResults = () => {
  const { currentPoll, results, showResults } = useSelector(state => state.poll);
  const { students } = useSelector(state => state.user);

  const chartData = useMemo(() => {
    if (!currentPoll || !results) return null;

    const totalVotes = Object.values(results).reduce((sum, count) => sum + count, 0);

    return currentPoll.options.map((option, index) => ({
      option,
      votes: results[option] || 0,
      percentage: totalVotes > 0 ? ((results[option] || 0) / totalVotes * 100).toFixed(1) : 0,
    }));
  }, [currentPoll, results]);

  if (!currentPoll) {
    return (
      <div className="poll-results">
        <div className="no-poll">
          <h3>📊 No Active Poll</h3>
          <p>Create a poll to see live results here.</p>
        </div>
      </div>
    );
  }

  const totalResponses = Object.values(results).reduce((sum, count) => sum + count, 0);
  const totalStudents = students.length;

  return (
    <div className="poll-results">
      <div className="results-header">
        <h3>Live Poll Results</h3>
        <div className="response-stats">
          <span className="responses-count">
            📝 {totalResponses} / {totalStudents} responses
          </span>
          <div className="progress-bar">
            <div 
              className="progress-fill"
              style={{ 
                width: totalStudents > 0 ? `${(totalResponses / totalStudents) * 100}%` : '0%' 
              }}
            />
          </div>
        </div>
      </div>

      <div className="current-question">
        <h4>{currentPoll.question}</h4>
      </div>

      {chartData && (
        <div className="results-chart">
          {chartData.map((item, index) => (
            <div key={index} className="result-item">
              <div className="result-header">
                <span className="option-text">{item.option}</span>
                <span className="vote-stats">
                  {item.votes} votes ({item.percentage}%)
                </span>
              </div>
              <div className="result-bar">
                <div 
                  className="result-fill"
                  style={{ width: `${item.percentage}%` }}
                />
              </div>
            </div>
          ))}
        </div>
      )}

      <div className="results-summary">
        <div className="summary-card">
          <h4>Summary</h4>
          <ul>
            <li>Total Students: {totalStudents}</li>
            <li>Responses Received: {totalResponses}</li>
            <li>Response Rate: {totalStudents > 0 ? ((totalResponses / totalStudents) * 100).toFixed(1) : 0}%</li>
            <li>Status: {showResults ? 'Poll Ended' : 'Live Poll'}</li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default PollResults;