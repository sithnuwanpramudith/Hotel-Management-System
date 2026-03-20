import React from 'react';
import { Link } from 'react-router-dom';
import { Mail, Lock, User, UserPlus } from 'lucide-react';
import Button from '../components/Button';
import Input from '../components/Input';
import Card from '../components/Card';

const Register = () => {
  return (
    <div className="min-h-[80vh] flex items-center justify-center px-4 py-12">
      <Card className="w-full max-w-md p-8">
        <div className="text-center mb-8">
          <h2 className="text-3xl font-bold text-slate-900">Create Account</h2>
          <p className="text-slate-500 mt-2">Join LuxeHotel rewards program</p>
        </div>

        <div className="space-y-4">
          <Input 
            label="Full Name"
            type="text"
            placeholder="John Doe"
            icon={<User size={18} />}
          />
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
          <Input 
            label="Confirm Password"
            type="password"
            placeholder="••••••••"
            icon={<Lock size={18} />}
          />

          <div className="flex items-center gap-2 text-sm text-slate-600">
            <input type="checkbox" className="rounded border-slate-300 text-primary-600 focus:ring-primary-500" />
            <span>I agree to the <Link className="text-primary-600 hover:underline">Terms & Conditions</Link></span>
          </div>

          <Button className="w-full py-2.5">Create Account</Button>

          <p className="text-center text-sm text-slate-500">
            Already have an account?{' '}
            <Link to="/login" className="text-primary-600 font-semibold hover:underline">
              Sign In
            </Link>
          </p>
        </div>
      </Card>
    </div>
  );
};

export default Register;
