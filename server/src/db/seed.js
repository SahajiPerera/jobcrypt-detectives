import 'dotenv/config';
import bcrypt from 'bcryptjs';
import pool from '../config/db.js';

const DEMO_EMAIL = 'demo@jobcrypt.dev';
const DEMO_PASSWORD = 'password123';

const cases = [
  ['Infosys', 'Systems Engineer', '3.6 LPA', 'Chennai', 'new_case', 0],
  ['TCS', 'Digital Analyst', '7 LPA', 'Bangalore', 'investigating', 40],
  ['Wipro', 'Project Engineer', '3.5 LPA', 'Hyderabad', 'evidence_submitted', 60],
  ['Zoho', 'Software Developer', '8 LPA', 'Chennai', 'under_review', 70],
  ['Accenture', 'Associate Engineer', '4.5 LPA', 'Pune', 'assessment', 55],
  ['Cognizant', 'Programmer Analyst', '4 LPA', 'Chennai', 'interrogation', 80],
  ['Capgemini', 'Analyst', '4.25 LPA', 'Mumbai', 'case_solved', 100],
  ['Company A', 'Junior Data Analyst', '6 LPA', 'Remote', 'buried', 50],
  ['Company B', 'Data Analyst Intern', '30k/month', 'Colombo', 'cold_case', 30],
  ['Company C', 'Backend Intern', '25k/month', 'Remote', 'withdrawn', 20],
];

const clues = [
  ['aptitude', 'Practice 20 quantitative questions'],
  ['dsa', 'Arrays and strings problems'],
  ['technical', 'Revise DBMS normalization'],
  ['hr', 'Prepare "tell me about yourself"'],
  ['resume', 'Tailor resume for this role'],
];

const run = async () => {
  const client = await pool.connect();
  try {
    await client.query('BEGIN');

    // Remove old demo data (cascades to all child tables)
    await client.query('DELETE FROM users WHERE email = $1', [DEMO_EMAIL]);

    const hash = await bcrypt.hash(DEMO_PASSWORD, 10);
    const { rows: [user] } = await client.query(
      'INSERT INTO users (name, email, password_hash) VALUES ($1, $2, $3) RETURNING id',
      ['Demo Detective', DEMO_EMAIL, hash]
    );

    for (const [company, role, pkg, location, status, readiness] of cases) {
      const { rows: [c] } = await client.query(
        `INSERT INTO cases
          (user_id, company_name, role, package, location, status, readiness, rounds, drive_date, buried_reason)
         VALUES ($1,$2,$3,$4,$5,$6,$7,$8, CURRENT_DATE + ($9 || ' days')::interval, $10)
         RETURNING id`,
        [
          user.id, company, role, pkg, location, status, readiness,
          ['Aptitude', 'Technical', 'HR'],
          String(Math.floor(Math.random() * 20) + 1),
          status === 'buried' ? 'Died in round 2 (aptitude)' : null,
        ]
      );

      await client.query(
        'INSERT INTO case_status_history (user_id, case_id, from_status, to_status) VALUES ($1,$2,NULL,$3)',
        [user.id, c.id, 'new_case']
      );
      if (status !== 'new_case') {
        await client.query(
          'INSERT INTO case_status_history (user_id, case_id, from_status, to_status) VALUES ($1,$2,$3,$4)',
          [user.id, c.id, 'new_case', status]
        );
      }

      // Clue items for cases that are in prep or later
      if (['investigating', 'evidence_submitted', 'assessment', 'interrogation'].includes(status)) {
        for (let i = 0; i < clues.length; i++) {
          const done = i < Math.round(readiness / 25);
          await client.query(
            'INSERT INTO clue_items (user_id, case_id, category, title, done, done_at) VALUES ($1,$2,$3,$4,$5,$6)',
            [user.id, c.id, clues[i][0], clues[i][1], done, done ? new Date() : null]
          );
        }
      }
    }

    await client.query('COMMIT');
    console.log(`Seeded. Login: ${DEMO_EMAIL} / ${DEMO_PASSWORD}`);
  } catch (err) {
    await client.query('ROLLBACK');
    console.error(err);
    process.exitCode = 1;
  } finally {
    client.release();
    await pool.end();
  }
};

run();