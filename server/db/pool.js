const { Pool } = require('pg');
require('dotenv').config();

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
  ssl: { rejectUnauthorized: false },   // required by Neon (and most hosted Postgres) in all environments
  max: 10,
  idleTimeoutMillis: 30_000,
  connectionTimeoutMillis: 15_000,   // bumped to handle Neon cold-start wakeups
});

pool.on('error', (err) => {
  console.error('Unexpected pg pool error:', err.message);
});

module.exports = pool;
