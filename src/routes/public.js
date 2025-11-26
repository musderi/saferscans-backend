const express = require('express');
const router = express.Router();

// Import controllers and middlewares
const { checkURL } = require('../controllers/publicController');
const { publicApiLimiter } = require('../middlewares/rateLimiter');

/**
 * @route   POST /api/v1/public/check
 * @desc    Check if URL is verified (Mobile App API)
 * @access  Public
 * @rate    30 requests per minute
 */
router.post('/check', publicApiLimiter, checkURL);

module.exports = router;
