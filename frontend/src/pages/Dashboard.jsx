import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Activity, Plus, TrendingUp, Users } from 'lucide-react';
import Layout from '../components/Layout';
import { api } from '../api';

export default function Dashboard() {
  const [stats, setStats] = useState(null);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.getDashboard()
      .then(setStats)
      .catch((requestError) => setError(requestError.message))
      .finally(() => setLoading(false));
  }, []);

  return (
    <Layout>
      <div className="page-heading">
        <div><p>Overview</p><h1>Dashboard</h1></div>
        <Link className="button primary" to="/students/new"><Plus /> Add Student</Link>
      </div>
      {error && <div className="alert error">{error}</div>}
      {loading ? <div className="loading">Loading dashboard...</div> : stats && (
        <>
          <section className="stat-grid">
            <StatCard icon={<Users />} label="Total Students" value={stats.total_students} tone="blue" />
            <StatCard icon={<Activity />} label="Active Students" value={stats.active_students} tone="green" />
            <StatCard icon={<TrendingUp />} label="Departments" value={stats.department_counts.length} tone="purple" />
          </section>
          <section className="dashboard-grid">
            <div className="card">
              <div className="card-heading"><div><p>Distribution</p><h2>Students by Department</h2></div></div>
              <div className="department-list">
                {stats.department_counts.length ? stats.department_counts.map((item) => (
                  <div key={item.department}>
                    <span>{item.department}</span><strong>{item.count}</strong>
                    <div className="progress"><i style={{ width: `${Math.max(6, (item.count / stats.total_students) * 100)}%` }} /></div>
                  </div>
                )) : <p className="empty-text">No department data yet.</p>}
              </div>
            </div>
            <div className="card">
              <div className="card-heading"><div><p>Latest records</p><h2>Recently Added</h2></div></div>
              <div className="recent-list">
                {stats.recent_students.length ? stats.recent_students.map((student) => (
                  <Link key={student.id} to={`/students/${student.id}`}>
                    <span className="avatar">{student.student_name.charAt(0)}</span>
                    <div><strong>{student.student_name}</strong><small>{student.department} · Year {student.year}</small></div>
                    <span className={`badge ${student.status}`}>{student.status}</span>
                  </Link>
                )) : <p className="empty-text">No students added yet.</p>}
              </div>
            </div>
          </section>
        </>
      )}
    </Layout>
  );
}

function StatCard({ icon, label, value, tone }) {
  return (
    <article className={`stat-card ${tone}`}>
      <div>{icon}</div><span>{label}</span><strong>{value}</strong>
    </article>
  );
}
