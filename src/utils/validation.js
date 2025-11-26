const { body, param, query, validationResult } = require('express-validator');
const { ValidationError } = require('./errors');

/**
 * Handle validation errors
 */
const handleValidationErrors = (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return next(
      new ValidationError(
        'Validation failed',
        errors.array().map((err) => ({
          field: err.param,
          message: err.msg,
          value: err.value,
        })),
      ),
    );
  }
  next();
};

/**
 * Validation rules for authentication
 */
const authValidation = {
  register: [
    body('email')
      .isEmail()
      .normalizeEmail()
      .withMessage('Valid email is required'),
    body('password')
      .isLength({ min: 8 })
      .withMessage('Password must be at least 8 characters')
      .matches(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/)
      .withMessage('Password must contain uppercase, lowercase, and number'),
    body('businessName')
      .trim()
      .notEmpty()
      .withMessage('Business name is required')
      .isLength({ max: 255 })
      .withMessage('Business name must be less than 255 characters'),
    body('mersisNo')
      .trim()
      .matches(/^\d{10}$/)
      .withMessage('MERSIS number must be 10 digits'),
  ],
  login: [
    body('email').isEmail().normalizeEmail().withMessage('Valid email is required'),
    body('password').notEmpty().withMessage('Password is required'),
  ],
};

/**
 * Validation rules for URL management
 */
const urlValidation = {
  create: [
    body('url')
      .isURL({ require_protocol: true })
      .withMessage('Valid URL with protocol is required'),
    body('description')
      .optional({ checkFalsy: true })
      .trim()
      .isLength({ max: 500 })
      .withMessage('Description must be less than 500 characters'),
    body('type')
      .optional({ checkFalsy: true })
      .isIn(['menu', 'service', 'social', 'promotion', 'other'])
      .withMessage('Invalid URL type'),
  ],
  update: [
    param('id').notEmpty().withMessage('URL ID is required'),
    body('url')
      .optional({ checkFalsy: true })
      .isURL({ require_protocol: true })
      .withMessage('Valid URL with protocol is required'),
    body('description')
      .optional({ checkFalsy: true })
      .trim()
      .isLength({ max: 500 })
      .withMessage('Description must be less than 500 characters'),
    body('type')
      .optional({ checkFalsy: true })
      .isIn(['menu', 'service', 'social', 'promotion', 'other'])
      .withMessage('Invalid URL type'),
  ],
};

module.exports = {
  handleValidationErrors,
  authValidation,
  urlValidation,
};
