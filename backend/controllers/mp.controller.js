import pool from '../config/db.js';

export const listMPProfiles = async (req, res) => {
  try {
    const result = await pool.query('SELECT * FROM mp_profiles ORDER BY full_name');
    res.json({ profiles: result.rows });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
};

export const getMPProfile = async (req, res) => {
  try {
    const { id } = req.params;
    const result = await pool.query('SELECT * FROM mp_profiles WHERE id = $1', [id]);
    const profile = result.rows[0];
    if (!profile) return res.status(404).json({ message: 'Profile not found' });
    res.json({ profile });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
};
