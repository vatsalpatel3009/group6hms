import { useEffect, useState } from 'react';
import api from '../../api/client';
import Table from '../../components/Table';

export default function ManageUsers() {
  const [users, setUsers] = useState([]);

  useEffect(() => {
    api.get('/users').then((res) => setUsers(res.data)).catch(console.error);
  }, []);

  const columns = [
    { key: 'name', header: 'Name' },
    { key: 'email', header: 'Email' },
    { key: 'role', header: 'Role' },
    { key: 'phone', header: 'Phone' },
    { key: 'specialization', header: 'Specialization' }
  ];

  return <Table columns={columns} rows={users} emptyText="No users available." />;
}
