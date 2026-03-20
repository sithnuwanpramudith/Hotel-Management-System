import React from 'react';
import Card from '../../components/Card';
import { BarChart3, PieChart } from 'lucide-react';

const ManagerReports = () => {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-bold text-slate-800">Analytics & Usage</h1>
        <p className="text-slate-500">Deep dive into room usage and guest metrics.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <Card title="Room Category Usage">
           <div className="h-48 bg-slate-50 rounded flex items-center justify-center">
              <PieChart size={48} className="text-slate-300" />
           </div>
        </Card>
        <Card title="Guest Retention Rate">
           <div className="h-48 bg-slate-50 rounded flex items-center justify-center">
              <BarChart3 size={48} className="text-slate-300" />
           </div>
        </Card>
      </div>
    </div>
  );
};

export default ManagerReports;
