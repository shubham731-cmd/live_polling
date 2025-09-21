// In-memory database for the polling system
// In a production environment, this would be replaced with a real database

class Database {
  constructor() {
    this.polls = new Map();
    this.users = new Map();
    this.messages = [];
    this.pollHistory = [];
    this.currentPoll = null;
    this.init();
  }

  init() {
    console.log('📚 In-memory database initialized');

    // Clear old data on startup
    this.clearAllData();
  }

  // Poll methods
  createPoll(pollData) {
    const poll = {
      id: `poll_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
      question: pollData.question,
      options: pollData.options,
      timeLimit: pollData.timeLimit || 60,
      createdAt: pollData.createdAt || new Date().toISOString(),
      results: {},
      answers: {},
      isActive: true,
      endedAt: null
    };

    // Initialize results for each option
    poll.options.forEach(option => {
      poll.results[option] = 0;
    });

    this.polls.set(poll.id, poll);
    this.currentPoll = poll;

    console.log(`📊 Poll created: ${poll.id}`);
    return poll;
  }

  getCurrentPoll() {
    return this.currentPoll;
  }

  endPoll(pollId) {
    const poll = this.polls.get(pollId || this.currentPoll?.id);
    if (poll) {
      poll.isActive = false;
      poll.endedAt = new Date().toISOString();

      // Add to history
      this.pollHistory.unshift({ ...poll });

      console.log(`📊 Poll ended: ${poll.id}`);
      return poll;
    }
    return null;
  }

  clearCurrentPoll() {
    if (this.currentPoll) {
      console.log(`📊 Poll cleared: ${this.currentPoll.id}`);
    }
    this.currentPoll = null;
  }

  submitAnswer(userId, userName, answer) {
    if (!this.currentPoll) {
      throw new Error('No active poll');
    }

    if (!this.currentPoll.options.includes(answer)) {
      throw new Error('Invalid answer option');
    }

    // Check if user already answered
    if (this.currentPoll.answers[userId]) {
      throw new Error('User already answered this poll');
    }

    // Record the answer
    this.currentPoll.answers[userId] = {
      answer,
      userName,
      timestamp: new Date().toISOString()
    };

    // Update results
    this.currentPoll.results[answer] = (this.currentPoll.results[answer] || 0) + 1;

    console.log(`📝 Answer submitted by ${userName}: ${answer}`);
    return this.currentPoll;
  }

  getPollHistory() {
    return this.pollHistory;
  }

  // User methods
  addUser(socketId, userData) {
    const user = {
      id: socketId,
      name: userData.name,
      role: userData.role,
      joinTime: new Date().toISOString(),
      isConnected: true
    };

    this.users.set(socketId, user);
    console.log(`👤 User added: ${user.name} (${user.role})`);
    return user;
  }

  removeUser(socketId) {
    const user = this.users.get(socketId);
    if (user) {
      this.users.delete(socketId);
      console.log(`👤 User removed: ${user.name}`);
      return user;
    }
    return null;
  }

  getUser(socketId) {
    return this.users.get(socketId);
  }

  getAllUsers() {
    return Array.from(this.users.values());
  }

  getStudents() {
    return Array.from(this.users.values()).filter(user => user.role === 'student');
  }

  getTeachers() {
    return Array.from(this.users.values()).filter(user => user.role === 'teacher');
  }

  isUserNameTaken(name, excludeId = null) {
    return Array.from(this.users.values()).some(user => 
      user.name.toLowerCase() === name.toLowerCase() && user.id !== excludeId
    );
  }

  // Chat methods
  addMessage(messageData) {
    const message = {
      id: `msg_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
      message: messageData.message,
      senderName: messageData.senderName,
      senderRole: messageData.senderRole,
      timestamp: messageData.timestamp || new Date().toISOString()
    };

    this.messages.push(message);

    // Keep only last 100 messages
    if (this.messages.length > 100) {
      this.messages = this.messages.slice(-100);
    }

    console.log(`💬 Message added from ${message.senderName}`);
    return message;
  }

  getMessages() {
    return this.messages;
  }

  getChatHistory(limit = 50) {
    return this.messages.slice(-limit);
  }

  // Utility methods
  clearAllData() {
    this.polls.clear();
    this.users.clear();
    this.messages = [];
    this.pollHistory = [];
    this.currentPoll = null;
    console.log('🗑️ All data cleared');
  }

  getStats() {
    return {
      totalPolls: this.polls.size,
      totalUsers: this.users.size,
      totalMessages: this.messages.length,
      currentPoll: this.currentPoll ? this.currentPoll.id : null,
      students: this.getStudents().length,
      teachers: this.getTeachers().length
    };
  }

  // Check if all students have answered the current poll
  allStudentsAnswered() {
    if (!this.currentPoll) return true;

    const students = this.getStudents();
    const answeredCount = Object.keys(this.currentPoll.answers).length;

    return students.length === 0 || answeredCount >= students.length;
  }
}

// Create singleton instance
const db = new Database();

module.exports = db;