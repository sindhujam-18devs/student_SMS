import * as students from '../services/studentService.js';

function apiError(error, res) {
  if (error.code === '23505') {
    const field = error.constraint?.includes('email') ? 'email' : 'register number';
    return res.status(409).json({
      success: false,
      message: `A student with this ${field} already exists`,
    });
  }

  console.error(error);
  return res.status(500).json({
    success: false,
    message: 'Unable to process the student request',
  });
}

export async function getStudents(req, res) {
  try {
    const rows = await students.listStudents(req.query);
    return res.json({ success: true, data: rows });
  } catch (error) {
    return apiError(error, res);
  }
}

export async function getStudent(req, res) {
  try {
    const row = await students.getStudentById(req.params.id);
    if (!row) {
      return res.status(404).json({ success: false, message: 'Student not found' });
    }
    return res.json({ success: true, data: row });
  } catch (error) {
    return apiError(error, res);
  }
}

export async function createStudent(req, res) {
  try {
    const row = await students.createStudent(req.validatedStudent);
    return res.status(201).json({ success: true, data: row });
  } catch (error) {
    return apiError(error, res);
  }
}

export async function updateStudent(req, res) {
  try {
    const row = await students.updateStudent(req.params.id, req.validatedStudent);
    if (!row) {
      return res.status(404).json({ success: false, message: 'Student not found' });
    }
    return res.json({ success: true, data: row });
  } catch (error) {
    return apiError(error, res);
  }
}

export async function deleteStudent(req, res) {
  try {
    const row = await students.deleteStudent(req.params.id);
    if (!row) {
      return res.status(404).json({ success: false, message: 'Student not found' });
    }
    return res.json({ success: true, message: 'Student deleted successfully' });
  } catch (error) {
    return apiError(error, res);
  }
}

export async function getDashboard(req, res) {
  try {
    const stats = await students.getDashboardStats();
    return res.json({ success: true, data: stats });
  } catch (error) {
    return apiError(error, res);
  }
}
