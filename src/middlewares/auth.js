/**
 * Authentication Middleware
 */

const authService = require('../services/authService');
const { AuthenticationError } = require('../utils/errors');
const logger = require('../config/logger');

/**
 * Verify JWT token and attach user to request
 */
exports.authenticate = async (req, res, next) => {
  try {
    // Get token from header
    const authHeader = req.headers.authorization;

    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      throw new AuthenticationError('No token provided');
    }

    const token = authHeader.substring(7); // Remove 'Bearer ' prefix

    // Verify token
    const decoded = authService.verifyAccessToken(token);

    // Attach user info to request
    req.user = {
      businessId: decoded.businessId
    };

    next();
  } catch (error) {
    logger.error('Authentication failed:', error);
    next(new AuthenticationError('Invalid or expired token'));
  }
};

/**
 * Optional authentication (doesn't fail if no token)
 */
exports.optionalAuth = async (req, res, next) => {
  try {
    const authHeader = req.headers.authorization;

    if (authHeader && authHeader.startsWith('Bearer ')) {
      const token = authHeader.substring(7);
      const decoded = authService.verifyAccessToken(token);
      req.user = {
        businessId: decoded.businessId
      };
    }

    next();
  } catch (error) {
    // Continue without authentication
    next();
  }
};
