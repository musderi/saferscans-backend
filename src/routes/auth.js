const express = require('express');
const router = express.Router();

// Import controllers and middlewares
const { register, login, logout, refresh } = require('../controllers/authController');
const { authLimiter } = require('../middlewares/rateLimiter');

/**
 * @route   POST /api/v1/auth/register
 * @desc    Register new business
 * @access  Public
 */
router.post('/register', authLimiter, register);

/**
 * @route   POST /api/v1/auth/login
 * @desc    Business login
 * @access  Public
 */
router.post('/login', authLimiter, login);

/**
 * @route   POST /api/v1/auth/refresh
 * @desc    Refresh access token
 * @access  Public
 */
router.post('/refresh', refresh);

/**
 * @route   POST /api/v1/auth/logout
 * @desc    Logout
 * @access  Private
 */
router.post('/logout', logout);

module.exports = router;
