# PNG National Identity System - Prototype

**⚠️ PROTOTYPE/DEMONSTRATION ONLY**

This is a functional prototype of the Papua New Guinea National Identity & Civil Registry System. It demonstrates the core workflows, UI/UX, and system architecture but is **NOT production-ready** and should **NEVER** be used with real citizen biometric data.

## Overview

A comprehensive biometric national identity system with integrated civil registry capabilities including:

- ✅ Admin Portal with Dashboard & Analytics
- ✅ Enrollment Queue & Review Workflows
- ✅ Deduplication & Merge Interface
- ✅ Biometric Management (Fingerprint, Iris, Face)
- ✅ Card Issuance & Print Queue
- ✅ Civil Registry (Birth, Death, Marriage)
- ✅ Person Registry & Search
- ✅ Audit Logging & Compliance
- ✅ Web-based Enrollment Forms (Birth, Death, Marriage, NID)

## Tech Stack

- **Frontend**: Next.js 15, React, TypeScript, Tailwind CSS, shadcn/ui
- **Package Manager**: Bun
- **Deployment**: Netlify-ready
- **Database**: PostgreSQL (schema provided in `/docs`)
- **API**: REST (specification in `/docs`)

## Project Structure

```
png-nid-system/
├── src/
│   ├── app/                    # Next.js pages
│   │   ├── page.tsx           # Dashboard
│   │   ├── enrollments/       # Enrollment queue
│   │   ├── deduplication/     # Duplicate review
│   │   ├── card-issuance/     # Card printing
│   │   ├── civil-registry/    # Birth/Death/Marriage
│   │   ├── persons/           # Person registry
│   │   ├── biometrics/        # Biometric management
│   │   ├── audit/             # Audit logs
│   │   ├── forms/             # Enrollment forms
│   │   └── admin/             # System settings
│   ├── components/
│   │   ├── admin-layout.tsx   # Main layout
│   │   ├── admin-nav.tsx      # Navigation
│   │   └── ui/                # shadcn components
│   └── lib/
│       ├── types.ts           # TypeScript types
│       ├── mock-data.ts       # Sample data
│       └── utils.ts
├── docs/
│   ├── api-specification.md   # Complete API docs
│   └── database-schema.sql    # PostgreSQL schema
└── README.md
```

## Getting Started

### Prerequisites

- Node.js 18+ or Bun 1.0+
- Modern web browser

### Installation

```bash
# Navigate to project
cd png-nid-system

# Install dependencies (if needed)
bun install

# Start dev server
bun run dev
```

The application will be available at `http://localhost:3000`

## Key Features

### 1. Dashboard
- Real-time statistics on enrollments, persons, and card issuance
- Province-wise registration breakdown
- System health monitoring
- Recent activity feed

### 2. Enrollment Queue
- Review pending enrollments
- Filter by status (pending, validated, approved, rejected, duplicate suspect)
- Approve/reject actions
- View full enrollment details

### 3. Deduplication
- Multi-modal biometric matching scores
- Side-by-side comparison of suspected duplicates
- Fingerprint, iris, face, and demographic scoring
- Merge or mark as "not a match"

### 4. Card Issuance
- Print queue management
- NID card preview
- QR code generation
- PDF export capability
- Batch printing

### 5. Civil Registry
- Birth registration forms
- Death registration forms
- Marriage registration forms
- Certificate number tracking
- Document attachment support

### 6. Biometric Management
- AFIS and iris matching service status
- Device management (MARC10, MELO31, MIS100V2, MOXA73, MOXA76)
- Quality metrics and thresholds
- Template storage tracking

### 7. Audit Logs
- Complete system activity trail
- Actor tracking
- Change history
- IP address logging
- Filter and search capabilities

## Data Model

See `/docs/database-schema.sql` for the complete PostgreSQL schema including:

- **person** - Core person registry
- **biometric** - Biometric templates (encrypted)
- **birth_record, death_record, marriage_record** - Civil registry
- **enrollment_attempt** - Field enrollment tracking
- **card_issuance** - NID card production
- **audit_log** - Immutable audit trail
- **duplicate_review** - Deduplication workflow

## API Documentation

See `/docs/api-specification.md` for complete API documentation including:

- Enrollment submission endpoints
- Person search and retrieval
- Biometric matching (1:N and 1:1)
- Card issuance
- Sync endpoints for mobile devices
- Deduplication/merge
- Audit logs

## Biometric Standards Supported

- **Fingerprint**: ISO/IEC 19794-2, ANSI INCITS 378
- **Iris**: ISO/IEC 19794-6
- **Face**: ICAO-compliant JPEG
- **Quality Thresholds**: Configurable (default 70/100)

## Device Integration

The system is designed to integrate with:

- **Mantra MARC10** - FAP10 capacitive fingerprint scanner
- **Mantra MELO31** - FAP30 optical fingerprint scanner
- **Mantra MIS100V2** - Single-eye iris scanner
- **MOXA73** - Rugged tablet with integrated fingerprint
- **MOXA76** - Biometric handheld with fingerprint + iris

*Note: Device integration requires native Android app (not included in this web prototype)*

## What's NOT Included (Production Requirements)

This prototype demonstrates workflows but does NOT include:

❌ **Actual biometric matching engines** (AFIS/iris matchers)
❌ **Native Android mobile app** (requires separate development)
❌ **Hardware device drivers** (USB OTG integration)
❌ **HSM/KMS integration** (key management)
❌ **Column-level encryption** (database security)
❌ **Production authentication** (OAuth2/OIDC)
❌ **Real-time sync engine** (offline-first mobile)
❌ **Physical card printer integration**
❌ **Government security certifications**

## Deployment

The web prototype can be deployed to Netlify:

```bash
# Build for production
bun run build

# Deploy (requires Netlify CLI)
netlify deploy --prod
```

## Security Notes

⚠️ **CRITICAL SECURITY WARNINGS**:

1. **DO NOT** use with real citizen PII or biometric data
2. **DO NOT** deploy to public internet without proper security review
3. Mock data is for demonstration only
4. Production deployment requires:
   - End-to-end encryption
   - HSM for key management
   - Multi-factor authentication
   - Security audit and penetration testing
   - Compliance with PNG data protection laws
   - Air-gapped deployment for biometric matching

## Development Roadmap

### Phase 1: Prototype ✅ (Current)
- Web admin portal
- Mock data and workflows
- API documentation
- Database schema

### Phase 2: Device & Biometric Integration
- Android mobile app development
- Device SDK integration
- Real AFIS engine integration
- Iris matching service

### Phase 3: Security Hardening
- HSM/KMS integration
- End-to-end encryption
- Security audit
- Compliance review

### Phase 4: Pilot Deployment
- District-level pilot
- Field testing
- Enumerator training
- Performance optimization

### Phase 5: National Rollout
- Multi-province deployment
- Disaster recovery
- 24/7 monitoring
- Support infrastructure

## Support & Contact

**For Production Deployment:**

This prototype should be used as a reference for:
- Stakeholder demonstrations
- Budget approval presentations
- RFP documentation
- UX/workflow validation

**Production deployment requires:**
- Government/identity system contractors (Thales, IDEMIA, NEC, etc.)
- Local system integrators
- Biometric specialists
- Security consultants

## License

**Prototype/Demonstration Only**

© 2025 Papua New Guinea Government (Demonstration)

---

**Built with Same.new** - Rapid web development platform
