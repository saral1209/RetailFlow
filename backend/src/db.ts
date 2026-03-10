const { Pool } = require('pg');

const pool = new Pool({
  user: 'postgress',
  host: 'localhost',
  database: 'retailflow',
  password: 'postgress123!',
  port: 5432,
});

// Test connection function
async function testDbConnection(): Promise<void> {
  try {
    const res = await pool.query('SELECT NOW()');
    console.log('PostgreSQL connected:', res.rows[0].now);
  } catch (err) {
    console.error('PostgreSQL connection error:', err);
    throw err;
  }
}

module.exports = {
  pool,
  testDbConnection
};

