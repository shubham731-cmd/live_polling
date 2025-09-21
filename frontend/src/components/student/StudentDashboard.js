import React, { useEffect } from 'react';
import { useSelector } from 'react-redux';
import NameEntry from './NameEntry';
import PollQuestion from './PollQuestion';
import ResultsView from './ResultsView';
import ChatPopup from '../chat/ChatPopup';
import { joinAsStudent } from '../../services/socketService';
import '../../styles/components/Dashboard.css';

const StudentDashboard = () => {
  //const dispatch = useDispatch();
  const { name, isNameSet } = useSelector(state => state.user);
  const { currentPoll, hasAnswered, showResults } = useSelector(state => state.poll);

  useEffect(() => {
    if (isNameSet && name) {
      joinAsStudent(name);
    }
  }, [isNameSet, name]);

  // If name is not set, show name entry
  if (!isNameSet) {
    return <NameEntry />;
  }

  // Determine what to show based on poll state
  const renderContent = () => {
    if (!currentPoll) {
      return (
        <div className="waiting-state">
          <div className="waiting-content">
            <h2>🎯 Ready to Participate!</h2>
            <p>Waiting for the teacher to start a poll...</p>
            <div className="waiting-animation">
              <div className="pulse-dot"></div>
              <div className="pulse-dot"></div>
              <div className="pulse-dot"></div>
            </div>
          </div>
        </div>
      );
    }

    if (showResults || hasAnswered) {
      return <ResultsView />;
    }

    return <PollQuestion />;
  };

  return (
    <div className="dashboard student-dashboard">
      <div className="dashboard-header">
        <h2>Student Dashboard</h2>
        <div className="student-info">
          <span className="student-name">👤 {name}</span>
        </div>
      </div>

      <div className="dashboard-content">
        {renderContent()}
      </div>

      <ChatPopup />
    </div>
  );
};

export default StudentDashboard;