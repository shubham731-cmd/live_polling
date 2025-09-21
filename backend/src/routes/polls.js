const express = require('express');
const router = express.Router();
const db = require('../utils/database');

// Get all polls
router.get('/', (req, res) => {
  try {
    const polls = Array.from(db.polls.values());
    res.json({
      success: true,
      data: polls,
      count: polls.length
    });
  } catch (error) {
    console.error('Error fetching polls:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to fetch polls'
    });
  }
});

// Get current active poll
router.get('/current', (req, res) => {
  try {
    const currentPoll = db.getCurrentPoll();
    res.json({
      success: true,
      data: currentPoll
    });
  } catch (error) {
    console.error('Error fetching current poll:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to fetch current poll'
    });
  }
});

// Get poll by ID
router.get('/:id', (req, res) => {
  try {
    const poll = db.polls.get(req.params.id);
    if (!poll) {
      return res.status(404).json({
        success: false,
        error: 'Poll not found'
      });
    }

    res.json({
      success: true,
      data: poll
    });
  } catch (error) {
    console.error('Error fetching poll:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to fetch poll'
    });
  }
});

// Get poll history
router.get('/history', (req, res) => {
  try {
    const { limit = 20, offset = 0 } = req.query;
    const history = db.getPollHistory();
    const paginatedHistory = history.slice(
      parseInt(offset), 
      parseInt(offset) + parseInt(limit)
    );

    res.json({
      success: true,
      data: paginatedHistory,
      total: history.length,
      limit: parseInt(limit),
      offset: parseInt(offset)
    });
  } catch (error) {
    console.error('Error fetching poll history:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to fetch poll history'
    });
  }
});

// Get poll statistics
router.get('/:id/stats', (req, res) => {
  try {
    const poll = db.polls.get(req.params.id);
    if (!poll) {
      return res.status(404).json({
        success: false,
        error: 'Poll not found'
      });
    }

    const totalVotes = Object.values(poll.results).reduce((sum, count) => sum + count, 0);
    const topAnswer = Object.entries(poll.results)
      .sort(([,a], [,b]) => b - a)[0];

    const stats = {
      totalVotes,
      topAnswer: topAnswer ? topAnswer[0] : null,
      topAnswerVotes: topAnswer ? topAnswer[1] : 0,
      responseRate: poll.answers ? (Object.keys(poll.answers).length / db.getStudents().length * 100).toFixed(1) : 0,
      averageResponseTime: calculateAverageResponseTime(poll),
      optionsBreakdown: poll.options.map(option => ({
        option,
        votes: poll.results[option] || 0,
        percentage: totalVotes > 0 ? ((poll.results[option] || 0) / totalVotes * 100).toFixed(1) : 0
      }))
    };

    res.json({
      success: true,
      data: stats
    });
  } catch (error) {
    console.error('Error calculating poll stats:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to calculate poll statistics'
    });
  }
});

// Helper function to calculate average response time
function calculateAverageResponseTime(poll) {
  if (!poll.answers || Object.keys(poll.answers).length === 0) {
    return 0;
  }

  const responseTimes = Object.values(poll.answers).map(answer => {
    const responseTime = new Date(answer.timestamp) - new Date(poll.createdAt);
    return responseTime / 1000; // Convert to seconds
  });

  const averageTime = responseTimes.reduce((sum, time) => sum + time, 0) / responseTimes.length;
  return Math.round(averageTime);
}

module.exports = router;