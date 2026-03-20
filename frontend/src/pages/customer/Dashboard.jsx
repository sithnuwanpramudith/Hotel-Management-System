import React from 'react';
import { BedDouble, CalendarCheck, Clock, CheckCircle2 } from 'lucide-react';
import Card from '../../components/Card';
import Button from '../../components/Button';

const CustomerDashboard = () => {
  const stats = [
    { name: 'Total Bookings', value: '5', icon: BedDouble, color: 'text-blue-600', bg: 'bg-blue-100' },
    { name: 'Upcoming', value: '1', icon: CalendarCheck, color: 'text-primary-600', bg: 'bg-primary-100' },
    { name: 'Pending Payment', value: '1', icon: Clock, color: 'text-amber-600', bg: 'bg-amber-100' },
    { name: 'Completed', value: '3', icon: CheckCircle2, color: 'text-green-600', bg: 'bg-green-100' },
  ];

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-bold text-slate-800">Welcome back, John!</h1>
        <p className="text-slate-500">Here's what's happening with your bookings.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat) => (
          <div key={stat.name} className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm flex items-center gap-4">
            <div className={`${stat.bg} ${stat.color} p-3 rounded-lg`}>
              <stat.icon size={24} />
            </div>
            <div>
              <p className="text-sm text-slate-500">{stat.name}</p>
              <h3 className="text-2xl font-bold text-slate-800">{stat.value}</h3>
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <Card title="Upcoming Booking" subtitle="Details of your next stay">
          <div className="space-y-4">
             <div className="flex justify-between items-center py-3 border-b border-slate-100">
               <span className="text-slate-500">Room Type</span>
               <span className="font-semibold text-slate-800">Deluxe Ocean View</span>
             </div>
             <div className="flex justify-between items-center py-3 border-b border-slate-100">
               <span className="text-slate-500">Check-in</span>
               <span className="font-semibold text-slate-800">Oct 24, 2024</span>
             </div>
             <div className="flex justify-between items-center py-3 border-b border-slate-100">
               <span className="text-slate-500">Check-out</span>
               <span className="font-semibold text-slate-800">Oct 28, 2024</span>
             </div>
             <div className="pt-4 flex gap-3">
               <Button className="flex-1">View Details</Button>
               <Button variant="outline" className="flex-1">Modify</Button>
             </div>
          </div>
        </Card>

        <Card title="Recent Activity" subtitle="Your latest interactions">
           <div className="space-y-6">
              {[1, 2, 3].map((i) => (
                <div key={i} className="flex gap-4">
                  <div className="w-2 h-2 rounded-full bg-primary-600 mt-2 shrink-0" />
                  <div>
                    <p className="text-sm font-medium text-slate-800">Booking confirmed for Deluxe Room</p>
                    <p className="text-xs text-slate-500">2 days ago</p>
                  </div>
                </div>
              ))}
           </div>
        </Card>
      </div>
    </div>
  );
};

export default CustomerDashboard;
