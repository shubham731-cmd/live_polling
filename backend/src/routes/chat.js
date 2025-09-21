const express = require('express');
const router = express.Router();
const db = require('../utils/database');

// Get chat history
router.get('/history', (req, res) => {
  try {
    const { limit = 50, offset = 0 } = req.query;
    const messages = db.getMessages();
    const paginatedMessages = messages.slice(
      Math.max(0, messages.length - parseInt(offset) - parseInt(limit)),
      messages.length - parseInt(offset)
    ).reverse();

    res.json({
      success: true,
      data: paginatedMessages,
      total: messages.length,
      limit: parseInt(limit),
      offset: parseInt(offset)
    });
  } catch (error) {
    console.error('Error fetching chat history:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to fetch chat history'
    });
  }
});

// Get recent messages
router.get('/recent', (req, res) => {
  try {
    const { limit = 20 } = req.query;
    const recentMessages = db.getChatHistory(parseInt(limit));

    res.json({
      success: true,
      data: recentMessages,
      count: recentMessages.length
    });
  } catch (error) {
    console.error('Error fetching recent messages:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to fetch recent messages'
    });
  }
});

// Get chat statistics
router.get('/stats', (req, res) => {
  try {
    const messages = db.getMessages();
    const stats = {
      totalMessages: messages.length,
      messagesByRole: {
        teacher: messages.filter(msg => msg.senderRole === 'teacher').length,
        student: messages.filter(msg => msg.senderRole === 'student').length
      },
      messagesByUser: {},
      recentActivity: messages.slice(-10).map(msg => ({
        senderName: msg.senderName,
        senderRole: msg.senderRole,
        timestamp: msg.timestamp,
        messageLength: msg.message.length
      }))
    };

    // Count messages by user
    messages.forEach(msg => {
      const key = `${msg.senderName} (${msg.senderRole})`;
      stats.messagesByUser[key] = (stats.messagesByUser[key] || 0) + 1;
    });

    res.json({
      success: true,
      data: stats
    });
  } catch (error) {
    console.error('Error fetching chat statistics:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to fetch chat statistics'
    });
  }
});

// Clear chat history (admin only - for demo purposes)
router.delete('/clear', (req, res) => {
  try {
    // In a real application, this would require authentication
    db.messages = [];

    res.json({
      success: true,
      message: 'Chat history cleared successfully'
    });
  } catch (error) {
    console.error('Error clearing chat history:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to clear chat history'
    });
  }
});

module.exports = router;