const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const config = require('./config');
const logger = require('./config/logger');

// Middlewares
const { errorHandler, notFoundHandler, requestLogger } = require('./middlewares/errorHandler');
const { generalLimiter } = require('./middlewares/rateLimiter');

// Initialize app
const app = express();

// Security Middlewares
app.use(helmet());
app.use(cors(config.cors));
app.use(generalLimiter);

// Body parser middlewares
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ limit: '10mb', extended: true }));

// Request logging
app.use(requestLogger);

// Health check route
app.get('/health', (req, res) => {
  res.json({
    status: 'OK',
    timestamp: new Date(),
    uptime: process.uptime(),
    environment: config.nodeEnv,
    apiVersion: config.apiVersion,
  });
});

// API routes
app.use(`/api/${config.apiVersion}/auth`, require('./routes/auth'));
app.use(`/api/${config.apiVersion}/qr`, require('./routes/qr'));
app.use(`/api/${config.apiVersion}/public`, require('./routes/public'));

// TODO: Add these routes when implemented
// app.use(`/api/${config.apiVersion}/businesses`, require('./routes/businesses'));
// app.use(`/api/${config.apiVersion}/urls`, require('./routes/urls'));

// 404 handler
app.use(notFoundHandler);

// Error handling middleware (should be last)
app.use(errorHandler);

module.exports = app;
