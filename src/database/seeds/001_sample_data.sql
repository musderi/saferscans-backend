/**
 * Seed: Sample data for development
 * 
 * NOTE: Only use this seed in development environment
 */

-- Sample business data
INSERT INTO businesses (
  business_id,
  email,
  password_hash,
  business_name,
  mersis_no,
  verification_status,
  phone,
  city
) VALUES (
  'VQBIZ-demo-001',
  'demo@restaurant.com',
  '$2a$12$demo.hash.placeholder', -- Replace with actual hashed password
  'Demo Restaurant',
  '1234567890',
  'verified',
  '+90 212 123 4567',
  'Istanbul'
) ON CONFLICT (business_id) DO NOTHING;
