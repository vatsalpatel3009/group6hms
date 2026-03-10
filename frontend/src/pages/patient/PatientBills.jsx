import { useEffect, useState } from 'react';
import api from '../../api/client';
import Table from '../../components/Table';

export default function PatientBills() {
  const [bills, setBills] = useState([]);

  useEffect(() => {
    api.get('/bills/my').then((res) => setBills(res.data)).catch(console.error);
  }, []);

  const columns = [
    { key: 'billNo', header: 'Bill No' },
    { key: 'description', header: 'Description' },
    { key: 'amount', header: 'Amount', render: (row) => `$${row.amount}` },
    { key: 'status', header: 'Status' },
    { key: 'createdAt', header: 'Created', render: (row) => new Date(row.createdAt).toLocaleDateString() }
  ];

  return <Table columns={columns} rows={bills} emptyText="No billing records found." />;
}
