const express = require('express');
const router = express.Router();
const { getProfile, updateProfile } = require('../controllers/userController');
const { protect } = require('../middleware/authMiddleware');

// @route   GET api/users/profile
// @desc    Get current user's profile
// @access  Private
// We apply the 'protect' middleware to this route.
router.get('/profile', protect, getProfile);

// @route   PUT api/users/profile
// @desc    Update current user's profile
// @access  Private
router.put('/profile', protect, updateProfile);

module.exports = router;
