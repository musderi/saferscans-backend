const app = require('./app');
const config = require('./config');
const logger = require('./config/logger');
const db = require('./database');

// Graceful shutdown
const gracefulShutdown = () => {
  logger.info('Received shutdown signal, closing gracefully...');

  server.close(async () => {
    logger.info('HTTP server closed');

    try {
      await db.pool.end();
      logger.info('Database connection pool closed');
    } catch (err) {
      logger.error('Error closing database connection:', err);
    }

    process.exit(0);
  });

  // Force shutdown after 10 seconds
  setTimeout(() => {
    logger.error('Forced shutdown due to timeout');
    process.exit(1);
  }, 10000);
};

// Handle signals
process.on('SIGTERM', gracefulShutdown);
process.on('SIGINT', gracefulShutdown);

// Handle uncaught exceptions
process.on('uncaughtException', (err) => {
  logger.error('Uncaught Exception:', err);
  gracefulShutdown();
});

// Handle unhandled promise rejections
process.on('unhandledRejection', (reason, promise) => {
  logger.error('Unhandled Rejection at:', promise, 'reason:', reason);
  gracefulShutdown();
});

// Start server
const server = app.listen(config.port, () => {
  logger.info(`
    ╔═══════════════════════════════════════════════════╗
    ║     Verified QR - Backend API                     ║
    ║     Environment: ${config.nodeEnv.toUpperCase().padEnd(33, ' ')}║
    ║     Port: ${config.port.toString().padEnd(43, ' ')}║
    ║     API Version: ${config.apiVersion.padEnd(39, ' ')}║
    ╚═══════════════════════════════════════════════════╝
  `);
});

module.exports = server;
