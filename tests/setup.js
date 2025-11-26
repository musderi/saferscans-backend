/**
 * Test Setup File
 * Runs before all tests
 */

// Suppress console logs in test environment
if (process.env.NODE_ENV !== 'development') {
  global.console = {
    ...console,
    log: jest.fn(),
    debug: jest.fn(),
    info: jest.fn(),
    warn: jest.fn(),
  };
}

// Set test environment variables
process.env.NODE_ENV = 'testing';
process.env.JWT_SECRET = 'test-secret-key';
process.env.JWT_REFRESH_SECRET = 'test-refresh-secret-key';
process.env.DB_PASSWORD = 'test-password';
