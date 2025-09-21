import React from 'react';
import { useSelector } from 'react-redux';

const ResultsView = () => {
  const { currentPoll, results, hasAnswered } = useSelector(state => state.poll);

  if (!currentPoll) return null;

  const totalVotes = Object.values(results).reduce((sum, count) => sum + count, 0);
  const chartData = currentPoll.options.map((option) => ({
    option,
    votes: results[option] || 0,
    percentage: totalVotes > 0 ? ((results[option] || 0) / totalVotes * 100).toFixed(1) : 0,
  }));

  return (
    <div className="results-view">
      <div className="results-header">
        <h2>📊 Poll Results</h2>
        {hasAnswered ? (
          <p className="status-message success">✅ Your answer has been submitted!</p>
        ) : (
          <p className="status-message">📋 Poll has ended - here are the results</p>
        )}
      </div>

      <div className="question-display">
        <h3>{currentPoll.question}</h3>
      </div>

      <div className="results-chart">
        <div className="chart-header">
          <h4>Results ({totalVotes} total votes)</h4>
        </div>

        <div className="chart-container">
          {chartData.map((item, index) => (
            <div key={index} className="result-item">
              <div className="result-info">
                <span className="option-text">{item.option}</span>
                <span className="vote-count">{item.votes} votes ({item.percentage}%)</span>
              </div>
              <div className="result-bar">
                <div 
                  className="result-fill"
                  style={{ 
                    width: `${item.percentage}%`,
                    backgroundColor: `hsl(${index * 60}, 70%, 60%)`
                  }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="results-summary">
        <div className="summary-stats">
          <div className="stat-card">
            <span className="stat-number">{totalVotes}</span>
            <span className="stat-label">Total Votes</span>
          </div>
          <div className="stat-card">
            <span className="stat-number">{currentPoll.options.length}</span>
            <span className="stat-label">Options</span>
          </div>
          <div className="stat-card">
            <span className="stat-number">{
              chartData.length > 0 ? 
              chartData.reduce((max, item) => item.votes > max.votes ? item : max, chartData[0]).option : 
              'N/A'
            }</span>
            <span className="stat-label">Most Popular</span>
          </div>
        </div>
      </div>

      <div className="waiting-next">
        <h4>🕐 Waiting for Next Poll</h4>
        <p>Stay on this page to participate in the next poll when it's available.</p>
      </div>
    </div>
  );
};

export default ResultsView;