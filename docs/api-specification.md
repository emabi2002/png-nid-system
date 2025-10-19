# PNG NID System - API Specification

## Base URL
```
Production: https://api.nid.gov.pg/v1
Development: http://localhost:3000/api/v1
```

## Authentication
All API requests require authentication using JWT Bearer tokens.

```
Authorization: Bearer <token>
```

## Core Endpoints

### 1. Enrollments API

#### POST /api/v1/enrollments
Submit a new enrollment package from field device.

**Request Body:**
```json
{
  "device_id": "string",
  "enumerator_id": "string",
  "form": {
    "given_names": "string",
    "family_name": "string",
    "dob": "YYYY-MM-DD",
    "gender": "M|F|X",
    "place_of_birth_province": "string",
    "mobile_no": "string",
    "tribe": "string",
    "clan": "string"
  },
  "photos": [
    {
      "type": "face",
      "path": "s3://bucket/path",
      "hash": "sha256_hash"
    }
  ],
  "biometrics": [
    {
      "type": "fingerprint",
      "position": "L_THUMB",
      "template_format": "ISO19794-2",
      "template": "base64_encoded_template",
      "quality_score": 85
    },
    {
      "type": "iris",
      "eye": "LEFT",
      "template_format": "ISO19794-6",
      "template": "base64_encoded_template",
      "quality_score": 92
    }
  ],
  "signature": "base64_signature"
}
```

**Response:**
```json
{
  "enrollment_id": "uuid",
  "status": "received",
  "server_time": "ISO8601_timestamp"
}
```

#### GET /api/v1/enrollments/{enrollment_id}
Retrieve enrollment details.

**Response:**
```json
{
  "enrollment_id": "uuid",
  "status": "pending|validated|approved|rejected|duplicate_suspect",
  "form_data": {},
  "duplicate_candidates": []
}
```

---

### 2. Persons API

#### GET /api/v1/persons/{person_id}
Retrieve person record (RBAC protected).

**Response:**
```json
{
  "person_id": "uuid",
  "nids_number": "PNG1000001",
  "given_names": "John",
  "family_name": "Kila",
  "date_of_birth": "1990-01-01",
  "gender": "M",
  "province": "Central",
  "mobile_no": "+675 12345678"
}
```

#### POST /api/v1/persons/search
Search for persons by criteria.

**Request Body:**
```json
{
  "query": "John Kila",
  "filters": {
    "province": "Central",
    "date_of_birth": "1990-01-01"
  },
  "limit": 20,
  "offset": 0
}
```

---

### 3. Biometrics API

#### POST /api/v1/biometrics/match
Perform 1:N biometric match search.

**Request Body:**
```json
{
  "type": "fingerprint|iris|face",
  "template": "base64_template",
  "template_format": "ISO19794-2",
  "max_candidates": 10,
  "min_score": 70.0
}
```

**Response:**
```json
{
  "candidates": [
    {
      "person_id": "uuid",
      "match_score": 87.5,
      "template_id": "uuid"
    }
  ],
  "search_time_ms": 2300
}
```

#### POST /api/v1/biometrics/verify
Perform 1:1 biometric verification.

**Request Body:**
```json
{
  "person_id": "uuid",
  "type": "fingerprint|iris",
  "template": "base64_template"
}
```

**Response:**
```json
{
  "match": true,
  "score": 92.3,
  "threshold": 75.0
}
```

---

### 4. Card Issuance API

#### POST /api/v1/cards/issue
Request NID card issuance.

**Request Body:**
```json
{
  "person_id": "uuid",
  "issue_date": "YYYY-MM-DD",
  "expiry_date": "YYYY-MM-DD"
}
```

**Response:**
```json
{
  "card_id": "uuid",
  "nids_number": "PNG1000001",
  "qr_code": "base64_qr_image",
  "pdf_url": "https://...",
  "print_status": "queued"
}
```

#### GET /api/v1/cards/{card_id}
Retrieve card details and status.

---

### 5. Sync API (Mobile Devices)

#### POST /api/v1/sync/pull
Pull configuration and updates for mobile device.

**Request Body:**
```json
{
  "device_id": "string",
  "last_sync": "ISO8601_timestamp"
}
```

#### POST /api/v1/sync/push
Push enrollment batch from mobile device.

**Request Body:**
```json
{
  "device_id": "string",
  "enrollments": [],
  "sync_batch_id": "uuid"
}
```

---

### 6. Deduplication API

#### POST /api/v1/merge
Merge duplicate person records.

**Request Body:**
```json
{
  "primary_person_id": "uuid",
  "merge_person_id": "uuid",
  "operator_id": "uuid",
  "reason": "string"
}
```

---

### 7. Audit API

#### GET /api/v1/audit/logs
Retrieve audit logs.

**Query Parameters:**
- `actor_id`: Filter by actor
- `target_table`: Filter by table
- `action`: Filter by action type
- `start_date`: Start date
- `end_date`: End date
- `limit`: Results per page
- `offset`: Pagination offset

---

## Response Codes

- `200 OK` - Success
- `201 Created` - Resource created
- `400 Bad Request` - Invalid input
- `401 Unauthorized` - Missing/invalid auth
- `403 Forbidden` - Insufficient permissions
- `404 Not Found` - Resource not found
- `409 Conflict` - Duplicate/conflict
- `500 Internal Server Error` - Server error

## Rate Limiting

- Standard endpoints: 1000 requests/hour
- Biometric matching: 100 requests/hour
- Bulk operations: 10 requests/hour

## Biometric Standards

- **Fingerprint**: ISO/IEC 19794-2 or ANSI INCITS 378
- **Iris**: ISO/IEC 19794-6
- **Face**: ICAO compliant JPEG
- **Quality thresholds**: Configurable, default 70/100

## Security

- All endpoints use TLS 1.2+
- Biometric templates encrypted at rest
- Audit trail for all operations
- RBAC enforced on all person data access
