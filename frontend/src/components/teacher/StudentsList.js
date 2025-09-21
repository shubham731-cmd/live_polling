import React, { useState } from 'react';
import { useSelector } from 'react-redux';
import { removeStudent } from '../../services/socketService';
import Modal from '../common/Modal';

const StudentsList = () => {
  const { students } = useSelector(state => state.user);
  const { currentPoll, results } = useSelector(state => state.poll);
  const [showRemoveModal, setShowRemoveModal] = useState(false);
  const [studentToRemove, setStudentToRemove] = useState(null);

  const handleRemoveStudent = (student) => {
    setStudentToRemove(student);
    setShowRemoveModal(true);
  };

  const confirmRemoveStudent = () => {
    if (studentToRemove) {
      removeStudent(studentToRemove.id);
      setShowRemoveModal(false);
      setStudentToRemove(null);
    }
  };

  const getStudentStatus = (student) => {
    if (!currentPoll) return 'Waiting';

    const hasAnswered = Object.keys(results).some(option => 
      currentPoll.answers && currentPoll.answers[student.id]
    );

    return hasAnswered ? 'Answered' : 'Answering';
  };

  return (
    <div className="students-list">
      <div className="students-header">
        <h3>Connected Students</h3>
        <span className="students-count">{students.length} student(s)</span>
      </div>

      {students.length === 0 ? (
        <div className="no-students">
          <h4>👥 No Students Connected</h4>
          <p>Students will appear here when they join the session.</p>
          <div className="join-instructions">
            <h5>How students can join:</h5>
            <ol>
              <li>Go to the student portal</li>
              <li>Enter their name</li>
              <li>Start answering polls!</li>
            </ol>
          </div>
        </div>
      ) : (
        <div className="students-grid">
          {students.map((student) => (
            <div key={student.id} className="student-card">
              <div className="student-info">
                <div className="student-name">{student.name}</div>
                <div className="student-meta">
                  <span className="join-time">
                    Joined: {new Date(student.joinTime).toLocaleTimeString()}
                  </span>
                  <span className={`status ${getStudentStatus(student).toLowerCase()}`}>
                    {getStudentStatus(student)}
                  </span>
                </div>
              </div>

              <div className="student-actions">
                <button
                  className="btn btn-danger btn-sm"
                  onClick={() => handleRemoveStudent(student)}
                  title="Remove student from session"
                >
                  Remove
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      <Modal
        isOpen={showRemoveModal}
        onClose={() => setShowRemoveModal(false)}
        title="Remove Student"
      >
        <div className="remove-student-modal">
          <p>
            Are you sure you want to remove <strong>{studentToRemove?.name}</strong> from the session?
          </p>
          <p className="warning-text">
            This action cannot be undone and the student will be disconnected immediately.
          </p>
          <div className="modal-actions">
            <button
              className="btn btn-secondary"
              onClick={() => setShowRemoveModal(false)}
            >
              Cancel
            </button>
            <button
              className="btn btn-danger"
              onClick={confirmRemoveStudent}
            >
              Remove Student
            </button>
          </div>
        </div>
      </Modal>
    </div>
  );
};

export default StudentsList;