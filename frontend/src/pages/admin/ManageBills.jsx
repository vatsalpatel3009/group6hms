import { useEffect, useState } from 'react';
import api from '../../api/client';
import Table from '../../components/Table';

export default function ManageBills() {
  const [bills, setBills] = useState([]);
  const [formData, setFormData] = useState({ patientId: '', amount: '', description: '' });
  const [patients, setPatients] = useState([]);

  const loadData = async () => {
    const [billsRes, patientsRes] = await Promise.all([api.get('/bills'), api.get('/users/patients')]);
    setBills(billsRes.data);
    setPatients(patientsRes.data);
  };

  useEffect(() => {
    loadData().catch(console.error);
  }, []);

  const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    await api.post('/bills', { ...formData, amount: Number(formData.amount) });
    setFormData({ patientId: '', amount: '', description: '' });
    loadData().catch(console.error);
  };

  const columns = [
    { key: 'billNo', header: 'Bill No' },
    { key: 'patient', header: 'Patient', render: (row) => row.patientId?.name || 'N/A' },
    { key: 'description', header: 'Description' },
    { key: 'amount', header: 'Amount', render: (row) => `$${row.amount}` },
    { key: 'status', header: 'Status' }
  ];

  return (
    <div className="stack-lg">
      <div className="card auth-card">
        <h2>Create Bill</h2>
        <form onSubmit={handleSubmit} className="form-grid">
          <select name="patientId" value={formData.patientId} onChange={handleChange} required>
            <option value="">Select Patient</option>
            {patients.map((patient) => <option key={patient._id} value={patient._id}>{patient.name}</option>)}
          </select>
          <input name="amount" type="number" min="1" placeholder="Amount" value={formData.amount} onChange={handleChange} required />
          <input name="description" placeholder="Description" value={formData.description} onChange={handleChange} required />
          <button className="btn">Generate Bill</button>
        </form>
      </div>
      <Table columns={columns} rows={bills} emptyText="No bills found." />
    </div>
  );
}
