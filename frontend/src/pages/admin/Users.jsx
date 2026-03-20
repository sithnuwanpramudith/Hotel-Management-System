import React from 'react';
import { Mail, Phone, UserX, UserCheck, Shield } from 'lucide-react';
import Card from '../../components/Card';
import Table from '../../components/Table';
import Button from '../../components/Button';
import Input from '../../components/Input';

const AdminUsers = () => {
  const headers = ['User', 'Email', 'Role', 'Joined', 'Status', 'Actions'];
  const users = [
    { user: 'Alice Smith', email: 'alice@example.com', role: <span className="font-semibold text-primary-600">Customer</span>, joined: 'Oct 2023', status: <span className="text-green-600 italic">Active</span>, actions: (
      <Button variant="ghost" size="sm" className="text-red-600"><UserX size={16} /></Button>
    )},
    { user: 'Bob Wilson', email: 'bob@hms.com', role: <span className="font-semibold text-amber-600">Staff</span>, joined: 'Jan 2024', status: <span className="text-green-600 italic">Active</span>, actions: (
      <Button variant="ghost" size="sm" className="text-red-600"><UserX size={16} /></Button>
    )},
    { user: 'Charlie Zhang', email: 'charlie@hms.com', role: <span className="font-semibold text-purple-600">Manager</span>, joined: 'Mar 2023', status: <span className="text-slate-400 italic">On Leave</span>, actions: (
      <Button variant="ghost" size="sm" className="text-red-600"><UserX size={16} /></Button>
    )},
  ];

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-bold text-slate-800">User Management</h1>
        <p className="text-slate-500">Monitor and manage all system users and their roles.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card className="flex items-center gap-4 p-6">
           <div className="bg-primary-100 text-primary-600 p-3 rounded-lg"><Users size={24} /></div>
           <div>
             <p className="text-sm text-slate-500">Total Users</p>
             <h3 className="text-xl font-bold">1,245</h3>
           </div>
        </Card>
        <Card className="flex items-center gap-4 p-6">
           <div className="bg-green-100 text-green-600 p-3 rounded-lg"><UserCheck size={24} /></div>
           <div>
             <p className="text-sm text-slate-500">Online Now</p>
             <h3 className="text-xl font-bold">42</h3>
           </div>
        </Card>
        <Card className="flex items-center gap-4 p-6">
           <div className="bg-amber-100 text-amber-600 p-3 rounded-lg"><Shield size={24} /></div>
           <div>
             <p className="text-sm text-slate-500">System Staff</p>
             <h3 className="text-xl font-bold">18</h3>
           </div>
        </Card>
      </div>

      <Card title="All Users Listing">
        <Table headers={headers} data={users} />
      </Card>
    </div>
  );
};

export default AdminUsers;
