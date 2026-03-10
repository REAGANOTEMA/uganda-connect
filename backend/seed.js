import pool from './config/db.js';
import bcrypt from 'bcrypt';

// simple seed script to create some government users (MPs + officials)
async function seed() {
  try {
    const defaultPassword = await bcrypt.hash('Welcome@123', 10);

    const mpSeeds = [
      { name: 'Muhammad Nsereko', email: 'nsereko@uganda.gov.ug', constituency: 'Kampala Central', district: 'Kampala', region: 'Central', party: 'Independent' },
      { name: 'Doreen Nyanjura', email: 'nyanjura@uganda.gov.ug', constituency: 'Kampala Woman', district: 'Kampala', region: 'Central', party: 'NUP' },
      { name: 'John Doe', email: 'johndoe@uganda.gov.ug', constituency: 'Kampala Central', district: 'Kampala', region: 'Central', party: 'Independent' },
    ];

    for (const mp of mpSeeds) {
      const { rows } = await pool.query(
        `INSERT INTO users (full_name, email, password, role) VALUES ($1,$2,$3,'MP') RETURNING id`,
        [mp.name, mp.email, defaultPassword]
      );
      const userId = rows[0].id;
      await pool.query(
        `INSERT INTO mp_profiles (user_id, full_name, constituency, district, region, political_party, verified) VALUES ($1,$2,$3,$4,$5,$6,true)`,
        [userId, mp.name, mp.constituency, mp.district, mp.region, mp.party]
      );
      console.log('Seeded MP:', mp.name);
    }

    const officialSeeds = [
      { name: 'Yoweri Kaguta Museveni', email: 'president@statehouse.go.ug', role: 'President' },
      { name: 'Jessica Alupo', email: 'vicepresident@statehouse.go.ug', role: 'Vice President' },
      { name: 'Robinah Nabbanja', email: 'pm@opm.go.ug', role: 'Prime Minister' },
      { name: 'Annet Among', email: 'speaker@parliament.go.ug', role: 'Speaker' },
    ];

    for (const off of officialSeeds) {
      await pool.query(
        `INSERT INTO users (full_name, email, password, role) VALUES ($1,$2,$3,$4) ON CONFLICT (email) DO NOTHING`,
        [off.name, off.email, defaultPassword, off.role]
      );
      console.log('Seeded official:', off.name);
    }

    console.log('Seeding complete');
  } catch (err) {
    console.error('Seed error', err);
  } finally {
    pool.end();
  }
}

seed();
