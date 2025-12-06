import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Language } from '../types';
import { TEXTS } from '../constants';
import { useGlobal } from '../context/GlobalContext';
import { User, LogOut, Package, Heart } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

interface AccountProps {
  lang: Language;
}

const Account: React.FC<AccountProps> = ({ lang }) => {
  const { user, login, logout, favorites, toggleFavorite } = useGlobal();
  const [tab, setTab] = useState<'profile' | 'favorites'>('profile');
  const navigate = useNavigate();

  if (!user) {
      return (
          <div className="min-h-screen pt-32 flex items-center justify-center px-4">
              <div className="bg-white p-12 rounded-[2rem] shadow-2xl text-center max-w-md w-full">
                  <User size={64} className="mx-auto text-orange-500 mb-6" />
                  <h1 className="text-3xl font-bold mb-4">{TEXTS.acc_login[lang]}</h1>
                  <p className="text-slate-500 mb-8">Access your bookings and exclusive deals.</p>
                  <button 
                    onClick={login}
                    className="w-full bg-slate-900 text-white py-4 rounded-xl font-bold text-lg hover:bg-orange-600 transition-colors"
                  >
                      Sign In with Helios
                  </button>
              </div>
          </div>
      )
  }

  return (
    <div className="min-h-screen pt-32 pb-20 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col md:flex-row gap-8">
            {/* Sidebar */}
            <div className="w-full md:w-1/3">
                <div className="bg-white p-8 rounded-[2rem] shadow-lg text-center mb-8">
                    <img src={user.avatar} alt={user.name} className="w-32 h-32 rounded-full mx-auto mb-4 border-4 border-orange-100" />
                    <h2 className="text-2xl font-bold text-slate-900">{user.name}</h2>
                    <p className="text-slate-500 mb-4">{user.email}</p>
                    <span className="bg-amber-100 text-amber-800 px-3 py-1 rounded-full text-sm font-bold uppercase tracking-wider">{user.tier} Member</span>
                </div>
                
                <div className="flex flex-col gap-2">
                    <button 
                        onClick={() => setTab('profile')}
                        className={`p-4 rounded-xl font-bold text-left flex items-center gap-3 ${tab === 'profile' ? 'bg-slate-900 text-white' : 'bg-white text-slate-600 hover:bg-slate-50'}`}
                    >
                        <Package size={20} /> My Orders
                    </button>
                    <button 
                        onClick={() => setTab('favorites')}
                        className={`p-4 rounded-xl font-bold text-left flex items-center gap-3 ${tab === 'favorites' ? 'bg-slate-900 text-white' : 'bg-white text-slate-600 hover:bg-slate-50'}`}
                    >
                        <Heart size={20} /> {TEXTS.acc_favorites[lang]}
                    </button>
                    <button 
                        onClick={logout}
                        className="p-4 rounded-xl font-bold text-left flex items-center gap-3 bg-red-50 text-red-600 hover:bg-red-100"
                    >
                        <LogOut size={20} /> Logout
                    </button>
                </div>
            </div>

            {/* Content */}
            <div className="w-full md:w-2/3">
                {tab === 'profile' && (
                    <div className="space-y-6">
                        <h2 className="text-3xl font-bold text-slate-800">Booking History</h2>
                        <div className="bg-white p-8 rounded-[2rem] border border-slate-100 text-center py-20">
                            <p className="text-slate-400">No active bookings. Time to change that?</p>
                            <button onClick={() => navigate('/tours')} className="mt-4 text-orange-600 font-bold hover:underline">Browse Tours</button>
                        </div>
                    </div>
                )}

                {tab === 'favorites' && (
                    <div className="space-y-6">
                        <h2 className="text-3xl font-bold text-slate-800">{TEXTS.acc_favorites[lang]}</h2>
                        {favorites.length === 0 ? (
                            <p className="text-slate-400">Your wishlist is empty.</p>
                        ) : (
                            <div className="grid grid-cols-1 gap-4">
                                {favorites.map(tour => (
                                    <div key={tour.id} className="bg-white p-4 rounded-2xl flex gap-4 items-center shadow-sm">
                                        <img src={tour.image} className="w-20 h-20 rounded-xl object-cover" alt="" />
                                        <div className="flex-1">
                                            <h4 className="font-bold text-slate-900">{tour.title[lang]}</h4>
                                            <p className="text-sm text-slate-500">${tour.price}</p>
                                        </div>
                                        <button onClick={() => toggleFavorite(tour)} className="p-2 text-rose-500 hover:bg-rose-50 rounded-full">
                                            <Heart fill="currentColor" />
                                        </button>
                                        <button onClick={() => navigate('/tours')} className="bg-slate-900 text-white px-4 py-2 rounded-lg text-sm font-bold">View</button>
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>
                )}
            </div>
        </div>
      </div>
    </div>
  );
};

export default Account;
