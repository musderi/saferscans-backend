/**
 * QR Controller
 * 
 * Handles QR code operations:
 * - Generate QR codes
 * - Get QR codes
 * - Download QR codes
 * - Delete QR codes
 */

const qrService = require('../services/qrService');
const logger = require('../config/logger');
const { successResponse } = require('../utils/response');

/**
 * @desc    Generate QR code
 * @route   POST /api/v1/qr/generate
 * @access  Private
 */
exports.generate = async (req, res, next) => {
  try {
    logger.info('Generate QR controller called');

    const { target_url } = req.body;
    const businessId = req.user.businessId; // From auth middleware

    const qrCode = await qrService.generateQR(businessId, target_url);

    res.status(201).json(
      successResponse('QR code generated successfully', qrCode)
    );
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Get all QR codes for business
 * @route   GET /api/v1/qr/list
 * @access  Private
 */
exports.list = async (req, res, next) => {
  try {
    logger.info('List QR codes controller called');

    const businessId = req.user.businessId;

    const qrCodes = await qrService.getBusinessQRCodes(businessId);

    res.status(200).json(
      successResponse('QR codes retrieved successfully', qrCodes)
    );
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Get QR code by ID
 * @route   GET /api/v1/qr/:id
 * @access  Private
 */
exports.getById = async (req, res, next) => {
  try {
    logger.info('Get QR code by ID controller called');

    const { id } = req.params;
    const businessId = req.user.businessId;

    const qrCode = await qrService.getQRCodeById(id, businessId);

    res.status(200).json(
      successResponse('QR code retrieved successfully', qrCode)
    );
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Delete QR code
 * @route   DELETE /api/v1/qr/:id
 * @access  Private
 */
exports.deleteQR = async (req, res, next) => {
  try {
    logger.info('Delete QR code controller called');

    const { id } = req.params;
    const businessId = req.user.businessId;

    const result = await qrService.deleteQRCode(id, businessId);

    res.status(200).json(
      successResponse(result.message, null)
    );
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Get scan statistics
 * @route   GET /api/v1/qr/stats
 * @access  Private
 */
exports.getStats = async (req, res, next) => {
  try {
    logger.info('Get scan stats controller called');

    const businessId = req.user.businessId;

    const stats = await qrService.getScanStats(businessId);

    res.status(200).json(
      successResponse('Statistics retrieved successfully', stats)
    );
  } catch (error) {
    next(error);
  }
};
