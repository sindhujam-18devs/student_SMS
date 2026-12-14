import dotenv from 'dotenv';
import bcrypt from 'bcryptjs';
import { createInterface } from 'node:readline/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const currentDir = path.dirname(fileURLToPath(import.meta.url));

dotenv.config({ path: path.join(currentDir, '.env') });

const { pool } = await import('./src/config/database.js');

const rl = createInterface({
  input: process.stdin,
  output: process.stdout,
});

async function createAdmin() {
  try {
    const email = await rl.question('Admin email: ');
    const name = await rl.question('Admin name: ');
    const password = await rl.question('Create password: ');

    if (!email.trim() || !name.trim() || password.length < 8) {
      throw new Error('Invalid details or password too short');
    }

    const hash = await bcrypt.hash(password, 10);

    await pool.query(
      `INSERT INTO public.users
       (email, password_hash, full_name)
       VALUES ($1, $2, $3)`,
      [email.trim().toLowerCase(), hash, name.trim()]
    );

    console.log('Admin created successfully!');
  } catch (error) {
    console.error(error.message);
  } finally {
    rl.close();
    await pool.end();
  }
}

createAdmin();