import React from 'react';
import { Outlet } from 'react-router-dom';
import Navbar from './components/Navbar';
import Sidebar from './components/Sidebar';

export const PublicLayout = () => {
  return (
    <div className="min-h-screen bg-slate-50">
      <Navbar />
      <main className="pt-16">
        <Outlet />
      </main>
    </div>
  );
};

export const DashboardLayout = ({ role }) => {
  return (
    <div className="flex min-h-screen bg-slate-50">
      <Sidebar role={role} />
      <div className="flex-1 flex flex-col">
        <header className="h-16 bg-white border-b border-slate-200 sticky top-0 z-10 hidden md:flex items-center justify-between px-8">
           <div className="flex items-center gap-2">
             <h2 className="text-sm font-semibold text-slate-400 uppercase tracking-wider">{role} Dashboard</h2>
           </div>
           <div className="flex items-center gap-4">
             <div className="text-right">
               <p className="text-sm font-semibold text-slate-800">John Doe</p>
               <p className="text-xs text-slate-500 capitalize">{role}</p>
             </div>
             <img 
               src="https://ui-avatars.com/api/?name=John+Doe&background=0ea5e9&color=fff" 
               alt="Avatar" 
               className="w-10 h-10 rounded-full border-2 border-primary-100"
             />
           </div>
        </header>
        <main className="flex-1 p-8">
          <Outlet />
        </main>
      </div>
    </div>
  );
};
