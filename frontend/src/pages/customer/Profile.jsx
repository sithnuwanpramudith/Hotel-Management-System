import React from 'react';
import Card from '../../components/Card';
import Input from '../../components/Input';
import Button from '../../components/Button';
import { Camera, MapPin, Phone, Mail, User } from 'lucide-react';

const CustomerProfile = () => {
  return (
    <div className="space-y-8 max-w-4xl">
      <div>
        <h1 className="text-2xl font-bold text-slate-800">My Profile</h1>
        <p className="text-slate-500">Manage your personal information and preferences.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        <div className="md:col-span-1 space-y-6">
          <Card className="text-center p-8">
            <div className="relative inline-block mb-4">
              <img 
                src="https://ui-avatars.com/api/?name=John+Doe&background=0ea5e9&color=fff&size=128" 
                alt="Profile" 
                className="w-32 h-32 rounded-full border-4 border-primary-50 mx-auto"
              />
              <button className="absolute bottom-0 right-0 p-2 bg-primary-600 text-white rounded-full hover:bg-primary-700 shadow-lg">
                <Camera size={16} />
              </button>
            </div>
            <h3 className="text-xl font-bold text-slate-800">John Doe</h3>
            <p className="text-sm text-slate-500">Gold Member</p>
            <div className="mt-6 pt-6 border-t border-slate-100 space-y-3">
              <div className="flex items-center gap-3 text-sm text-slate-600">
                <Mail size={16} className="text-primary-600" /> john.doe@example.com
              </div>
              <div className="flex items-center gap-3 text-sm text-slate-600">
                <Phone size={16} className="text-primary-600" /> +1 234 567 890
              </div>
              <div className="flex items-center gap-3 text-sm text-slate-600">
                <MapPin size={16} className="text-primary-600" /> New York, USA
              </div>
            </div>
          </Card>
        </div>

        <div className="md:col-span-2 space-y-6">
          <Card title="Personal Information">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <Input label="First Name" defaultValue="John" />
              <Input label="Last Name" defaultValue="Doe" />
              <Input label="Email Address" defaultValue="john.doe@example.com" />
              <Input label="Phone Number" defaultValue="+1 234 567 890" />
              <div className="md:col-span-2">
                <Input label="Address" defaultValue="123 Luxury Ave, City Central" />
              </div>
            </div>
            <div className="mt-8 flex justify-end gap-3">
              <Button variant="outline">Cancel</Button>
              <Button>Save Changes</Button>
            </div>
          </Card>

          <Card title="Security">
            <div className="space-y-4">
              <Input label="Current Password" type="password" placeholder="••••••••" />
              <Input label="New Password" type="password" placeholder="••••••••" />
              <Input label="Confirm New Password" type="password" placeholder="••••••••" />
            </div>
            <div className="mt-8 flex justify-end">
              <Button>Update Password</Button>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default CustomerProfile;
