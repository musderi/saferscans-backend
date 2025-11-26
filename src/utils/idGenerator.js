const { v4: uuidv4 } = require('uuid');

/**
 * Generate UUID
 */
const generateId = () => uuidv4();

/**
 * Generate Business ID
 */
const generateBusinessId = () => `VQBIZ-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;

/**
 * Generate URL ID
 */
const generateUrlId = () => `VQURL-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;

/**
 * Generate QR ID
 */
const generateQrId = () => `VQQR-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;

module.exports = {
  generateId,
  generateBusinessId,
  generateUrlId,
  generateQrId,
};
