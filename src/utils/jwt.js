const jwt = require('jsonwebtoken');
const config = require('../config');
const logger = require('../config/logger');
const { AuthError } = require('./errors');

/**
 * Generate JWT Token
 */
const generateToken = (payload, options = {}) => {
  try {
    const secret = options.type === 'refresh' ? config.jwt.refreshSecret : config.jwt.secret;
    const expiresIn = options.type === 'refresh' ? config.jwt.refreshExpiry : config.jwt.expiry;

    return jwt.sign(payload, secret, { expiresIn });
  } catch (error) {
    logger.error('Token generation failed:', error);
    throw new Error('Failed to generate token');
  }
};

/**
 * Verify JWT Token
 */
const verifyToken = (token, options = {}) => {
  try {
    const secret = options.type === 'refresh' ? config.jwt.refreshSecret : config.jwt.secret;
    return jwt.verify(token, secret);
  } catch (error) {
    logger.error('Token verification failed:', error.message);
    throw new AuthError('Invalid or expired token');
  }
};

/**
 * Extract token from Authorization header
 */
const extractToken = (authHeader) => {
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return null;
  }
  return authHeader.substring(7);
};

/**
 * Create token pair (access + refresh)
 */
const createTokenPair = (payload) => {
  return {
    accessToken: generateToken(payload, { type: 'access' }),
    refreshToken: generateToken(payload, { type: 'refresh' }),
  };
};

module.exports = {
  generateToken,
  verifyToken,
  extractToken,
  createTokenPair,
};
