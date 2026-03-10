import { useEffect, useState } from 'react';
import api from '../../api/client';
import Table from '../../components/Table';

export default function DoctorPatients() {
  const [patients, setPatients] = useState([]);

  useEffect(() => {
    api.get('/users/patients').then((res) => setPatients(res.data)).catch(console.error);
  }, []);

  const columns = [
    { key: 'name', header: 'Name' },
    { key: 'email', header: 'Email' },
    { key: 'phone', header: 'Phone' },
    { key: 'age', header: 'Age' },
    { key: 'gender', header: 'Gender' }
  ];

  return <Table columns={columns} rows={patients} emptyText="No patients found." />;
}
