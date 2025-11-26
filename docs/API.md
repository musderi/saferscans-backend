# API Endpoints Documentation

## Base URL
```
http://localhost:5000/api/v1
```

## Authentication Endpoints

### Register Business
- **URL:** `/auth/register`
- **Method:** `POST`
- **Auth Required:** No
- **Description:** Register a new business account

**Request Body:**
```json
{
  "email": "business@example.com",
  "password": "SecurePass123!",
  "businessName": "My Restaurant",
  "mersisNo": "1234567890"
}
```

**Success Response (201):**
```json
{
  "success": true,
  "message": "Business registered successfully",
  "data": {
    "businessId": "VQBIZ-...",
    "email": "business@example.com",
    "businessName": "My Restaurant",
    "verificationStatus": "pending"
  }
}
```

### Login
- **URL:** `/auth/login`
- **Method:** `POST`
- **Auth Required:** No
- **Description:** Login to business account

**Request Body:**
```json
{
  "email": "business@example.com",
  "password": "SecurePass123!"
}
```

**Success Response (200):**
```json
{
  "success": true,
  "message": "Login successful",
  "data": {
    "accessToken": "eyJhbGc...",
    "refreshToken": "eyJhbGc...",
    "business": {
      "businessId": "VQBIZ-...",
      "email": "business@example.com",
      "businessName": "My Restaurant"
    }
  }
}
```

## Business Endpoints

### Get Business Profile
- **URL:** `/businesses/profile`
- **Method:** `GET`
- **Auth Required:** Yes (Bearer Token)
- **Description:** Get current business profile

**Success Response (200):**
```json
{
  "success": true,
  "data": {
    "businessId": "VQBIZ-...",
    "email": "business@example.com",
    "businessName": "My Restaurant",
    "verificationStatus": "verified",
    "createdAt": "2024-01-15T10:30:00Z"
  }
}
```

### Submit Verification Documents
- **URL:** `/businesses/verify`
- **Method:** `POST`
- **Auth Required:** Yes
- **Description:** Submit MERSIS and Vergi Levhası documents

**Request Body (multipart/form-data):**
```
mersisNo: "1234567890"
mersisPdf: <file>
vergiLevhasaPdf: <file>
```

**Success Response (202):**
```json
{
  "success": true,
  "message": "Verification documents submitted. Processing..."
}
```

## URL Endpoints

### Get All URLs
- **URL:** `/urls`
- **Method:** `GET`
- **Auth Required:** Yes
- **Query Parameters:**
  - `type` (optional): Filter by type (menu, service, social, promotion, other)
  - `verified` (optional): Filter by verification status

**Success Response (200):**
```json
{
  "success": true,
  "data": [
    {
      "urlId": "VQURL-...",
      "url": "https://example.com/menu",
      "description": "QR Menu",
      "type": "menu",
      "qrCode": "VQQR-...",
      "createdAt": "2024-01-15T10:30:00Z"
    }
  ]
}
```

### Create New URL
- **URL:** `/urls`
- **Method:** `POST`
- **Auth Required:** Yes
- **Description:** Create a new URL for QR code

**Request Body:**
```json
{
  "url": "https://example.com/menu",
  "description": "Restaurant Menu",
  "type": "menu"
}
```

**Success Response (201):**
```json
{
  "success": true,
  "message": "URL created successfully",
  "data": {
    "urlId": "VQURL-...",
    "url": "https://example.com/menu",
    "description": "Restaurant Menu",
    "type": "menu",
    "qrCodeId": "VQQR-..."
  }
}
```

### Update URL
- **URL:** `/urls/:id`
- **Method:** `PUT`
- **Auth Required:** Yes
- **Description:** Update an existing URL

**Request Body:**
```json
{
  "url": "https://example.com/menu-updated",
  "description": "Updated Menu",
  "type": "menu"
}
```

### Delete URL
- **URL:** `/urls/:id`
- **Method:** `DELETE`
- **Auth Required:** Yes
- **Success Response (204):** No content

## QR Code Endpoints

### Generate QR Code
- **URL:** `/qr/generate`
- **Method:** `POST`
- **Auth Required:** Yes
- **Description:** Generate QR code for a URL

**Request Body:**
```json
{
  "urlId": "VQURL-..."
}
```

**Success Response (201):**
```json
{
  "success": true,
  "data": {
    "qrCodeId": "VQQR-...",
    "urlId": "VQURL-...",
    "qrImage": "data:image/png;base64,..."
  }
}
```

### Download QR Code
- **URL:** `/qr/:id/download?format=png`
- **Method:** `GET`
- **Auth Required:** Yes
- **Query Parameters:**
  - `format` (optional): png, svg, pdf (default: png)
- **Description:** Download QR code image

**Success Response (200):** Binary image file

## Public API Endpoints

### Check URL Verification
- **URL:** `/public/check-url`
- **Method:** `POST`
- **Auth Required:** No
- **Rate Limited:** 30 requests per minute
- **Description:** Check if a URL is verified (Mobile App API)

**Request Body:**
```json
{
  "url": "https://example.com/menu"
}
```

**Success Response (200):**
```json
{
  "success": true,
  "isVerified": true,
  "message": "Verified by VeriQR ✅",
  "business": {
    "name": "My Restaurant",
    "logo": "https://..."
  }
}
```

**Unverified Response (200):**
```json
{
  "success": true,
  "isVerified": false,
  "message": "Bu QR doğrulanmamış. Güvensiz olabilir. Kişisel verilerinizi girmeyin.",
  "business": null
}
```

## Error Responses

### 400 - Bad Request
```json
{
  "success": false,
  "statusCode": 400,
  "code": "VALIDATION_ERROR",
  "message": "Validation failed",
  "errors": [
    {
      "field": "email",
      "message": "Valid email is required"
    }
  ]
}
```

### 401 - Unauthorized
```json
{
  "success": false,
  "statusCode": 401,
  "code": "AUTH_ERROR",
  "message": "Invalid or expired token"
}
```

### 403 - Forbidden
```json
{
  "success": false,
  "statusCode": 403,
  "code": "AUTHORIZATION_ERROR",
  "message": "You do not have access to this resource"
}
```

### 404 - Not Found
```json
{
  "success": false,
  "statusCode": 404,
  "code": "NOT_FOUND",
  "message": "Resource not found"
}
```

### 500 - Internal Server Error
```json
{
  "success": false,
  "statusCode": 500,
  "code": "SERVER_ERROR",
  "message": "Internal server error"
}
```
