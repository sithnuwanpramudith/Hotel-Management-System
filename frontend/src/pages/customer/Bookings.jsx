import React from 'react';
import Table from '../../components/Table';
import Button from '../../components/Button';
import { Eye, Download } from 'lucide-react';

const CustomerBookings = () => {
  const headers = ['Booking ID', 'Room', 'Check-in', 'Check-out', 'Total', 'Status', 'Action'];
  
  const data = [
    {
      id: '#BK-1001',
      room: 'Deluxe Ocean View',
      checkIn: '2024-10-24',
      checkOut: '2024-10-28',
      total: '$720.00',
      status: <span className="px-2 py-1 rounded-full text-xs font-semibold bg-green-100 text-green-700">Confirmed</span>,
      action: (
        <div className="flex gap-2">
          <Button variant="ghost" size="sm"><Eye size={16} /></Button>
          <Button variant="ghost" size="sm"><Download size={16} /></Button>
        </div>
      )
    },
    {
      id: '#BK-1002',
      room: 'Standard Single',
      checkIn: '2024-09-15',
      checkOut: '2024-09-18',
      total: '$360.00',
      status: <span className="px-2 py-1 rounded-full text-xs font-semibold bg-blue-100 text-blue-700">Completed</span>,
      action: (
        <div className="flex gap-2">
          <Button variant="ghost" size="sm"><Eye size={16} /></Button>
          <Button variant="ghost" size="sm"><Download size={16} /></Button>
        </div>
      )
    },
    {
      id: '#BK-1003',
      room: 'Luxury Suite',
      checkIn: '2024-11-05',
      checkOut: '2024-11-10',
      total: '$1,750.00',
      status: <span className="px-2 py-1 rounded-full text-xs font-semibold bg-amber-100 text-amber-700">Pending</span>,
      action: (
        <div className="flex gap-2">
          <Button variant="ghost" size="sm"><Eye size={16} /></Button>
          <Button variant="ghost" size="sm" className="text-red-600 hover:bg-red-50">Cancel</Button>
        </div>
      )
    }
  ];

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-bold text-slate-800">My Bookings</h1>
        <p className="text-slate-500">Track and manage your room reservations.</p>
      </div>

      <Table headers={headers} data={data} />
    </div>
  );
};

export default CustomerBookings;
