// Application Constants
export const APP_CONFIG = {
  name: 'Live Polling System',
  version: '1.0.0',
  description: 'Real-time interactive polling for teachers and students',
};

// API Configuration
export const API_CONFIG = {
  baseURL: process.env.REACT_APP_SERVER_URL || 'http://localhost:5000',
  timeout: 10000,
  retryAttempts: 3,
};

// Socket.IO Configuration
export const SOCKET_CONFIG = {
  url: process.env.REACT_APP_SERVER_URL || 'http://localhost:5000',
  options: {
    transports: ['websocket', 'polling'],
    timeout: 5000,
    forceNew: false,
  },
};

// User Roles
export const USER_ROLES = {
  TEACHER: 'teacher',
  STUDENT: 'student',
};

// Poll Configuration
export const POLL_CONFIG = {
  minOptions: 2,
  maxOptions: 6,
  minQuestionLength: 5,
  maxQuestionLength: 500,
  maxOptionLength: 200,
  defaultTimeLimit: 60,
  timeLimits: [
    { value: 30, label: '30 seconds' },
    { value: 60, label: '1 minute' },
    { value: 120, label: '2 minutes' },
    { value: 300, label: '5 minutes' },
    { value: 600, label: '10 minutes' },
  ],
};

// Timer Configuration
export const TIMER_CONFIG = {
  warningThreshold: 30, // seconds
  criticalThreshold: 10, // seconds
  updateInterval: 1000, // milliseconds
};

// Chat Configuration
export const CHAT_CONFIG = {
  maxMessageLength: 500,
  maxHistoryLength: 100,
  messageDisplayLimit: 50,
};

// User Configuration
export const USER_CONFIG = {
  minNameLength: 2,
  maxNameLength: 50,
  namePattern: /^[a-zA-Z0-9\s\-_\.]+$/,
};

// UI Configuration
export const UI_CONFIG = {
  animationDuration: 300,
  debounceDelay: 500,
  toastDuration: 3000,
  colors: {
    primary: '#667eea',
    secondary: '#764ba2',
    success: '#28a745',
    warning: '#ffc107',
    danger: '#dc3545',
    info: '#17a2b8',
  },
};

// Local Storage Keys
export const STORAGE_KEYS = {
  userName: 'userName',
  userRole: 'userRole',
  theme: 'theme',
  chatOpen: 'chatOpen',
};

// Event Names
export const EVENTS = {
  // Socket events
  CONNECT: 'connect',
  DISCONNECT: 'disconnect',
  JOIN_AS_TEACHER: 'joinAsTeacher',
  JOIN_AS_STUDENT: 'joinAsStudent',
  CREATE_POLL: 'createPoll',
  SUBMIT_ANSWER: 'submitAnswer',
  END_POLL: 'endPoll',
  CLEAR_POLL: 'clearPoll',
  REMOVE_STUDENT: 'removeStudent',
  SEND_MESSAGE: 'sendMessage',

  // Socket listeners
  NEW_POLL: 'newPoll',
  POLL_RESULTS: 'pollResults',
  POLL_ENDED: 'pollEnded',
  POLL_CLEARED: 'pollCleared',
  TIME_UPDATE: 'timeUpdate',
  TIME_UP: 'timeUp',
  STUDENTS_UPDATE: 'studentsUpdate',
  USER_COUNT_UPDATE: 'userCountUpdate',
  STUDENT_REMOVED: 'studentRemoved',
  NEW_MESSAGE: 'newMessage',
  CHAT_HISTORY: 'chatHistory',
  ERROR: 'error',
};

// Error Messages
export const ERROR_MESSAGES = {
  NETWORK_ERROR: 'Network error. Please check your connection.',
  SERVER_ERROR: 'Server error. Please try again later.',
  INVALID_INPUT: 'Invalid input. Please check your data.',
  UNAUTHORIZED: 'Unauthorized. Please refresh and try again.',
  POLL_NOT_FOUND: 'Poll not found.',
  USER_NOT_FOUND: 'User not found.',
  NAME_TAKEN: 'Name already taken. Please choose a different name.',
  INVALID_NAME: 'Invalid name. Please use only letters, numbers, and common symbols.',
  NAME_TOO_SHORT: 'Name must be at least 2 characters long.',
  NAME_TOO_LONG: 'Name must be less than 50 characters long.',
  QUESTION_TOO_SHORT: 'Question must be at least 5 characters long.',
  QUESTION_TOO_LONG: 'Question must be less than 500 characters long.',
  NOT_ENOUGH_OPTIONS: 'Please provide at least 2 answer options.',
  TOO_MANY_OPTIONS: 'Maximum 6 answer options allowed.',
  OPTION_TOO_LONG: 'Answer option must be less than 200 characters long.',
  MESSAGE_TOO_LONG: 'Message must be less than 500 characters long.',
  ALREADY_ANSWERED: 'You have already answered this poll.',
  POLL_EXPIRED: 'This poll has expired.',
  NO_ACTIVE_POLL: 'No active poll available.',
};

// Success Messages
export const SUCCESS_MESSAGES = {
  POLL_CREATED: 'Poll created successfully!',
  ANSWER_SUBMITTED: 'Answer submitted successfully!',
  POLL_ENDED: 'Poll ended successfully!',
  POLL_CLEARED: 'Poll cleared successfully!',
  MESSAGE_SENT: 'Message sent successfully!',
  STUDENT_REMOVED: 'Student removed successfully!',
  NAME_AVAILABLE: 'Name is available!',
};

// Validation Rules
export const VALIDATION_RULES = {
  userName: {
    required: true,
    minLength: USER_CONFIG.minNameLength,
    maxLength: USER_CONFIG.maxNameLength,
    pattern: USER_CONFIG.namePattern,
  },
  pollQuestion: {
    required: true,
    minLength: POLL_CONFIG.minQuestionLength,
    maxLength: POLL_CONFIG.maxQuestionLength,
  },
  pollOption: {
    required: true,
    minLength: 1,
    maxLength: POLL_CONFIG.maxOptionLength,
  },
  chatMessage: {
    required: true,
    minLength: 1,
    maxLength: CHAT_CONFIG.maxMessageLength,
  },
};

export default {
  APP_CONFIG,
  API_CONFIG,
  SOCKET_CONFIG,
  USER_ROLES,
  POLL_CONFIG,
  TIMER_CONFIG,
  CHAT_CONFIG,
  USER_CONFIG,
  UI_CONFIG,
  STORAGE_KEYS,
  EVENTS,
  ERROR_MESSAGES,
  SUCCESS_MESSAGES,
  VALIDATION_RULES,
};