const express = require('express');
const router = express.Router();
const { registerUser, loginUser } = require('../controllers/authController');
// Debug Route
router.post('/debug', (req, res) => {
  res.json({ message: 'POST route working' });
});
// Test Route
router.get('/test', (req, res) => {
  res.send('Auth route working');
});
// Register User
router.post('/register', registerUser);
// Login User
router.post('/login', loginUser);
// Protected Route Example
const { protect } = require('../middleware/authMiddleware');
router.get('/profile', protect, (req, res) => {
  res.json({
    message: 'profile route accessed',
    user: req.user
  });
});
// Export the router
module.exports = router;

