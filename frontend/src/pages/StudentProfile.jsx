import { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { ArrowLeft, Mail, Pencil, Phone, Trash2 } from 'lucide-react';
import Layout from '../components/Layout';
import { api } from '../api';

export default function StudentProfile() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [student, setStudent] = useState(null);
  const [error, setError] = useState('');

  useEffect(() => {
    api.getStudent(id).then(setStudent).catch((requestError) => setError(requestError.message));
  }, [id]);

  async function handleDelete() {
    if (!window.confirm(`Delete ${student.student_name}?`)) return;
    try {
      await api.deleteStudent(id);
      navigate('/students');
    } catch (requestError) {
      setError(requestError.message);
    }
  }

  return (
    <Layout>
      <Link className="back-link" to="/students"><ArrowLeft /> Back to students</Link>
      {error && <div className="alert error">{error}</div>}
      {!student && !error ? <div className="loading">Loading profile...</div> : student && (
        <div className="profile-layout">
          <article className="card profile-card">
            <div className="profile-avatar">{student.student_name.charAt(0)}</div>
            <h1>{student.student_name}</h1>
            <span className={`badge ${student.status}`}>{student.status}</span>
            <p>{student.department} · Year {student.year}</p>
            <div className="profile-actions">
              <Link className="button primary" to={`/students/${id}/edit`}><Pencil /> Edit</Link>
              <button className="button danger" onClick={handleDelete}><Trash2 /> Delete</button>
            </div>
          </article>
          <article className="card details-card">
            <h2>Student Information</h2>
            <dl>
              <div><dt>Register Number</dt><dd>{student.register_number}</dd></div>
              <div><dt>Email Address</dt><dd><Mail /> {student.email}</dd></div>
              <div><dt>Phone Number</dt><dd><Phone /> {student.phone}</dd></div>
              <div><dt>Department</dt><dd>{student.department}</dd></div>
              <div><dt>Academic Year</dt><dd>Year {student.year}</dd></div>
              <div><dt>Added On</dt><dd>{new Date(student.created_at).toLocaleDateString()}</dd></div>
            </dl>
          </article>
        </div>
      )}
    </Layout>
  );
}
