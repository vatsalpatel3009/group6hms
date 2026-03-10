import { Link, NavLink } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Layout({ children }) {
  const { user, logout } = useAuth();

  const navByRole = {
    patient: [
      { to: '/patient', label: 'Dashboard' },
      { to: '/patient/book-appointment', label: 'Book Appointment' },
      { to: '/patient/appointments', label: 'My Appointments' },
      { to: '/patient/bills', label: 'My Bills' },
      { to: '/patient/profile', label: 'Profile' }
    ],
    doctor: [
      { to: '/doctor', label: 'Dashboard' },
      { to: '/doctor/appointments', label: 'Appointments' },
      { to: '/doctor/patients', label: 'Patients' }
    ],
    admin: [
      { to: '/admin', label: 'Dashboard' },
      { to: '/admin/users', label: 'Users' },
      { to: '/admin/appointments', label: 'Appointments' },
      { to: '/admin/bills', label: 'Bills' }
    ]
  };

  const links = user ? navByRole[user.role] ?? [] : [];

  return (
    <div className="shell">
      <aside className="sidebar">
        <Link to="/" className="brand">HMS</Link>
        <nav>
          <NavLink to="/">Home</NavLink>
          {!user && <NavLink to="/login">Login</NavLink>}
          {!user && <NavLink to="/register">Register</NavLink>}
          {links.map((item) => (
            <NavLink key={item.to} to={item.to}>{item.label}</NavLink>
          ))}
          {user && (
            <button className="btn btn-outline full-width" onClick={logout}>Logout</button>
          )}
        </nav>
      </aside>

      <main className="main">
        <header className="topbar">
          <div>
            <h1>Hospital Management System</h1>
          </div>
          {user && <div className="pill">{user.name} ({user.role})</div>}
        </header>
        <section className="page">{children}</section>
      </main>
    </div>
  );
}
