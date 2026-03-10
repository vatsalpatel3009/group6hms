import { useEffect, useState } from 'react';
import api from '../../api/client';
import Table from '../../components/Table';

export default function MyAppointments() {
  const [appointments, setAppointments] = useState([]);

  useEffect(() => {
    api.get('/appointments/my').then((res) => setAppointments(res.data)).catch(console.error);
  }, []);

  const columns = [
    { key: 'doctor', header: 'Doctor', render: (row) => row.doctorId?.name || 'N/A' },
    { key: 'specialization', header: 'Specialization', render: (row) => row.doctorId?.specialization || 'N/A' },
    { key: 'appointmentDate', header: 'Date' },
    { key: 'timeSlot', header: 'Time Slot' },
    { key: 'status', header: 'Status' },
    { key: 'reason', header: 'Reason' }
  ];

  return <Table columns={columns} rows={appointments} emptyText="No appointments booked yet." />;
}
