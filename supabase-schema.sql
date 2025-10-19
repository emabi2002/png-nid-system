-- PNG NID System - Supabase Schema
-- Copy and paste this entire script into your Supabase SQL Editor

-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- Drop existing tables if they exist (for clean setup)
DROP TABLE IF EXISTS duplicate_review CASCADE;
DROP TABLE IF EXISTS card_issuance CASCADE;
DROP TABLE IF EXISTS enrollment_attempt CASCADE;
DROP TABLE IF EXISTS marriage_record CASCADE;
DROP TABLE IF EXISTS death_record CASCADE;
DROP TABLE IF EXISTS birth_record CASCADE;
DROP TABLE IF EXISTS biometric CASCADE;
DROP TABLE IF EXISTS audit_log CASCADE;
DROP TABLE IF EXISTS ward_llg_map CASCADE;
DROP TABLE IF EXISTS person CASCADE;

-- Person table (core registry)
CREATE TABLE person (
    person_id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    nids_number VARCHAR(20) UNIQUE,
    given_names VARCHAR(255) NOT NULL,
    family_name VARCHAR(255) NOT NULL,
    date_of_birth DATE,
    place_of_birth_province VARCHAR(100),
    place_of_birth_district VARCHAR(100),
    place_of_birth_llg VARCHAR(100),
    place_of_birth_ward VARCHAR(100),
    place_of_birth_village VARCHAR(100),
    gender CHAR(1) CHECK (gender IN ('M', 'F', 'X')),
    mobile_no VARCHAR(20),
    email VARCHAR(255),
    marital_status VARCHAR(20),
    nationality VARCHAR(100) DEFAULT 'Papua New Guinea',
    tribe VARCHAR(100),
    clan VARCHAR(100),
    registration_source VARCHAR(20),
    registration_date DATE NOT NULL,
    deleted BOOLEAN DEFAULT FALSE,
    merged BOOLEAN DEFAULT FALSE,
    deceased BOOLEAN DEFAULT FALSE,
    created_by VARCHAR(100) NOT NULL,
    created_at TIMESTAMP DEFAULT NOW()
);

-- Biometric table
CREATE TABLE biometric (
    biometric_id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    person_id UUID NOT NULL REFERENCES person(person_id) ON DELETE CASCADE,
    type VARCHAR(20) NOT NULL CHECK (type IN ('fingerprint', 'iris', 'face')),
    capture_device_id VARCHAR(100) NOT NULL,
    capture_device_model VARCHAR(100),
    template_format VARCHAR(20),
    quality_score INTEGER CHECK (quality_score BETWEEN 0 AND 100),
    capture_time TIMESTAMP NOT NULL,
    finger_position VARCHAR(20),
    eye_position VARCHAR(10),
    created_at TIMESTAMP DEFAULT NOW()
);

-- Birth record table
CREATE TABLE birth_record (
    birth_record_id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    certificate_no VARCHAR(50) UNIQUE NOT NULL,
    person_id UUID NOT NULL REFERENCES person(person_id),
    date_of_birth DATE NOT NULL,
    place_of_birth_village VARCHAR(255),
    registered_as VARCHAR(20),
    mother_name VARCHAR(255),
    father_name VARCHAR(255),
    registrar_name VARCHAR(255) NOT NULL,
    registrar_mobile VARCHAR(20),
    created_at TIMESTAMP DEFAULT NOW()
);

-- Death record table
CREATE TABLE death_record (
    death_record_id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    certificate_no VARCHAR(50) UNIQUE NOT NULL,
    person_id UUID NOT NULL REFERENCES person(person_id),
    date_of_death DATE NOT NULL,
    place_of_death VARCHAR(255),
    cause_of_death TEXT,
    informant_name VARCHAR(255) NOT NULL,
    registrar_name VARCHAR(255) NOT NULL,
    created_at TIMESTAMP DEFAULT NOW()
);

-- Marriage record table
CREATE TABLE marriage_record (
    marriage_record_id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    certificate_no VARCHAR(50) UNIQUE NOT NULL,
    bride_id UUID NOT NULL REFERENCES person(person_id),
    bridegroom_id UUID NOT NULL REFERENCES person(person_id),
    date_of_marriage DATE NOT NULL,
    place_of_marriage VARCHAR(255) NOT NULL,
    celebrant_name VARCHAR(255) NOT NULL,
    registrar_name VARCHAR(255) NOT NULL,
    created_at TIMESTAMP DEFAULT NOW()
);

-- Enrollment attempt table
CREATE TABLE enrollment_attempt (
    attempt_id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    device_id VARCHAR(100) NOT NULL,
    enumerator_id VARCHAR(100) NOT NULL,
    person_id UUID REFERENCES person(person_id),
    payload_hash VARCHAR(64) NOT NULL,
    status VARCHAR(30),
    sync_time TIMESTAMP,
    form_data JSONB NOT NULL,
    created_at TIMESTAMP DEFAULT NOW()
);

-- Card issuance table
CREATE TABLE card_issuance (
    card_id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    person_id UUID NOT NULL REFERENCES person(person_id),
    nids_number VARCHAR(20) NOT NULL,
    issue_date DATE NOT NULL,
    expiry_date DATE NOT NULL,
    qr_code_data TEXT NOT NULL,
    print_status VARCHAR(20),
    printed_at TIMESTAMP,
    printed_by VARCHAR(100),
    created_at TIMESTAMP DEFAULT NOW()
);

-- Audit log table
CREATE TABLE audit_log (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    actor_id VARCHAR(100) NOT NULL,
    actor_name VARCHAR(255),
    action VARCHAR(50) NOT NULL,
    target_table VARCHAR(100) NOT NULL,
    target_id VARCHAR(100) NOT NULL,
    ip_address VARCHAR(50),
    timestamp TIMESTAMP DEFAULT NOW() NOT NULL
);

-- Duplicate review table
CREATE TABLE duplicate_review (
    review_id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    primary_person_id UUID NOT NULL REFERENCES person(person_id),
    candidate_person_id UUID NOT NULL REFERENCES person(person_id),
    overall_score DECIMAL(5,2) NOT NULL,
    fingerprint_score DECIMAL(5,2),
    iris_score DECIMAL(5,2),
    face_score DECIMAL(5,2),
    status VARCHAR(30),
    created_at TIMESTAMP DEFAULT NOW()
);

-- Create indexes
CREATE INDEX idx_person_nids ON person(nids_number);
CREATE INDEX idx_person_names ON person(given_names, family_name);
CREATE INDEX idx_biometric_person ON biometric(person_id);
CREATE INDEX idx_enrollment_status ON enrollment_attempt(status);
CREATE INDEX idx_card_person ON card_issuance(person_id);
CREATE INDEX idx_audit_timestamp ON audit_log(timestamp DESC);
