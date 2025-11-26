const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const db = require('../database');
const config = require('../config');
const logger = require('../config/logger');
const { ValidationError, AuthenticationError, ConflictError } = require('../utils/errors');

/**
 * Auth Service
 * 
 * Business logic for authentication:
 * - User registration
 * - User login
 * - Token management
 */

class AuthService {
  /**
   * Register new business
   */
  async register(businessData) {
    try {
      logger.info('AuthService: Registering new business');
      
      const { company_name, phone, email, tax_id, mersis_no, password } = businessData;

      // Validate required fields
      if (!company_name || !phone || !email || !tax_id || !mersis_no || !password) {
        throw new ValidationError('All fields are required');
      }

      // Validate email format
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(email)) {
        throw new ValidationError('Invalid email format');
      }

      // Validate phone format (Turkish mobile: 05XX XXX XX XX)
      const phoneRegex = /^(05)(\d{9})$/;
      const cleanPhone = phone.replace(/\s/g, '');
      if (!phoneRegex.test(cleanPhone)) {
        throw new ValidationError('Invalid phone format. Use: 05XXXXXXXXX');
      }

      // Validate tax_id (10-11 digits)
      if (!/^\d{10,11}$/.test(tax_id)) {
        throw new ValidationError('Tax ID must be 10-11 digits');
      }

      // Validate mersis_no (16 digits)
      if (!/^\d{16}$/.test(mersis_no)) {
        throw new ValidationError('MERSİS number must be 16 digits');
      }

      // Validate password strength
      if (password.length < 8) {
        throw new ValidationError('Password must be at least 8 characters');
      }
      if (!/[A-Z]/.test(password)) {
        throw new ValidationError('Password must contain at least one uppercase letter');
      }
      if (!/[a-z]/.test(password)) {
        throw new ValidationError('Password must contain at least one lowercase letter');
      }

      // Check if business already exists
      const existingBusiness = await db.query(
        `SELECT id FROM businesses 
         WHERE email = $1 OR tax_id = $2 OR mersis_no = $3`,
        [email, tax_id, mersis_no]
      );

      if (existingBusiness.rows.length > 0) {
        throw new ConflictError('Business with this email, tax ID, or MERSİS number already exists');
      }

      // Hash password
      const password_hash = await bcrypt.hash(password, 10);

      // Insert business into database
      const result = await db.query(
        `INSERT INTO businesses (company_name, phone, email, tax_id, mersis_no, password_hash)
         VALUES ($1, $2, $3, $4, $5, $6)
         RETURNING id, company_name, phone, email, tax_id, mersis_no, is_verified, created_at`,
        [company_name, cleanPhone, email, tax_id, mersis_no, password_hash]
      );

      const business = result.rows[0];

      // Generate tokens
      const accessToken = this.generateAccessToken(business.id);
      const refreshToken = this.generateRefreshToken(business.id);

      logger.info(`AuthService: Business registered successfully - ${business.id}`);

      return {
        business,
        accessToken,
        refreshToken
      };
    } catch (error) {
      logger.error('AuthService: Registration failed', error);
      throw error;
    }
  }

  /**
   * Login business
   */
  async login(email, password) {
    try {
      logger.info('AuthService: Logging in business');

      // Validate input
      if (!email || !password) {
        throw new ValidationError('Email and password are required');
      }

      // Find business by email
      const result = await db.query(
        `SELECT id, company_name, phone, email, tax_id, mersis_no, password_hash, is_verified, created_at
         FROM businesses
         WHERE email = $1`,
        [email]
      );

      if (result.rows.length === 0) {
        throw new AuthenticationError('Invalid email or password');
      }

      const business = result.rows[0];

      // Compare password
      const isPasswordValid = await bcrypt.compare(password, business.password_hash);
      if (!isPasswordValid) {
        throw new AuthenticationError('Invalid email or password');
      }

      // Remove password_hash from response
      delete business.password_hash;

      // Generate tokens
      const accessToken = this.generateAccessToken(business.id);
      const refreshToken = this.generateRefreshToken(business.id);

      logger.info(`AuthService: Business logged in successfully - ${business.id}`);

      return {
        business,
        accessToken,
        refreshToken
      };
    } catch (error) {
      logger.error('AuthService: Login failed', error);
      throw error;
    }
  }

  /**
   * Refresh access token
   */
  async refreshToken(refreshToken) {
    try {
      logger.info('AuthService: Refreshing token');

      if (!refreshToken) {
        throw new ValidationError('Refresh token is required');
      }

      // Verify refresh token
      let decoded;
      try {
        decoded = jwt.verify(refreshToken, config.jwt.refreshSecret);
      } catch (err) {
        throw new AuthenticationError('Invalid or expired refresh token');
      }

      // Generate new access token
      const accessToken = this.generateAccessToken(decoded.businessId);

      logger.info(`AuthService: Token refreshed successfully - ${decoded.businessId}`);

      return { accessToken };
    } catch (error) {
      logger.error('AuthService: Token refresh failed', error);
      throw error;
    }
  }

  /**
   * Generate access token
   */
  generateAccessToken(businessId) {
    return jwt.sign(
      { businessId, type: 'access' },
      config.jwt.secret,
      { expiresIn: config.jwt.expiry }
    );
  }

  /**
   * Generate refresh token
   */
  generateRefreshToken(businessId) {
    return jwt.sign(
      { businessId, type: 'refresh' },
      config.jwt.refreshSecret,
      { expiresIn: config.jwt.refreshExpiry }
    );
  }

  /**
   * Verify access token
   */
  verifyAccessToken(token) {
    try {
      return jwt.verify(token, config.jwt.secret);
    } catch (err) {
      throw new AuthenticationError('Invalid or expired access token');
    }
  }
}

module.exports = new AuthService();
