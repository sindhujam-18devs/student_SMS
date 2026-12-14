import { useEffect, useState } from 'react';
import { Save } from 'lucide-react';

const departments = [
  'Computer Science',
  'Information Technology',
  'Electronics',
  'Mechanical',
  'Civil',
  'Electrical',
  'Business Administration',
];

const initialState = {
  student_name: '',
  email: '',
  phone: '',
  department: '',
  year: '',
  register_number: '',
  status: 'active',
};

function validate(values) {
  const errors = {};
  if (values.student_name.trim().length < 2) errors.student_name = 'Enter the full student name';
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email)) errors.email = 'Enter a valid email';
  if (!/^[+]?[\d\s-]{7,20}$/.test(values.phone)) errors.phone = 'Enter a valid phone number';
  if (!values.department) errors.department = 'Select a department';
  if (!Number.isInteger(Number(values.year)) || Number(values.year) < 1 || Number(values.year) > 4) {
    errors.year = 'Select year 1 to 4';
  }
  if (!values.register_number.trim()) errors.register_number = 'Enter a register number';
  return errors;
}

export default function StudentForm({ initialValues, onSubmit, submitLabel = 'Save Student', busy }) {
  const [values, setValues] = useState(initialState);
  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (initialValues) setValues({ ...initialState, ...initialValues });
  }, [initialValues]);

  function handleChange(event) {
    const { name, value } = event.target;
    setValues((current) => ({ ...current, [name]: value }));
    setErrors((current) => ({ ...current, [name]: undefined }));
  }

  async function handleSubmit(event) {
    event.preventDefault();
    const nextErrors = validate(values);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length) return;

    await onSubmit({
      ...values,
      year: Number(values.year),
      student_name: values.student_name.trim(),
      email: values.email.trim().toLowerCase(),
      phone: values.phone.trim(),
      register_number: values.register_number.trim(),
    });
  }

  return (
    <form className="student-form" onSubmit={handleSubmit} noValidate>
      <div className="form-grid">
        <Field label="Student Name" error={errors.student_name}>
          <input name="student_name" value={values.student_name} onChange={handleChange} placeholder="Full name" />
        </Field>
        <Field label="Email Address" error={errors.email}>
          <input name="email" type="email" value={values.email} onChange={handleChange} placeholder="student@example.com" />
        </Field>
        <Field label="Phone Number" error={errors.phone}>
          <input name="phone" value={values.phone} onChange={handleChange} placeholder="+91 9876543210" />
        </Field>
        <Field label="Register Number" error={errors.register_number}>
          <input name="register_number" value={values.register_number} onChange={handleChange} placeholder="REG-2026-001" />
        </Field>
        <Field label="Department" error={errors.department}>
          <select name="department" value={values.department} onChange={handleChange}>
            <option value="">Select department</option>
            {departments.map((department) => <option key={department}>{department}</option>)}
          </select>
        </Field>
        <Field label="Year" error={errors.year}>
          <select name="year" value={values.year} onChange={handleChange}>
            <option value="">Select year</option>
            {[1, 2, 3, 4].map((year) => <option key={year} value={year}>Year {year}</option>)}
          </select>
        </Field>
        <Field label="Status">
          <select name="status" value={values.status} onChange={handleChange}>
            <option value="active">Active</option>
            <option value="inactive">Inactive</option>
          </select>
        </Field>
      </div>
      <button className="button primary" type="submit" disabled={busy}>
        <Save size={18} /> {busy ? 'Saving...' : submitLabel}
      </button>
    </form>
  );
}

function Field({ label, error, children }) {
  return (
    <label className="field">
      <span>{label}</span>
      {children}
      {error && <small className="field-error">{error}</small>}
    </label>
  );
}
