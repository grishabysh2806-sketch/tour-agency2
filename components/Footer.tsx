import React from 'react';
import { Language } from '../types';
import { TEXTS } from '../constants';
import { Facebook, Instagram, Twitter, CreditCard } from 'lucide-react';

interface FooterProps {
  lang: Language;
}

const Footer: React.FC<FooterProps> = ({ lang }) => {
  return (
    <footer className="bg-slate-900 text-slate-300 pt-16 pb-8 rounded-t-[3rem] mt-20 relative overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-orange-500 via-rose-500 to-purple-500" />
      
      <div className="max-w-7xl mx-auto px-6 md:px-12 grid grid-cols-1 md:grid-cols-4 gap-12">
        {/* Brand */}
        <div className="space-y-4">
          <h2 className="text-3xl font-display font-bold text-white tracking-tighter">HELIOS</h2>
          <p className="text-sm opacity-60 max-w-xs">
            {lang === 'en' 
              ? 'Creating memories that shine brighter than the sun. Your premium travel partner since 2010.'
              : 'Создаем воспоминания ярче солнца. Ваш премиум партнер с 2010 года.'}
          </p>
          <div className="flex gap-4 pt-4">
            <Instagram className="hover:text-orange-400 cursor-pointer" />
            <Facebook className="hover:text-blue-500 cursor-pointer" />
            <Twitter className="hover:text-sky-400 cursor-pointer" />
          </div>
        </div>

        {/* Links */}
        <div>
          <h3 className="text-white font-bold mb-4">{TEXTS.nav_tours[lang]}</h3>
          <ul className="space-y-2 text-sm">
            <li className="hover:text-white cursor-pointer">Europe</li>
            <li className="hover:text-white cursor-pointer">Asia</li>
            <li className="hover:text-white cursor-pointer">Exotic Islands</li>
            <li className="hover:text-white cursor-pointer">Ski Resorts</li>
          </ul>
        </div>

        <div>
           <h3 className="text-white font-bold mb-4">{TEXTS.sec_help[lang]}</h3>
           <ul className="space-y-2 text-sm">
            <li className="hover:text-white cursor-pointer">FAQ</li>
            <li className="hover:text-white cursor-pointer">{TEXTS.footer_policy[lang]}</li>
            <li className="hover:text-white cursor-pointer">Support 24/7</li>
          </ul>
        </div>

        {/* Contacts */}
        <div>
           <h3 className="text-white font-bold mb-4">{TEXTS.nav_contacts[lang]}</h3>
           <div className="space-y-2 text-sm">
             <p>+1 (800) HELIOS</p>
             <p>hello@helios-travels.com</p>
             <p>123 Sunshine Blvd, Miami, FL</p>
           </div>
           <div className="mt-6 flex gap-2 opacity-50">
             <CreditCard /> 
             {/* Icons representing Visa/Mastercard */}
             <div className="w-8 h-5 bg-white/20 rounded-sm" />
             <div className="w-8 h-5 bg-white/20 rounded-sm" />
           </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 md:px-12 mt-16 pt-8 border-t border-white/10 text-center text-xs opacity-40 font-mono">
        {TEXTS.footer_copy[lang]}
      </div>
    </footer>
  );
};

export default Footer;