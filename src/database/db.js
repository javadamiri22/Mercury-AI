const { Pool } = require("pg");

const pool = new Pool({
  host: process.env.DB_HOST,
  port: process.env.DB_PORT,
  database: process.env.DB_NAME,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
});

async function testConnection() {
  try {
    const client = await pool.connect();

    console.log("================================");
    console.log("✅ PostgreSQL Connected");
    console.log("================================");

    client.release();
  } catch (error) {
    console.error("❌ PostgreSQL Connection Failed");
    console.error(error.message);
  }
}

async function query(text, params = []) {
  return pool.query(text, params);
}

module.exports = {
  pool,
  query,
  testConnection,
};