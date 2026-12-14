import { pool } from '../config/database.js';

const studentColumns = `
  id, student_name, email, phone, department, year,
  register_number, status, created_at, updated_at
`;

export async function listStudents({ search = '', department = '', status = '', year = '' }) {
  const clauses = [];
  const values = [];

  if (search) {
    values.push(`%${search}%`);
    clauses.push(`(
      student_name ILIKE $${values.length}
      OR email ILIKE $${values.length}
      OR register_number ILIKE $${values.length}
    )`);
  }

  if (department) {
    values.push(department);
    clauses.push(`department = $${values.length}`);
  }

  if (status) {
    values.push(status);
    clauses.push(`status = $${values.length}`);
  }

  if (year) {
    values.push(Number(year));
    clauses.push(`year = $${values.length}`);
  }

  const where = clauses.length ? `WHERE ${clauses.join(' AND ')}` : '';
  const result = await pool.query(
    `SELECT ${studentColumns} FROM students ${where} ORDER BY created_at DESC`,
    values,
  );
  return result.rows;
}

export async function getStudentById(id) {
  const result = await pool.query(
    `SELECT ${studentColumns} FROM students WHERE id = $1`,
    [id],
  );
  return result.rows[0] || null;
}

export async function createStudent(student) {
  const result = await pool.query(
    `INSERT INTO students
      (student_name, email, phone, department, year, register_number, status)
     VALUES ($1, $2, $3, $4, $5, $6, $7)
     RETURNING ${studentColumns}`,
    [
      student.student_name,
      student.email,
      student.phone,
      student.department,
      student.year,
      student.register_number,
      student.status,
    ],
  );
  return result.rows[0];
}

export async function updateStudent(id, student) {
  const result = await pool.query(
    `UPDATE students SET
      student_name = $1,
      email = $2,
      phone = $3,
      department = $4,
      year = $5,
      register_number = $6,
      status = $7
     WHERE id = $8
     RETURNING ${studentColumns}`,
    [
      student.student_name,
      student.email,
      student.phone,
      student.department,
      student.year,
      student.register_number,
      student.status,
      id,
    ],
  );
  return result.rows[0] || null;
}

export async function deleteStudent(id) {
  const result = await pool.query(
    `DELETE FROM students WHERE id = $1 RETURNING id`,
    [id],
  );
  return result.rows[0] || null;
}

export async function getDashboardStats() {
  const [totals, departments, recent] = await Promise.all([
    pool.query(`
      SELECT
        COUNT(*)::INTEGER AS total_students,
        COUNT(*) FILTER (WHERE status = 'active')::INTEGER AS active_students,
        COUNT(*) FILTER (WHERE status = 'inactive')::INTEGER AS inactive_students
      FROM students
    `),
    pool.query(`
      SELECT department, COUNT(*)::INTEGER AS count
      FROM students
      GROUP BY department
      ORDER BY count DESC, department ASC
    `),
    pool.query(`
      SELECT ${studentColumns}
      FROM students
      ORDER BY created_at DESC
      LIMIT 5
    `),
  ]);

  return {
    ...totals.rows[0],
    department_counts: departments.rows,
    recent_students: recent.rows,
  };
}
