import { useEffect, useState } from 'react';
import api from '../../api/client';

export default function PatientProfile() {
  const [profile, setProfile] = useState(null);
  const [message, setMessage] = useState('');

  useEffect(() => {
    api.get('/users/me').then((res) => setProfile(res.data)).catch(console.error);
  }, []);

  const handleChange = (e) => setProfile({ ...profile, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    const { data } = await api.put('/users/me', profile);
    setProfile(data);
    setMessage('Profile updated successfully.');
    localStorage.setItem('hms_user', JSON.stringify(data));
  };

  if (!profile) return <div className="card">Loading profile...</div>;

  return (
    <div className="card auth-card">
      <h2>My Profile</h2>
      <form onSubmit={handleSubmit} className="form-grid">
        <input name="name" value={profile.name || ''} onChange={handleChange} />
        <input name="email" value={profile.email || ''} onChange={handleChange} readOnly />
        <input name="phone" value={profile.phone || ''} onChange={handleChange} />
        <input name="age" type="number" value={profile.age || ''} onChange={handleChange} />
        <input name="gender" value={profile.gender || ''} onChange={handleChange} />
        <button className="btn">Save Changes</button>
      </form>
      {message && <p className="muted mt-12">{message}</p>}
    </div>
  );
}
