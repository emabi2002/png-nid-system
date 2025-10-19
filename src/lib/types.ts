// Core Data Types for PNG NID System

export type RegistrationSource = 'birth' | 'death' | 'marriage' | 'nid-intent';
export type Gender = 'M' | 'F' | 'X';
export type MaritalStatus = 'single' | 'married' | 'divorced' | 'widowed' | 'separated';
export type BiometricType = 'fingerprint' | 'iris' | 'face';
export type FingerPosition = 'L_THUMB' | 'L_INDEX' | 'L_MIDDLE' | 'L_RING' | 'L_LITTLE' | 'R_THUMB' | 'R_INDEX' | 'R_MIDDLE' | 'R_RING' | 'R_LITTLE';
export type EyePosition = 'LEFT' | 'RIGHT';
export type TemplateFormat = 'ISO19794-2' | 'ISO19794-6' | 'ANSI378';
export type EnrollmentStatus = 'pending' | 'validated' | 'rejected' | 'approved' | 'duplicate_suspect';

export interface Person {
  person_id: string;
  nids_number?: string;
  given_names: string;
  family_name: string;
  date_of_birth?: string;
  place_of_birth_country?: string;
  place_of_birth_province?: string;
  place_of_birth_district?: string;
  place_of_birth_llg?: string;
  place_of_birth_ward?: string;
  place_of_birth_village?: string;
  gender: Gender;
  mobile_no?: string;
  email?: string;
  marital_status?: MaritalStatus;
  preferred_spouse_family_name?: string;
  nationality: string;
  tribe?: string;
  clan?: string;
  registration_source: RegistrationSource;
  registration_date: string;
  deleted: boolean;
  merged: boolean;
  created_by: string;
  created_at: string;
  updated_by?: string;
  updated_at?: string;
}

export interface Biometric {
  biometric_id: string;
  person_id: string;
  type: BiometricType;
  capture_device_id: string;
  template_blob?: string; // encrypted
  template_format: TemplateFormat;
  sample_image_path?: string;
  capture_time: string;
  quality_score: number;
  finger_position?: FingerPosition;
  eye_position?: EyePosition;
}

export interface BirthRecord {
  birth_record_id: string;
  certificate_no: string;
  person_id: string;
  date_of_birth: string;
  place_of_birth_hospital?: string;
  place_of_birth_village?: string;
  registered_as: 'natural' | 'adoption';
  mother_id?: string;
  mother_name?: string;
  mother_nid?: string;
  mother_occupation?: string;
  father_id?: string;
  father_name?: string;
  father_nid?: string;
  father_occupation?: string;
  order_of_child?: number;
  registrar_name: string;
  registrar_mobile?: string;
  has_disability: boolean;
  disability_details?: string;
  created_at: string;
}

export interface DeathRecord {
  death_record_id: string;
  certificate_no: string;
  person_id: string;
  date_of_death: string;
  place_of_death?: string;
  cause_of_death?: string;
  informant_name: string;
  informant_relation?: string;
  medical_certificate_attached: boolean;
  burial_permit_attached: boolean;
  registrar_name: string;
  created_at: string;
}

export interface MarriageRecord {
  marriage_record_id: string;
  certificate_no: string;
  bride_id: string;
  bridegroom_id: string;
  date_of_marriage: string;
  place_of_marriage: string;
  celebrant_name: string;
  witness_1_name?: string;
  witness_2_name?: string;
  registrar_name: string;
  created_at: string;
}

export interface EnrollmentAttempt {
  attempt_id: string;
  device_id: string;
  enumerator_id: string;
  person_id?: string;
  payload_hash: string;
  status: EnrollmentStatus;
  sync_time?: string;
  form_data: Record<string, any>;
  created_at: string;
}

export interface AuditLog {
  id: string;
  actor_id: string;
  actor_name: string;
  action: string;
  target_table: string;
  target_id: string;
  before?: Record<string, any>;
  after?: Record<string, any>;
  ip_address?: string;
  timestamp: string;
}

export interface DuplicateCandidate {
  person_id: string;
  match_score: number;
  fingerprint_score?: number;
  iris_score?: number;
  face_score?: number;
  demographic_score?: number;
  person: Person;
}

export interface CardIssuance {
  card_id: string;
  person_id: string;
  nids_number: string;
  issue_date: string;
  expiry_date: string;
  qr_code_data: string;
  pdf_path?: string;
  print_status: 'pending' | 'queued' | 'printed' | 'failed';
  printed_at?: string;
  printed_by?: string;
}

export interface DeviceInfo {
  make: 'Mantra' | 'MOXA';
  model: 'MARC10' | 'MELO31' | 'MIS100V2' | 'MOXA73' | 'MOXA76';
  serial?: string;
  sdkVersion?: string;
}

export interface FingerprintTemplate {
  format: 'ISO19794-2' | 'ANSI378';
  templateBase64: string;
  quality: number;
  finger: FingerPosition;
  imageJpgBase64?: string;
  deviceInfo: DeviceInfo;
}

export interface IrisTemplate {
  format: 'ISO19794-6';
  eye: EyePosition;
  templateBase64: string;
  quality: number;
  imageJ2KBase64?: string;
  deviceInfo: DeviceInfo;
}
