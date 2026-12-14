import { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import Layout from '../components/Layout';
import StudentForm from '../components/StudentForm';
import { api } from '../api';

export default function EditStudent() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [student, setStudent] = useState(null);
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    api.getStudent(id).then(setStudent).catch((requestError) => setError(requestError.message));
  }, [id]);

  async function handleSubmit(values) {
    setBusy(true);
    setError('');
    try {
      await api.updateStudent(id, values);
      navigate(`/students/${id}`);
    } catch (requestError) {
      setError(requestError.message);
    } finally {
      setBusy(false);
    }
  }

  return (
    <Layout>
      <Link className="back-link" to={`/students/${id}`}><ArrowLeft /> Back to profile</Link>
      <div className="page-heading"><div><p>Edit Record</p><h1>Edit Student Details</h1></div></div>
      {error && <div className="alert error">{error}</div>}
      {!student && !error ? <div className="loading">Loading student...</div> :
        <div className="card form-card"><StudentForm initialValues={student} onSubmit={handleSubmit} submitLabel="Update Student" busy={busy} /></div>}
    </Layout>
  );
}
