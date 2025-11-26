# TEAM COORDINATION & INTEGRATION GUIDE

## 🎯 Project Overview

**Verified QR** - Anti-Quishing Backend API

- **Backend Lead:** Mustafa Eren Dinç
- **Database Lead:** Cemil Arda Söğütlü
- **API Integration Lead:** Arda Koç
- **Frontend Lead:** Poyraz Ege Bağçeci
- **Mobile Lead:** Umut Kamil Tokullu

---

## 📋 Repository Structure & Integration Points

### Backend Structure
```
backend/
├── src/
│   ├── routes/              ← API Endpoints
│   ├── controllers/         ← Request Handlers
│   ├── services/            ← Business Logic
│   ├── database/            ← DB Migrations (Cemil's work)
│   └── utils/               ← Shared Utilities
├── tests/                   ← Test Suite
└── docs/                    ← API Documentation
```

### Integration Flow

```
Frontend (Poyraz)     Mobile (Umut)
      ↓                    ↓
   API Routes (Mustafa)
      ↓
  Controllers + Services
      ↓
  Database (Cemil)
      ↓
  QR Generation (Arda)
```

---

## 🔄 How to Collaborate

### 1. Database Schema (Cemil Arda Söğütlü)
- **Location:** `src/database/migrations/`
- **Format:** SQL files, numbered sequentially
- **Current Status:** Template tables provided
- **Next Step:** Replace SQL migration files with actual schema

**When ready, Cemil should:**
1. Create migration files: `00X_create_<table_name>_table.sql`
2. Follow the pattern in existing migration files
3. Ensure foreign key relationships are correct
4. Push to repository for integration

---

### 2. API Routes & Endpoints (Mustafa Eren Dinç - You)
- **Location:** `src/routes/`
- **Pattern:** One file per resource (auth, businesses, urls, qr, public)
- **Template:** Placeholders ready for implementation

**Your workflow:**
1. Implement route handlers
2. Create corresponding controllers
3. Implement services for business logic
4. Follow the MVC pattern provided

---

### 3. QR Code Generation (Arda Koç)
- **Location:** `src/services/qrService.js`
- **Method to implement:** `generateQrImage()`
- **Output:** Buffer/Base64 image data

**Arda should:**
1. Implement QR code generation logic
2. Handle format conversion (PNG, SVG, PDF)
3. Integrate with file storage (if needed)
4. Expose endpoint: `POST /api/v1/qr/generate`

---

### 4. Frontend Integration (Poyraz Ege Bağçeci)
- **API Base URL:** `http://localhost:5000/api/v1`
- **Auth:** JWT Bearer tokens in Authorization header
- **Endpoints:** See `docs/API.md`

**Frontend workflow:**
1. Call auth endpoints for login/register
2. Store JWT tokens
3. Send tokens in all protected requests
4. Handle error responses from API

---

### 5. Mobile Integration (Umut Kamil Tokullu)
- **Public Endpoint:** `POST /api/v1/public/check-url`
- **Rate Limited:** 30 requests per minute
- **Response Format:** Standard JSON response

**Mobile app workflow:**
1. Read QR code → get URL
2. Call `/public/check-url` endpoint
3. Display verification status to user
4. Handle both verified and unverified cases

---

## 🔐 Authentication Flow

### Token Structure
```javascript
// Access Token (24 hours)
{
  businessId: "VQBIZ-...",
  email: "business@example.com",
  role: "business",
  iat: 1234567890
}

// Refresh Token (7 days)
// Same payload, longer expiry
```

### Usage
```javascript
// Frontend/Mobile sends:
headers: {
  'Authorization': 'Bearer <access_token>'
}

// Backend validates and extracts user data
req.user = {
  businessId: "VQBIZ-...",
  email: "business@example.com",
  role: "business"
}
```

---

## 📊 Database Schema Coordination

### Expected Tables (for Cemil)

**businesses**
- business_id (PK)
- email, password_hash
- business_name, mersis_no
- verification_status (pending/verified/rejected)
- created_at, updated_at

**verified_urls**
- url_id (PK)
- business_id (FK)
- url, description, type
- qr_code_id
- created_at, updated_at

**qr_codes**
- qr_code_id (PK)
- url_id (FK), business_id (FK)
- qr_data, qr_image_path
- format, version, error_correction
- created_at, updated_at

### Schema Validation
Once Cemil provides schemas, Mustafa will:
1. Review for data integrity
2. Ensure proper indexing
3. Create corresponding service methods

---

## 🚀 Implementation Timeline

### Phase 1: Setup & Coordination (Week 1-2)
- ✅ Backend scaffold created
- ⏳ Cemil: Database schemas
- ⏳ Mustafa: Core auth implementation
- ⏳ Arda: QR generation setup

### Phase 2: MVP Development (Week 3-6)
- Database integration
- Auth system implementation
- URL management APIs
- QR code generation
- Frontend/Mobile API calls

### Phase 3: Testing & Integration (Week 7-8)
- Integration testing
- End-to-end testing
- Performance optimization
- Documentation update

---

## 📝 File Naming Conventions

### Controllers
```javascript
// Pattern: <resource>Controller.js
authController.js
businessController.js
urlController.js
qrController.js
```

### Services
```javascript
// Pattern: <resource>Service.js
authService.js
businessService.js
urlService.js
qrService.js
```

### Routes
```javascript
// Pattern: <resource>.js
auth.js
businesses.js
urls.js
qr.js
public.js
```

---

## 🔗 API Integration Points

### Frontend → Backend
```
POST /api/v1/auth/register          (signup)
POST /api/v1/auth/login             (signin)
GET  /api/v1/businesses/profile     (get info)
POST /api/v1/businesses/verify      (submit docs)
GET  /api/v1/urls                   (list URLs)
POST /api/v1/urls                   (create URL)
POST /api/v1/qr/generate            (generate QR)
```

### Mobile → Backend
```
POST /api/v1/public/check-url       (verify QR)
```

### Backend → Arda (QR Generation)
```
Service Integration: qrService.generateQrImage()
```

---

## ✅ Checklist Before Merging Code

### Code Quality
- [ ] Follows project structure
- [ ] ESLint passes: `npm run lint`
- [ ] Prettier formatted: `npm run lint:fix`
- [ ] No console.log (use logger)
- [ ] Error handling implemented

### Functionality
- [ ] Implements specified endpoints
- [ ] Proper HTTP status codes
- [ ] Input validation
- [ ] Error responses are consistent

### Documentation
- [ ] Code comments for complex logic
- [ ] Updated `docs/API.md` if adding endpoints
- [ ] Added examples in DEVELOPMENT.md

### Testing
- [ ] Unit tests written: `npm test`
- [ ] Edge cases covered
- [ ] Coverage above 80%

---

## 🐛 Debugging Tips

### Database Issues
```bash
# Check connection
curl http://localhost:5000/health

# View logs
tail -f logs/all.log
```

### API Testing
```bash
# Test endpoint
curl -X POST http://localhost:5000/api/v1/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"test@example.com","password":"pass"}'
```

### Request/Response Flow
```javascript
// Add request logging to see flow
logger.info('Route called with:', req.body);
logger.info('Sending response:', response);
```

---

## 📞 Communication Channels

- **Daily Sync:** Project status updates
- **Code Review:** Before merging to main
- **Blockers:** Immediate escalation
- **Documentation:** Wiki updates for all changes

---

## 🎓 Resources

- **API Docs:** `docs/API.md`
- **Development Guide:** `docs/DEVELOPMENT.md`
- **Testing Guide:** `docs/TESTING.md`
- **Error Handling:** `src/utils/errors.js`
- **Response Format:** `src/utils/response.js`

---

**Last Updated:** 2024-11-25
**Backend Structure Version:** 1.0.0
