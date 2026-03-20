import React from 'react';
import { BarChart3, TrendingUp, PieChart, Download } from 'lucide-react';
import Card from '../../components/Card';
import Button from '../../components/Button';

const ManagerDashboard = () => {
  return (
    <div className="space-y-8">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-slate-800">Management Reports</h1>
          <p className="text-slate-500">High-level insights into hotel performance.</p>
        </div>
        <Button variant="outline" className="flex items-center gap-2">
          <Download size={18} /> Export Reports
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        <Card title="Occupancy Rate" subtitle="Monthly progress">
          <div className="h-48 flex items-center justify-center bg-slate-50 rounded-lg border border-dashed border-slate-300">
             <div className="text-center">
               <TrendingUp className="mx-auto text-primary-600 mb-2" size={32} />
               <p className="text-3xl font-bold">78%</p>
               <p className="text-sm text-slate-500">+5.2% from last month</p>
             </div>
          </div>
        </Card>

        <Card title="Revenue Breakdown" subtitle="By room category">
           <div className="space-y-4">
              <div className="flex justify-between items-center text-sm">
                <span className="text-slate-500">Deluxe Suites</span>
                <span className="font-bold">$12,450 (45%)</span>
              </div>
              <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
                <div className="h-full bg-primary-600" style={{ width: '45%' }}></div>
              </div>
              
              <div className="flex justify-between items-center text-sm">
                <span className="text-slate-500">Standard Rooms</span>
                <span className="font-bold">$8,300 (30%)</span>
              </div>
              <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
                <div className="h-full bg-blue-600" style={{ width: '30%' }}></div>
              </div>

              <div className="flex justify-between items-center text-sm">
                <span className="text-slate-500">Luxury Suites</span>
                <span className="font-bold">$6,900 (25%)</span>
              </div>
              <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
                <div className="h-full bg-indigo-600" style={{ width: '25%' }}></div>
              </div>
           </div>
        </Card>

        <Card title="Average Guest Stay" subtitle="Distribution">
           <div className="h-48 flex items-center justify-center bg-slate-50 rounded-lg border border-dashed border-slate-300">
             <BarChart3 className="text-slate-300" size={48} />
             <span className="ml-4 font-bold text-slate-400">3.5 Days</span>
           </div>
        </Card>
      </div>

      <Card title="Annual Revenue Growth">
         <div className="h-64 flex items-center justify-center bg-slate-50 rounded-lg border border-dashed border-slate-300">
            <span className="text-slate-400 font-medium">Graphical Data Representation</span>
         </div>
      </Card>
    </div>
  );
};

export default ManagerDashboard;
