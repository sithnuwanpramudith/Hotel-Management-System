import React, { useState } from 'react';
import { Plus, Edit2, Trash2, Search, Filter } from 'lucide-react';
import Card from '../../components/Card';
import Table from '../../components/Table';
import Button from '../../components/Button';
import Input from '../../components/Input';
import Modal from '../../components/Modal';

const AdminRooms = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const headers = ['Room No', 'Type', 'Price/Night', 'Status', 'Actions'];
  
  const data = [
    { no: '101', type: 'Standard', price: '$120', status: <span className="text-green-600 italic">Available</span>, actions: (
      <div className="flex gap-2">
        <Button variant="ghost" size="sm" className="text-blue-600"><Edit2 size={16} /></Button>
        <Button variant="ghost" size="sm" className="text-red-600"><Trash2 size={16} /></Button>
      </div>
    )},
    { no: '102', type: 'Standard', price: '$120', status: <span className="text-red-600 italic">Booked</span>, actions: (
      <div className="flex gap-2">
        <Button variant="ghost" size="sm" className="text-blue-600"><Edit2 size={16} /></Button>
        <Button variant="ghost" size="sm" className="text-red-600"><Trash2 size={16} /></Button>
      </div>
    )},
    { no: '204', type: 'Deluxe', price: '$180', status: <span className="text-green-600 italic">Available</span>, actions: (
      <div className="flex gap-2">
        <Button variant="ghost" size="sm" className="text-blue-600"><Edit2 size={16} /></Button>
        <Button variant="ghost" size="sm" className="text-red-600"><Trash2 size={16} /></Button>
      </div>
    )},
    { no: '501', type: 'Luxury Suite', price: '$350', status: <span className="text-green-600 italic">Available</span>, actions: (
      <div className="flex gap-2">
        <Button variant="ghost" size="sm" className="text-blue-600"><Edit2 size={16} /></Button>
        <Button variant="ghost" size="sm" className="text-red-600"><Trash2 size={16} /></Button>
      </div>
    )},
  ];

  return (
    <div className="space-y-8">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-slate-800">Manage Rooms</h1>
          <p className="text-slate-500">Add, edit, or remove hotel rooms.</p>
        </div>
        <Button onClick={() => setIsModalOpen(true)} className="flex items-center gap-2">
          <Plus size={18} /> Add New Room
        </Button>
      </div>

      <Card>
        <div className="flex flex-col md:flex-row gap-4 mb-6">
          <Input placeholder="Search rooms..." icon={<Search size={18} />} className="flex-1" />
          <div className="flex gap-3">
             <Button variant="secondary" className="flex items-center gap-2 px-6">
                <Filter size={18} /> Filter
             </Button>
          </div>
        </div>
        <Table headers={headers} data={data} />
      </Card>

      <Modal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
        title="Add New Room"
        footer={(
          <>
            <Button variant="outline" onClick={() => setIsModalOpen(false)}>Cancel</Button>
            <Button onClick={() => setIsModalOpen(false)}>Create Room</Button>
          </>
        )}
      >
        <div className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <Input label="Room Number" placeholder="e.g. 101" />
            <Input label="Room Type" placeholder="e.g. Deluxe" />
          </div>
          <Input label="Price per Night" placeholder="e.g. 150" />
          <div className="space-y-1">
             <label className="block text-sm font-medium text-slate-700">Description</label>
             <textarea className="block w-full px-4 py-2 border border-slate-200 rounded-lg text-sm h-32"></textarea>
          </div>
        </div>
      </Modal>
    </div>
  );
};

export default AdminRooms;
