// Utility Helper Functions

/**
 * Format time in seconds to MM:SS format
 * @param {number} seconds - Time in seconds
 * @returns {string} Formatted time string
 */
export const formatTime = (seconds) => {
  const mins = Math.floor(seconds / 60);
  const secs = seconds % 60;
  return `${mins}:${secs.toString().padStart(2, '0')}`;
};

/**
 * Format date to readable string
 * @param {string|Date} date - Date to format
 * @param {object} options - Formatting options
 * @returns {string} Formatted date string
 */
export const formatDate = (date, options = {}) => {
  const defaultOptions = {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  };

  const formatOptions = { ...defaultOptions, ...options };
  return new Date(date).toLocaleString(undefined, formatOptions);
};

/**
 * Validate username according to rules
 * @param {string} name - Username to validate
 * @returns {object} Validation result
 */
export const validateUserName = (name) => {
  const trimmedName = name?.trim() || '';

  if (!trimmedName) {
    return { isValid: false, error: 'Name is required' };
  }

  if (trimmedName.length < 2) {
    return { isValid: false, error: 'Name must be at least 2 characters long' };
  }

  if (trimmedName.length > 50) {
    return { isValid: false, error: 'Name must be less than 50 characters long' };
  }

  if (!/^[a-zA-Z0-9\s\-_\.]+$/.test(trimmedName)) {
    return { isValid: false, error: 'Name contains invalid characters' };
  }

  return { isValid: true, name: trimmedName };
};

/**
 * Validate poll question
 * @param {string} question - Question to validate
 * @returns {object} Validation result
 */
export const validatePollQuestion = (question) => {
  const trimmedQuestion = question?.trim() || '';

  if (!trimmedQuestion) {
    return { isValid: false, error: 'Question is required' };
  }

  if (trimmedQuestion.length < 5) {
    return { isValid: false, error: 'Question must be at least 5 characters long' };
  }

  if (trimmedQuestion.length > 500) {
    return { isValid: false, error: 'Question must be less than 500 characters long' };
  }

  return { isValid: true, question: trimmedQuestion };
};

/**
 * Validate poll options
 * @param {Array} options - Options to validate
 * @returns {object} Validation result
 */
export const validatePollOptions = (options) => {
  if (!Array.isArray(options)) {
    return { isValid: false, error: 'Options must be an array' };
  }

  const validOptions = options.filter(opt => opt && opt.trim().length > 0);

  if (validOptions.length < 2) {
    return { isValid: false, error: 'Please provide at least 2 answer options' };
  }

  if (validOptions.length > 6) {
    return { isValid: false, error: 'Maximum 6 answer options allowed' };
  }

  for (let i = 0; i < validOptions.length; i++) {
    if (validOptions[i].trim().length > 200) {
      return { isValid: false, error: `Option ${i + 1} is too long (max 200 characters)` };
    }
  }

  return { isValid: true, options: validOptions.map(opt => opt.trim()) };
};

/**
 * Validate chat message
 * @param {string} message - Message to validate
 * @returns {object} Validation result
 */
export const validateChatMessage = (message) => {
  const trimmedMessage = message?.trim() || '';

  if (!trimmedMessage) {
    return { isValid: false, error: 'Message cannot be empty' };
  }

  if (trimmedMessage.length > 500) {
    return { isValid: false, error: 'Message must be less than 500 characters long' };
  }

  return { isValid: true, message: trimmedMessage };
};

/**
 * Calculate percentage with precision
 * @param {number} value - Current value
 * @param {number} total - Total value
 * @param {number} precision - Decimal precision
 * @returns {number} Percentage
 */
export const calculatePercentage = (value, total, precision = 1) => {
  if (total === 0) return 0;
  return parseFloat(((value / total) * 100).toFixed(precision));
};

/**
 * Debounce function to limit function calls
 * @param {Function} func - Function to debounce
 * @param {number} delay - Delay in milliseconds
 * @returns {Function} Debounced function
 */
export const debounce = (func, delay) => {
  let timeoutId;
  return (...args) => {
    clearTimeout(timeoutId);
    timeoutId = setTimeout(() => func.apply(null, args), delay);
  };
};

/**
 * Throttle function to limit function calls
 * @param {Function} func - Function to throttle
 * @param {number} limit - Time limit in milliseconds
 * @returns {Function} Throttled function
 */
export const throttle = (func, limit) => {
  let inThrottle;
  return (...args) => {
    if (!inThrottle) {
      func.apply(null, args);
      inThrottle = true;
      setTimeout(() => inThrottle = false, limit);
    }
  };
};

/**
 * Generate a random color for charts
 * @param {number} index - Index for consistent colors
 * @returns {string} HSL color string
 */
export const generateColor = (index) => {
  const hue = (index * 60) % 360;
  return `hsl(${hue}, 70%, 60%)`;
};

/**
 * Copy text to clipboard
 * @param {string} text - Text to copy
 * @returns {Promise<boolean>} Success status
 */
export const copyToClipboard = async (text) => {
  try {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(text);
      return true;
    } else {
      // Fallback for older browsers
      const textArea = document.createElement('textarea');
      textArea.value = text;
      textArea.style.position = 'fixed';
      textArea.style.left = '-999999px';
      textArea.style.top = '-999999px';
      document.body.appendChild(textArea);
      textArea.focus();
      textArea.select();
      const result = document.execCommand('copy');
      textArea.remove();
      return result;
    }
  } catch (error) {
    console.error('Failed to copy text:', error);
    return false;
  }
};

/**
 * Get relative time string
 * @param {string|Date} date - Date to compare
 * @returns {string} Relative time string
 */
export const getRelativeTime = (date) => {
  const now = new Date();
  const target = new Date(date);
  const diffMs = now - target;
  const diffSecs = Math.floor(diffMs / 1000);
  const diffMins = Math.floor(diffSecs / 60);
  const diffHours = Math.floor(diffMins / 60);
  const diffDays = Math.floor(diffHours / 24);

  if (diffSecs < 60) {
    return 'just now';
  } else if (diffMins < 60) {
    return `${diffMins} minute${diffMins > 1 ? 's' : ''} ago`;
  } else if (diffHours < 24) {
    return `${diffHours} hour${diffHours > 1 ? 's' : ''} ago`;
  } else if (diffDays < 7) {
    return `${diffDays} day${diffDays > 1 ? 's' : ''} ago`;
  } else {
    return formatDate(date, { year: 'numeric', month: 'short', day: 'numeric' });
  }
};

/**
 * Check if user is on mobile device
 * @returns {boolean} Is mobile device
 */
export const isMobile = () => {
  return /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(
    navigator.userAgent
  );
};

/**
 * Generate unique ID
 * @param {string} prefix - ID prefix
 * @returns {string} Unique ID
 */
export const generateId = (prefix = 'id') => {
  return `${prefix}_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
};

/**
 * Safe JSON parse with fallback
 * @param {string} json - JSON string to parse
 * @param {any} fallback - Fallback value
 * @returns {any} Parsed JSON or fallback
 */
export const safeJsonParse = (json, fallback = null) => {
  try {
    return JSON.parse(json);
  } catch (error) {
    console.error('JSON parse error:', error);
    return fallback;
  }
};

/**
 * Create a delay promise
 * @param {number} ms - Milliseconds to delay
 * @returns {Promise} Delay promise
 */
export const delay = (ms) => {
  return new Promise(resolve => setTimeout(resolve, ms));
};

export default {
  formatTime,
  formatDate,
  validateUserName,
  validatePollQuestion,
  validatePollOptions,
  validateChatMessage,
  calculatePercentage,
  debounce,
  throttle,
  generateColor,
  copyToClipboard,
  getRelativeTime,
  isMobile,
  generateId,
  safeJsonParse,
  delay,
};