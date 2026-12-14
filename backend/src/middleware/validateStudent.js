const departments = [
  'Computer Science',
  'Information Technology',
  'Electronics',
  'Mechanical',
  'Civil',
  'Electrical',
  'Business Administration',
];

function normalize(value) {
  return typeof value === 'string' ? value.trim() : value;
}

export function validateStudent(req, res, next) {
  const body = req.body || {};
  const errors = {};
  const studentName = normalize(body.student_name);
  const email = normalize(body.email)?.toLowerCase();
  const phone = normalize(body.phone);
  const department = normalize(body.department);
  const registerNumber = normalize(body.register_number);
  const year = Number(body.year);
  const status = normalize(body.status) || 'active';

  if (!studentName || studentName.length < 2 || studentName.length > 150) {
    errors.student_name = 'Student name must be between 2 and 150 characters';
  }

  if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    errors.email = 'A valid email address is required';
  }

  if (!phone || !/^[+]?[\d\s-]{7,20}$/.test(phone)) {
    errors.phone = 'Phone must contain 7 to 20 digits, spaces, + or -';
  }

  if (!departments.includes(department)) {
    errors.department = 'Choose a valid department';
  }

  if (!Number.isInteger(year) || year < 1 || year > 4) {
    errors.year = 'Year must be an integer from 1 to 4';
  }

  if (!registerNumber || registerNumber.length > 50) {
    errors.register_number = 'Register number is required and must be 50 characters or fewer';
  }

  if (!['active', 'inactive'].includes(status)) {
    errors.status = 'Status must be active or inactive';
  }

  if (Object.keys(errors).length) {
    return res.status(400).json({
      success: false,
      message: 'Validation failed',
      errors,
    });
  }

  req.validatedStudent = {
    student_name: studentName,
    email,
    phone,
    department,
    year,
    register_number: registerNumber,
    status,
  };
  return next();
}
