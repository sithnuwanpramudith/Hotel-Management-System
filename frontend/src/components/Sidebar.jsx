import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { 
  LayoutDashboard, 
  BedDouble, 
  Users, 
  CalendarCheck, 
  BarChart3, 
  Settings, 
  LogOut,
  ChevronRight,
  ClipboardList,
  UserCircle,
  Receipt
} from 'lucide-react';
import { twMerge } from 'tailwind-merge';

const Sidebar = ({ role }) => {
  const location = useLocation();

  const menuItems = {
    admin: [
      { name: 'Dashboard', icon: LayoutDashboard, path: '/admin/dashboard' },
      { name: 'Manage Rooms', icon: BedDouble, path: '/admin/rooms' },
      { name: 'Manage Bookings', icon: CalendarCheck, path: '/admin/bookings' },
      { name: 'Manage Users', icon: Users, path: '/admin/users' },
      { name: 'Reports', icon: BarChart3, path: '/admin/reports' },
    ],
    customer: [
      { name: 'Dashboard', icon: LayoutDashboard, path: '/customer/dashboard' },
      { name: 'View Rooms', icon: BedDouble, path: '/customer/rooms' },
      { name: 'My Bookings', icon: ClipboardList, path: '/customer/bookings' },
      { name: 'Profile', icon: UserCircle, path: '/customer/profile' },
    ],
    staff: [
      { name: 'Dashboard', icon: LayoutDashboard, path: '/staff/dashboard' },
      { name: 'Bookings', icon: CalendarCheck, path: '/staff/bookings' },
      { name: 'Customers', icon: Users, path: '/staff/customers' },
    ],
    manager: [
      { name: 'Dashboard', icon: LayoutDashboard, path: '/manager/dashboard' },
      { name: 'Income Reports', icon: Receipt, path: '/manager/income' },
      { name: 'Usage Reports', icon: BarChart3, path: '/manager/reports' },
    ],
  };

  const isActive = (path) => location.pathname.startsWith(path);

  return (
    <div className="w-64 h-screen bg-white border-r border-slate-200 flex flex-col sticky top-0">
      <div className="p-6 border-b border-slate-100 flex items-center gap-3">
        <div className="bg-primary-600 p-2 rounded-lg">
          <BedDouble className="text-white" size={24} />
        </div>
        <span className="font-bold text-xl text-slate-800">HMS</span>
      </div>

      <nav className="flex-1 p-4 space-y-1">
        <div className="mb-4">
          <p className="px-3 text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">
            Main Menu
          </p>
          {menuItems[role]?.map((item) => (
            <Link
              key={item.name}
              to={item.path}
              className={twMerge(
                'flex items-center justify-between px-3 py-2 rounded-lg transition-all duration-200 group',
                isActive(item.path)
                  ? 'bg-primary-50 text-primary-600'
                  : 'text-slate-600 hover:bg-slate-50 hover:text-primary-600'
              )}
            >
              <div className="flex items-center gap-3">
                <item.icon size={20} className={isActive(item.path) ? 'text-primary-600' : 'text-slate-400 group-hover:text-primary-600'} />
                <span className="font-medium text-sm">{item.name}</span>
              </div>
              {isActive(item.path) && <ChevronRight size={16} />}
            </Link>
          ))}
        </div>
      </nav>

      <div className="p-4 border-t border-slate-100">
        <button className="flex items-center gap-3 px-3 py-2 w-full text-slate-600 hover:text-red-600 hover:bg-red-50 rounded-lg transition-all duration-200 group">
          <LogOut size={20} className="text-slate-400 group-hover:text-red-600" />
          <span className="font-medium text-sm">Logout</span>
        </button>
      </div>
    </div>
  );
};

export default Sidebar;
