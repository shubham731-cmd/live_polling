const express = require('express');
const router = express.Router();
const db = require('../utils/database');

// Get all connected users
router.get('/', (req, res) => {
  try {
    const users = db.getAllUsers();
    res.json({
      success: true,
      data: users,
      count: users.length
    });
  } catch (error) {
    console.error('Error fetching users:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to fetch users'
    });
  }
});

// Get students only
router.get('/students', (req, res) => {
  try {
    const students = db.getStudents();
    res.json({
      success: true,
      data: students,
      count: students.length
    });
  } catch (error) {
    console.error('Error fetching students:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to fetch students'
    });
  }
});

// Get teachers only
router.get('/teachers', (req, res) => {
  try {
    const teachers = db.getTeachers();
    res.json({
      success: true,
      data: teachers,
      count: teachers.length
    });
  } catch (error) {
    console.error('Error fetching teachers:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to fetch teachers'
    });
  }
});

// Check if username is available
router.post('/check', (req, res) => {
  try {
    const { name } = req.body;

    if (!name || typeof name !== 'string' || name.trim().length === 0) {
      return res.status(400).json({
        success: false,
        error: 'Name is required and must be a non-empty string'
      });
    }

    const trimmedName = name.trim();

    if (trimmedName.length < 2) {
      return res.status(400).json({
        success: false,
        error: 'Name must be at least 2 characters long'
      });
    }

    if (trimmedName.length > 50) {
      return res.status(400).json({
        success: false,
        error: 'Name must be less than 50 characters long'
      });
    }

    const isNameTaken = db.isUserNameTaken(trimmedName);

    res.json({
      success: true,
      data: {
        name: trimmedName,
        available: !isNameTaken,
        message: isNameTaken ? 'Name is already taken' : 'Name is available'
      }
    });
  } catch (error) {
    console.error('Error checking username:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to check username availability'
    });
  }
});

// Get user by ID
router.get('/:id', (req, res) => {
  try {
    const user = db.getUser(req.params.id);
    if (!user) {
      return res.status(404).json({
        success: false,
        error: 'User not found'
      });
    }

    res.json({
      success: true,
      data: user
    });
  } catch (error) {
    console.error('Error fetching user:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to fetch user'
    });
  }
});

// Get user statistics
router.get('/stats/summary', (req, res) => {
  try {
    const stats = {
      totalUsers: db.getAllUsers().length,
      totalStudents: db.getStudents().length,
      totalTeachers: db.getTeachers().length,
      onlineUsers: db.getAllUsers().filter(user => user.isConnected).length,
      usersByJoinTime: db.getAllUsers().map(user => ({
        name: user.name,
        role: user.role,
        joinTime: user.joinTime
      })).sort((a, b) => new Date(b.joinTime) - new Date(a.joinTime))
    };

    res.json({
      success: true,
      data: stats
    });
  } catch (error) {
    console.error('Error fetching user statistics:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to fetch user statistics'
    });
  }
});

module.exports = router;