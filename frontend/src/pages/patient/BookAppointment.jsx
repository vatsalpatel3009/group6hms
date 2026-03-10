import { useEffect, useState } from 'react';
import api from '../../api/client';

export default function BookAppointment() {
  const [doctors, setDoctors] = useState([]);
  const [message, setMessage] = useState('');
  const [formData, setFormData] = useState({
    doctorId: '',
    appointmentDate: '',
    timeSlot: '',
    reason: ''
  });

  useEffect(() => {
    api.get('/users/doctors').then((res) => setDoctors(res.data)).catch(console.error);
  }, []);

  const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await api.post('/appointments', formData);
      setMessage('Appointment booked successfully.');
      setFormData({ doctorId: '', appointmentDate: '', timeSlot: '', reason: '' });
    } catch (err) {
      setMessage(err.response?.data?.message || 'Could not book appointment.');
    }
  };

  return (
    <div className="card auth-card">
      <h2>Book Appointment</h2>
      <form onSubmit={handleSubmit} className="form-grid">
        <select name="doctorId" value={formData.doctorId} onChange={handleChange} required>
          <option value="">Select Doctor</option>
          {doctors.map((doctor) => (
            <option key={doctor._id} value={doctor._id}>{doctor.name} - {doctor.specialization}</option>
          ))}
        </select>
        <input type="date" name="appointmentDate" value={formData.appointmentDate} onChange={handleChange} required />
        <input name="timeSlot" placeholder="Time Slot (e.g. 10:00 AM - 10:30 AM)" value={formData.timeSlot} onChange={handleChange} required />
        <textarea name="reason" placeholder="Reason for visit" value={formData.reason} onChange={handleChange} rows="4" required />
        <button className="btn">Book</button>
      </form>
      {message && <p className="muted mt-12">{message}</p>}
    </div>
  );
}
