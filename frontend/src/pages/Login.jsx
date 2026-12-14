import { useState } from 'react';
import { Navigate, useNavigate } from 'react-router-dom';
import { GraduationCap, LockKeyhole, Mail } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

export default function Login() {
  const { user, login } = useAuth();
  const navigate = useNavigate();
  const [email, setEmail] = useState('admin@studentms.local');
  const [password, setPassword] = useState('admin123');
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);

  if (user) return <Navigate to="/" replace />;

  async function handleSubmit(event) {
    event.preventDefault();
    setError('');
    setBusy(true);
    try {
      await login(email, password);
      navigate('/');
    } catch (loginError) {
      setError(loginError.message);
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="login-page">
      <section className="login-showcase">
        <GraduationCap size={52} />
        <h1>Student Management System</h1>
        <p>Manage student records, departments, and academic progress from one professional workspace.</p>
      </section>
      <section className="login-panel">
        <form className="login-form" onSubmit={handleSubmit}>
          <div>
            <h2>Welcome back</h2>
            <p>Sign in to access your dashboard.</p>
          </div>
          {error && <div className="alert error">{error}</div>}
          <label className="field">
            <span>Email Address</span>
            <div className="input-icon"><Mail /><input type="email" value={email} onChange={(e) => setEmail(e.target.value)} required /></div>
          </label>
          <label className="field">
            <span>Password</span>
            <div className="input-icon"><LockKeyhole /><input type="password" value={password} onChange={(e) => setPassword(e.target.value)} required /></div>
          </label>
          <button className="button primary login-button" disabled={busy}>{busy ? 'Signing in...' : 'Sign In'}</button>
          <small className="login-hint">Demo: admin@studentms.local / admin123</small>
        </form>
      </section>
    </div>
  );
}
