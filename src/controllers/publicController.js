/**
 * Public Controller
 * 
 * Handles public API endpoints (for mobile app):
 * - Check URL verification status
 */

const qrService = require('../services/qrService');
const logger = require('../config/logger');
const { successResponse } = require('../utils/response');

/**
 * @desc    Check if URL is verified (for mobile app)
 * @route   POST /api/v1/public/check
 * @access  Public
 */
exports.checkURL = async (req, res, next) => {
  try {
    logger.info('Check URL controller called');

    const { url } = req.body;
    const userAgent = req.headers['user-agent'];
    const ipAddress = req.ip || req.connection.remoteAddress;

    const result = await qrService.verifyQR(url, userAgent, ipAddress);

    res.status(200).json(
      successResponse('URL verification complete', result)
    );
  } catch (error) {
    next(error);
  }
};
