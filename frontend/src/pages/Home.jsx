import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { 
  BedDouble, 
  Users, 
  CalendarCheck, 
  ShieldCheck, 
  Star, 
  MapPin, 
  Phone, 
  Mail, 
  Hotel,
  ArrowRight,
  Wifi,
  Coffee,
  Waves,
  UtensilsCrossed,
  Instagram,
  Facebook,
  Twitter,
  Clock,
  CheckCircle2,
  ChefHat,
  Wine,
  Camera
} from 'lucide-react';
import { motion } from 'framer-motion';
import Button from '../components/Button';
import Card from '../components/Card';

const FadeInWhenVisible = ({ children, delay = 0 }) => {
  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.6, delay }}
      variants={{
        visible: { opacity: 1, y: 0 },
        hidden: { opacity: 0, y: 20 }
      }}
    >
      {children}
    </motion.div>
  );
};

const Home = () => {
  const rooms = [
    { 
      name: 'Palace Suite', 
      price: '$450', 
      image: 'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=800&q=80', 
      description: 'Ultimate luxury with panoramic views and private butler service.',
      amenities: ['Private Pool', 'King Bed', '24/7 Service'],
      pax: '2 Adults, 1 Child'
    },
    { 
      name: 'Royal Garden Room', 
      price: '$280', 
      image: 'https://images.unsplash.com/photo-1540518614846-7eded433c457?auto=format&fit=crop&w=800&q=80', 
      description: 'Serene garden views with elegant classic decor.',
      amenities: ['Garden View', 'Queen Bed', 'Breakfast Incl.'],
      pax: '2 Adults'
    },
    { 
      name: 'Skyloft Executive', 
      price: '$320', 
      image: 'https://images.unsplash.com/photo-1595576508898-0ad5c879a061?auto=format&fit=crop&w=800&q=80', 
      description: 'Modern design with floor-to-ceiling windows and premium tech.',
      amenities: ['City View', 'Workspace', 'Fast WiFi'],
      pax: '1 Adult, 1 Child'
    },
  ];

  const menuItems = [
    { name: 'Grilled Lobster', price: '$45', description: 'Freshly caught Atlantic lobster with garlic butter and herbs.', image: 'https://images.unsplash.com/photo-1553163147-622ab578d844?auto=format&fit=crop&w=400&q=80' },
    { name: 'Wagyu Ribeye', price: '$65', description: 'Grade A5 Wagyu served with truffle mashed potatoes.', image: 'https://images.unsplash.com/photo-1546241072-48010ad2862c?auto=format&fit=crop&w=400&q=80' },
    { name: 'Truffle Pasta', price: '$28', description: 'Handmade tagliatelle with shaved black summer truffles.', image: 'https://images.unsplash.com/photo-1473093226795-af9932fe5856?auto=format&fit=crop&w=400&q=80' },
  ];

  const testimonials = [
    { name: 'Sarah Jenkins', role: 'Business Traveler', text: 'The best stay of my life. The attention to detail and service is unmatched.', avatar: 'https://i.pravatar.cc/150?u=sarah' },
    { name: 'Michael Chen', role: 'Adventure Enthusiast', text: 'Incredible views and the staff goes above and beyond. Truly a 5-star experience.', avatar: 'https://i.pravatar.cc/150?u=michael' },
    { name: 'Emma Watson', role: 'Vacationer', text: 'LuxeHotel turned our family vacation into a magical memory we will never forget.', avatar: 'https://i.pravatar.cc/150?u=emma' },
  ];

  const galleryImages = [
    'https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=600&q=80',
    'https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?auto=format&fit=crop&w=600&q=80',
    'https://images.unsplash.com/photo-1571011299480-1522a558bb0e?auto=format&fit=crop&w=600&q=80',
    'https://images.unsplash.com/photo-1445019980597-93fa8acb246c?auto=format&fit=crop&w=600&q=80',
    'https://images.unsplash.com/photo-1535827848741-0850884aacd1?auto=format&fit=crop&w=600&q=80',
    'https://images.unsplash.com/photo-1560624052-449f3ddf0c41?auto=format&fit=crop&w=600&q=80',
  ];

  return (
    <div className="bg-slate-50 overflow-hidden">
      {/* Hero Section */}
      <section id="hero" className="relative h-screen flex items-center justify-center overflow-hidden">
        <motion.div 
          initial={{ scale: 1.1 }}
          animate={{ scale: 1 }}
          transition={{ duration: 1.5 }}
          className="absolute inset-0 z-0"
        >
          <img 
            src="https://images.unsplash.com/photo-1571896349842-33c89424de2d?auto=format&fit=crop&w=1920&q=80" 
            alt="Hotel Hero" 
            className="w-full h-full object-cover brightness-[0.45]"
          />
        </motion.div>
        
        <div className="relative z-10 text-center text-white px-4 max-w-5xl mx-auto space-y-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <span className="inline-block px-4 py-1.5 rounded-full bg-primary-600/20 border border-primary-600/30 text-primary-400 text-sm font-bold tracking-widest uppercase mb-6 backdrop-blur-sm">
              The Art of Fine Living
            </span>
            <h1 className="text-6xl md:text-8xl font-black leading-tight tracking-tight mb-6">
              Escape to <span className="italic text-primary-500 font-serif">Pure</span> Luxury
            </h1>
            <p className="text-xl md:text-2xl text-slate-300 max-w-3xl mx-auto font-medium leading-relaxed">
              Experience a sophisticated blend of modern elegance and timeless charm in our world-class sanctuary.
            </p>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 1 }}
            className="flex flex-col sm:flex-row gap-5 justify-center mt-12"
          >
            <Button size="lg" className="text-lg px-12 py-5 rounded-2xl shadow-2xl shadow-primary-950/40 bg-primary-600 hover:bg-primary-700">
              Book Your Paradise
            </Button>
            <Button variant="outline" size="lg" className="text-lg px-12 py-5 rounded-2xl border-white text-white hover:bg-white hover:text-slate-900 transition-all duration-300">
              Explore Suites
            </Button>
          </motion.div>
        </div>

        <motion.div 
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2 text-white/50"
        >
          <div className="w-6 h-10 rounded-full border-2 border-white/20 flex justify-center p-1">
             <div className="w-1.5 h-1.5 bg-white rounded-full"></div>
          </div>
        </motion.div>
      </section>

      {/* Quick Booking Steps */}
      <section className="py-20 px-4 bg-white border-b border-slate-100">
         <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12 text-center">
            {[
              { icon: CalendarCheck, title: "Pick Dates", text: "Select your arrival and departure dates easily." },
              { icon: BedDouble, title: "Choose Suite", text: "Browse our collection of 5-star rooms." },
              { icon: CheckCircle2, title: "Confirm", text: "Fast and secure booking process." },
              { icon: Waves, title: "Enjoy", text: "Arrive at your destination and relax." }
            ].map((step, idx) => (
              <FadeInWhenVisible key={idx} delay={idx * 0.1}>
                 <div className="space-y-4">
                    <div className="w-16 h-16 bg-primary-50 text-primary-600 rounded-2xl flex items-center justify-center mx-auto mb-6">
                       <step.icon size={32} />
                    </div>
                    <h4 className="text-xl font-bold font-serif text-slate-800">{step.title}</h4>
                    <p className="text-slate-500 text-sm">{step.text}</p>
                 </div>
              </FadeInWhenVisible>
            ))}
         </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-32 px-4 bg-slate-50">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          <FadeInWhenVisible>
            <div className="relative group">
               <div className="absolute -inset-4 bg-primary-600/10 rounded-[2rem] -rotate-3 group-hover:rotate-0 transition-transform duration-500"></div>
               <img 
                 src="https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?auto=format&fit=crop&w=1200&q=80" 
                 alt="Luxury Resort" 
                 className="relative rounded-[2rem] shadow-2xl z-10 w-full h-[600px] object-cover"
               />
               <div className="absolute -bottom-10 -right-10 bg-primary-600 text-white p-10 rounded-3xl z-20 shadow-xl hidden md:block">
                  <p className="text-4xl font-bold italic mb-1">25+</p>
                  <p className="text-xs uppercase tracking-widest font-bold">Years of Excellence</p>
               </div>
            </div>
          </FadeInWhenVisible>

          <FadeInWhenVisible delay={0.2}>
            <div className="space-y-8">
               <div className="inline-flex items-center gap-2 text-primary-600 font-extrabold uppercase tracking-[0.2em] text-xs">
                  <div className="h-0.5 w-10 bg-primary-600"></div>
                  About LuxeHotel
               </div>
               <h2 className="text-5xl font-bold text-slate-900 leading-tight font-serif">
                  A Legacy of <span className="text-primary-600 italic underline decoration-primary-200 underline-offset-8">True Hospitality</span>
               </h2>
               <p className="text-lg text-slate-600 leading-relaxed">
                  Founded in 1999, LuxeHotel has been the premier destination for those who seek more than just a place to sleep. We offer a curated experience where every detail is tailored to your comfort and every wish is anticipated.
               </p>
               <div className="grid grid-cols-2 gap-8 pt-6">
                  <div className="flex gap-4">
                    <div className="text-primary-600 mt-1"><ChefHat size={24} /></div>
                    <div>
                      <h4 className="font-bold text-slate-900 text-lg mb-1">Global Chefs</h4>
                      <p className="text-slate-500 text-sm">Award-winning culinary team.</p>
                    </div>
                  </div>
                  <div className="flex gap-4">
                    <div className="text-primary-600 mt-1"><Wine size={24} /></div>
                    <div>
                      <h4 className="font-bold text-slate-900 text-lg mb-1">Fine Dining</h4>
                      <p className="text-slate-500 text-sm">Exquisite gourmet selections.</p>
                    </div>
                  </div>
               </div>
            </div>
          </FadeInWhenVisible>
        </div>
      </section>

      {/* Restaurant Section [NEW] */}
      <section className="py-32 px-4 bg-white">
         <div className="max-w-7xl mx-auto flex flex-col lg:flex-row gap-16 items-center">
            <FadeInWhenVisible className="flex-1 order-2 lg:order-1">
               <div className="space-y-8">
                  <div className="inline-flex items-center gap-2 text-primary-600 font-extrabold uppercase tracking-[0.2em] text-xs">
                     <div className="h-0.5 w-10 bg-primary-600"></div>
                     Luxe Dining Experience
                  </div>
                  <h2 className="text-5xl font-bold text-slate-900 font-serif leading-tight">
                    Savor the <span className="text-primary-600 italic">Chef's</span> Specialities
                  </h2>
                  <p className="text-lg text-slate-600 leading-relaxed">
                    Our restaurant offers a journey through the finest flavors from around the world. We source locally and cook globally to provide an unforgettable dining experience.
                  </p>
                  <div className="space-y-6 pt-4">
                     {menuItems.map((item, idx) => (
                       <div key={idx} className="flex gap-4 items-center group">
                          <img src={item.image} alt={item.name} className="w-20 h-20 rounded-2xl object-cover shadow-lg group-hover:scale-110 transition-transform" />
                          <div className="flex-1 border-b border-slate-100 pb-4">
                             <div className="flex justify-between mb-1">
                                <h4 className="font-bold text-slate-800 uppercase tracking-wider text-sm">{item.name}</h4>
                                <span className="text-primary-600 font-bold">{item.price}</span>
                             </div>
                             <p className="text-slate-500 text-xs">{item.description}</p>
                          </div>
                       </div>
                     ))}
                  </div>
                  <Button variant="secondary" className="px-10 py-4 bg-primary-50 text-primary-600 border-none font-bold">View Full Menu</Button>
               </div>
            </FadeInWhenVisible>
            <FadeInWhenVisible className="flex-1 order-1 lg:order-2" delay={0.2}>
               <div className="grid grid-cols-2 gap-4">
                  <img src="https://images.unsplash.com/photo-1550966841-390ad688b1f7?auto=format&fit=crop&w=600&q=80" alt="Restaurant 1" className="rounded-3xl w-full h-80 object-cover shadow-2xl" />
                  <img src="https://images.unsplash.com/photo-1559339352-11d035aa65de?auto=format&fit=crop&w=600&q=80" alt="Restaurant 2" className="rounded-3xl w-full h-80 object-cover shadow-2xl mt-12" />
               </div>
            </FadeInWhenVisible>
         </div>
      </section>

      {/* Featured Rooms */}
      <section id="rooms" className="py-32 px-4 bg-slate-50 relative">
        <div className="max-w-7xl mx-auto">
          <div className="text-center space-y-4 mb-20">
            <h2 className="text-5xl font-bold text-slate-900 tracking-tight font-serif">Signature Rooms & Suites</h2>
            <p className="text-xl text-slate-500 max-w-2xl mx-auto">Each room is an oasis of comfort, designed to meet the highest standards of luxury.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {rooms.map((room, idx) => (
              <FadeInWhenVisible key={idx} delay={idx * 0.1}>
                <Card className="group overflow-hidden rounded-[2.5rem] border-none shadow-xl bg-white hover:shadow-2xl transition-all duration-500">
                  <div className="relative h-80 overflow-hidden">
                    <img src={room.image} alt={room.name} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-60"></div>
                    <div className="absolute bottom-6 left-8 right-8 flex justify-between items-end">
                       <span className="text-white font-bold text-2xl uppercase tracking-tighter italic font-serif">{room.name}</span>
                       <div className="bg-primary-600 text-white px-4 py-1.5 rounded-full font-bold text-sm shadow-xl">
                         {room.price}
                       </div>
                    </div>
                  </div>
                  <div className="p-10 space-y-6">
                    <div className="flex items-center gap-2 text-primary-600 bg-primary-50 w-fit px-3 py-1 rounded-full text-xs font-bold uppercase tracking-widest">
                       <Users size={14} /> {room.pax}
                    </div>
                    <p className="text-slate-500 leading-relaxed text-sm h-12 overflow-hidden">{room.description}</p>
                    <div className="flex flex-wrap gap-2">
                       {room.amenities.map(a => (
                         <span key={a} className="text-[10px] font-bold uppercase tracking-widest bg-slate-50 text-slate-400 px-3 py-1 rounded-md border border-slate-100">
                           {a}
                         </span>
                       ))}
                    </div>
                    <Button className="w-full py-5 rounded-2xl font-bold uppercase tracking-[0.2em] text-xs bg-slate-900 hover:bg-black text-white">Make Reservation</Button>
                  </div>
                </Card>
              </FadeInWhenVisible>
            ))}
          </div>
        </div>
      </section>

      {/* Amenities Grid */}
      <section className="py-32 bg-slate-900 text-white relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-primary-600/10 rounded-full blur-[100px] -translate-y-1/2 translate-x-1/2"></div>
        <div className="max-w-7xl mx-auto px-4 text-center">
           <h2 className="text-4xl md:text-5xl font-bold mb-20 tracking-tight font-serif underline decoration-primary-600/30 decoration-8 underline-offset-[12px]">Exquisite Amenities</h2>
           <div className="grid grid-cols-2 lg:grid-cols-6 gap-12">
              {[
                { icon: Wifi, label: 'High-Speed WiFi' },
                { icon: Waves, label: 'Infinity Pool' },
                { icon: UtensilsCrossed, label: 'Gourmet Dining' },
                { icon: Coffee, label: 'Morning Coffee' },
                { icon: BedDouble, label: 'Premium Bedding' },
                { icon: ShieldCheck, label: '24/7 Security' },
              ].map((item, idx) => (
                <div key={idx} className="space-y-6 group cursor-default">
                   <div className="w-20 h-20 mx-auto rounded-3xl bg-slate-800 flex items-center justify-center text-primary-500 group-hover:bg-primary-600 group-hover:text-white transition-all duration-300 transform group-hover:-translate-y-2">
                      <item.icon size={32} />
                   </div>
                   <p className="font-bold text-sm uppercase tracking-widest opacity-70 group-hover:opacity-100">{item.label}</p>
                </div>
              ))}
           </div>
        </div>
      </section>

      {/* Gallery Section [NEW] */}
      <section id="gallery" className="py-32 px-4 bg-white">
         <div className="max-w-7xl mx-auto space-y-16">
            <div className="text-center">
               <div className="inline-flex items-center gap-2 text-primary-600 font-extrabold uppercase tracking-[0.2em] text-xs mb-4">
                  <div className="h-0.5 w-10 bg-primary-600"></div>
                  Visual Journey
               </div>
               <h2 className="text-5xl font-bold text-slate-900 font-serif">The Luxe Gallery</h2>
            </div>
            <div className="columns-1 md:columns-2 lg:columns-3 gap-6 space-y-6">
               {galleryImages.map((img, idx) => (
                 <FadeInWhenVisible key={idx} delay={idx * 0.05}>
                   <div className="relative group overflow-hidden rounded-3xl cursor-zoom-in">
                      <img src={img} alt={`Gallery ${idx}`} className="w-full h-auto object-cover grayscale group-hover:grayscale-0 transition-all duration-700 hover:scale-105" />
                      <div className="absolute inset-0 bg-primary-600/0 group-hover:bg-primary-600/20 transition-all"></div>
                      <div className="absolute bottom-6 right-6 opacity-0 group-hover:opacity-100 transition-opacity">
                        <Camera className="text-white drop-shadow-lg" size={32} />
                      </div>
                   </div>
                 </FadeInWhenVisible>
               ))}
            </div>
         </div>
      </section>

      {/* Testimonials */}
      <section className="py-32 px-4 bg-slate-50">
         <div className="max-w-7xl mx-auto">
            <div className="flex flex-col md:flex-row justify-between items-end mb-20 gap-8">
               <div className="space-y-4">
                  <h2 className="text-5xl font-bold text-slate-900 font-serif leading-tight">Voices of Our <span className="text-primary-600 italic">Guests</span></h2>
               </div>
               <div className="flex items-center gap-1 text-amber-500 font-bold text-xl">
                  <Star fill="currentColor" /> <Star fill="currentColor" /> <Star fill="currentColor" /> <Star fill="currentColor" /> <Star fill="currentColor" />
                  <span className="ml-4 text-slate-500 text-sm font-medium">4.9/5 based on 2,000+ reviews</span>
               </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
               {testimonials.map((t, idx) => (
                 <FadeInWhenVisible key={idx} delay={idx * 0.1}>
                    <div className="p-12 rounded-[2.5rem] bg-white border border-slate-100 space-y-8 relative hover:scale-105 transition-transform duration-300 shadow-xl shadow-slate-200/50">
                       <span className="text-8xl text-primary-600/10 font-serif absolute top-0 left-6">"</span>
                       <p className="text-xl text-slate-700 italic leading-relaxed relative z-10 font-serif">{t.text}</p>
                       <div className="flex items-center gap-4 border-t border-slate-200 pt-6">
                          <img src={t.avatar} alt={t.name} className="w-14 h-14 rounded-2xl object-cover" />
                          <div>
                             <h4 className="font-bold text-slate-900 leading-none mb-1">{t.name}</h4>
                             <p className="text-xs text-slate-500 font-bold uppercase tracking-widest">{t.role}</p>
                          </div>
                       </div>
                    </div>
                 </FadeInWhenVisible>
               ))}
            </div>
         </div>
      </section>

      {/* Newsletter / Contact Section */}
      <section id="contact" className="pb-32 px-4 bg-white relative pt-20">
         <div className="max-w-7xl mx-auto bg-primary-600 rounded-[3rem] p-10 md:p-24 text-white flex flex-col lg:flex-row gap-20 items-center overflow-hidden shadow-[0_40px_100px_-20px_rgba(2,132,199,0.6)] relative">
            {/* Background pattern */}
            <div className="absolute top-0 right-0 w-full h-full opacity-10 pointer-events-none">
              <svg className="w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
                <path d="M0 100 C 20 0 50 0 100 100 Z" fill="white" />
              </svg>
            </div>

            <div className="relative z-10 flex-1 space-y-10">
               <h2 className="text-5xl md:text-7xl font-black leading-tight font-serif">Stay in <br /><span className="text-primary-100 underline decoration-white underline-offset-8">the Loop</span></h2>
               <p className="text-xl text-primary-500 max-w-md font-medium">Subscribe for exclusive offers, resort news, and special events delivered straight to your inbox.</p>
               <div className="flex flex-col sm:flex-row gap-4 p-3 bg-white/20 backdrop-blur-xl rounded-2xl border border-white/30 max-w-xl">
                  <input type="email" placeholder="concierge@luxehotel.com" className="bg-transparent border-none outline-none flex-1 px-4 text-white placeholder-white/50 text-lg" />
                  <Button className="bg-white text-primary-600 hover:bg-slate-100 border-none font-black rounded-xl px-12 py-4 shadow-xl">Join Now</Button>
               </div>
            </div>
            <div className="flex-1 space-y-8 relative z-10 w-full max-w-md">
               <div className="p-10 bg-white/10 backdrop-blur-xl rounded-[2.5rem] border border-white/20 space-y-10">
                  <h4 className="text-3xl font-bold font-serif">Contact Concierge</h4>
                  <div className="space-y-6">
                     <div className="flex items-center gap-6 group">
                        <div className="w-12 h-12 rounded-2xl bg-white/10 flex items-center justify-center border border-white/20 group-hover:bg-primary-500 transition-colors">
                          <Phone className="text-white" size={20} />
                        </div>
                        <span className="font-bold text-lg">+1 (888) LUX-HOTEL</span>
                     </div>
                     <div className="flex items-center gap-6 group">
                        <div className="w-12 h-12 rounded-2xl bg-white/10 flex items-center justify-center border border-white/20 group-hover:bg-primary-500 transition-colors">
                          <Mail className="text-white" size={20} />
                        </div>
                        <span className="font-bold text-lg">info@luxehotel.com</span>
                     </div>
                     <div className="flex items-center gap-6 group">
                        <div className="w-12 h-12 rounded-2xl bg-white/10 flex items-center justify-center border border-white/20 group-hover:bg-primary-500 transition-colors">
                          <MapPin className="text-white" size={20} />
                        </div>
                        <span className="font-bold text-lg leading-snug">Grand Avenue 5, Dream City,<br />NV 89109, USA</span>
                     </div>
                  </div>
               </div>
            </div>
         </div>
      </section>

      {/* Modern Footer */}
      <footer className="bg-white pt-24 pb-12 px-4 mt-20 border-t border-slate-100">
        <div className="max-w-7xl mx-auto border-b border-slate-100 pb-16 mb-12 grid grid-cols-1 md:grid-cols-4 gap-20">
          <div className="space-y-8">
            <Link to="/" className="flex items-center gap-3 group">
              <div className="bg-primary-600 p-2.5 rounded-2xl group-hover:rotate-12 transition-transform duration-300 shadow-lg shadow-primary-200">
                <Hotel className="text-white" size={24} />
              </div>
              <span className="text-2xl font-black tracking-tighter text-slate-800">
                Luxe<span className="text-primary-600">Hotel</span>
              </span>
            </Link>
            <p className="text-slate-500 leading-relaxed text-sm">
              Setting the gold standard for global hospitality since 1999. Where luxury is redefined and comfort is absolute.
            </p>
            <div className="flex gap-4">
               <button className="w-12 h-12 rounded-2xl border border-slate-100 shadow-sm flex items-center justify-center text-slate-400 hover:bg-primary-600 hover:text-white transition-all"><Facebook size={20} /></button>
               <button className="w-12 h-12 rounded-2xl border border-slate-100 shadow-sm flex items-center justify-center text-slate-400 hover:bg-primary-600 hover:text-white transition-all"><Twitter size={20} /></button>
               <button className="w-12 h-12 rounded-2xl border border-slate-100 shadow-sm flex items-center justify-center text-slate-400 hover:bg-primary-600 hover:text-white transition-all"><Instagram size={20} /></button>
            </div>
          </div>
          <div>
            <h4 className="font-black uppercase tracking-[0.3em] text-[10px] text-slate-900 mb-10">Explore</h4>
            <ul className="space-y-5 text-slate-500 font-bold text-xs uppercase tracking-widest">
              <li><button onClick={() => document.getElementById('hero').scrollIntoView({behavior: 'smooth'})} className="hover:text-primary-600 transition-colors">Home</button></li>
              <li><button onClick={() => document.getElementById('rooms').scrollIntoView({behavior: 'smooth'})} className="hover:text-primary-600 transition-colors">Rooms & Suites</button></li>
              <li><button onClick={() => document.getElementById('about').scrollIntoView({behavior: 'smooth'})} className="hover:text-primary-600 transition-colors">Our History</button></li>
              <li><button onClick={() => document.getElementById('gallery').scrollIntoView({behavior: 'smooth'})} className="hover:text-primary-600 transition-colors">Gallery</button></li>
            </ul>
          </div>
          <div>
            <h4 className="font-black uppercase tracking-[0.3em] text-[10px] text-slate-900 mb-10">Guest Services</h4>
            <ul className="space-y-5 text-slate-500 font-bold text-xs uppercase tracking-widest">
              <li><Link to="/help" className="hover:text-primary-600 transition-colors">Privacy Policy</Link></li>
              <li><Link to="/help" className="hover:text-primary-600 transition-colors">Terms of Use</Link></li>
              <li><Link to="/help" className="hover:text-primary-600 transition-colors">Cookie Settings</Link></li>
              <li><Link to="/help" className="hover:text-primary-600 transition-colors">Restaurant RSVP</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="font-black uppercase tracking-[0.3em] text-[10px] text-slate-900 mb-10">Location</h4>
            <div className="space-y-6 text-slate-500 font-bold text-xs uppercase tracking-widest">
               <p className="leading-relaxed">Grand Avenue 5, Dream City,<br />NV 89109, United States</p>
               <div className="p-8 bg-slate-50 rounded-3xl border border-slate-100 flex items-center justify-center h-28 italic text-slate-300 text-[10px] uppercase font-black">
                 Interactive Map View
               </div>
            </div>
          </div>
        </div>
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6 text-[10px] font-black text-slate-300 uppercase tracking-[0.3em]">
           <p>© 2024 LuxeHotel Group. All rights reserved.</p>
           <p className="text-primary-600/50 italic">Handcrafted by Antigravity Designs</p>
        </div>
      </footer>
    </div>
  );
};

export default Home;
