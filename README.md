# Verified QR - Backend API

> Anti-Quishing (QR Code Phishing) Solution Backend

## 📋 Project Structure

```
backend/
├── src/
│   ├── server.js              # Main entry point
│   ├── app.js                 # Express app configuration
│   ├── routes/                # API route definitions
│   ├── controllers/           # Request handlers
│   ├── services/              # Business logic
│   ├── middlewares/           # Custom middlewares
│   ├── utils/                 # Helper functions
│   ├── config/                # Configuration files
│   └── database/              # Database connection & migrations
├── tests/                     # Test files
├── docs/                      # API documentation
├── .env.example               # Environment variables template
├── package.json               # Dependencies
└── README.md                  # This file
```

## 🚀 Quick Start

### Prerequisites
- Node.js >= 18.0.0
- PostgreSQL >= 12
- npm >= 9.0.0

### Installation

```bash
# 1. Clone the repository
git clone [your-repo-url]
cd backend

# 2. Install dependencies
npm install

# 3. Configure environment variables
cp .env.example .env
# Edit .env with your configuration

# 4. Run database migrations
npm run migrate

# 5. Seed initial data (optional)
npm run seed

# 6. Start development server
npm run dev
```

## 📡 API Endpoints

### Authentication
- `POST /api/v1/auth/register` - Register new business
- `POST /api/v1/auth/login` - Login
- `POST /api/v1/auth/refresh` - Refresh token
- `POST /api/v1/auth/logout` - Logout

### Business Management
- `GET /api/v1/businesses/profile` - Get business profile
- `PUT /api/v1/businesses/profile` - Update business profile
- `POST /api/v1/businesses/verify` - Submit verification documents

### URL Management
- `GET /api/v1/urls` - List all URLs for business
- `POST /api/v1/urls` - Create new URL
- `PUT /api/v1/urls/:id` - Update URL
- `DELETE /api/v1/urls/:id` - Delete URL
- `GET /api/v1/urls/:id` - Get URL details

### QR Code
- `POST /api/v1/qr/generate` - Generate QR code
- `GET /api/v1/qr/:id/download` - Download QR code
- `POST /api/v1/qr/check` - Check URL validity (Mobile App)

### Public
- `GET /api/v1/public/checkURL` - Check if URL is verified (Mobile/Public API)
- `GET /api/v1/health` - Health check

## 🔐 Security Features

- JWT-based authentication
- Rate limiting on all endpoints
- Input validation & sanitization
- CORS configuration
- Helmet security headers
- Password hashing with bcrypt
- SQL injection prevention (parameterized queries)
- File upload restrictions
- Environment-based configuration

## 🧪 Testing

```bash
# Run all tests
npm test

# Run specific test file
npm test -- tests/unit/auth.test.js

# Watch mode
npm run test:watch

# With coverage
npm test -- --coverage
```

## 📝 Environment Variables

See `.env.example` for all available configuration options.

## 🤝 Team Roles

- **Mustafa Eren Dinç**: Backend API & Business Logic
- **Cemil Arda Söğütlü**: Database Architecture & Migrations
- **Arda Koç**: API Integration & QR Generation
- **Poyraz Ege Bağçeci**: Frontend (Web/B2B Panel)
- **Umut Kamil Tokullu**: Mobile App (B2C)

## 📚 Documentation

API documentation is available in `/docs` directory and can be viewed at `/api/v1/docs` when server is running.

## 📄 License

MIT
