import React from 'react';
import { Search, Filter, Star } from 'lucide-react';
import Button from '../../components/Button';
import Card from '../../components/Card';
import Input from '../../components/Input';

const CustomerRooms = () => {
  const rooms = [
    { id: 1, name: 'Standard Room', price: '$120', type: 'Single', rating: 4.5, image: 'https://images.unsplash.com/photo-1631049307264-da0ec9d70304?auto=format&fit=crop&w=800&q=80' },
    { id: 2, name: 'Deluxe Room', price: '$180', type: 'Double', rating: 4.8, image: 'https://images.unsplash.com/photo-1618773928121-c32242e63f39?auto=format&fit=crop&w=800&q=80' },
    { id: 3, name: 'Luxury Suite', price: '$350', type: 'Suite', rating: 5.0, image: 'https://images.unsplash.com/photo-1591088398332-8a77d399c805?auto=format&fit=crop&w=800&q=80' },
    { id: 4, name: 'Executive Suite', price: '$280', type: 'Suite', rating: 4.9, image: 'https://images.unsplash.com/photo-1590490360182-c33d59735310?auto=format&fit=crop&w=800&q=80' },
  ];

  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-800">Available Rooms</h1>
          <p className="text-slate-500">Find the perfect room for your stay.</p>
        </div>
        <div className="flex gap-3 w-full md:w-auto">
          <Input placeholder="Search rooms..." icon={<Search size={18} />} className="flex-1" />
          <Button variant="secondary" className="flex items-center gap-2">
            <Filter size={18} /> Filters
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8">
        {rooms.map((room) => (
          <Card key={room.id} className="overflow-hidden group">
            <div className="relative h-48">
              <img src={room.image} alt={room.name} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" />
              <div className="absolute top-4 right-4 bg-white/90 backdrop-blur px-2 py-1 rounded text-xs font-bold text-primary-600">
                {room.type}
              </div>
            </div>
            <div className="p-6">
              <div className="flex justify-between items-start mb-2">
                <h3 className="font-bold text-slate-800 text-lg">{room.name}</h3>
                <div className="flex items-center gap-1 text-amber-500 text-sm font-medium">
                  <Star size={16} fill="currentColor" /> {room.rating}
                </div>
              </div>
              <p className="text-2xl font-bold text-primary-600 mb-6">{room.price}<span className="text-sm font-normal text-slate-400">/night</span></p>
              <div className="flex gap-3">
                <Button className="flex-1">Book Now</Button>
                <Button variant="outline" className="flex-1">Details</Button>
              </div>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
};

export default CustomerRooms;
