# PNG NID System - Quick Start Guide

## For Stakeholders & Decision Makers

### What is This?
This is a **fully functional prototype** of Papua New Guinea's proposed National Identity & Civil Registry System. It demonstrates:

- How citizens would be enrolled and registered
- How biometric matching and deduplication works
- How NID cards would be issued
- How the system manages birth, death, and marriage records
- Complete audit trails for governance and compliance

### How to Navigate

1. **Dashboard** - Start here to see overall system statistics
2. **Enrollments** - Review incoming registration submissions
3. **Registration Forms** - See the actual forms for Birth, Death, Marriage, and NID
4. **Deduplication** - See how the system detects potential duplicates
5. **Card Issuance** - View the NID card design and printing queue
6. **Persons** - Browse the registry of all registered persons
7. **Audit Logs** - See complete activity trails for compliance

### Key Features to Demonstrate

**✅ Biometric Deduplication**
- Navigate to **Deduplication** page
- See side-by-side comparison of potential duplicates
- View multi-modal matching scores (fingerprint, iris, face, demographics)

**✅ Card Issuance**
- Navigate to **Card Issuance** page
- See the NID card preview design
- View print queue and status tracking

**✅ Civil Registry Integration**
- Navigate to **Civil Registry** page
- Switch between Birth, Death, and Marriage tabs
- See how vital events are tracked

**✅ Registration Forms**
- Navigate to **Registration Forms** page
- Switch between NID, Birth, Death, and Marriage forms
- See simulated biometric capture interfaces

**✅ Full Audit Trail**
- Navigate to **Audit Logs** page
- See every action tracked with actor, timestamp, and IP

---

## For Developers & Technical Teams

### Architecture Overview

```
┌─────────────────────────────────────────────────────────┐
│                    Web Admin Portal                      │
│              (Next.js + React + TypeScript)              │
└───────────────────────┬─────────────────────────────────┘
                        │
                        ↓
┌─────────────────────────────────────────────────────────┐
│                    REST API Layer                        │
│         (See docs/api-specification.md)                  │
└───────────────────────┬─────────────────────────────────┘
                        │
        ┌───────────────┼───────────────┐
        ↓               ↓               ↓
┌─────────────┐  ┌─────────────┐  ┌─────────────┐
│  PostgreSQL │  │  Biometric  │  │   Blob      │
│   Database  │  │   Matching  │  │  Storage    │
│             │  │ (AFIS/Iris) │  │ (S3-compat) │
└─────────────┘  └─────────────┘  └─────────────┘
```

### Technology Stack

**Frontend:**
- Next.js 15 (App Router)
- React 18 with TypeScript
- Tailwind CSS
- shadcn/ui component library
- Lucide icons

**Backend (Planned):**
- Node.js or Python microservices
- PostgreSQL database
- Biometric matching services (AFIS, Iris)
- S3-compatible object storage

**Mobile (Planned):**
- Android native app
- Offline-first with SQLite
- USB OTG device support
- Biometric SDK integration

### Database Schema

Full schema is in `docs/database-schema.sql`. Key tables:

```sql
person                 -- Core person registry
biometric             -- Biometric templates (encrypted)
birth_record          -- Birth certificates
death_record          -- Death certificates
marriage_record       -- Marriage certificates
enrollment_attempt    -- Field enrollment tracking
card_issuance        -- NID card production
audit_log            -- Immutable audit trail
duplicate_review     -- Deduplication workflow
```

### API Endpoints

Full API documentation in `docs/api-specification.md`. Key endpoints:

```
POST   /api/v1/enrollments          - Submit enrollment
GET    /api/v1/persons/{id}         - Get person details
POST   /api/v1/biometrics/match     - 1:N biometric search
POST   /api/v1/biometrics/verify    - 1:1 verification
POST   /api/v1/cards/issue          - Issue NID card
POST   /api/v1/sync/push            - Device sync
GET    /api/v1/audit/logs           - Audit trail
```

### Running Locally

```bash
# Install dependencies
cd png-nid-system
bun install

# Start development server
bun run dev

# Open browser
http://localhost:3000
```

### Mock Data

The system includes realistic PNG mock data:
- 250 persons with PNG names, provinces, tribes
- 125 enrollment attempts
- 85 card issuances
- 500 audit log entries

Customize in `src/lib/mock-data.ts`

### Deployment

Deploy to Netlify:

```bash
# Build
bun run build

# Deploy (requires Netlify CLI)
netlify deploy --prod
```

Or use the Netlify UI to connect your git repository.

---

## Security & Compliance Notes

### ⚠️ This is a PROTOTYPE

**DO NOT use with real citizen data**

This demonstration system:
- ✅ Shows workflows and UX
- ✅ Demonstrates features to stakeholders
- ✅ Provides technical specifications
- ❌ Is NOT production-ready
- ❌ Does NOT have production security
- ❌ Does NOT have real biometric matching

### Production Requirements

For a real national deployment, you need:

1. **Biometric Systems**
   - AFIS engine (NEC, Thales, IDEMIA, Innovatrics)
   - Iris matching service
   - Template encryption at rest

2. **Security Infrastructure**
   - HSM for key management
   - End-to-end encryption
   - Multi-factor authentication
   - Security Operations Center (SOC)
   - Regular penetration testing

3. **Mobile Application**
   - Native Android app
   - Offline-first architecture
   - Device SDK integration (Mantra, MOXA)
   - Secure sync protocol

4. **Governance**
   - Data protection compliance
   - Privacy impact assessment
   - Retention policies
   - Access control policies
   - Incident response plan

5. **Operations**
   - 24/7 monitoring
   - Disaster recovery
   - Backup procedures
   - Training programs
   - Helpdesk support

---

## Next Steps

### For Stakeholder Approval
1. ✅ Review this prototype
2. ✅ Gather feedback from departments
3. ✅ Estimate budget requirements
4. ✅ Create RFP documentation
5. ✅ Engage with national ID vendors

### For Technical Implementation
1. ✅ Finalize requirements
2. ✅ Select biometric devices
3. ✅ Choose AFIS/matching vendors
4. ✅ Design security architecture
5. ✅ Plan pilot district rollout

---

## Support

**For Questions About This Prototype:**
- Review the README.md
- Check API docs: `docs/api-specification.md`
- Check DB schema: `docs/database-schema.sql`

**For Production System:**
- Engage national ID system vendors
- Consult with PNG ICT/Civil Registry departments
- Consider international best practices (India Aadhaar, Estonia e-ID)

---

## Frequently Asked Questions

**Q: Can this handle millions of citizens?**
A: This is a UI prototype. Production systems need distributed architecture, load balancing, and scaled biometric matching infrastructure.

**Q: How long does biometric matching take?**
A: Real AFIS systems typically complete 1:N searches in 1-5 seconds for databases of 10M+ records. This depends on hardware and algorithm quality.

**Q: What about offline enrollment?**
A: This web prototype demonstrates workflows. Production needs a native Android app with local SQLite and sync capabilities.

**Q: How much does a national ID system cost?**
A: Costs vary widely ($50M-$500M+) depending on:
- Country population
- Biometric quality requirements
- Mobile vs center-based enrollment
- Integration requirements
- Vendor selection

**Q: How long to deploy nationally?**
A: Typical timeline: 2-5 years
- Year 1: Design, procurement, pilot
- Year 2-3: Phased rollout by province
- Year 4-5: Full coverage and optimization

---

**This prototype was built to accelerate PNG's digital transformation. Use it to build consensus, secure funding, and guide implementation.** 🇵🇬
