import React, { useEffect, useState } from 'react';
import { useDispatch } from 'react-redux';
import TeacherDashboard from './components/teacher/TeacherDashboard';
import StudentDashboard from './components/student/StudentDashboard';
import { initializeSocket } from './services/socketService';
import Header from './components/common/Header';
import './App.css';

function App() {
  const [userRole, setUserRole] = useState(null);
  const dispatch = useDispatch();

  useEffect(() => {
    // Initialize socket connection
    initializeSocket(dispatch);

    // Get role from URL params or localStorage
    const urlParams = new URLSearchParams(window.location.search);
    const roleFromUrl = urlParams.get('role');
    const roleFromStorage = localStorage.getItem('userRole');

    const role = roleFromUrl || roleFromStorage || 'student';
    setUserRole(role);
    localStorage.setItem('userRole', role);
  }, [dispatch]);

  const handleRoleSwitch = (role) => {
    setUserRole(role);
    localStorage.setItem('userRole', role);
    // Update URL without page refresh
    const url = new URL(window.location);
    url.searchParams.set('role', role);
    window.history.pushState({}, '', url);
  };

  if (!userRole) {
    return (
      <div className="app">
        <div className="role-selector">
          <h1>Live Polling System</h1>
          <p>Please select your role:</p>
          <div className="role-buttons">
            <button 
              className="role-btn teacher-btn"
              onClick={() => handleRoleSwitch('teacher')}
            >
              I'm a Teacher
            </button>
            <button 
              className="role-btn student-btn"
              onClick={() => handleRoleSwitch('student')}
            >
              I'm a Student
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="app">
      <Header userRole={userRole} onRoleSwitch={handleRoleSwitch} />
      <main className="main-content">
        {userRole === 'teacher' ? (
          <TeacherDashboard />
        ) : (
          <StudentDashboard />
        )}
      </main>
    </div>
  );
}

export default App;