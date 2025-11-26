/**
 * Migration: Create businesses table
 * 
 * Stores business/organization information
 */

CREATE TABLE IF NOT EXISTS businesses (
  id SERIAL PRIMARY KEY,
  business_id VARCHAR(255) UNIQUE NOT NULL,
  email VARCHAR(255) UNIQUE NOT NULL,
  password_hash VARCHAR(255) NOT NULL,
  business_name VARCHAR(255) NOT NULL,
  mersis_no VARCHAR(10) UNIQUE,
  vergi_levhasi_path VARCHAR(500),
  verification_status VARCHAR(50) DEFAULT 'pending' CHECK (verification_status IN ('pending', 'verified', 'rejected')),
  logo_url VARCHAR(500),
  description TEXT,
  phone VARCHAR(20),
  address TEXT,
  city VARCHAR(100),
  country VARCHAR(100),
  is_active BOOLEAN DEFAULT true,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_businesses_email ON businesses(email);
CREATE INDEX idx_businesses_business_id ON businesses(business_id);
CREATE INDEX idx_businesses_verification_status ON businesses(verification_status);
