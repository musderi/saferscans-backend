# Integration Guide - For Team Members

> Bu rehber diğer ekip üyeleri kodlarını yazıp attığında bunları nasıl birleştireceğimiz ve sistemin nasıl çalışacağını açıklar.

## 🔧 Sistem Mimarisi

### Katmanlar (Layers)

```
┌─────────────────────────────────────┐
│   Frontend / Mobile App             │
│  (Poyraz & Umut)                   │
└────────────┬────────────────────────┘
             │ HTTP Requests
             ▼
┌─────────────────────────────────────┐
│   API Routes (Mustafa)              │
│   /api/v1/auth                      │
│   /api/v1/businesses                │
│   /api/v1/urls                      │
│   /api/v1/qr                        │
└────────────┬────────────────────────┘
             │
┌────────────▼────────────────────────┐
│   Controllers                        │
│   (HTTP Request Handling)            │
└────────────┬────────────────────────┘
             │
┌────────────▼────────────────────────┐
│   Services                           │
│   (Business Logic)                   │
└────────────┬────────────────────────┘
             │
┌────────────▼────────────────────────┐
│   Database (Cemil)                   │
│   PostgreSQL Connection              │
└─────────────────────────────────────┘
```

## 📦 Modüler Yapı

Her feature için standart yapı:

```
Feature: User Authentication
│
├── routes/auth.js              ← API Routes
├── controllers/authController  ← Request Handlers
├── services/authService        ← Business Logic
├── utils/
│   ├── validation.js          ← Input Validation
│   ├── jwt.js                 ← Token Management
│   └── password.js            ← Password Hashing
└── tests/
    ├── unit/auth.test.js
    └── integration/auth.integration.test.js
```

## 🔄 İş Akışı

### Örnek: Yeni Bir Endpoint Ekleme

**Senaryo:** Mustafa, URL yönetim API'sini tamamlamak istediğinde

```javascript
// 1. ROUTE (routes/urls.js)
router.post('/', authenticate, controller.createUrl);

// 2. CONTROLLER (controllers/urlController.js)
exports.createUrl = async (req, res, next) => {
  try {
    const result = await urlService.createUrl(req.user.businessId, req.body);
    res.json(successResponse(result, 'URL created', 201));
  } catch (error) {
    next(error);  // Error handler catches and formats
  }
};

// 3. SERVICE (services/urlService.js)
async createUrl(businessId, urlData) {
  // Validation
  if (!urlData.url) throw new ValidationError('URL required');
  
  // Database işlemi (Cemil'in sağlayacağı)
  const query = `
    INSERT INTO verified_urls (url_id, business_id, url, description)
    VALUES ($1, $2, $3, $4)
    RETURNING *
  `;
  const result = await db.query(query, [
    generateUrlId(),
    businessId,
    urlData.url,
    urlData.description
  ]);
  
  return result.rows[0];
}

// 4. Frontend Mustafa'nın API'sini çağırır (Poyraz)
const response = await fetch('/api/v1/urls', {
  method: 'POST',
  headers: {
    'Authorization': `Bearer ${token}`,
    'Content-Type': 'application/json'
  },
  body: JSON.stringify({ url: 'https://example.com', description: 'Menu' })
});
```

## 🔌 Ekip Entegrasyonu

### Cemil (Database)
```
Cemil yazdığı SQL'ler:
src/database/migrations/00X_create_<table>.sql

Mustafa bunları kullanır:
const query = `SELECT * FROM verified_urls WHERE business_id = $1`;
const result = await db.query(query, [businessId]);
```

### Arda (QR Generation)
```
Arda yazdığı QR kod fonksiyonu:
services/qrService.js → generateQrImage()

Mustafa bunu servise entegre eder:
const qrImage = await qrService.generateQrImage(url);
```

### Poyraz (Frontend)
```
Mustafa'nın sağladığı API:
POST /api/v1/auth/login
GET /api/v1/businesses/profile
POST /api/v1/urls

Poyraz bunu frontend'de çağırır
```

### Umut (Mobile)
```
Mustafa'nın sağladığı Public API:
POST /api/v1/public/check-url

Umut bunu mobil uygulamada çağırır
```

## 📂 Proje Klasör Yapısı & Sorumluluklar

```
backend/
├── src/
│   ├── routes/              ← Mustafa (Routes)
│   │   ├── auth.js
│   │   ├── businesses.js
│   │   ├── urls.js
│   │   ├── qr.js
│   │   └── public.js
│   │
│   ├── controllers/         ← Mustafa (Request Handlers)
│   │   ├── authController.js
│   │   ├── businessController.js
│   │   ├── urlController.js
│   │   ├── qrController.js
│   │   └── publicController.js
│   │
│   ├── services/            ← Mustafa (Business Logic)
│   │   ├── authService.js
│   │   ├── businessService.js
│   │   ├── urlService.js
│   │   ├── qrService.js (Arda QR logic'i buraya koyar)
│   │   └── index.js
│   │
│   ├── database/            ← Cemil (Database)
│   │   ├── index.js         (Connection Pool - Mustafa)
│   │   ├── migrations/
│   │   │   ├── 001_create_businesses_table.sql
│   │   │   ├── 002_create_verified_urls_table.sql
│   │   │   └── 003_create_qr_codes_table.sql
│   │   └── seeds/
│   │
│   ├── middlewares/         ← Mustafa (Security)
│   │   ├── auth.js          (Authentication)
│   │   ├── rateLimiter.js   (Rate Limiting)
│   │   └── errorHandler.js  (Error Handling)
│   │
│   ├── utils/               ← Shared (Hepsi tarafından kullanılır)
│   │   ├── errors.js        (Error classes)
│   │   ├── jwt.js           (Token utils)
│   │   ├── password.js      (Password hashing)
│   │   ├── response.js      (Response formatting)
│   │   ├── idGenerator.js   (ID generation)
│   │   └── validation.js    (Input validation)
│   │
│   ├── config/              ← Mustafa (Configuration)
│   │   ├── index.js
│   │   └── logger.js
│   │
│   ├── app.js               ← Mustafa (Express App)
│   └── server.js            ← Mustafa (Server Entry)
│
├── tests/                   ← Mustafa + Her kişi kendi testlerini yazar
│   ├── unit/
│   ├── integration/
│   └── setup.js
│
├── docs/                    ← Documentation
│   ├── API.md
│   ├── DEVELOPMENT.md
│   ├── TESTING.md
│   └── DATABASE.md
│
├── TEAM_COORDINATION.md     ← Bu dosya
├── package.json             ← Dependencies
├── .env.example             ← Environment template
└── README.md
```

## 🎯 Kod Standardları

### Error Handling
```javascript
// ✅ DÜZGÜn - Custom Error sınıfı kullan
const { ValidationError, AuthError, NotFoundError } = require('../utils/errors');
throw new ValidationError('Email is required');

// ❌ Yanlış - Generic Error
throw new Error('Failed');
```

### Response Format
```javascript
// ✅ DÜZGÜn - standardResponse kullan
const { successResponse, errorResponse } = require('../utils/response');
res.json(successResponse(data, 'Success message', 201));

// ❌ Yanlış - Kendi format'ı
res.json({ data: data });
```

### Logging
```javascript
// ✅ DÜZGÜn - Logger kullan
const logger = require('../config/logger');
logger.info('User registered');
logger.error('Database error', error);

// ❌ Yanlış - console.log
console.log('User registered');
```

### Database Queries
```javascript
// ✅ DÜZGÜn - Parameterized queries (SQL Injection preventionı)
const result = await db.query(
  'SELECT * FROM businesses WHERE id = $1',
  [businessId]
);

// ❌ Yanlış - String concatenation
const result = await db.query(`SELECT * FROM businesses WHERE id = ${businessId}`);
```

## 🚀 Integration Adımları

### 1. Cemil Database Schema Sağlıyor
```bash
# Cemil migration files yaratır
src/database/migrations/00X_*.sql

# Mustafa migration'ları run eder
npm run migrate
```

### 2. Mustafa Services Yazıyor
```javascript
// Cemil'in schema'sını kullanarak
const query = `SELECT * FROM businesses WHERE business_id = $1`;
const result = await db.query(query, [businessId]);
```

### 3. Arda QR Generation Kodu Sağlıyor
```javascript
// qrService.js içinde
async generateQrImage(text, options) {
  // Arda'nın implementasyonu
}
```

### 4. Poyraz Frontend İle API'yi Çağırıyor
```javascript
// Frontend'de
const response = await fetch('/api/v1/urls', {
  method: 'POST',
  headers: { 'Authorization': `Bearer ${token}` },
  body: JSON.stringify({ url: '...' })
});
```

### 5. Umut Mobile'dan Public API'yi Çağırıyor
```javascript
// Mobile'da
final response = await http.post(
  'http://backend/api/v1/public/check-url',
  body: json.encode({ 'url': scannedUrl })
);
```

## 📋 Kod Review Checklist

Herkes kodu push etmeden önce kontrol etsin:

```
✅ ESLint geçiyor: npm run lint
✅ Tests geçiyor: npm test
✅ console.log yok (logger kullan)
✅ Error handling var
✅ Input validation var
✅ Açıklamalar / Comments var
✅ Veritabanı queries parameterized
✅ Dosya adlandırması standarda uygun
✅ API response format uygun
```

## 🔗 Environment Variables

```bash
# .env dosyasını düzenle
cp .env.example .env

# Kritik variables:
JWT_SECRET=your-secret-key
JWT_REFRESH_SECRET=your-refresh-secret
DB_PASSWORD=your-db-password
DB_HOST=localhost
DB_PORT=5432
DB_NAME=verifiedqr
```

## 🆘 Sorular & Problemler

### Problem: "Database table bulunamıyor"
**Çözüm:**
```bash
npm run migrate  # Migration'ları çalıştır
npm run seed     # Test verileri ekle
```

### Problem: "API 401 Unauthorized dönüyor"
**Çözüm:**
```javascript
// Token'ı Authorization header'a ekle
headers: {
  'Authorization': `Bearer ${accessToken}`
}
```

### Problem: "Password hash'i eşleşmiyor"
**Çözüm:**
```javascript
// bcrypt kullan (password.js'den)
const hashedPassword = await hashPassword(plainPassword);
const isMatch = await comparePassword(plainPassword, hashedPassword);
```

---

**Version:** 1.0.0  
**Last Updated:** 2024-11-25
