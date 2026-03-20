import React from 'react';
import Card from '../../components/Card';
import { DollarSign, TrendingUp, TrendingDown } from 'lucide-react';

const ManagerIncome = () => {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-bold text-slate-800">Income Reports</h1>
        <p className="text-slate-500">Detailed financial performance analysis.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <Card title="Monthly Revenue" subtitle="Current Year">
           <div className="h-64 flex items-center justify-center bg-slate-50 rounded-lg border border-dashed border-slate-300">
              <span className="text-slate-400">Revenue Chart Placeholder</span>
           </div>
        </Card>
        
        <Card title="Revenue Comparison" subtitle="Target vs Actual">
           <div className="space-y-6">
              <div className="flex justify-between items-center text-sm">
                <span className="text-slate-500">Q3 Target</span>
                <span className="font-bold">$120,000</span>
              </div>
              <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
                <div className="h-full bg-green-500" style={{ width: '85%' }}></div>
              </div>
              <p className="text-xs text-slate-500">Currently at 85% of target</p>
           </div>
        </Card>
      </div>
    </div>
  );
};

export default ManagerIncome;
