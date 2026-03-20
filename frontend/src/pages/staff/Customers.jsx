import React from 'react';
import Table from '../../components/Table';
import Card from '../../components/Card';
import { Mail, Phone, MapPin } from 'lucide-react';

const StaffCustomers = () => {
  const headers = ['Name', 'Email', 'Phone', 'Last Stay', 'Actions'];
  const data = [
    { name: 'John Doe', email: 'john@example.com', phone: '+1 234 567 890', stay: 'Oct 2024', actions: <Button size="sm" variant="ghost">Profile</Button> },
    { name: 'Jane Smith', email: 'jane@example.com', phone: '+1 987 654 321', stay: 'Sep 2024', actions: <Button size="sm" variant="ghost">Profile</Button> },
  ];

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-bold text-slate-800">Customer Records</h1>
        <p className="text-slate-500">Historical data of all hotel guests.</p>
      </div>
      <Card>
        <Table headers={headers} data={data} />
      </Card>
    </div>
  );
};

export default StaffCustomers;
