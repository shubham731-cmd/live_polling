const db = require('../utils/database');
const { v4: uuidv4 } = require('uuid');

let pollTimer = null;

const handleConnection = (socket, io) => {
  // Handle user joining as teacher
  socket.on('joinAsTeacher', () => {
    console.log(`👩‍🏫 Teacher joined: ${socket.id}`);

    // Add teacher to database
    db.addUser(socket.id, { name: 'Teacher', role: 'teacher' });

    // Join teacher room
    socket.join('teachers');

    // Send current poll state
    const currentPoll = db.getCurrentPoll();
    if (currentPoll) {
      socket.emit('newPoll', currentPoll);
      socket.emit('pollResults', currentPoll.results);
    }

    // Send current students list
    socket.emit('studentsUpdate', db.getStudents());

    // Send chat history
    socket.emit('chatHistory', db.getChatHistory());

    // Update user count
    updateUserCount(io);
  });

  // Handle user joining as student
  socket.on('joinAsStudent', (data) => {
    const { name } = data;

    if (!name || name.trim().length === 0) {
      socket.emit('error', { message: 'Name is required' });
      return;
    }

    // Check if name is already taken
    if (db.isUserNameTaken(name.trim())) {
      socket.emit('error', { message: 'Name already taken. Please choose a different name.' });
      return;
    }

    console.log(`👨‍🎓 Student joined: ${name} (${socket.id})`);

    // Add student to database
    db.addUser(socket.id, { name: name.trim(), role: 'student' });

    // Join student room
    socket.join('students');

    // Send current poll state
    const currentPoll = db.getCurrentPoll();
    if (currentPoll) {
      socket.emit('newPoll', currentPoll);
      socket.emit('pollResults', currentPoll.results);
    }

    // Notify teachers of new student
    io.to('teachers').emit('studentsUpdate', db.getStudents());

    // Send chat history to new student
    socket.emit('chatHistory', db.getChatHistory());

    // Update user count
    updateUserCount(io);
  });

  // Handle poll creation (teacher only)
  socket.on('createPoll', (pollData) => {
    const user = db.getUser(socket.id);

    if (!user || user.role !== 'teacher') {
      socket.emit('error', { message: 'Only teachers can create polls' });
      return;
    }

    try {
      // End current poll if exists
      const currentPoll = db.getCurrentPoll();
      if (currentPoll) {
        endCurrentPoll(io);
      }

      // Create new poll
      const poll = db.createPoll(pollData);

      // Emit new poll to all users
      io.emit('newPoll', poll);
      io.emit('pollResults', poll.results);

      // Start poll timer
      startPollTimer(poll.id, poll.timeLimit, io);

      console.log(`📊 Poll broadcast to all users: ${poll.question}`);
    } catch (error) {
      console.error('Error creating poll:', error);
      socket.emit('error', { message: 'Failed to create poll' });
    }
  });

  // Handle answer submission (student only)
  socket.on('submitAnswer', (data) => {
    const { answer } = data;
    const user = db.getUser(socket.id);

    if (!user) {
      socket.emit('error', { message: 'User not found' });
      return;
    }

    if (user.role !== 'student') {
      socket.emit('error', { message: 'Only students can submit answers' });
      return;
    }

    try {
      const poll = db.submitAnswer(socket.id, user.name, answer);

      // Broadcast updated results to all users
      io.emit('pollResults', poll.results);

      // Check if all students have answered
      if (db.allStudentsAnswered()) {
        console.log('All students have answered - ending poll early');
        endCurrentPoll(io);
      }

      console.log(`📝 Answer received from ${user.name}: ${answer}`);
    } catch (error) {
      console.error('Error submitting answer:', error);
      socket.emit('error', { message: error.message });
    }
  });

  // Handle poll end (teacher only)
  socket.on('endPoll', () => {
    const user = db.getUser(socket.id);

    if (!user || user.role !== 'teacher') {
      socket.emit('error', { message: 'Only teachers can end polls' });
      return;
    }

    endCurrentPoll(io);
  });

  // Handle poll clear (teacher only)
  socket.on('clearPoll', () => {
    const user = db.getUser(socket.id);

    if (!user || user.role !== 'teacher') {
      socket.emit('error', { message: 'Only teachers can clear polls' });
      return;
    }

    clearCurrentPoll(io);
  });

  // Handle student removal (teacher only)
  socket.on('removeStudent', (data) => {
    const { studentId } = data;
    const user = db.getUser(socket.id);

    if (!user || user.role !== 'teacher') {
      socket.emit('error', { message: 'Only teachers can remove students' });
      return;
    }

    const removedStudent = db.removeUser(studentId);
    if (removedStudent) {
      // Notify the removed student
      io.to(studentId).emit('studentRemoved', { 
        removedStudentId: studentId,
        message: 'You have been removed from the session by the teacher' 
      });

      // Update students list for teachers
      io.to('teachers').emit('studentsUpdate', db.getStudents());

      // Force disconnect the student
      const studentSocket = io.sockets.sockets.get(studentId);
      if (studentSocket) {
        studentSocket.disconnect(true);
      }

      console.log(`👤 Student removed by teacher: ${removedStudent.name}`);
      updateUserCount(io);
    }
  });

  // Handle chat messages
  socket.on('sendMessage', (data) => {
    const user = db.getUser(socket.id);

    if (!user) {
      socket.emit('error', { message: 'User not found' });
      return;
    }

    try {
      const message = db.addMessage({
        message: data.message,
        senderName: user.name,
        senderRole: user.role,
        timestamp: data.timestamp
      });

      // Broadcast message to all users
      io.emit('newMessage', message);

    } catch (error) {
      console.error('Error sending message:', error);
      socket.emit('error', { message: 'Failed to send message' });
    }
  });

  // Handle disconnect
  socket.on('disconnect', () => {
    const user = db.removeUser(socket.id);
    if (user) {
      console.log(`👤 User disconnected: ${user.name} (${user.role})`);

      // Update students list if student disconnected
      if (user.role === 'student') {
        io.to('teachers').emit('studentsUpdate', db.getStudents());
      }

      updateUserCount(io);
    }
  });
};

// Helper functions
const startPollTimer = (pollId, timeLimit, io) => {
  clearPollTimer();

  let timeRemaining = timeLimit;

  const timer = setInterval(() => {
    timeRemaining--;
    io.emit('timeUpdate', timeRemaining);

    if (timeRemaining <= 0) {
      clearInterval(timer);
      io.emit('timeUp');
      setTimeout(() => endCurrentPoll(io), 1000);
    }
  }, 1000);

  pollTimer = timer;
  console.log(`⏰ Poll timer started: ${timeLimit} seconds`);
};

const clearPollTimer = () => {
  if (pollTimer) {
    clearInterval(pollTimer);
    pollTimer = null;
    console.log('⏰ Poll timer cleared');
  }
};

const endCurrentPoll = (io) => {
  const currentPoll = db.getCurrentPoll();
  if (currentPoll) {
    const endedPoll = db.endPoll(currentPoll.id);
    clearPollTimer();

    io.emit('pollEnded', { 
      pollData: endedPoll,
      results: endedPoll.results 
    });

    console.log(`📊 Poll ended: ${currentPoll.question}`);
  }
};

const clearCurrentPoll = (io) => {
  clearPollTimer();
  db.clearCurrentPoll();

  io.emit('pollCleared');
  console.log('📊 Poll cleared');
};

const updateUserCount = (io) => {
  const userCount = db.getAllUsers().length;
  io.emit('userCountUpdate', userCount);
};

module.exports = {
  handleConnection,
  startPollTimer,
  clearPollTimer,
  endCurrentPoll,
  clearCurrentPoll,
  updateUserCount
};