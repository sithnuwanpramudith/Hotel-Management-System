import React from 'react';
import { BedDouble, Users, CalendarCheck, TrendingUp, DollarSign, ArrowUpRight } from 'lucide-react';
import Card from '../../components/Card';
import Table from '../../components/Table';
import Button from '../../components/Button';

const AdminDashboard = () => {
  const stats = [
    { title: 'Total Revenue', value: '$24,560', change: '+12%', icon: DollarSign, color: 'text-green-600', bg: 'bg-green-100' },
    { title: 'Total Bookings', value: '1,240', change: '+5%', icon: CalendarCheck, color: 'text-blue-600', bg: 'bg-blue-100' },
    { title: 'Total Users', value: '450', change: '+8%', icon: Users, color: 'text-primary-600', bg: 'bg-primary-100' },
    { title: 'Available Rooms', value: '32', change: '-2%', icon: BedDouble, color: 'text-purple-600', bg: 'bg-purple-100' },
  ];

  const recentBookingsHeaders = ['ID', 'Customer', 'Room', 'Date', 'Status', 'Amount'];
  const recentBookings = [
    { id: '#BK-1201', customer: 'Alice Smith', room: 'Deluxe 204', date: 'Oct 20', status: <span className="text-green-600 font-medium">Paid</span>, amount: '$180' },
    { id: '#BK-1202', customer: 'Bob Johnson', room: 'Standard 105', date: 'Oct 19', status: <span className="text-amber-600 font-medium">Pending</span>, amount: '$120' },
    { id: '#BK-1203', customer: 'Charlie Brown', room: 'Suite 502', date: 'Oct 19', status: <span className="text-green-600 font-medium">Paid</span>, amount: '$350' },
    { id: '#BK-1204', customer: 'Diana Prince', room: 'Deluxe 205', date: 'Oct 18', status: <span className="text-red-600 font-medium">Cancelled</span>, amount: '$0' },
  ];

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-bold text-slate-800">Admin Overview</h1>
        <p className="text-slate-500">Real-time statistics and recent activities.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
        {stats.map((stat) => (
          <div key={stat.title} className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm transition-all hover:shadow-md">
            <div className="flex justify-between items-start mb-4">
              <div className={`${stat.bg} ${stat.color} p-3 rounded-lg`}>
                <stat.icon size={24} />
              </div>
              <span className={`flex items-center text-xs font-bold ${stat.change.startsWith('+') ? 'text-green-600' : 'text-red-600'}`}>
                {stat.change} <ArrowUpRight size={12} className="ml-1" />
              </span>
            </div>
            <p className="text-sm text-slate-500 mb-1">{stat.title}</p>
            <h3 className="text-2xl font-bold text-slate-800">{stat.value}</h3>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-8">
          <Card title="Recent Bookings" subtitle="Latest hotel reservations">
            <Table headers={recentBookingsHeaders} data={recentBookings} />
            <div className="mt-4 flex justify-center">
              <Button variant="ghost" className="text-sm">View All Bookings</Button>
            </div>
          </Card>
        </div>

        <div className="lg:col-span-1 space-y-8">
          <Card title="Room Availability" subtitle="Based on recent data">
             <div className="space-y-6">
               <div className="space-y-2">
                 <div className="flex justify-between text-sm">
                   <span className="text-slate-600">Deluxe Suites</span>
                   <span className="font-bold text-slate-800">12/20</span>
                 </div>
                 <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
                   <div className="h-full bg-primary-600 rounded-full" style={{ width: '60%' }}></div>
                 </div>
               </div>
               <div className="space-y-2">
                 <div className="flex justify-between text-sm">
                   <span className="text-slate-600">Standard Rooms</span>
                   <span className="font-bold text-slate-800">18/40</span>
                 </div>
                 <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
                   <div className="h-full bg-blue-600 rounded-full" style={{ width: '45%' }}></div>
                 </div>
               </div>
               <div className="space-y-2">
                 <div className="flex justify-between text-sm">
                   <span className="text-slate-600">Executive Suites</span>
                   <span className="font-bold text-slate-800">2/10</span>
                 </div>
                 <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
                   <div className="h-full bg-amber-600 rounded-full" style={{ width: '20%' }}></div>
                 </div>
               </div>
             </div>
             <Button className="w-full mt-8" variant="outline">Manage Inventory</Button>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
