import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion, useScroll, useMotionValueEvent } from 'framer-motion';
import { Globe, User, Heart, ShoppingBag, Menu, X } from 'lucide-react';
import { Language } from '../types';
import { TEXTS } from '../constants';
import { useGlobal } from '../context/GlobalContext';

interface NavbarProps {
  lang: Language;
  toggleLang: () => void;
}

const Navbar: React.FC<NavbarProps> = ({ lang, toggleLang }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const { scrollY } = useScroll();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { cart, favorites, user } = useGlobal();
  const navigate = useNavigate();

  useMotionValueEvent(scrollY, "change", (latest) => {
    setIsScrolled(latest > 50);
  });

  const navLinks = [
    { label: TEXTS.nav_destinations[lang], path: '/destinations' },
    { label: TEXTS.nav_tours[lang], path: '/tours' },
    { label: TEXTS.nav_blog[lang], path: '/blog' },
  ];

  return (
    <>
      <motion.nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled ? 'bg-white/80 backdrop-blur-md shadow-lg py-2' : 'bg-transparent py-6'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 md:px-8 flex justify-between items-center">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2 group">
            <div className="w-8 h-8 rounded-full bg-orange-500 group-hover:scale-110 transition-transform" />
            <span className="font-display font-bold text-2xl tracking-tighter text-slate-900">
              HELIOS
            </span>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden lg:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link 
                key={link.label} 
                to={link.path}
                className="text-sm font-medium text-slate-700 hover:text-orange-600 transition-colors uppercase tracking-wide"
              >
                {link.label}
              </Link>
            ))}
          </div>

          {/* Right Actions */}
          <div className="hidden lg:flex items-center gap-6">
            <div className="flex items-center gap-4 text-slate-700">
               <button onClick={() => navigate('/account')} className="hover:text-orange-500 relative">
                  <Heart size={20} />
                  {favorites.length > 0 && <span className="absolute -top-2 -right-2 bg-rose-500 text-white text-[10px] w-4 h-4 rounded-full flex items-center justify-center">{favorites.length}</span>}
               </button>
               <button onClick={() => navigate('/cart')} className="hover:text-orange-500 relative">
                  <ShoppingBag size={20} />
                  {cart.length > 0 && <span className="absolute -top-2 -right-2 bg-orange-500 text-white text-[10px] w-4 h-4 rounded-full flex items-center justify-center">{cart.length}</span>}
               </button>
               <button onClick={() => navigate('/account')} className="hover:text-orange-500 flex items-center gap-2">
                  <User size={20} />
                  {user && <span className="text-xs font-bold">{user.name.split(' ')[0]}</span>}
               </button>
               <button onClick={toggleLang} className="flex items-center gap-1 font-mono text-xs hover:text-orange-500 border-l border-slate-300 pl-4">
                  <Globe size={16} /> {lang.toUpperCase()}
               </button>
            </div>
          </div>

          {/* Mobile Toggle */}
          <button 
            className="lg:hidden text-slate-800"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <X /> : <Menu />}
          </button>
        </div>
      </motion.nav>

      {/* Mobile Menu Overlay */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-40 bg-white/95 backdrop-blur-xl pt-24 px-8 flex flex-col gap-6 lg:hidden">
           {navLinks.map((link) => (
              <Link 
                key={link.label} 
                to={link.path}
                onClick={() => setMobileMenuOpen(false)}
                className="text-2xl font-display font-bold text-slate-900"
              >
                {link.label}
              </Link>
            ))}
            <Link to="/cart" onClick={() => setMobileMenuOpen(false)} className="text-xl font-bold flex items-center gap-2"><ShoppingBag /> Cart ({cart.length})</Link>
            <Link to="/account" onClick={() => setMobileMenuOpen(false)} className="text-xl font-bold flex items-center gap-2"><User /> Account</Link>
            <div className="h-px bg-slate-200 w-full my-4" />
             <button onClick={toggleLang} className="flex items-center gap-2 text-xl font-medium">
                  <Globe size={24} /> Switch to {lang === 'en' ? 'Russian' : 'English'}
             </button>
        </div>
      )}
    </>
  );
};

export default Navbar;