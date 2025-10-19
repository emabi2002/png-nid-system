const { Client } = require('pg');
require('dotenv').config({ path: '.env.local' });

const client = new Client({
  connectionString: process.env.DATABASE_URL,
  ssl: { rejectUnauthorized: false }
});

// PNG-specific data
const provinces = ['Central', 'Chimbu', 'Eastern Highlands', 'East New Britain', 'East Sepik', 'Enga', 'Gulf', 'Madang', 'Manus', 'Milne Bay', 'Morobe', 'New Ireland', 'Oro', 'Southern Highlands', 'Western', 'Western Highlands', 'West New Britain', 'West Sepik', 'National Capital District', 'Hela', 'Jiwaka'];

const givenNames = ['John', 'Mary', 'Peter', 'Grace', 'James', 'Elizabeth', 'Michael', 'Sarah', 'David', 'Ruth', 'Paul', 'Margaret', 'Steven', 'Rebecca', 'Daniel', 'Joyce', 'Joseph', 'Anna', 'Simon', 'Ruth', 'Thomas', 'Esther', 'Andrew', 'Naomi', 'Philip', 'Hannah', 'Luke', 'Miriam', 'Mark', 'Judith', 'Matthew', 'Rachel', 'Samuel', 'Martha', 'Timothy', 'Deborah', 'Benjamin', 'Joshua'];

const familyNames = ['Kila', 'Poka', 'Temu', 'Warena', 'Avia', 'Nale', 'Koim', 'Wanis', 'Vele', 'Konga', 'Punu', 'Masi', 'Kaupa', 'Torato', 'Kovea', 'Vagi', 'Agiwa', 'Aisi', 'Bais', 'Gau', 'Goasa', 'Kagl', 'Kali', 'Kombra', 'Kua', 'Labi', 'Lave', 'Maku', 'Nami', 'Numa', 'Paia', 'Raka', 'Sake', 'Tali', 'Vali', 'Waga', 'Yali', 'Zoba', 'Duma', 'Faga'];

const tribes = ['Enga', 'Huli', 'Melpa', 'Chimbu', 'Fore', 'Kewa', 'Motu', 'Koiari', 'Tolai', 'Nasioi', 'Abelam', 'Arapesh', 'Garia', 'Iatmul', 'Kukukuku', 'Maring', 'Orokaiva', 'Sepik', 'Wahgi', 'Yonggom'];

const villages = ['Hanuabada', 'Koki', 'Tatana', 'Vabukori', 'Pari', 'Kilakila', 'Hohola', 'Gerehu', 'Waigani', 'Boroko', 'Badili', 'Kaugere', 'Sabama', 'Gabutu', 'Tubusereia', 'Boera', 'Gabadi', 'Alepa', 'Hula', 'Kivori', 'Aroma'];

const districts = {
  'Central': ['Abau', 'Goilala', 'Kairuku-Hiri', 'Rigo'],
  'National Capital District': ['Moresby North-East', 'Moresby North-West', 'Moresby South'],
  'Morobe': ['Bulolo', 'Finschhafen', 'Huon Gulf', 'Kabwum', 'Lae', 'Markham'],
  'Eastern Highlands': ['Daulo', 'Goroka', 'Henganofi', 'Kainantu', 'Lufa'],
  'Western Highlands': ['Anglimp-South Wahgi', 'Dei', 'Hagen', 'Jimi'],
};

const devices = ['device-001', 'device-002', 'device-003', 'device-004', 'device-005'];
const deviceModels = ['MARC10', 'MELO31', 'MIS100V2', 'MOXA73', 'MOXA76'];

function randomItem(arr) {
  return arr[Math.floor(Math.random() * arr.length)];
}

function randomDate(start, end) {
  return new Date(start.getTime() + Math.random() * (end.getTime() - start.getTime())).toISOString().split('T')[0];
}

async function seedPersons(count) {
  console.log(`\n👤 Seeding ${count} persons...`);
  const persons = [];

  for (let i = 0; i < count; i++) {
    const province = randomItem(provinces);
    const districtList = districts[province] || ['District ' + (i % 5 + 1)];
    const district = randomItem(districtList);
    const hasNID = Math.random() > 0.3;

    const result = await client.query(`
      INSERT INTO person (
        nids_number, given_names, family_name, date_of_birth,
        place_of_birth_province, place_of_birth_district, place_of_birth_llg,
        place_of_birth_ward, place_of_birth_village,
        gender, mobile_no, email, marital_status, nationality,
        tribe, clan, registration_source, registration_date,
        created_by
      ) VALUES (
        $1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12, $13, $14, $15, $16, $17, $18, $19
      ) RETURNING person_id, nids_number, given_names, family_name
    `, [
      hasNID ? `PNG${(1000000 + i).toString().padStart(7, '0')}` : null,
      randomItem(givenNames),
      randomItem(familyNames),
      randomDate(new Date(1950, 0, 1), new Date(2015, 0, 1)),
      province,
      district,
      `${district} LLG ${(i % 3 + 1)}`,
      `Ward ${(i % 15 + 1)}`,
      randomItem(villages),
      Math.random() > 0.5 ? 'M' : 'F',
      `+675 ${Math.floor(Math.random() * 90000000 + 70000000)}`,
      Math.random() > 0.7 ? `user${i}@example.pg` : null,
      randomItem(['single', 'married', 'divorced', 'widowed']),
      'Papua New Guinea',
      randomItem(tribes),
      `${randomItem(familyNames)} Clan`,
      randomItem(['birth', 'nid-intent', 'marriage']),
      randomDate(new Date(2020, 0, 1), new Date()),
      `enumerator-${(i % 10 + 1).toString().padStart(3, '0')}`
    ]);

    persons.push(result.rows[0]);

    if ((i + 1) % 10 === 0) {
      process.stdout.write(`   ${i + 1}/${count} persons created...\r`);
    }
  }

  console.log(`   ✅ ${count} persons created`);
  return persons;
}

async function seedBiometrics(persons, count) {
  console.log(`\n🔐 Seeding biometrics (3 per person)...`);
  let total = 0;

  for (const person of persons.slice(0, Math.min(persons.length, count))) {
    // Fingerprint
    await client.query(`
      INSERT INTO biometric (
        person_id, type, capture_device_id, capture_device_model,
        template_format, quality_score, capture_time, finger_position
      ) VALUES ($1, $2, $3, $4, $5, $6, $7, $8)
    `, [
      person.person_id,
      'fingerprint',
      randomItem(devices),
      randomItem(deviceModels),
      'ISO19794-2',
      Math.floor(Math.random() * 30 + 70),
      new Date(),
      randomItem(['L_THUMB', 'R_THUMB', 'L_INDEX', 'R_INDEX'])
    ]);

    // Iris
    await client.query(`
      INSERT INTO biometric (
        person_id, type, capture_device_id, capture_device_model,
        template_format, quality_score, capture_time, eye_position
      ) VALUES ($1, $2, $3, $4, $5, $6, $7, $8)
    `, [
      person.person_id,
      'iris',
      randomItem(devices),
      'MIS100V2',
      'ISO19794-6',
      Math.floor(Math.random() * 30 + 70),
      new Date(),
      randomItem(['LEFT', 'RIGHT'])
    ]);

    // Face
    await client.query(`
      INSERT INTO biometric (
        person_id, type, capture_device_id, capture_device_model,
        quality_score, capture_time
      ) VALUES ($1, $2, $3, $4, $5, $6)
    `, [
      person.person_id,
      'face',
      randomItem(devices),
      randomItem(deviceModels),
      Math.floor(Math.random() * 30 + 70),
      new Date()
    ]);

    total += 3;

    if (total % 30 === 0) {
      process.stdout.write(`   ${total} biometrics created...\r`);
    }
  }

  console.log(`   ✅ ${total} biometrics created`);
}

async function seedBirthRecords(persons, count) {
  console.log(`\n👶 Seeding ${count} birth records...`);

  for (let i = 0; i < count && i < persons.length; i++) {
    const person = persons[i];
    await client.query(`
      INSERT INTO birth_record (
        certificate_no, person_id, date_of_birth,
        place_of_birth_village, registered_as,
        mother_name, father_name,
        registrar_name, registrar_mobile
      ) VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9)
    `, [
      `BR-${new Date().getFullYear()}-${(i + 1).toString().padStart(6, '0')}`,
      person.person_id,
      randomDate(new Date(2015, 0, 1), new Date(2024, 0, 1)),
      randomItem(villages),
      'natural',
      `${randomItem(givenNames)} ${randomItem(familyNames)}`,
      `${randomItem(givenNames)} ${randomItem(familyNames)}`,
      `Registrar ${randomItem(familyNames)}`,
      `+675 ${Math.floor(Math.random() * 90000000 + 70000000)}`
    ]);

    if ((i + 1) % 10 === 0) {
      process.stdout.write(`   ${i + 1}/${count} birth records created...\r`);
    }
  }

  console.log(`   ✅ ${count} birth records created`);
}

async function seedDeathRecords(count) {
  console.log(`\n⚰️  Seeding ${count} death records...`);

  // Get some persons for death records
  const personsResult = await client.query('SELECT person_id FROM person LIMIT $1 OFFSET 40', [count]);
  const personIds = personsResult.rows;

  for (let i = 0; i < count && i < personIds.length; i++) {
    await client.query(`
      INSERT INTO death_record (
        certificate_no, person_id, date_of_death,
        place_of_death, cause_of_death,
        informant_name, informant_relation,
        registrar_name, medical_certificate_attached
      ) VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9)
    `, [
      `DR-${new Date().getFullYear()}-${(i + 1).toString().padStart(6, '0')}`,
      personIds[i].person_id,
      randomDate(new Date(2020, 0, 1), new Date()),
      randomItem(['Port Moresby General Hospital', 'Mt Hagen Hospital', 'Goroka Hospital', randomItem(villages)]),
      randomItem(['Natural causes', 'Illness', 'Accident', 'Unknown']),
      `${randomItem(givenNames)} ${randomItem(familyNames)}`,
      randomItem(['Son', 'Daughter', 'Spouse', 'Sibling']),
      `Registrar ${randomItem(familyNames)}`,
      Math.random() > 0.5
    ]);

    if ((i + 1) % 10 === 0) {
      process.stdout.write(`   ${i + 1}/${count} death records created...\r`);
    }
  }

  console.log(`   ✅ ${count} death records created`);
}

async function seedMarriageRecords(count) {
  console.log(`\n💍 Seeding ${count} marriage records...`);

  // Get pairs of persons for marriages
  const personsResult = await client.query('SELECT person_id FROM person WHERE gender IN ($1, $2) LIMIT $3', ['M', 'F', count * 2]);
  const personIds = personsResult.rows;

  for (let i = 0; i < count && i * 2 + 1 < personIds.length; i++) {
    await client.query(`
      INSERT INTO marriage_record (
        certificate_no, bride_id, bridegroom_id,
        date_of_marriage, place_of_marriage,
        celebrant_name, witness_1_name, witness_2_name,
        registrar_name
      ) VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9)
    `, [
      `MR-${new Date().getFullYear()}-${(i + 1).toString().padStart(6, '0')}`,
      personIds[i * 2].person_id,
      personIds[i * 2 + 1].person_id,
      randomDate(new Date(2015, 0, 1), new Date()),
      randomItem(['Port Moresby', 'Lae', 'Mt Hagen', 'Madang', randomItem(villages)]),
      `Pastor ${randomItem(familyNames)}`,
      `${randomItem(givenNames)} ${randomItem(familyNames)}`,
      `${randomItem(givenNames)} ${randomItem(familyNames)}`,
      `Registrar ${randomItem(familyNames)}`
    ]);

    if ((i + 1) % 10 === 0) {
      process.stdout.write(`   ${i + 1}/${count} marriage records created...\r`);
    }
  }

  console.log(`   ✅ ${count} marriage records created`);
}

async function seedEnrollments(persons, count) {
  console.log(`\n📝 Seeding ${count} enrollment attempts...`);

  for (let i = 0; i < count; i++) {
    const person = i < persons.length ? persons[i] : null;
    const status = randomItem(['pending', 'validated', 'approved', 'rejected', 'duplicate_suspect']);

    await client.query(`
      INSERT INTO enrollment_attempt (
        device_id, enumerator_id, person_id,
        payload_hash, status, sync_time, form_data
      ) VALUES ($1, $2, $3, $4, $5, $6, $7)
    `, [
      randomItem(devices),
      `enum-${(i % 20 + 1).toString().padStart(3, '0')}`,
      person ? person.person_id : null,
      Math.random().toString(36).substring(2, 15),
      status,
      Math.random() > 0.3 ? new Date() : null,
      JSON.stringify({
        given_names: person ? person.given_names : randomItem(givenNames),
        family_name: person ? person.family_name : randomItem(familyNames),
        dob: randomDate(new Date(1960, 0, 1), new Date(2015, 0, 1))
      })
    ]);

    if ((i + 1) % 10 === 0) {
      process.stdout.write(`   ${i + 1}/${count} enrollments created...\r`);
    }
  }

  console.log(`   ✅ ${count} enrollments created`);
}

async function seedCardIssuances(persons, count) {
  console.log(`\n🎴 Seeding ${count} card issuances...`);

  for (let i = 0; i < count && i < persons.length; i++) {
    const person = persons[i];
    if (!person.nids_number) continue;

    const printStatus = randomItem(['pending', 'queued', 'printed', 'printed', 'printed']); // More printed

    await client.query(`
      INSERT INTO card_issuance (
        person_id, nids_number, issue_date, expiry_date,
        qr_code_data, print_status, printed_at, printed_by
      ) VALUES ($1, $2, $3, $4, $5, $6, $7, $8)
    `, [
      person.person_id,
      person.nids_number,
      randomDate(new Date(2023, 0, 1), new Date()),
      randomDate(new Date(2033, 0, 1), new Date(2043, 0, 1)),
      `${person.nids_number}|${person.given_names}|${person.family_name}`,
      printStatus,
      printStatus === 'printed' ? new Date() : null,
      printStatus === 'printed' ? `operator-${(i % 5 + 1)}` : null
    ]);

    if ((i + 1) % 10 === 0) {
      process.stdout.write(`   ${i + 1}/${count} cards created...\r`);
    }
  }

  console.log(`   ✅ ${count} card issuances created`);
}

async function seedAuditLogs(count) {
  console.log(`\n📋 Seeding ${count} audit logs...`);

  const actions = ['created', 'updated', 'deleted', 'approved', 'rejected', 'merged', 'viewed'];
  const tables = ['person', 'enrollment_attempt', 'biometric', 'card_issuance'];

  for (let i = 0; i < count; i++) {
    await client.query(`
      INSERT INTO audit_log (
        actor_id, actor_name, action, target_table, target_id, ip_address
      ) VALUES ($1, $2, $3, $4, $5, $6)
    `, [
      `user-${(i % 30 + 1).toString().padStart(3, '0')}`,
      `${randomItem(givenNames)} ${randomItem(familyNames)}`,
      randomItem(actions),
      randomItem(tables),
      `target-${i.toString().padStart(6, '0')}`,
      `192.168.${Math.floor(Math.random() * 255)}.${Math.floor(Math.random() * 255)}`
    ]);

    if ((i + 1) % 20 === 0) {
      process.stdout.write(`   ${i + 1}/${count} audit logs created...\r`);
    }
  }

  console.log(`   ✅ ${count} audit logs created`);
}

async function seedDuplicateReviews(persons, count) {
  console.log(`\n🔍 Seeding ${count} duplicate reviews...`);

  for (let i = 0; i < count && i * 2 + 1 < persons.length; i++) {
    const overallScore = Math.random() * 40 + 60; // 60-100

    await client.query(`
      INSERT INTO duplicate_review (
        primary_person_id, candidate_person_id,
        overall_score, fingerprint_score, iris_score,
        face_score, demographic_score, status
      ) VALUES ($1, $2, $3, $4, $5, $6, $7, $8)
    `, [
      persons[i * 2].person_id,
      persons[i * 2 + 1].person_id,
      overallScore.toFixed(2),
      (Math.random() * 30 + 70).toFixed(2),
      (Math.random() * 30 + 70).toFixed(2),
      (Math.random() * 30 + 70).toFixed(2),
      (Math.random() * 30 + 70).toFixed(2),
      overallScore > 85 ? 'pending' : 'not_match'
    ]);

    if ((i + 1) % 10 === 0) {
      process.stdout.write(`   ${i + 1}/${count} duplicate reviews created...\r`);
    }
  }

  console.log(`   ✅ ${count} duplicate reviews created`);
}

async function seedDatabase() {
  try {
    console.log('🔌 Connecting to Supabase...');
    await client.connect();
    console.log('✅ Connected successfully!');

    const persons = await seedPersons(50);
    await seedBiometrics(persons, 50);
    await seedBirthRecords(persons, 50);
    await seedDeathRecords(30); // Fewer deaths
    await seedMarriageRecords(25); // Fewer marriages
    await seedEnrollments(persons, 50);
    await seedCardIssuances(persons, 50);
    await seedAuditLogs(100); // More audit logs
    await seedDuplicateReviews(persons, 15);

    console.log('\n📊 Summary:');
    const counts = await client.query(`
      SELECT
        (SELECT COUNT(*) FROM person) as persons,
        (SELECT COUNT(*) FROM biometric) as biometrics,
        (SELECT COUNT(*) FROM birth_record) as births,
        (SELECT COUNT(*) FROM death_record) as deaths,
        (SELECT COUNT(*) FROM marriage_record) as marriages,
        (SELECT COUNT(*) FROM enrollment_attempt) as enrollments,
        (SELECT COUNT(*) FROM card_issuance) as cards,
        (SELECT COUNT(*) FROM audit_log) as audits,
        (SELECT COUNT(*) FROM duplicate_review) as duplicates
    `);

    console.log(counts.rows[0]);

  } catch (error) {
    console.error('❌ Error:', error.message);
    throw error;
  } finally {
    await client.end();
  }
}

seedDatabase()
  .then(() => {
    console.log('\n🎉 Database seeding complete!');
    console.log('✅ Your Supabase database is now populated with sample PNG NID data');
  })
  .catch(() => process.exit(1));
