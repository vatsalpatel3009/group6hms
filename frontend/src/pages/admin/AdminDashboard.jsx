import { useEffect, useState } from 'react';
import api from '../../api/client';
import StatCard from '../../components/StatCard';

export default function AdminDashboard() {
  const [stats, setStats] = useState({ users: 0, appointments: 0, bills: 0 });

  useEffect(() => {
    async function load() {
      const [usersRes, appointmentsRes, billsRes] = await Promise.all([
        api.get('/users'),
        api.get('/appointments'),
        api.get('/bills')
      ]);
      setStats({
        users: usersRes.data.length,
        appointments: appointmentsRes.data.length,
        bills: billsRes.data.length
      });
    }
    load().catch(console.error);
  }, []);

  return (
    <div className="grid grid-3">
      <StatCard title="Total Users" value={stats.users} note="Patients, doctors, admins" />
      <StatCard title="Appointments" value={stats.appointments} note="All appointment records" />
      <StatCard title="Bills" value={stats.bills} note="All generated bills" />
    </div>
  );
}
