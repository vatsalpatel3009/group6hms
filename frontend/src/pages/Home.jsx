import { Link } from 'react-router-dom';

export default function Home() {
  return (
    <div className="stack-lg">
      <div className="hero card">
        <div>
          <h2>Hospital Management System</h2>
        </div>
        <div className="actions-row">
          <Link className="btn" to="/login">Login</Link>
          <Link className="btn btn-outline" to="/register">Register</Link>
        </div>
      </div>

      <div className="grid grid-3">
        <div className="card"><h3>Patient</h3><p>Register, book appointments, view bills, and manage profile.</p></div>
        <div className="card"><h3>Doctor</h3><p>View assigned appointments and patient details.</p></div>
        <div className="card"><h3>Admin</h3><p>Manage users, appointments, and billing records.</p></div>
      </div>
    </div>
  );
}
