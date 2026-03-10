import { useEffect, useState } from 'react';
import api from '../../api/client';
import Table from '../../components/Table';

export default function ManageAppointments() {
  const [appointments, setAppointments] = useState([]);

  useEffect(() => {
    api.get('/appointments').then((res) => setAppointments(res.data)).catch(console.error);
  }, []);

  const columns = [
    { key: 'patient', header: 'Patient', render: (row) => row.patientId?.name || 'N/A' },
    { key: 'doctor', header: 'Doctor', render: (row) => row.doctorId?.name || 'N/A' },
    { key: 'appointmentDate', header: 'Date' },
    { key: 'timeSlot', header: 'Time' },
    { key: 'status', header: 'Status' }
  ];

  return <Table columns={columns} rows={appointments} emptyText="No appointments found." />;
}
