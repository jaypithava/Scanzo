/**
 * Authentication Routes
 */

const express = require('express');
const router = express.Router();
const { body, validationResult } = require('express-validator');

// Mock user database (replace with real database)
const users = [];

// @route   POST /api/auth/register
// @desc    Register new user
// @access  Public
router.post('/register',
  [
    body('email').isEmail().withMessage('Invalid email'),
    body('password').isLength({ min: 8 }).withMessage('Password must be at least 8 characters'),
    body('name').notEmpty().withMessage('Name is required'),
  ],
  async (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ success: false, errors: errors.array() });
    }

    const { email, password, name, phone } = req.body;

    // Check if user exists
    if (users.find(u => u.email === email)) {
      return res.status(400).json({ success: false, message: 'User already exists' });
    }

    // Create user (in production, hash password with bcrypt)
    const user = {
      id: Date.now().toString(),
      email,
      name,
      phone,
      createdAt: new Date().toISOString(),
    };
    users.push({ ...user, password }); // Don't store plain passwords in production!

    // Generate JWT token (in production, use proper JWT)
    const token = `mock-jwt-token-${user.id}`;

    res.status(201).json({
      success: true,
      data: { user, token },
    });
  }
);

// @route   POST /api/auth/login
// @desc    Login user
// @access  Public
router.post('/login',
  [
    body('email').isEmail().withMessage('Invalid email'),
    body('password').notEmpty().withMessage('Password is required'),
  ],
  async (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ success: false, errors: errors.array() });
    }

    const { email, password } = req.body;

    // Find user
    const userWithPassword = users.find(u => u.email === email && u.password === password);
    if (!userWithPassword) {
      return res.status(401).json({ success: false, message: 'Invalid credentials' });
    }

    const { password: _, ...user } = userWithPassword;
    const token = `mock-jwt-token-${user.id}`;

    res.json({
      success: true,
      data: { user, token },
    });
  }
);

// @route   POST /api/auth/forgot-password
// @desc    Send password reset email
// @access  Public
router.post('/forgot-password',
  [body('email').isEmail().withMessage('Invalid email')],
  async (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ success: false, errors: errors.array() });
    }

    // In production, send actual email
    res.json({
      success: true,
      message: 'Password reset email sent',
    });
  }
);

module.exports = router;
