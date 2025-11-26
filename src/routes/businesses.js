const express = require('express');
const router = express.Router();

// TODO: Import controllers and middlewares
// const { getProfile, updateProfile, submitVerification } = require('../controllers/businessController');
// const { authenticate, authorize } = require('../middlewares/auth');

/**
 * @route   GET /api/v1/businesses/profile
 * @desc    Get business profile
 * @access  Private
 */
router.get('/profile', (req, res) => {
  res.status(501).json({ message: 'Not implemented yet' });
});

/**
 * @route   PUT /api/v1/businesses/profile
 * @desc    Update business profile
 * @access  Private
 */
router.put('/profile', (req, res) => {
  res.status(501).json({ message: 'Not implemented yet' });
});

/**
 * @route   POST /api/v1/businesses/verify
 * @desc    Submit verification documents
 * @access  Private
 */
router.post('/verify', (req, res) => {
  res.status(501).json({ message: 'Not implemented yet' });
});

module.exports = router;
