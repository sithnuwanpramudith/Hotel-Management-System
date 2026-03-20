import React from 'react';
import Table from '../../components/Table';
import Button from '../../components/Button';
import { Search, Filter } from 'lucide-react';
import Input from '../../components/Input';

const StaffBookings = () => {
  const headers = ['Guest', 'Room', 'Date', 'Status', 'Action'];
  const data = [
    { guest: 'John Doe', room: '101', date: 'Oct 24 - Oct 28', status: <span className="bg-green-100 text-green-700 px-2 py-1 rounded text-xs font-bold uppercase">Confirmed</span>, action: <Button size="sm">Manage</Button> },
    { guest: 'Jane Smith', room: '204', date: 'Oct 25 - Oct 30', status: <span className="bg-amber-100 text-amber-700 px-2 py-1 rounded text-xs font-bold uppercase">Pending</span>, action: <Button size="sm">Manage</Button> },
  ];

  return (
    <div className="space-y-8">
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-bold text-slate-800">Guest Bookings</h1>
        <div className="flex gap-3">
          <Input placeholder="Search guests..." icon={<Search size={18} />} />
          <Button variant="secondary"><Filter size={18} /></Button>
        </div>
      </div>
      <Table headers={headers} data={data} />
    </div>
  );
};

export default StaffBookings;
