const express = require('express');
const router = express.Router();

// Import controllers and middlewares
const { generate, list, getById, deleteQR, getStats } = require('../controllers/qrController');
const { authenticate } = require('../middlewares/auth');

/**
 * @route   POST /api/v1/qr/generate
 * @desc    Generate QR code
 * @access  Private
 */
router.post('/generate', authenticate, generate);

/**
 * @route   GET /api/v1/qr/list
 * @desc    Get all QR codes for business
 * @access  Private
 */
router.get('/list', authenticate, list);

/**
 * @route   GET /api/v1/qr/stats
 * @desc    Get scan statistics
 * @access  Private
 */
router.get('/stats', authenticate, getStats);

/**
 * @route   GET /api/v1/qr/:id
 * @desc    Get QR code by ID
 * @access  Private
 */
router.get('/:id', authenticate, getById);

/**
 * @route   DELETE /api/v1/qr/:id
 * @desc    Delete QR code
 * @access  Private
 */
router.delete('/:id', authenticate, deleteQR);

module.exports = router;
