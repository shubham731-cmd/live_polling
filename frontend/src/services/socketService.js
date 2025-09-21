import io from 'socket.io-client';
import { 
  setCurrentPoll, 
  clearCurrentPoll, 
  updateResults, 
  setTimeRemaining,
  setShowResults,
  addToPollHistory 
} from '../redux/slices/pollSlice';
import { 
  setStudents, 
  setConnectedUsers 
} from '../redux/slices/userSlice';
import { addMessage } from '../redux/slices/chatSlice';

let socket = null;

export const initializeSocket = (dispatch) => {
  const serverUrl = process.env.REACT_APP_SERVER_URL || 'http://localhost:5000';
  socket = io(serverUrl);

  // Connection events
  socket.on('connect', () => {
    console.log('Connected to server');
  });

  socket.on('disconnect', () => {
    console.log('Disconnected from server');
  });

  // Poll events
  socket.on('newPoll', (poll) => {
    dispatch(setCurrentPoll(poll));
  });

  socket.on('pollResults', (results) => {
    dispatch(updateResults(results));
  });

  socket.on('pollEnded', (data) => {
    dispatch(setShowResults(true));
    if (data.pollData) {
      dispatch(addToPollHistory(data.pollData));
    }
  });

  socket.on('pollCleared', () => {
    dispatch(clearCurrentPoll());
  });

  socket.on('timeUpdate', (timeRemaining) => {
    dispatch(setTimeRemaining(timeRemaining));
  });

  socket.on('timeUp', () => {
    dispatch(setTimeRemaining(0));
    dispatch(setShowResults(true));
  });

  // User events
  socket.on('studentsUpdate', (students) => {
    dispatch(setStudents(students));
  });

  socket.on('userCountUpdate', (count) => {
    dispatch(setConnectedUsers(count));
  });

  socket.on('studentRemoved', (data) => {
    if (data.removedStudentId === socket.id) {
      alert('You have been removed from the session by the teacher.');
      window.location.reload();
    }
  });

  // Chat events
  socket.on('newMessage', (message) => {
    dispatch(addMessage(message));
  });

  socket.on('chatHistory', (messages) => {
    messages.forEach(message => {
      dispatch(addMessage(message));
    });
  });

  return socket;
};

export const getSocket = () => socket;

// Socket emission functions
export const joinAsTeacher = () => {
  if (socket) {
    socket.emit('joinAsTeacher');
  }
};

export const joinAsStudent = (name) => {
  if (socket) {
    socket.emit('joinAsStudent', { name });
  }
};

export const createPoll = (pollData) => {
  if (socket) {
    socket.emit('createPoll', pollData);
  }
};

export const submitAnswer = (answer) => {
  if (socket) {
    socket.emit('submitAnswer', { answer });
  }
};

export const endPoll = () => {
  if (socket) {
    socket.emit('endPoll');
  }
};

export const clearPoll = () => {
  if (socket) {
    socket.emit('clearPoll');
  }
};

export const removeStudent = (studentId) => {
  if (socket) {
    socket.emit('removeStudent', { studentId });
  }
};

export const sendMessage = (message, senderName, senderRole) => {
  if (socket) {
    socket.emit('sendMessage', { 
      message, 
      senderName, 
      senderRole,
      timestamp: new Date().toISOString()
    });
  }
};