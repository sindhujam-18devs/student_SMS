import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { Eye, Pencil, Plus, Search, Trash2 } from 'lucide-react';
import Layout from '../components/Layout';
import { api } from '../api';

export default function StudentList() {
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [search, setSearch] = useState('');
  const [department, setDepartment] = useState('');
  const [status, setStatus] = useState('');

  async function load() {
    setLoading(true);
    setError('');
    try {
      setStudents(await api.getStudents());
    } catch (requestError) {
      setError(requestError.message);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => { load(); }, []);

  const departments = useMemo(() => [...new Set(students.map((student) => student.department))].sort(), [students]);
  const filtered = useMemo(() => students.filter((student) =>
    (!department || student.department === department) &&
    (!status || student.status === status) &&
    (!search || [student.student_name, student.email, student.register_number].some((value) =>
      value.toLowerCase().includes(search.toLowerCase()),
    )),
  ), [students, department, status, search]);

  async function handleDelete(student) {
    if (!window.confirm(`Delete ${student.student_name}? This cannot be undone.`)) return;
    try {
      await api.deleteStudent(student.id);
      setStudents((current) => current.filter((item) => item.id !== student.id));
    } catch (requestError) {
      setError(requestError.message);
    }
  }

  return (
    <Layout>
      <div className="page-heading">
        <div><p>Records</p><h1>Student List</h1></div>
        <Link className="button primary" to="/students/new"><Plus /> Add Student</Link>
      </div>
      {error && <div className="alert error">{error}</div>}
      <div className="card table-card">
        <div className="filters">
          <div className="search-box"><Search /><input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search name, email, register number..." /></div>
          <select value={department} onChange={(e) => setDepartment(e.target.value)}>
            <option value="">All departments</option>
            {departments.map((item) => <option key={item}>{item}</option>)}
          </select>
          <select value={status} onChange={(e) => setStatus(e.target.value)}>
            <option value="">All statuses</option>
            <option value="active">Active</option>
            <option value="inactive">Inactive</option>
          </select>
        </div>
        {loading ? <div className="loading">Loading students...</div> : (
          <div className="table-scroll">
            <table>
              <thead><tr><th>Student</th><th>Register No.</th><th>Department</th><th>Year</th><th>Status</th><th>Actions</th></tr></thead>
              <tbody>
                {filtered.map((student) => (
                  <tr key={student.id}>
                    <td><div className="student-cell"><span className="avatar">{student.student_name.charAt(0)}</span><div><strong>{student.student_name}</strong><small>{student.email}</small></div></div></td>
                    <td>{student.register_number}</td><td>{student.department}</td><td>Year {student.year}</td>
                    <td><span className={`badge ${student.status}`}>{student.status}</span></td>
                    <td><div className="actions">
                      <Link to={`/students/${student.id}`} title="View profile"><Eye /></Link>
                      <Link to={`/students/${student.id}/edit`} title="Edit"><Pencil /></Link>
                      <button onClick={() => handleDelete(student)} title="Delete"><Trash2 /></button>
                    </div></td>
                  </tr>
                ))}
              </tbody>
            </table>
            {!filtered.length && <div className="empty-state"><UsersIcon /><h3>No students found</h3><p>Try changing your search or filters.</p></div>}
          </div>
        )}
      </div>
    </Layout>
  );
}

function UsersIcon() {
  return <Search size={32} />;
}
