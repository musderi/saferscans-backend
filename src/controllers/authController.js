/**
 * Auth Controller
 * 
 * Handles authentication operations:
 * - User registration
 * - User login
 * - Token refresh
 * - Logout
 */

const authService = require('../services/authService');
const logger = require('../config/logger');
const { successResponse, errorResponse } = require('../utils/response');

/**
 * @desc    Register new business
 * @route   POST /api/v1/auth/register
 * @access  Public
 */
exports.register = async (req, res, next) => {
  try {
    logger.info('Register controller called');

    const { company_name, phone, email, tax_id, mersis_no, password } = req.body;

    const result = await authService.register({
      company_name,
      phone,
      email,
      tax_id,
      mersis_no,
      password
    });

    res.status(201).json(
      successResponse('Business registered successfully', {
        business: result.business,
        accessToken: result.accessToken,
        refreshToken: result.refreshToken
      })
    );
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Login business
 * @route   POST /api/v1/auth/login
 * @access  Public
 */
exports.login = async (req, res, next) => {
  try {
    logger.info('Login controller called');

    const { email, password } = req.body;

    const result = await authService.login(email, password);

    res.status(200).json(
      successResponse('Login successful', {
        business: result.business,
        accessToken: result.accessToken,
        refreshToken: result.refreshToken
      })
    );
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Refresh access token
 * @route   POST /api/v1/auth/refresh
 * @access  Public
 */
exports.refresh = async (req, res, next) => {
  try {
    logger.info('Refresh controller called');

    const { refreshToken } = req.body;

    const result = await authService.refreshToken(refreshToken);

    res.status(200).json(
      successResponse('Token refreshed successfully', {
        accessToken: result.accessToken
      })
    );
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Logout
 * @route   POST /api/v1/auth/logout
 * @access  Private
 */
exports.logout = async (req, res, next) => {
  try {
    logger.info('Logout controller called');

    // In a stateless JWT system, logout is handled client-side
    // by removing the tokens from storage
    // Optionally, you could implement token blacklisting here

    res.status(200).json(
      successResponse('Logout successful', null)
    );
  } catch (error) {
    next(error);
  }
};
