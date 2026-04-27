const express = require('express');
const router = express.Router();

// @route   GET /api/users/profile
router.get('/profile', (req, res) => {
  // In production, get user from JWT token
  const user = {
    id: '1',
    email: 'demo@scanzo.com',
    name: 'John Doe',
    phone: '+1-234-567-8900',
    createdAt: new Date().toISOString(),
  };
  res.json({ success: true, data: user });
});

// @route   PUT /api/users/profile
router.put('/profile', (req, res) => {
  const updatedUser = {
    id: '1',
    ...req.body,
    updatedAt: new Date().toISOString(),
  };
  res.json({ success: true, data: updatedUser });
});

module.exports = router;
