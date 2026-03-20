import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { PublicLayout, DashboardLayout } from './Layouts';

// Public Pages
import Home from './pages/Home';
import Login from './pages/Login';
import Register from './pages/Register';

// Customer Pages
import CustomerDashboard from './pages/customer/Dashboard';
import CustomerRooms from './pages/customer/Rooms';
import CustomerBookings from './pages/customer/Bookings';
import CustomerProfile from './pages/customer/Profile';

// Admin Pages
import AdminDashboard from './pages/admin/Dashboard';
import AdminRooms from './pages/admin/Rooms';
import AdminUsers from './pages/admin/Users';

// Staff Pages
import StaffDashboard from './pages/staff/Dashboard';
import StaffBookings from './pages/staff/Bookings';
import StaffCustomers from './pages/staff/Customers';

// Manager Pages
import ManagerDashboard from './pages/manager/Dashboard';
import ManagerReports from './pages/manager/Reports';
import ManagerIncome from './pages/manager/Income';

function App() {
  return (
    <Routes>
      {/* Public Routes */}
      <Route element={<PublicLayout />}>
        <Route path="/" element={<Home />} />
        <Route path="/rooms" element={<Home />} />
        <Route path="/about" element={<Home />} />
        <Route path="/contact" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
      </Route>

      {/* Admin Routes */}
      <Route path="/admin" element={<DashboardLayout role="admin" />}>
        <Route path="dashboard" element={<AdminDashboard />} />
        <Route path="rooms" element={<AdminRooms />} />
        <Route path="users" element={<AdminUsers />} />
        <Route index element={<Navigate to="dashboard" replace />} />
      </Route>

      {/* Customer Routes */}
      <Route path="/customer" element={<DashboardLayout role="customer" />}>
        <Route path="dashboard" element={<CustomerDashboard />} />
        <Route path="rooms" element={<CustomerRooms />} />
        <Route path="bookings" element={<CustomerBookings />} />
        <Route path="profile" element={<CustomerProfile />} />
        <Route index element={<Navigate to="dashboard" replace />} />
      </Route>

      {/* Staff Routes */}
      <Route path="/staff" element={<DashboardLayout role="staff" />}>
        <Route path="dashboard" element={<StaffDashboard />} />
        <Route path="bookings" element={<StaffBookings />} />
        <Route path="customers" element={<StaffCustomers />} />
        <Route index element={<Navigate to="dashboard" replace />} />
      </Route>

      {/* Manager Routes */}
      <Route path="/manager" element={<DashboardLayout role="manager" />}>
        <Route path="dashboard" element={<ManagerDashboard />} />
        <Route path="income" element={<ManagerIncome />} />
        <Route path="reports" element={<ManagerReports />} />
        <Route index element={<Navigate to="dashboard" replace />} />
      </Route>

      {/* Catch-all */}
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}

export default App;
