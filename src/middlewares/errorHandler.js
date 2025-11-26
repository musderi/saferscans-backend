const logger = require('../config/logger');
const { errorResponse } = require('../utils/response');
const { AppError } = require('../utils/errors');

/**
 * Global error handling middleware
 * This should be the last middleware in the app
 */
const errorHandler = (err, req, res, next) => {
  logger.error(`[${req.method}] ${req.path}:`, err);

  // Handle custom AppError instances
  if (err instanceof AppError) {
    return res.status(err.statusCode).json(
      errorResponse(err.message)
    );
  }

  // Handle validation errors
  if (err.statusCode && err.message) {
    return res.status(err.statusCode).json(
      errorResponse(err.message)
    );
  }

  // Handle unknown errors
  return res.status(500).json(
    errorResponse('Internal server error')
  );
};

/**
 * 404 handler
 */
const notFoundHandler = (req, res) => {
  res.status(404).json(
    errorResponse(`Route ${req.method} ${req.path} not found`)
  );
};

/**
 * Request logging middleware
 */
const requestLogger = (req, res, next) => {
  const start = Date.now();

  res.on('finish', () => {
    const duration = Date.now() - start;
    const status = res.statusCode;
    const method = req.method;
    const path = req.path;

    const level = status >= 500 ? 'error' : status >= 400 ? 'warn' : 'info';
    logger[level](`[${method}] ${path} - ${status} (${duration}ms)`);
  });

  next();
};

module.exports = {
  errorHandler,
  notFoundHandler,
  requestLogger,
};
