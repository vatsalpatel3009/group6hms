import { useEffect, useState } from 'react';
import api from '../../api/client';
import StatCard from '../../components/StatCard';

export default function PatientDashboard() {
  const [summary, setSummary] = useState({ appointments: 0, pendingBills: 0, totalBills: 0 });

  useEffect(() => {
    async function load() {
      const [appointmentsRes, billsRes] = await Promise.all([
        api.get('/appointments/my'),
        api.get('/bills/my')
      ]);
      const bills = billsRes.data;
      setSummary({
        appointments: appointmentsRes.data.length,
        pendingBills: bills.filter((bill) => bill.status === 'Pending').length,
        totalBills: bills.length
      });
    }
    load().catch(console.error);
  }, []);

  return (
    <div className="grid grid-3">
      <StatCard title="My Appointments" value={summary.appointments} note="Booked appointments" />
      <StatCard title="Pending Bills" value={summary.pendingBills} note="Need payment" />
      <StatCard title="Billing Records" value={summary.totalBills} note="Total bills in system" />
    </div>
  );
}
