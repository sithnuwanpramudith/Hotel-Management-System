import React from 'react';
import { CalendarCheck, Users, LogIn, LogOut, Clock } from 'lucide-react';
import Card from '../../components/Card';
import Table from '../../components/Table';
import Button from '../../components/Button';

const StaffDashboard = () => {
  const stats = [
    { title: 'Today Check-ins', value: '12', icon: LogIn, color: 'text-primary-600', bg: 'bg-primary-50' },
    { title: 'Today Check-outs', value: '8', icon: LogOut, color: 'text-amber-600', bg: 'bg-amber-50' },
    { title: 'Pending Bookings', value: '5', icon: Clock, color: 'text-blue-600', bg: 'bg-blue-50' },
    { title: 'Active Guests', value: '45', icon: Users, color: 'text-green-600', bg: 'bg-green-50' },
  ];

  const arrivalHeaders = ['Guest Name', 'Room', 'Status', 'Time', 'Actions'];
  const arrivals = [
    { guest: 'John Smith', room: '101', status: <span className="text-amber-600 font-medium">Arriving</span>, time: '14:30', actions: <Button size="sm">Check-in</Button> },
    { guest: 'Sarah Connor', room: '204', status: <span className="text-green-600 font-medium">Checked-in</span>, time: '11:00', actions: <Button size="sm" variant="outline">View</Button> },
  ];

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-bold text-slate-800">Staff Dashboard</h1>
        <p className="text-slate-500">Monitor guest arrivals and departures.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat) => (
          <div key={stat.title} className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
            <div className={`w-12 h-12 ${stat.bg} ${stat.color} rounded-lg flex items-center justify-center mb-4`}>
              <stat.icon size={24} />
            </div>
            <p className="text-sm text-slate-500">{stat.title}</p>
            <h3 className="text-2xl font-bold text-slate-800">{stat.value}</h3>
          </div>
        ))}
      </div>

      <Card title="Today's Arrivals" subtitle="Guests scheduled to arrive today">
        <Table headers={arrivalHeaders} data={arrivals} />
      </Card>
    </div>
  );
};

export default StaffDashboard;
