import React, { useEffect, useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import CreatePoll from './CreatePoll';
import PollResults from './PollResults';
import StudentsList from './StudentsList';
import PastPolls from './PastPolls';
import ChatPopup from '../chat/ChatPopup';
import Timer from '../common/Timer';
import { joinAsTeacher, clearPoll, endPoll } from '../../services/socketService';
import { clearCurrentPoll } from '../../redux/slices/pollSlice';
import '../../styles/components/Dashboard.css';

const TeacherDashboard = () => {
  const dispatch = useDispatch();
  const [activeTab, setActiveTab] = useState('create');
  const { currentPoll, showResults } = useSelector(state => state.poll);
  const { students } = useSelector(state => state.user);

  useEffect(() => {
    joinAsTeacher();
  }, []);

  const canCreateNewPoll = () => {
    if (!currentPoll) return true;

    // Check if all students have answered
    const totalStudents = students.length;
    const answeredStudents = Object.keys(currentPoll.answers || {}).length;

    return totalStudents === 0 || answeredStudents === totalStudents;
  };

  const handleEndPoll = () => {
    if (window.confirm('Are you sure you want to end this poll?')) {
      endPoll();
    }
  };

  const handleClearPoll = () => {
    if (window.confirm('Are you sure you want to clear the current poll?')) {
      clearPoll();
      dispatch(clearCurrentPoll());
    }
  };

  return (
    <div className="dashboard teacher-dashboard">
      <div className="dashboard-header">
        <h2>Teacher Dashboard</h2>
        <div className="dashboard-stats">
          <div className="stat-card">
            <span className="stat-label">Students Connected</span>
            <span className="stat-value">{students.length}</span>
          </div>
          {currentPoll && (
            <div className="stat-card">
              <span className="stat-label">Poll Status</span>
              <span className="stat-value">
                {showResults ? 'Ended' : 'Active'}
              </span>
            </div>
          )}
        </div>
      </div>

      {currentPoll && (
        <div className="active-poll-bar">
          <div className="poll-info">
            <h3>Active Poll: {currentPoll.question}</h3>
            <Timer />
          </div>
          <div className="poll-controls">
            <button 
              className="btn btn-warning"
              onClick={handleEndPoll}
            >
              End Poll Early
            </button>
            <button 
              className="btn btn-danger"
              onClick={handleClearPoll}
            >
              Clear Poll
            </button>
          </div>
        </div>
      )}

      <div className="dashboard-tabs">
        <button 
          className={`tab-btn ${activeTab === 'create' ? 'active' : ''}`}
          onClick={() => setActiveTab('create')}
        >
          Create Poll
        </button>
        <button 
          className={`tab-btn ${activeTab === 'results' ? 'active' : ''}`}
          onClick={() => setActiveTab('results')}
        >
          Live Results
        </button>
        <button 
          className={`tab-btn ${activeTab === 'students' ? 'active' : ''}`}
          onClick={() => setActiveTab('students')}
        >
          Students ({students.length})
        </button>
        <button 
          className={`tab-btn ${activeTab === 'history' ? 'active' : ''}`}
          onClick={() => setActiveTab('history')}
        >
          Past Polls
        </button>
      </div>

      <div className="dashboard-content">
        {activeTab === 'create' && (
          <CreatePoll canCreate={canCreateNewPoll()} />
        )}
        {activeTab === 'results' && <PollResults />}
        {activeTab === 'students' && <StudentsList />}
        {activeTab === 'history' && <PastPolls />}
      </div>

      <ChatPopup />
    </div>
  );
};

export default TeacherDashboard;