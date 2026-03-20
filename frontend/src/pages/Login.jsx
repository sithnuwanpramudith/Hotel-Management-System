import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Mail, Lock, User, ShieldCheck } from 'lucide-react';
import Button from '../components/Button';
import Input from '../components/Input';
import Card from '../components/Card';

const Login = () => {
  const [role, setRole] = useState('customer');

  const roles = [
    { id: 'admin', name: 'Admin' },
    { id: 'staff', name: 'Staff' },
    { id: 'customer', name: 'Customer' },
    { id: 'manager', name: 'Manager' },
  ];

  return (
    <div className="min-h-[80vh] flex items-center justify-center px-4">
      <Card className="w-full max-w-md p-8">
        <div className="text-center mb-8">
          <h2 className="text-3xl font-bold text-slate-900">Welcome Back</h2>
          <p className="text-slate-500 mt-2">Sign in to your HMS account</p>
        </div>

        <div className="space-y-6">
          <div className="grid grid-cols-2 gap-3">
             {roles.map((r) => (
               <button
                 key={r.id}
                 onClick={() => setRole(r.id)}
                 className={`px-4 py-2 text-xs font-semibold rounded-lg border transition-all ${
                   role === r.id 
                   ? 'bg-primary-50 border-primary-600 text-primary-600' 
                   : 'bg-white border-slate-200 text-slate-500 hover:border-primary-300'
                 }`}
               >
                 {r.name}
               </button>
             ))}
          </div>

          <div className="space-y-4">
            <Input 
              label="Email Address"
              type="email"
              placeholder="name@example.com"
              icon={<Mail size={18} />}
            />
            <Input 
              label="Password"
              type="password"
              placeholder="••••••••"
              icon={<Lock size={18} />}
            />
          </div>

          <div className="flex items-center justify-between text-sm">
            <label className="flex items-center gap-2 text-slate-600 cursor-pointer">
              <input type="checkbox" className="rounded border-slate-300 text-primary-600 focus:ring-primary-500" />
              Remember me
            </label>
            <Link to="/forgot-password" size="sm" className="text-primary-600 hover:underline">
              Forgot password?
            </Link>
          </div>

          <Link to={`/${role}/dashboard`} className="block">
            <Button className="w-full py-2.5">Sign In</Button>
          </Link>

          <p className="text-center text-sm text-slate-500">
            Don't have an account?{' '}
            <Link to="/register" className="text-primary-600 font-semibold hover:underline">
              Register now
            </Link>
          </p>
        </div>
      </Card>
    </div>
  );
};

export default Login;
