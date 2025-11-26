const express = require('express');
const router = express.Router();

// TODO: Import controllers and middlewares
// const { getUrls, createUrl, updateUrl, deleteUrl } = require('../controllers/urlController');
// const { authenticate } = require('../middlewares/auth');
// const { urlValidation, handleValidationErrors } = require('../utils/validation');

/**
 * @route   GET /api/v1/urls
 * @desc    Get all URLs for business
 * @access  Private
 */
router.get('/', (req, res) => {
  res.status(501).json({ message: 'Not implemented yet' });
});

/**
 * @route   POST /api/v1/urls
 * @desc    Create new URL
 * @access  Private
 */
router.post('/', (req, res) => {
  res.status(501).json({ message: 'Not implemented yet' });
});

/**
 * @route   PUT /api/v1/urls/:id
 * @desc    Update URL
 * @access  Private
 */
router.put('/:id', (req, res) => {
  res.status(501).json({ message: 'Not implemented yet' });
});

/**
 * @route   DELETE /api/v1/urls/:id
 * @desc    Delete URL
 * @access  Private
 */
router.delete('/:id', (req, res) => {
  res.status(501).json({ message: 'Not implemented yet' });
});

module.exports = router;
