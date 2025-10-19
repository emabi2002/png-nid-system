-- PNG NID System - PostgreSQL Database Schema
-- Version 1.0.0

-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";
CREATE EXTENSION IF NOT EXISTS "pgcrypto";

-- ============================================
-- CORE TABLES
-- ============================================

-- Person table (core registry)
CREATE TABLE person (
    person_id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    nids_number VARCHAR(20) UNIQUE,  -- Format: PNG1000001

    -- Demographic info
    given_names VARCHAR(255) NOT NULL,
    family_name VARCHAR(255) NOT NULL,
    date_of_birth DATE,
    date_of_birth_estimated BOOLEAN DEFAULT FALSE,

    -- Place of birth
    place_of_birth_country VARCHAR(100) DEFAULT 'Papua New Guinea',
    place_of_birth_province VARCHAR(100),
    place_of_birth_district VARCHAR(100),
    place_of_birth_llg VARCHAR(100),
    place_of_birth_ward VARCHAR(100),
    place_of_birth_village VARCHAR(100),

    -- Personal details
    gender CHAR(1) CHECK (gender IN ('M', 'F', 'X')),
    mobile_no VARCHAR(20),
    email VARCHAR(255),
    marital_status VARCHAR(20) CHECK (marital_status IN ('single', 'married', 'divorced', 'widowed', 'separated')),
    preferred_spouse_family_name VARCHAR(255),

    -- Identity
    nationality VARCHAR(100) DEFAULT 'Papua New Guinea',
    tribe VARCHAR(100),
    clan VARCHAR(100),

    -- Registration metadata
    registration_source VARCHAR(20) CHECK (registration_source IN ('birth', 'death', 'marriage', 'nid-intent')),
    registration_date DATE NOT NULL,

    -- Status flags
    deleted BOOLEAN DEFAULT FALSE,
    merged BOOLEAN DEFAULT FALSE,
    merged_into_person_id UUID REFERENCES person(person_id),
    deceased BOOLEAN DEFAULT FALSE,
    deceased_date DATE,

    -- Audit fields
    created_by VARCHAR(100) NOT NULL,
    created_at TIMESTAMP DEFAULT NOW(),
    updated_by VARCHAR(100),
    updated_at TIMESTAMP,

    -- Indexes
    CONSTRAINT valid_nid CHECK (nids_number IS NULL OR nids_number ~ '^PNG[0-9]{7,10}$')
);

CREATE INDEX idx_person_nids ON person(nids_number) WHERE nids_number IS NOT NULL;
CREATE INDEX idx_person_names ON person(given_names, family_name);
CREATE INDEX idx_person_dob ON person(date_of_birth);
CREATE INDEX idx_person_province ON person(place_of_birth_province);
CREATE INDEX idx_person_deleted ON person(deleted) WHERE deleted = FALSE;

-- ============================================
-- BIOMETRICS TABLES
-- ============================================

CREATE TABLE biometric (
    biometric_id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    person_id UUID NOT NULL REFERENCES person(person_id) ON DELETE CASCADE,

    -- Biometric type
    type VARCHAR(20) NOT NULL CHECK (type IN ('fingerprint', 'iris', 'face')),

    -- Device info
    capture_device_id VARCHAR(100) NOT NULL,
    capture_device_model VARCHAR(100),

    -- Template data (encrypted at application level before storage)
    template_blob TEXT,  -- Base64 encoded encrypted template
    template_format VARCHAR(20) CHECK (template_format IN ('ISO19794-2', 'ISO19794-6', 'ANSI378')),

    -- Image storage
    sample_image_path TEXT,  -- Path to encrypted image in blob storage

    -- Quality metrics
    quality_score INTEGER CHECK (quality_score BETWEEN 0 AND 100),
    capture_time TIMESTAMP NOT NULL,

    -- Position identifiers
    finger_position VARCHAR(20) CHECK (finger_position IN ('L_THUMB', 'L_INDEX', 'L_MIDDLE', 'L_RING', 'L_LITTLE', 'R_THUMB', 'R_INDEX', 'R_MIDDLE', 'R_RING', 'R_LITTLE')),
    eye_position VARCHAR(10) CHECK (eye_position IN ('LEFT', 'RIGHT')),

    -- Metadata
    created_at TIMESTAMP DEFAULT NOW(),

    CONSTRAINT valid_finger CHECK (type != 'fingerprint' OR finger_position IS NOT NULL),
    CONSTRAINT valid_iris CHECK (type != 'iris' OR eye_position IS NOT NULL)
);

CREATE INDEX idx_biometric_person ON biometric(person_id);
CREATE INDEX idx_biometric_type ON biometric(type);
CREATE INDEX idx_biometric_quality ON biometric(quality_score);

-- ============================================
-- CIVIL REGISTRY TABLES
-- ============================================

CREATE TABLE birth_record (
    birth_record_id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    certificate_no VARCHAR(50) UNIQUE NOT NULL,
    person_id UUID NOT NULL REFERENCES person(person_id),

    -- Birth details
    date_of_birth DATE NOT NULL,
    place_of_birth_hospital VARCHAR(255),
    place_of_birth_village VARCHAR(255),
    registered_as VARCHAR(20) CHECK (registered_as IN ('natural', 'adoption')),

    -- Parent information
    mother_id UUID REFERENCES person(person_id),
    mother_name VARCHAR(255),
    mother_nid VARCHAR(20),
    mother_occupation VARCHAR(100),

    father_id UUID REFERENCES person(person_id),
    father_name VARCHAR(255),
    father_nid VARCHAR(20),
    father_occupation VARCHAR(100),

    -- Additional info
    order_of_child INTEGER,
    has_disability BOOLEAN DEFAULT FALSE,
    disability_details TEXT,

    -- Registrar
    registrar_name VARCHAR(255) NOT NULL,
    registrar_mobile VARCHAR(20),

    -- Metadata
    created_at TIMESTAMP DEFAULT NOW(),
    updated_at TIMESTAMP
);

CREATE INDEX idx_birth_cert ON birth_record(certificate_no);
CREATE INDEX idx_birth_person ON birth_record(person_id);

CREATE TABLE death_record (
    death_record_id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    certificate_no VARCHAR(50) UNIQUE NOT NULL,
    person_id UUID NOT NULL REFERENCES person(person_id),

    -- Death details
    date_of_death DATE NOT NULL,
    place_of_death VARCHAR(255),
    cause_of_death TEXT,

    -- Informant
    informant_name VARCHAR(255) NOT NULL,
    informant_relation VARCHAR(100),

    -- Documents
    medical_certificate_attached BOOLEAN DEFAULT FALSE,
    burial_permit_attached BOOLEAN DEFAULT FALSE,

    -- Registrar
    registrar_name VARCHAR(255) NOT NULL,

    -- Metadata
    created_at TIMESTAMP DEFAULT NOW()
);

CREATE INDEX idx_death_cert ON death_record(certificate_no);
CREATE INDEX idx_death_person ON death_record(person_id);

CREATE TABLE marriage_record (
    marriage_record_id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    certificate_no VARCHAR(50) UNIQUE NOT NULL,

    -- Parties
    bride_id UUID NOT NULL REFERENCES person(person_id),
    bridegroom_id UUID NOT NULL REFERENCES person(person_id),

    -- Marriage details
    date_of_marriage DATE NOT NULL,
    place_of_marriage VARCHAR(255) NOT NULL,

    -- Officials and witnesses
    celebrant_name VARCHAR(255) NOT NULL,
    witness_1_name VARCHAR(255),
    witness_2_name VARCHAR(255),

    -- Registrar
    registrar_name VARCHAR(255) NOT NULL,

    -- Metadata
    created_at TIMESTAMP DEFAULT NOW()
);

CREATE INDEX idx_marriage_cert ON marriage_record(certificate_no);
CREATE INDEX idx_marriage_parties ON marriage_record(bride_id, bridegroom_id);

-- ============================================
-- ENROLLMENT & WORKFLOW TABLES
-- ============================================

CREATE TABLE enrollment_attempt (
    attempt_id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),

    -- Device info
    device_id VARCHAR(100) NOT NULL,
    enumerator_id VARCHAR(100) NOT NULL,

    -- Link to person (NULL until validated)
    person_id UUID REFERENCES person(person_id),

    -- Payload tracking
    payload_hash VARCHAR(64) NOT NULL,
    status VARCHAR(30) CHECK (status IN ('pending', 'validated', 'rejected', 'approved', 'duplicate_suspect')),

    -- Sync metadata
    sync_time TIMESTAMP,

    -- Form data (JSONB for flexibility)
    form_data JSONB NOT NULL,

    -- Timestamps
    created_at TIMESTAMP DEFAULT NOW(),
    updated_at TIMESTAMP
);

CREATE INDEX idx_enrollment_status ON enrollment_attempt(status);
CREATE INDEX idx_enrollment_device ON enrollment_attempt(device_id);
CREATE INDEX idx_enrollment_person ON enrollment_attempt(person_id) WHERE person_id IS NOT NULL;

-- ============================================
-- CARD ISSUANCE TABLES
-- ============================================

CREATE TABLE card_issuance (
    card_id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    person_id UUID NOT NULL REFERENCES person(person_id),
    nids_number VARCHAR(20) NOT NULL,

    -- Card details
    issue_date DATE NOT NULL,
    expiry_date DATE NOT NULL,

    -- QR code data
    qr_code_data TEXT NOT NULL,

    -- Print tracking
    pdf_path TEXT,
    print_status VARCHAR(20) CHECK (print_status IN ('pending', 'queued', 'printed', 'failed')),
    printed_at TIMESTAMP,
    printed_by VARCHAR(100),

    -- Revocation
    revoked BOOLEAN DEFAULT FALSE,
    revoked_at TIMESTAMP,
    revoked_reason TEXT,

    -- Metadata
    created_at TIMESTAMP DEFAULT NOW()
);

CREATE INDEX idx_card_person ON card_issuance(person_id);
CREATE INDEX idx_card_nids ON card_issuance(nids_number);
CREATE INDEX idx_card_status ON card_issuance(print_status);

-- ============================================
-- AUDIT & COMPLIANCE TABLES
-- ============================================

CREATE TABLE audit_log (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),

    -- Actor
    actor_id VARCHAR(100) NOT NULL,
    actor_name VARCHAR(255),

    -- Action
    action VARCHAR(50) NOT NULL,
    target_table VARCHAR(100) NOT NULL,
    target_id VARCHAR(100) NOT NULL,

    -- Change tracking
    before_data JSONB,
    after_data JSONB,

    -- Context
    ip_address INET,
    user_agent TEXT,

    -- Timestamp (immutable)
    timestamp TIMESTAMP DEFAULT NOW() NOT NULL
);

CREATE INDEX idx_audit_actor ON audit_log(actor_id);
CREATE INDEX idx_audit_target ON audit_log(target_table, target_id);
CREATE INDEX idx_audit_timestamp ON audit_log(timestamp DESC);
CREATE INDEX idx_audit_action ON audit_log(action);

-- ============================================
-- GEOGRAPHIC REFERENCE TABLES
-- ============================================

CREATE TABLE ward_llg_map (
    ward_id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    ward_name VARCHAR(100) NOT NULL,
    llg_id UUID NOT NULL,
    llg_name VARCHAR(100) NOT NULL,
    district_name VARCHAR(100),
    province_name VARCHAR(100) NOT NULL,

    -- GPS bounds (optional)
    gps_bbox JSONB,

    created_at TIMESTAMP DEFAULT NOW()
);

CREATE INDEX idx_ward_province ON ward_llg_map(province_name);
CREATE INDEX idx_ward_llg ON ward_llg_map(llg_id);

-- ============================================
-- DEDUPLICATION TRACKING
-- ============================================

CREATE TABLE duplicate_review (
    review_id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),

    -- Candidates
    primary_person_id UUID NOT NULL REFERENCES person(person_id),
    candidate_person_id UUID NOT NULL REFERENCES person(person_id),

    -- Match scores
    overall_score DECIMAL(5,2) NOT NULL,
    fingerprint_score DECIMAL(5,2),
    iris_score DECIMAL(5,2),
    face_score DECIMAL(5,2),
    demographic_score DECIMAL(5,2),

    -- Review status
    status VARCHAR(30) CHECK (status IN ('pending', 'merged', 'not_match', 'escalated')),
    reviewed_by VARCHAR(100),
    reviewed_at TIMESTAMP,
    review_notes TEXT,

    created_at TIMESTAMP DEFAULT NOW()
);

CREATE INDEX idx_dup_primary ON duplicate_review(primary_person_id);
CREATE INDEX idx_dup_status ON duplicate_review(status);

-- ============================================
-- VIEWS
-- ============================================

-- Active persons view (not deleted, not merged)
CREATE VIEW active_persons AS
SELECT * FROM person
WHERE deleted = FALSE AND merged = FALSE AND deceased = FALSE;

-- Enrollment queue view
CREATE VIEW enrollment_queue AS
SELECT
    e.*,
    p.given_names,
    p.family_name,
    p.nids_number
FROM enrollment_attempt e
LEFT JOIN person p ON e.person_id = p.person_id
WHERE e.status IN ('pending', 'duplicate_suspect')
ORDER BY e.created_at DESC;

-- ============================================
-- FUNCTIONS
-- ============================================

-- Trigger to update updated_at timestamp
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = NOW();
    RETURN NEW;
END;
$$ language 'plpgsql';

CREATE TRIGGER update_person_updated_at BEFORE UPDATE ON person
FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

-- ============================================
-- SECURITY
-- ============================================

-- Column-level encryption would be handled at application level
-- using pgcrypto or application-level encryption

-- Row-level security examples (customize based on roles)
ALTER TABLE person ENABLE ROW LEVEL SECURITY;

-- Example policy (customize based on actual roles)
-- CREATE POLICY person_view_policy ON person
--     FOR SELECT
--     USING (current_user IN ('admin', 'operator'));

-- ============================================
-- COMMENTS
-- ============================================

COMMENT ON TABLE person IS 'Core person registry with demographic and identity information';
COMMENT ON TABLE biometric IS 'Biometric templates and samples (encrypted)';
COMMENT ON TABLE enrollment_attempt IS 'Field enrollment submissions and workflow tracking';
COMMENT ON TABLE audit_log IS 'Immutable audit trail of all system actions';
