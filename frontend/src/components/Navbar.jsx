import React, { useState, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Menu, X, Hotel } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import clsx from 'clsx';
import { twMerge } from 'tailwind-merge';
import Button from './Button';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', path: '/', id: 'hero' },
    { name: 'Rooms', path: '/', id: 'rooms' },
    { name: 'About', path: '/', id: 'about' },
    { name: 'Gallery', path: '/', id: 'gallery' },
    { name: 'Contact', path: '/', id: 'contact' },
  ];

  const handleNavClick = (id) => {
    setIsOpen(false);
    if (location.pathname !== '/') {
      navigate('/#' + id);
    } else {
      const el = document.getElementById(id);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  return (
    <nav 
      className={twMerge(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-300 border-b",
        scrolled ? "bg-white/80 backdrop-blur-lg border-slate-200 py-3 shadow-sm" : "bg-transparent border-transparent py-5"
      )}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16 items-center">
          <div className="flex items-center">
            <Link to="/" className="flex items-center gap-3 group">
              <div className={clsx(
                "p-2.5 rounded-2xl transition-all duration-300",
                scrolled ? "bg-primary-600 shadow-lg shadow-primary-200" : "bg-white/20 backdrop-blur-md shadow-2xl"
              )}>
                <Hotel className="text-white" size={24} />
              </div>
              <span className={clsx(
                "text-2xl font-black tracking-tighter transition-colors duration-300",
                scrolled ? "text-slate-800" : "text-white [text-shadow:_0_2px_10px_rgb(0_0_0_/_20%)]"
              )}>
                Luxe<span className="text-primary-600">Hotel</span>
              </span>
            </Link>
          </div>

          {/* Desktop Links */}
          <div className="hidden md:flex items-center gap-10">
            {navLinks.map((link) => (
              <button
                key={link.name}
                onClick={() => handleNavClick(link.id)}
                className={clsx(
                  'text-xs font-black uppercase tracking-[0.2em] transition-all hover:text-primary-500 relative group',
                  scrolled ? "text-slate-600" : "text-white [text-shadow:_0_2px_10px_rgb(0_0_0_/_30%)]"
                )}
              >
                {link.name}
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-primary-600 transition-all group-hover:w-full"></span>
              </button>
            ))}
            <Link to="/login">
              <Button 
                size="sm" 
                className={clsx(
                  "font-black uppercase tracking-widest text-[10px] px-8 py-3 rounded-xl transition-all",
                  scrolled 
                    ? "bg-slate-900 text-white hover:bg-black shadow-lg" 
                    : "bg-white text-primary-600 hover:bg-slate-100 border-none shadow-2xl shadow-black/20"
                )}
              >
                Login
              </Button>
            </Link>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden flex items-center">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className={clsx(
                "transition-colors p-2 rounded-xl",
                scrolled ? "text-slate-600" : "text-white"
              )}
            >
              {isOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-white border-b border-slate-100 shadow-2xl overflow-hidden"
          >
            <div className="px-6 py-10 space-y-8">
              {navLinks.map((link) => (
                <button
                  key={link.name}
                  onClick={() => handleNavClick(link.id)}
                  className="block w-full text-left text-xl font-black uppercase tracking-widest text-slate-800 hover:text-primary-600 transition-colors"
                >
                  {link.name}
                </button>
              ))}
              <div className="pt-8 flex flex-col gap-4">
                <Link to="/login" onClick={() => setIsOpen(false)}>
                  <Button className="w-full py-5 text-sm font-black uppercase tracking-widest rounded-2xl">Login Account</Button>
                </Link>
                <Link to="/register" onClick={() => setIsOpen(false)}>
                  <Button variant="secondary" className="w-full py-5 text-sm font-black uppercase tracking-widest rounded-2xl text-primary-600 bg-primary-50">Join the Club</Button>
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;
