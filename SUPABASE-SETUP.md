# PNG NID System - Supabase Database Setup

## 📋 Quick Setup Guide

Follow these steps to set up your PNG NID database in Supabase:

### Step 1: Create Database Schema

1. Go to your Supabase project: https://supabase.com/dashboard/project/qdncnxkpzidtfbrivyyz
2. Click on **SQL Editor** in the left sidebar
3. Click **New Query**
4. Open the file `supabase-schema.sql` in your project
5. Copy the entire contents and paste into the Supabase SQL Editor
6. Click **Run** or press `Ctrl+Enter`

✅ This will create all 9 tables:
- `person` (core person registry)
- `biometric` (fingerprint, iris, face templates)
- `birth_record` (birth certificates)
- `death_record` (death certificates)
- `marriage_record` (marriage certificates)
- `enrollment_attempt` (field enrollment tracking)
- `card_issuance` (NID card production)
- `audit_log` (system activity trail)
- `duplicate_review` (deduplication workflow)

### Step 2: Seed Sample Data

Once the schema is created, run this command in your terminal:

```bash
cd png-nid-system
bun run db:seed
```

This will populate your database with:
- ✅ **50 persons** with PNG names, provinces, tribes
- ✅ **150 biometrics** (3 per person: fingerprint, iris, face)
- ✅ **50 birth records**
- ✅ **50 enrollment attempts**
- ✅ **50 card issuances**
- ✅ **100 audit logs**

### Step 3: Verify Data

1. Go back to your Supabase project
2. Click on **Table Editor** in the left sidebar
3. Browse the `person` table to see your PNG citizens
4. Check other tables to see the sample data

---

## 🔍 What Gets Created

### Person Table (50 records)
- **NID Numbers**: PNG1000000, PNG1000001, etc.
- **Names**: John Kila, Mary Warena, Peter Temu, etc.
- **Provinces**: All 21 PNG provinces
- **Tribes**: Enga, Huli, Melpa, Chimbu, Motu, Tolai, etc.
- **Villages**: Hanuabada, Koki, Tatana, Boroko, etc.

### Biometric Table (150 records)
- **Fingerprints** with ISO19794-2 format
- **Iris scans** with ISO19794-6 format
- **Face photos** with quality scores
- **Devices**: MARC10, MELO31, MIS100V2, MOXA73, MOXA76

### Birth Records (50 records)
- Certificate numbers: BR-2025-000001, etc.
- Parent information
- Registrar details
- Place of birth

### Enrollment Attempts (50 records)
- **Statuses**: pending, validated, approved, rejected, duplicate_suspect
- Device IDs and enumerator IDs
- Form data (JSONB)
- Sync timestamps

### Card Issuances (50 records)
- **Print statuses**: pending, queued, printed
- Issue and expiry dates
- QR code data
- Operator tracking

### Audit Logs (100 records)
- **Actions**: created, updated, deleted, approved, rejected, merged, viewed
- Actor information
- IP addresses
- Timestamps

---

## 🔄 Reset Database (Optional)

If you need to start fresh:

1. Go to **SQL Editor** in Supabase
2. Run the `supabase-schema.sql` again (it will drop and recreate all tables)
3. Run `bun run db:seed` again to repopulate

---

##  🌐 Connect Your Frontend

Your environment variables are already configured in `.env.local`:

```env
NEXT_PUBLIC_SUPABASE_URL=https://qdncnxkpzidtfbrivyyz.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
```

To connect your Next.js app to Supabase:

1. Update pages to fetch real data from Supabase instead of mock data
2. Use the Supabase client:

```typescript
import { createClient } from '@supabase/supabase-js';

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
);

// Fetch persons
const { data: persons } = await supabase
  .from('person')
  .select('*')
  .limit(100);

// Fetch enrollments with status filter
const { data: pending } = await supabase
  .from('enrollment_attempt')
  .select('*')
  .eq('status', 'pending');
```

---

## 📊 Sample Data Statistics

After seeding, you'll have:

| Table | Records | Description |
|-------|---------|-------------|
| person | 50 | PNG citizens with NID numbers |
| biometric | 150 | Fingerprint + Iris + Face (3 per person) |
| birth_record | 50 | Birth certificates linked to persons |
| enrollment_attempt | 50 | Field enrollment submissions |
| card_issuance | 50 | NID card print queue |
| audit_log | 100 | System activity trail |
| death_record | 0 | (can add more via SQL) |
| marriage_record | 0 | (can add more via SQL) |
| duplicate_review | 0 | (can add more via SQL) |

---

## 🛠️ Troubleshooting

### Error: "Could not find the table"
- Make sure you ran the `supabase-schema.sql` script first
- Check the **Table Editor** in Supabase to verify tables exist

### Error: "Connection timeout"
- Check your internet connection
- Verify the Supabase URL and API key in `.env.local`

### Error: "Permission denied"
- Go to **Authentication** > **Policies** in Supabase
- You may need to add RLS (Row Level Security) policies
- For development, you can temporarily disable RLS on tables

### To disable RLS (development only):
```sql
ALTER TABLE person DISABLE ROW LEVEL SECURITY;
ALTER TABLE biometric DISABLE ROW LEVEL SECURITY;
ALTER TABLE birth_record DISABLE ROW LEVEL SECURITY;
ALTER TABLE enrollment_attempt DISABLE ROW LEVEL SECURITY;
ALTER TABLE card_issuance DISABLE ROW LEVEL SECURITY;
ALTER TABLE audit_log DISABLE ROW LEVEL SECURITY;
```

---

## 🔒 Security Notes (Production)

For production deployment:

1. **Enable Row Level Security (RLS)** on all tables
2. **Create policies** for different user roles
3. **Use service role key** for admin operations (never expose in frontend)
4. **Encrypt biometric templates** before storage
5. **Implement audit logging** for all data access
6. **Use database backups** and point-in-time recovery

---

## 📝 Next Steps

1. ✅ Create the schema in Supabase SQL Editor
2. ✅ Run the seed script to populate data
3. ✅ Verify data in Supabase Table Editor
4. 🔄 Update your Next.js app to use real Supabase data
5. 🚀 Test all features with real database
6. 📊 Build reports and dashboards with live data

---

**Your PNG NID database is ready! 🇵🇬**

Need help? Check the main README.md or contact support.
