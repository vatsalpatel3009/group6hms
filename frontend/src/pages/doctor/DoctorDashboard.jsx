import { useEffect, useState } from 'react';
import api from '../../api/client';
import StatCard from '../../components/StatCard';

export default function DoctorDashboard() {
  const [appointments, setAppointments] = useState([]);

  useEffect(() => {
    api.get('/appointments/doctor').then((res) => setAppointments(res.data)).catch(console.error);
  }, []);

  const approved = appointments.filter((item) => item.status === 'Approved').length;
  const pending = appointments.filter((item) => item.status === 'Pending').length;

  return (
    <div className="grid grid-3">
      <StatCard title="Total Appointments" value={appointments.length} note="Assigned to you" />
      <StatCard title="Approved" value={approved} note="Confirmed visits" />
      <StatCard title="Pending" value={pending} note="Waiting for action" />
    </div>
  );
}
