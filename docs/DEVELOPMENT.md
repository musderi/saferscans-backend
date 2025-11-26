# Development Guide

## Project Structure

```
backend/
├── src/
│   ├── server.js              # Express app startup
│   ├── app.js                 # Express app configuration
│   ├── routes/                # API endpoints
│   │   ├── auth.js
│   │   ├── businesses.js
│   │   ├── urls.js
│   │   ├── qr.js
│   │   └── public.js
│   ├── controllers/           # Request handlers
│   │   ├── authController.js
│   │   ├── businessController.js
│   │   ├── urlController.js
│   │   ├── qrController.js
│   │   └── publicController.js
│   ├── services/              # Business logic
│   │   ├── authService.js
│   │   ├── businessService.js
│   │   ├── urlService.js
│   │   ├── qrService.js
│   │   └── index.js
│   ├── middlewares/           # Custom middlewares
│   │   ├── auth.js           # JWT authentication
│   │   ├── rateLimiter.js    # Rate limiting
│   │   └── errorHandler.js   # Error handling
│   ├── utils/                 # Helper functions
│   │   ├── errors.js         # Custom error classes
│   │   ├── jwt.js            # JWT utilities
│   │   ├── password.js       # Password utilities
│   │   ├── response.js       # Response formatting
│   │   ├── idGenerator.js    # ID generation
│   │   └── validation.js     # Input validation
│   ├── config/                # Configuration
│   │   ├── index.js          # Main config
│   │   └── logger.js         # Winston logger setup
│   └── database/              # Database
│       ├── index.js          # Connection pool
│       ├── migrations/       # SQL migrations
│       └── seeds/            # Seed data
├── tests/                     # Test files
├── docs/                      # Documentation
└── README.md
```

## Architecture Patterns

### MVC with Services Pattern

```
Route → Controller → Service → Database
  ↓        ↓          ↓
Input   Validation  Logic
Handler             & DB Ops
        ↓
        Response
```

### Error Handling

All errors should extend `APIError`:

```javascript
const { ValidationError, AuthError } = require('../utils/errors');

// Usage
if (!email) {
  throw new ValidationError('Email is required');
}

// Error handler catches and formats automatically
```

### Response Format

All responses use standardized format:

```javascript
{
  success: true/false,
  statusCode: 200,
  message: "Success",
  data: {},
  timestamp: "2024-01-15T10:30:00Z"
}
```

## Logging

Use the logger for all important operations:

```javascript
const logger = require('../config/logger');

logger.info('User registered successfully');
logger.warn('Unusual activity detected');
logger.error('Database connection failed', error);
logger.debug('Debug information');
```

## Adding New Endpoint

### 1. Create Route Handler

**routes/newFeature.js:**
```javascript
const router = express.Router();
const controller = require('../controllers/newFeatureController');
const { authenticate } = require('../middlewares/auth');

router.post('/', authenticate, controller.create);

module.exports = router;
```

### 2. Create Controller

**controllers/newFeatureController.js:**
```javascript
exports.create = async (req, res, next) => {
  try {
    const result = await newFeatureService.create(req.body);
    res.status(201).json(successResponse(result, 'Created successfully'));
  } catch (error) {
    next(error);
  }
};
```

### 3. Create Service

**services/newFeatureService.js:**
```javascript
class NewFeatureService {
  async create(data) {
    // Business logic here
  }
}

module.exports = new NewFeatureService();
```

### 4. Register Route in app.js

**app.js:**
```javascript
const newFeatureRoutes = require('./routes/newFeature');
app.use(`/api/${config.apiVersion}/newFeature`, newFeatureRoutes);
```

## Database Queries

Always use parameterized queries to prevent SQL injection:

```javascript
// ✅ GOOD
const result = await db.query(
  'SELECT * FROM businesses WHERE id = $1',
  [businessId]
);

// ❌ BAD - SQL Injection vulnerable
const result = await db.query(
  `SELECT * FROM businesses WHERE id = ${businessId}`
);
```

## Environment Variables

Create `.env` from `.env.example`:

```bash
cp .env.example .env
```

Edit `.env` with your configuration. Never commit `.env` to version control.

## Running Development Server

```bash
# Install dependencies
npm install

# Copy environment file
cp .env.example .env

# Start development server with auto-reload
npm run dev

# Server will be available at http://localhost:5000
```

## Code Style

- Use ESLint: `npm run lint`
- Fix issues automatically: `npm run lint:fix`
- Use Prettier for formatting

## Git Workflow

1. Create feature branch: `git checkout -b feature/feature-name`
2. Make changes and commit: `git commit -m "feat: add new feature"`
3. Push to remote: `git push origin feature/feature-name`
4. Create pull request for review

## Commit Message Format

Follow conventional commits:

```
feat: add new feature
fix: fix bug in existing feature
docs: update documentation
test: add tests for feature
refactor: refactor code structure
chore: update dependencies
```

## Performance Tips

- Use connection pooling (already configured)
- Implement caching for frequent queries
- Use pagination for large result sets
- Add database indexes for frequently queried fields
- Monitor and log query performance

## Security Checklist

- ✅ Input validation on all endpoints
- ✅ SQL injection prevention (parameterized queries)
- ✅ Rate limiting enabled
- ✅ CORS configured
- ✅ Helmet security headers
- ✅ Password hashing with bcrypt
- ✅ JWT tokens for authentication
- ✅ Environment variables for secrets
- ✅ Error messages don't leak sensitive info
