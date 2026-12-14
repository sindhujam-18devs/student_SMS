import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import Layout from '../components/Layout';
import StudentForm from '../components/StudentForm';
import { api } from '../api';

export default function StudentFormPage() {
  const navigate = useNavigate();
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);

  async function handleSubmit(values) {
    setError('');
    setBusy(true);
    try {
      const student = await api.createStudent(values);
      navigate(`/students/${student.id}`);
    } catch (requestError) {
      setError(requestError.message);
    } finally {
      setBusy(false);
    }
  }

  return (
    <Layout>
      <Link className="back-link" to="/students"><ArrowLeft /> Back to students</Link>
      <div className="page-heading"><div><p>Registration</p><h1>Add New Student</h1></div></div>
      {error && <div className="alert error">{error}</div>}
      <div className="card form-card"><StudentForm onSubmit={handleSubmit} busy={busy} /></div>
    </Layout>
  );
}
