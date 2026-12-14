import 'dotenv/config';
import { createApp } from './app.js';
import { pool } from './config/database.js';

const app = createApp();
const port = Number(process.env.PORT) || 5000;

async function start() {
  try {
    await pool.query('SELECT 1');
    app.listen(port, () => {
      console.log(`Student Management API listening on port ${port}`);
    });
  } catch (error) {
    console.error('Failed to connect to PostgreSQL:', error.message);
    process.exit(1);
  }
}

start();
