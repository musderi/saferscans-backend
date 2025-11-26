/**
 * QR Service
 * 
 * Business logic for QR code operations:
 * - Generate QR codes
 * - Verify QR codes
 * - Manage QR codes
 */

const QRCode = require('qrcode');
const { v4: uuidv4 } = require('uuid');
const db = require('../database');
const logger = require('../config/logger');
const { ValidationError, NotFoundError, AuthorizationError } = require('../utils/errors');

class QRService {
  /**
   * Generate QR code for business
   */
  async generateQR(businessId, targetUrl) {
    try {
      logger.info(`QRService: Generating QR code for business ${businessId}`);

      // Validate input
      if (!targetUrl) {
        throw new ValidationError('Target URL is required');
      }

      // Validate URL format
      const urlRegex = /^(https?:\/\/)?([\da-z\.-]+)\.([a-z\.]{2,6})([\/\w \.-]*)*\/?$/;
      if (!urlRegex.test(targetUrl)) {
        throw new ValidationError('Invalid URL format');
      }

      // Ensure URL has protocol
      const fullUrl = targetUrl.startsWith('http') ? targetUrl : `https://${targetUrl}`;

      // Check if business exists
      const businessCheck = await db.query(
        'SELECT id, company_name FROM businesses WHERE id = $1',
        [businessId]
      );

      if (businessCheck.rows.length === 0) {
        throw new NotFoundError('Business not found');
      }

      // Generate unique QR code ID
      const qrId = uuidv4();

      // Generate QR code image (high quality)
      const qrCodeDataUrl = await QRCode.toDataURL(fullUrl, {
        errorCorrectionLevel: 'H',
        type: 'image/png',
        quality: 1,
        margin: 1,
        width: 1024,
        color: {
          dark: '#000000',
          light: '#FFFFFF'
        }
      });

      // Insert QR code record into database
      const result = await db.query(
        `INSERT INTO qr_codes (id, business_id, target_url, qr_image_url, is_active)
         VALUES ($1, $2, $3, $4, $5)
         RETURNING id, business_id, target_url, qr_image_url, is_active, created_at`,
        [qrId, businessId, fullUrl, qrCodeDataUrl, true]
      );

      const qrCode = result.rows[0];

      logger.info(`QRService: QR code generated successfully - ${qrId}`);

      return {
        ...qrCode,
        business_name: businessCheck.rows[0].company_name
      };
    } catch (error) {
      logger.error('QRService: QR generation failed', error);
      throw error;
    }
  }

  /**
   * Verify QR code (for mobile app)
   */
  async verifyQR(url, userAgent = null, ipAddress = null) {
    try {
      logger.info(`QRService: Verifying QR code for URL: ${url}`);

      // Check if URL exists in qr_codes table
      const result = await db.query(
        `SELECT qr.id, qr.target_url, qr.is_active, 
                b.company_name, b.is_verified as business_verified
         FROM qr_codes qr
         JOIN businesses b ON qr.business_id = b.id
         WHERE qr.target_url = $1 AND qr.is_active = true`,
        [url]
      );

      const isVerified = result.rows.length > 0;
      const qrData = isVerified ? result.rows[0] : null;

      // Log scan to scan_logs table
      await db.query(
        `INSERT INTO scan_logs (qr_code_id, scanned_url, is_verified, user_agent, ip_address)
         VALUES ($1, $2, $3, $4, $5)`,
        [qrData?.id || null, url, isVerified, userAgent, ipAddress]
      );

      logger.info(`QRService: QR verification complete - Verified: ${isVerified}`);

      if (isVerified) {
        return {
          verified: true,
          business_name: qrData.company_name,
          business_verified: qrData.business_verified,
          message: 'Bu QR kod SaferScans tarafından doğrulanmıştır ✓',
          target_url: qrData.target_url
        };
      } else {
        return {
          verified: false,
          message: 'Bu QR kod SaferScans tarafından doğrulanmamıştır. Devam etmek istiyor musunuz?',
          warning: 'Bu QR kod güvenli olmayabilir. Dikkatli olun!'
        };
      }
    } catch (error) {
      logger.error('QRService: QR verification failed', error);
      throw error;
    }
  }

  /**
   * Get all QR codes for a business
   */
  async getBusinessQRCodes(businessId) {
    try {
      logger.info(`QRService: Fetching QR codes for business ${businessId}`);

      const result = await db.query(
        `SELECT id, target_url, qr_image_url, is_active, created_at, updated_at
         FROM qr_codes
         WHERE business_id = $1
         ORDER BY created_at DESC`,
        [businessId]
      );

      return result.rows;
    } catch (error) {
      logger.error('QRService: Failed to fetch QR codes', error);
      throw error;
    }
  }

  /**
   * Get QR code by ID
   */
  async getQRCodeById(qrId, businessId) {
    try {
      logger.info(`QRService: Fetching QR code ${qrId}`);

      const result = await db.query(
        `SELECT id, business_id, target_url, qr_image_url, is_active, created_at, updated_at
         FROM qr_codes
         WHERE id = $1`,
        [qrId]
      );

      if (result.rows.length === 0) {
        throw new NotFoundError('QR code not found');
      }

      const qrCode = result.rows[0];

      // Check if business owns this QR code
      if (qrCode.business_id !== businessId) {
        throw new AuthorizationError('You do not have permission to access this QR code');
      }

      return qrCode;
    } catch (error) {
      logger.error('QRService: Failed to fetch QR code', error);
      throw error;
    }
  }

  /**
   * Delete QR code (soft delete - set is_active to false)
   */
  async deleteQRCode(qrId, businessId) {
    try {
      logger.info(`QRService: Deleting QR code ${qrId}`);

      // Check if QR code exists and belongs to business
      const qrCode = await this.getQRCodeById(qrId, businessId);

      // Soft delete
      await db.query(
        'UPDATE qr_codes SET is_active = false WHERE id = $1',
        [qrId]
      );

      logger.info(`QRService: QR code deleted successfully - ${qrId}`);

      return { message: 'QR code deleted successfully' };
    } catch (error) {
      logger.error('QRService: Failed to delete QR code', error);
      throw error;
    }
  }

  /**
   * Get scan statistics for a business
   */
  async getScanStats(businessId) {
    try {
      logger.info(`QRService: Fetching scan stats for business ${businessId}`);

      const result = await db.query(
        `SELECT 
          COUNT(DISTINCT qr.id) as total_qr_codes,
          COUNT(sl.id) as total_scans,
          COUNT(CASE WHEN sl.is_verified = true THEN 1 END) as verified_scans
         FROM qr_codes qr
         LEFT JOIN scan_logs sl ON qr.id = sl.qr_code_id
         WHERE qr.business_id = $1`,
        [businessId]
      );

      return result.rows[0];
    } catch (error) {
      logger.error('QRService: Failed to fetch scan stats', error);
      throw error;
    }
  }
}

module.exports = new QRService();
