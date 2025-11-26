# Testing Guide

## Unit Tests

Unit tests should focus on individual functions and services without external dependencies.

### Running Tests

```bash
# Run all tests
npm test

# Run specific test file
npm test -- tests/unit/auth.test.js

# Watch mode
npm run test:watch

# With coverage report
npm test -- --coverage
```

### Test Structure

```
tests/
├── unit/                    # Unit tests for services, utils
│   ├── auth.test.js
│   ├── business.test.js
│   ├── url.test.js
│   └── qr.test.js
├── integration/             # Integration tests
│   ├── auth.integration.test.js
│   ├── business.integration.test.js
│   ├── url.integration.test.js
│   └── qr.integration.test.js
└── e2e/                     # End-to-end tests
    └── api.e2e.test.js
```

## Writing Tests

### Example Unit Test

```javascript
const request = require('supertest');
const app = require('../../src/app');

describe('Auth Service', () => {
  describe('register', () => {
    it('should register a new business', async () => {
      const businessData = {
        email: 'test@example.com',
        password: 'SecurePass123!',
        businessName: 'Test Business',
        mersisNo: '1234567890',
      };

      const response = await request(app)
        .post('/api/v1/auth/register')
        .send(businessData);

      expect(response.status).toBe(201);
      expect(response.body.success).toBe(true);
      expect(response.body.data.email).toBe(businessData.email);
    });

    it('should fail with invalid email', async () => {
      const businessData = {
        email: 'invalid-email',
        password: 'SecurePass123!',
        businessName: 'Test Business',
        mersisNo: '1234567890',
      };

      const response = await request(app)
        .post('/api/v1/auth/register')
        .send(businessData);

      expect(response.status).toBe(400);
      expect(response.body.success).toBe(false);
    });
  });
});
```

## Mocking External APIs

```javascript
jest.mock('../config', () => ({
  database: {
    host: 'localhost',
    port: 5432,
  },
}));

jest.mock('axios', () => ({
  post: jest.fn().mockResolvedValue({ data: { success: true } }),
}));
```

## Database Testing

Use a separate test database or mock database connections:

```javascript
beforeEach(async () => {
  // Setup test database
  await db.query('DELETE FROM urls');
  await db.query('DELETE FROM businesses');
});

afterEach(async () => {
  // Cleanup
  await db.query('DELETE FROM urls');
  await db.query('DELETE FROM businesses');
});
```

## Coverage Goals

- **Overall:** Minimum 80% coverage
- **Statements:** 80%
- **Branches:** 75%
- **Functions:** 80%
- **Lines:** 80%
