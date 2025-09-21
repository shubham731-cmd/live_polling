import React from 'react';
import { useSelector } from 'react-redux';
import '../../styles/components/Header.css';

const Header = ({ userRole, onRoleSwitch }) => {
  const { name } = useSelector(state => state.user);
  const { connectedUsers } = useSelector(state => state.user);

  return (
    <header className="header">
      <div className="header-content">
        <div className="header-left">
          <h1 className="logo">Live Polling System</h1>
          <span className="role-badge">
            {userRole === 'teacher' ? '👩‍🏫 Teacher' : '👨‍🎓 Student'}
          </span>
        </div>

        <div className="header-center">
          {name && (
            <span className="user-name">Welcome, {name}!</span>
          )}
          <span className="users-count">
            🟢 {connectedUsers} online
          </span>
        </div>

        <div className="header-right">
          <button 
            className="switch-role-btn"
            onClick={() => onRoleSwitch(userRole === 'teacher' ? 'student' : 'teacher')}
            title="Switch Role"
          >
            Switch to {userRole === 'teacher' ? 'Student' : 'Teacher'}
          </button>
        </div>
      </div>
    </header>
  );
};

export default Header;