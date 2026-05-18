/**
 * npm run db:init
 * Applies schema.sql then seeds the first admin account from .env
 */
require('dotenv').config();
const fs      = require('fs');
const path    = require('path');
const bcrypt  = require('bcryptjs');
const pool    = require('./pool');

async function init() {
  const client = await pool.connect();
  try {
    console.log('📦  Applying schema…');
    const sql = fs.readFileSync(path.join(__dirname, 'schema.sql'), 'utf8');
    await client.query(sql);
    console.log('✅  Schema applied.');

    // Seed admin from env
    const { ADMIN_EMAIL, ADMIN_PASSWORD, ADMIN_NAME } = process.env;
    if (!ADMIN_EMAIL || !ADMIN_PASSWORD) {
      console.warn('⚠   ADMIN_EMAIL / ADMIN_PASSWORD not set in .env — skipping admin seed.');
      return;
    }

    const exists = await client.query(
      'SELECT id FROM users WHERE email = $1', [ADMIN_EMAIL]
    );
    if (exists.rows.length) {
      console.log('ℹ   Admin already exists — skipping seed.');
      return;
    }

    const hash = await bcrypt.hash(ADMIN_PASSWORD, 12);
    await client.query(
      `INSERT INTO users (employee_id, full_name, email, password_hash, role)
       VALUES ($1, $2, $3, $4, 'admin')`,
      ['ADMIN-001', ADMIN_NAME || 'Administrator', ADMIN_EMAIL, hash]
    );
    console.log(`✅  Admin created: ${ADMIN_EMAIL}`);
  } finally {
    client.release();
    await pool.end();
  }
}

init().catch(err => {
  console.error('❌  Init failed:', err.message);
  process.exit(1);
});
