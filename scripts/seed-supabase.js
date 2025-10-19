const { createClient } = require('@supabase/supabase-js');
require('dotenv').config({ path: '.env.local' });

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL,
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY
);

// PNG-specific data
const provinces = ['Central', 'Chimbu', 'Eastern Highlands', 'East New Britain', 'East Sepik', 'Enga', 'Gulf', 'Madang', 'Manus', 'Milne Bay', 'Morobe', 'New Ireland', 'Oro', 'Southern Highlands', 'Western', 'Western Highlands', 'West New Britain', 'West Sepik', 'National Capital District', 'Hela', 'Jiwaka'];

const givenNames = ['John', 'Mary', 'Peter', 'Grace', 'James', 'Elizabeth', 'Michael', 'Sarah', 'David', 'Ruth', 'Paul', 'Margaret', 'Steven', 'Rebecca', 'Daniel', 'Joyce', 'Joseph', 'Anna', 'Simon', 'Thomas', 'Esther', 'Andrew', 'Naomi', 'Philip', 'Hannah', 'Luke', 'Miriam', 'Mark', 'Judith', 'Matthew', 'Rachel', 'Samuel', 'Martha', 'Timothy', 'Deborah', 'Benjamin', 'Joshua'];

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
    const given = randomItem(givenNames);
    const family = randomItem(familyNames);

    const person = {
      nids_number: hasNID ? `PNG${(1000000 + i).toString().padStart(7, '0')}` : null,
      given_names: given,
      family_name: family,
      date_of_birth: randomDate(new Date(1950, 0, 1), new Date(2015, 0, 1)),
      place_of_birth_province: province,
      place_of_birth_district: district,
      place_of_birth_llg: `${district} LLG ${(i % 3 + 1)}`,
      place_of_birth_ward: `Ward ${(i % 15 + 1)}`,
      place_of_birth_village: randomItem(villages),
      gender: Math.random() > 0.5 ? 'M' : 'F',
      mobile_no: `+675 ${Math.floor(Math.random() * 90000000 + 70000000)}`,
      email: Math.random() > 0.7 ? `${given.toLowerCase()}.${family.toLowerCase()}@gmail.com` : null,
      marital_status: randomItem(['single', 'married', 'divorced', 'widowed']),
      nationality: 'Papua New Guinea',
      tribe: randomItem(tribes),
      clan: `${randomItem(familyNames)} Clan`,
      registration_source: randomItem(['birth', 'nid-intent', 'marriage']),
      registration_date: randomDate(new Date(2020, 0, 1), new Date()),
      created_by: `enumerator-${(i % 10 + 1).toString().padStart(3, '0')}`
    };

    const { data, error } = await supabase
      .from('person')
      .insert([person])
      .select();

    if (error) {
      console.error(`Error inserting person ${i}:`, error.message);
    } else if (data && data[0]) {
      persons.push(data[0]);
    }

    if ((i + 1) % 10 === 0) {
      process.stdout.write(`   ${i + 1}/${count} persons created...\r`);
    }
  }

  console.log(`\n   ✅ ${persons.length} persons created successfully`);
  return persons;
}

async function seedBiometrics(persons, perPerson = 3) {
  console.log(`\n🔐 Seeding biometrics (${perPerson} per person)...`);
  let total = 0;

  for (const person of persons) {
    const biometrics = [
      {
        person_id: person.person_id,
        type: 'fingerprint',
        capture_device_id: `device-${Math.floor(Math.random() * 5 + 1).toString().padStart(3, '0')}`,
        capture_device_model: randomItem(['MARC10', 'MELO31']),
        template_format: 'ISO19794-2',
        quality_score: Math.floor(Math.random() * 30 + 70),
        capture_time: new Date().toISOString(),
        finger_position: randomItem(['L_THUMB', 'R_THUMB', 'L_INDEX', 'R_INDEX'])
      },
      {
        person_id: person.person_id,
        type: 'iris',
        capture_device_id: `device-${Math.floor(Math.random() * 5 + 1).toString().padStart(3, '0')}`,
        capture_device_model: 'MIS100V2',
        template_format: 'ISO19794-6',
        quality_score: Math.floor(Math.random() * 30 + 70),
        capture_time: new Date().toISOString(),
        eye_position: randomItem(['LEFT', 'RIGHT'])
      },
      {
        person_id: person.person_id,
        type: 'face',
        capture_device_id: `device-${Math.floor(Math.random() * 5 + 1).toString().padStart(3, '0')}`,
        capture_device_model: randomItem(['MOXA73', 'MOXA76']),
        quality_score: Math.floor(Math.random() * 30 + 70),
        capture_time: new Date().toISOString()
      }
    ];

    const { error } = await supabase
      .from('biometric')
      .insert(biometrics);

    if (!error) {
      total += biometrics.length;
    }

    if (total % 30 === 0) {
      process.stdout.write(`   ${total} biometrics created...\r`);
    }
  }

  console.log(`\n   ✅ ${total} biometrics created`);
}

async function seedBirthRecords(persons, count) {
  console.log(`\n👶 Seeding ${count} birth records...`);
  const records = [];

  for (let i = 0; i < count && i < persons.length; i++) {
    const person = persons[i];
    records.push({
      certificate_no: `BR-${new Date().getFullYear()}-${(i + 1).toString().padStart(6, '0')}`,
      person_id: person.person_id,
      date_of_birth: person.date_of_birth,
      place_of_birth_village: randomItem(villages),
      registered_as: 'natural',
      mother_name: `${randomItem(givenNames)} ${randomItem(familyNames)}`,
      father_name: `${randomItem(givenNames)} ${randomItem(familyNames)}`,
      registrar_name: `Registrar ${randomItem(familyNames)}`,
      registrar_mobile: `+675 ${Math.floor(Math.random() * 90000000 + 70000000)}`
    });
  }

  const { data, error } = await supabase
    .from('birth_record')
    .insert(records)
    .select();

  if (error) {
    console.error('Error:', error.message);
  } else {
    console.log(`   ✅ ${data.length} birth records created`);
  }
}

async function seedEnrollments(persons, count) {
  console.log(`\n📝 Seeding ${count} enrollment attempts...`);
  const enrollments = [];

  for (let i = 0; i < count; i++) {
    const person = i < persons.length ? persons[i] : null;
    const status = randomItem(['pending', 'validated', 'approved', 'rejected', 'duplicate_suspect']);

    enrollments.push({
      device_id: `device-${Math.floor(Math.random() * 5 + 1).toString().padStart(3, '0')}`,
      enumerator_id: `enum-${(i % 20 + 1).toString().padStart(3, '0')}`,
      person_id: person ? person.person_id : null,
      payload_hash: Math.random().toString(36).substring(2, 15),
      status: status,
      sync_time: Math.random() > 0.3 ? new Date().toISOString() : null,
      form_data: {
        given_names: person ? person.given_names : randomItem(givenNames),
        family_name: person ? person.family_name : randomItem(familyNames),
        dob: randomDate(new Date(1960, 0, 1), new Date(2015, 0, 1))
      }
    });
  }

  const { data, error } = await supabase
    .from('enrollment_attempt')
    .insert(enrollments)
    .select();

  if (error) {
    console.error('Error:', error.message);
  } else {
    console.log(`   ✅ ${data.length} enrollments created`);
  }
}

async function seedCardIssuances(persons, count) {
  console.log(`\n🎴 Seeding ${count} card issuances...`);
  const cards = [];

  for (let i = 0; i < count && i < persons.length; i++) {
    const person = persons[i];
    if (!person.nids_number) continue;

    const printStatus = randomItem(['pending', 'queued', 'printed', 'printed', 'printed']);

    cards.push({
      person_id: person.person_id,
      nids_number: person.nids_number,
      issue_date: randomDate(new Date(2023, 0, 1), new Date()),
      expiry_date: randomDate(new Date(2033, 0, 1), new Date(2043, 0, 1)),
      qr_code_data: `${person.nids_number}|${person.given_names}|${person.family_name}`,
      print_status: printStatus,
      printed_at: printStatus === 'printed' ? new Date().toISOString() : null,
      printed_by: printStatus === 'printed' ? `operator-${(i % 5 + 1)}` : null
    });
  }

  const { data, error } = await supabase
    .from('card_issuance')
    .insert(cards)
    .select();

  if (error) {
    console.error('Error:', error.message);
  } else {
    console.log(`   ✅ ${data.length} card issuances created`);
  }
}

async function seedAuditLogs(count) {
  console.log(`\n📋 Seeding ${count} audit logs...`);
  const logs = [];

  const actions = ['created', 'updated', 'deleted', 'approved', 'rejected', 'merged', 'viewed'];
  const tables = ['person', 'enrollment_attempt', 'biometric', 'card_issuance'];

  for (let i = 0; i < count; i++) {
    logs.push({
      actor_id: `user-${(i % 30 + 1).toString().padStart(3, '0')}`,
      actor_name: `${randomItem(givenNames)} ${randomItem(familyNames)}`,
      action: randomItem(actions),
      target_table: randomItem(tables),
      target_id: `target-${i.toString().padStart(6, '0')}`,
      ip_address: `192.168.${Math.floor(Math.random() * 255)}.${Math.floor(Math.random() * 255)}`
    });
  }

  const { data, error} = await supabase
    .from('audit_log')
    .insert(logs)
    .select();

  if (error) {
    console.error('Error:', error.message);
  } else {
    console.log(`   ✅ ${data.length} audit logs created`);
  }
}

async function main() {
  console.log('🚀 Starting PNG NID Database Seeding...\n');
  console.log(`📡 Supabase URL: ${process.env.NEXT_PUBLIC_SUPABASE_URL}\n`);

  try {
    const persons = await seedPersons(50);
    await seedBiometrics(persons, 3);
    await seedBirthRecords(persons, 50);
    await seedEnrollments(persons, 50);
    await seedCardIssuances(persons, 50);
    await seedAuditLogs(100);

    console.log('\n✅ Database seeding complete!');
    console.log('🎉 Your Supabase database is now populated with PNG NID sample data\n');

  } catch (error) {
    console.error('\n❌ Seeding failed:', error.message);
    process.exit(1);
  }
}

main();
