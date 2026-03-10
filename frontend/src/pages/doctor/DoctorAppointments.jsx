import { useEffect, useState } from 'react';
import api from '../../api/client';
import Table from '../../components/Table';

export default function DoctorAppointments() {
  const [appointments, setAppointments] = useState([]);

  const loadData = () => api.get('/appointments/doctor').then((res) => setAppointments(res.data));

  useEffect(() => {
    loadData().catch(console.error);
  }, []);

  const updateStatus = async (id, status) => {
    await api.patch(`/appointments/${id}/status`, { status });
    loadData().catch(console.error);
  };

  const columns = [
    { key: 'patient', header: 'Patient', render: (row) => row.patientId?.name || 'N/A' },
    { key: 'appointmentDate', header: 'Date' },
    { key: 'timeSlot', header: 'Time' },
    { key: 'reason', header: 'Reason' },
    { key: 'status', header: 'Status' },
    {
      key: 'actions',
      header: 'Actions',
      render: (row) => (
        <div className="actions-row">
          <button className="btn btn-small" onClick={() => updateStatus(row._id, 'Approved')}>Approve</button>
          <button className="btn btn-outline btn-small" onClick={() => updateStatus(row._id, 'Rejected')}>Reject</button>
        </div>
      )
    }
  ];

  return <Table columns={columns} rows={appointments} emptyText="No appointments assigned." />;
}
