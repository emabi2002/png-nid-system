import type { Person, EnrollmentAttempt, AuditLog, DuplicateCandidate, CardIssuance } from './types';

// Mock data generators

const provinces = ['Central', 'Chimbu', 'Eastern Highlands', 'East New Britain', 'East Sepik', 'Enga', 'Gulf', 'Madang', 'Manus', 'Milne Bay', 'Morobe', 'New Ireland', 'Oro', 'Southern Highlands', 'Western', 'Western Highlands', 'West New Britain', 'West Sepik', 'National Capital District', 'Hela', 'Jiwaka'];

// Common PNG first names
const givenNames = [
  'John', 'Mary', 'Peter', 'Grace', 'James', 'Elizabeth', 'Michael', 'Sarah',
  'David', 'Ruth', 'Paul', 'Margaret', 'Steven', 'Rebecca', 'Daniel', 'Joyce',
  'Joseph', 'Anna', 'Simon', 'Ruth', 'Thomas', 'Esther', 'Andrew', 'Naomi',
  'Philip', 'Hannah', 'Luke', 'Miriam', 'Mark', 'Judith', 'Matthew', 'Rachel',
  'Samuel', 'Martha', 'Timothy', 'Deborah', 'Benjamin', 'Ruth', 'Joshua', 'Sarah'
];

// Common PNG family names from various regions
const familyNames = [
  'Kila', 'Poka', 'Temu', 'Warena', 'Avia', 'Nale', 'Koim', 'Wanis',
  'Vele', 'Konga', 'Punu', 'Masi', 'Kaupa', 'Torato', 'Kovea', 'Vagi',
  'Agiwa', 'Aisi', 'Bais', 'Gau', 'Goasa', 'Kagl', 'Kali', 'Kombra',
  'Kua', 'Labi', 'Lave', 'Maku', 'Nami', 'Numa', 'Paia', 'Raka',
  'Sake', 'Tali', 'Vali', 'Waga', 'Yali', 'Zoba', 'Duma', 'Faga'
];

// Common PNG tribes
const tribes = [
  'Enga', 'Huli', 'Melpa', 'Chimbu', 'Fore', 'Kewa', 'Motu', 'Koiari',
  'Tolai', 'Nasioi', 'Abelam', 'Arapesh', 'Garia', 'Iatmul', 'Kukukuku',
  'Maring', 'Orokaiva', 'Sepik', 'Wahgi', 'Yonggom'
];

// Common PNG districts by province
const districts: Record<string, string[]> = {
  'Central': ['Abau', 'Goilala', 'Kairuku-Hiri', 'Rigo'],
  'National Capital District': ['Moresby North-East', 'Moresby North-West', 'Moresby South'],
  'Morobe': ['Bulolo', 'Finschhafen', 'Huon Gulf', 'Kabwum', 'Lae', 'Markham', 'Menyamya', 'Nawae', 'Tewai-Siassi'],
  'Eastern Highlands': ['Daulo', 'Goroka', 'Henganofi', 'Kainantu', 'Lufa', 'Obura-Wonenara', 'Okapa', 'Unggai-Bena'],
  'Western Highlands': ['Anglimp-South Wahgi', 'Dei', 'Hagen', 'Jimi', 'Mul-Baiyer', 'Tambul-Nebilyer'],
};

const villages = [
  'Hanuabada', 'Koki', 'Tatana', 'Vabukori', 'Pari', 'Kilakila', 'Hohola',
  'Gerehu', 'Waigani', 'Boroko', 'Badili', 'Kaugere', 'Sabama', 'Gabutu',
  'Tubusereia', 'Boera', 'Gabadi', 'Alepa', 'Hula', 'Kivori', 'Aroma'
];

function randomItem<T>(arr: T[]): T {
  return arr[Math.floor(Math.random() * arr.length)];
}

function randomDate(start: Date, end: Date): string {
  const date = new Date(start.getTime() + Math.random() * (end.getTime() - start.getTime()));
  return date.toISOString().split('T')[0];
}

export function generateMockPerson(index: number): Person {
  const hasNID = Math.random() > 0.3;
  const province = randomItem(provinces);
  const districtList = districts[province] || ['District ' + (index % 10 + 1)];
  const selectedDistrict = randomItem(districtList);

  return {
    person_id: `person-${index.toString().padStart(6, '0')}`,
    nids_number: hasNID ? `PNG${(1000000 + index).toString()}` : undefined,
    given_names: randomItem(givenNames),
    family_name: randomItem(familyNames),
    date_of_birth: randomDate(new Date(1950, 0, 1), new Date(2020, 0, 1)),
    place_of_birth_country: 'Papua New Guinea',
    place_of_birth_province: province,
    place_of_birth_district: selectedDistrict,
    place_of_birth_llg: `${selectedDistrict} LLG ${(index % 3 + 1)}`,
    place_of_birth_ward: `Ward ${(index % 15 + 1)}`,
    place_of_birth_village: randomItem(villages),
    gender: Math.random() > 0.5 ? 'M' : 'F',
    mobile_no: `+675 ${Math.floor(Math.random() * 90000000 + 70000000)}`,
    email: Math.random() > 0.7 ? `${randomItem(givenNames).toLowerCase()}.${randomItem(familyNames).toLowerCase()}@gmail.com` : undefined,
    marital_status: randomItem(['single', 'married', 'divorced', 'widowed']),
    nationality: 'Papua New Guinea',
    tribe: randomItem(tribes),
    clan: `${randomItem(familyNames)} Clan`,
    registration_source: randomItem(['birth', 'nid-intent', 'marriage']),
    registration_date: randomDate(new Date(2020, 0, 1), new Date()),
    deleted: false,
    merged: false,
    created_by: 'enumerator-' + (index % 10 + 1),
    created_at: randomDate(new Date(2020, 0, 1), new Date()),
  };
}

export function generateMockEnrollment(index: number): EnrollmentAttempt {
  return {
    attempt_id: `enroll-${index.toString().padStart(8, '0')}`,
    device_id: `device-${(index % 50 + 1).toString().padStart(3, '0')}`,
    enumerator_id: `enum-${(index % 20 + 1).toString().padStart(3, '0')}`,
    person_id: Math.random() > 0.2 ? `person-${index.toString().padStart(6, '0')}` : undefined,
    payload_hash: Math.random().toString(36).substring(2, 15),
    status: randomItem(['pending', 'validated', 'rejected', 'approved', 'duplicate_suspect']),
    sync_time: Math.random() > 0.3 ? randomDate(new Date(2024, 0, 1), new Date()) : undefined,
    form_data: {
      given_names: randomItem(givenNames),
      family_name: randomItem(familyNames),
      dob: randomDate(new Date(1960, 0, 1), new Date(2015, 0, 1)),
    },
    created_at: randomDate(new Date(2024, 0, 1), new Date()),
  };
}

export function generateMockAuditLog(index: number): AuditLog {
  const actions = ['created', 'updated', 'deleted', 'approved', 'rejected', 'merged', 'viewed'];
  const tables = ['person', 'enrollment', 'biometric', 'card_issuance'];

  return {
    id: `audit-${index.toString().padStart(8, '0')}`,
    actor_id: `user-${(index % 30 + 1).toString().padStart(3, '0')}`,
    actor_name: `${randomItem(givenNames)} ${randomItem(familyNames)}`,
    action: randomItem(actions),
    target_table: randomItem(tables),
    target_id: `target-${index.toString().padStart(6, '0')}`,
    ip_address: `192.168.${Math.floor(Math.random() * 255)}.${Math.floor(Math.random() * 255)}`,
    timestamp: randomDate(new Date(2024, 0, 1), new Date()),
  };
}

export function generateMockDuplicateCandidate(person: Person, score: number): DuplicateCandidate {
  return {
    person_id: person.person_id,
    match_score: score,
    fingerprint_score: Math.random() * 100,
    iris_score: Math.random() * 100,
    face_score: Math.random() * 100,
    demographic_score: Math.random() * 100,
    person,
  };
}

export function generateMockCardIssuance(index: number): CardIssuance {
  return {
    card_id: `card-${index.toString().padStart(8, '0')}`,
    person_id: `person-${index.toString().padStart(6, '0')}`,
    nids_number: `PNG${(1000000 + index).toString()}`,
    issue_date: randomDate(new Date(2024, 0, 1), new Date()),
    expiry_date: randomDate(new Date(2034, 0, 1), new Date(2044, 0, 1)),
    qr_code_data: `PNG${(1000000 + index).toString()}|${randomDate(new Date(2024, 0, 1), new Date())}`,
    print_status: randomItem(['pending', 'queued', 'printed', 'failed']),
    printed_at: Math.random() > 0.5 ? randomDate(new Date(2024, 0, 1), new Date()) : undefined,
    printed_by: Math.random() > 0.5 ? `operator-${(index % 10 + 1)}` : undefined,
  };
}

// Generate bulk mock data - increased for more realistic demo
export const mockPersons = Array.from({ length: 250 }, (_, i) => generateMockPerson(i));
export const mockEnrollments = Array.from({ length: 125 }, (_, i) => generateMockEnrollment(i));
export const mockAuditLogs = Array.from({ length: 500 }, (_, i) => generateMockAuditLog(i));
export const mockCardIssuances = Array.from({ length: 85 }, (_, i) => generateMockCardIssuance(i));
