import test from 'node:test';
import assert from 'node:assert/strict';
import { pool } from '../src/config/database.js';
import {
  createStudent,
  deleteStudent,
  getStudentById,
  updateStudent,
} from '../src/services/studentService.js';

test('student service performs create, read, update, and delete SQL operations', async () => {
  const originalQuery = pool.query;
  const calls = [];
  const record = {
    id: 42,
    student_name: 'Test Student',
    email: 'test@example.com',
    phone: '+91 9876543210',
    department: 'Computer Science',
    year: 2,
    register_number: 'TEST-42',
    status: 'active',
    created_at: new Date(),
    updated_at: new Date(),
  };

  pool.query = async (sql, values) => {
    calls.push({ sql, values });
    if (sql.includes('INSERT INTO students')) return { rows: [record] };
    if (sql.includes('SELECT') && sql.includes('WHERE id = $1')) return { rows: [record] };
    if (sql.includes('UPDATE students')) return { rows: [{ ...record, status: 'inactive' }] };
    if (sql.includes('DELETE FROM students')) return { rows: [{ id: 42 }] };
    throw new Error(`Unexpected SQL: ${sql}`);
  };

  try {
    assert.equal((await createStudent(record)).id, 42);
    assert.equal((await getStudentById(42)).email, record.email);
    assert.equal((await updateStudent(42, { ...record, status: 'inactive' })).status, 'inactive');
    assert.equal((await deleteStudent(42)).id, 42);

    assert.equal(calls.length, 4);
    assert.match(calls[0].sql, /INSERT INTO students/);
    assert.match(calls[1].sql, /WHERE id = \$1/);
    assert.match(calls[2].sql, /UPDATE students/);
    assert.match(calls[3].sql, /DELETE FROM students/);
    assert.deepEqual(calls[0].values, [
      record.student_name,
      record.email,
      record.phone,
      record.department,
      record.year,
      record.register_number,
      record.status,
    ]);
  } finally {
    pool.query = originalQuery;
  }
});
