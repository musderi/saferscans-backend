/**
 * Migration: Create verified_urls table
 * 
 * Stores verified URLs for each business
 */

CREATE TABLE IF NOT EXISTS verified_urls (
  id SERIAL PRIMARY KEY,
  url_id VARCHAR(255) UNIQUE NOT NULL,
  business_id VARCHAR(255) NOT NULL REFERENCES businesses(business_id) ON DELETE CASCADE,
  url TEXT NOT NULL,
  description VARCHAR(500),
  url_type VARCHAR(50) DEFAULT 'other' CHECK (url_type IN ('menu', 'service', 'social', 'promotion', 'other')),
  qr_code_id VARCHAR(255),
  is_active BOOLEAN DEFAULT true,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_verified_urls_business_id ON verified_urls(business_id);
CREATE INDEX idx_verified_urls_url_id ON verified_urls(url_id);
CREATE INDEX idx_verified_urls_url ON verified_urls(url);
CREATE UNIQUE INDEX idx_verified_urls_unique_per_business ON verified_urls(business_id, url);
