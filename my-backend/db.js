require('dotenv').config(); // 讀取 .env，放進 process.env
const { Pool } = require('pg');

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
});

module.exports = pool;