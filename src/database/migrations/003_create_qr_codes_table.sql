/**
 * Migration: Create qr_codes table
 * 
 * Stores QR code metadata
 */

CREATE TABLE IF NOT EXISTS qr_codes (
  id SERIAL PRIMARY KEY,
  qr_code_id VARCHAR(255) UNIQUE NOT NULL,
  url_id VARCHAR(255) NOT NULL REFERENCES verified_urls(url_id) ON DELETE CASCADE,
  business_id VARCHAR(255) NOT NULL REFERENCES businesses(business_id) ON DELETE CASCADE,
  qr_data TEXT NOT NULL,
  qr_image_path VARCHAR(500),
  format VARCHAR(50) DEFAULT 'png' CHECK (format IN ('png', 'svg', 'pdf')),
  version INTEGER DEFAULT 10,
  error_correction VARCHAR(10) DEFAULT 'H',
  download_count INTEGER DEFAULT 0,
  is_active BOOLEAN DEFAULT true,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_qr_codes_business_id ON qr_codes(business_id);
CREATE INDEX idx_qr_codes_url_id ON qr_codes(url_id);
CREATE INDEX idx_qr_codes_qr_code_id ON qr_codes(qr_code_id);
