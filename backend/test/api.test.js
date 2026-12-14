import { after, before, test } from 'node:test';
import assert from 'node:assert/strict';
import request from 'supertest';
import 'dotenv/config';
import { createApp } from '../src/app.js';
import { pool } from '../src/config/database.js';

let token;
let studentId;
const suffix = Date.now();
const student = {
  student_name: 'Integration Test Student',
  email: `integration-${suffix}@example.com`,
  phone: '+91 9876543210',
  department: 'Computer Science',
  year: 2,
  register_number: `TEST-${suffix}`,
  status: 'active',
};

before(async () => {
  await pool.query('SELECT 1');
  const login = await request(createApp())
    .post('/api/auth/login')
    .send({ email: 'admin@studentms.local', password: 'admin123' });
  assert.equal(login.status, 200);
  token = login.body.data.token;
});

after(async () => {
  if (studentId) {
    await pool.query('DELETE FROM students WHERE id = $1', [studentId]);
  }
  await pool.end();
});

test('creates, reads, updates, and deletes a student', async () => {
  const app = createApp();
  const auth = { Authorization: `Bearer ${token}` };

  const created = await request(app).post('/api/students').set(auth).send(student);
  assert.equal(created.status, 201);
  studentId = created.body.data.id;

  const read = await request(app).get(`/api/students/${studentId}`).set(auth);
  assert.equal(read.status, 200);
  assert.equal(read.body.data.email, student.email);

  const updated = await request(app)
    .put(`/api/students/${studentId}`)
    .set(auth)
    .send({ ...student, student_name: 'Updated Integration Student', status: 'inactive' });
  assert.equal(updated.status, 200);
  assert.equal(updated.body.data.student_name, 'Updated Integration Student');

  const removed = await request(app).delete(`/api/students/${studentId}`).set(auth);
  assert.equal(removed.status, 200);
  studentId = null;

  const missing = await request(app).get(`/api/students/${studentId}`).set(auth);
  assert.equal(missing.status, 404);
});
