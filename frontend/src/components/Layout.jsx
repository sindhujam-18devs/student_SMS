import { useState } from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import {
  LayoutDashboard,
  LogOut,
  Menu,
  Plus,
  GraduationCap,
  Users,
  X,
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';

export default function Layout({ children }) {
  const [open, setOpen] = useState(false);
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  function handleLogout() {
    logout();
    navigate('/login');
  }

  return (
    <div className="app-shell">
      <aside className={`sidebar ${open ? 'sidebar-open' : ''}`}>
        <div className="brand">
          <GraduationCap size={28} />
          <span>Student<span>MS</span></span>
        </div>
        <button className="close-menu" onClick={() => setOpen(false)} aria-label="Close navigation">
          <X />
        </button>
        <nav>
          <NavLink to="/" end onClick={() => setOpen(false)}>
            <LayoutDashboard /> Dashboard
          </NavLink>
          <NavLink to="/students" onClick={() => setOpen(false)}>
            <Users /> Students
          </NavLink>
          <NavLink to="/students/new" onClick={() => setOpen(false)}>
            <Plus /> Add Student
          </NavLink>
        </nav>
        <div className="sidebar-footer">
          <div className="avatar">{user?.name?.charAt(0) || 'A'}</div>
          <div>
            <strong>{user?.name || 'Administrator'}</strong>
            <small>{user?.email}</small>
          </div>
          <button onClick={handleLogout} aria-label="Log out"><LogOut /></button>
        </div>
      </aside>
      {open && <button className="sidebar-overlay" onClick={() => setOpen(false)} aria-label="Close navigation" />}
      <main>
        <header className="topbar">
          <button className="menu-button" onClick={() => setOpen(true)} aria-label="Open navigation">
            <Menu />
          </button>
          <span>Student Management System</span>
        </header>
        <div className="page">{children}</div>
      </main>
    </div>
  );
}
