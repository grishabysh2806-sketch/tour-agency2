import React from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { Language } from '../types';
import { TEXTS, DESTINATIONS } from '../constants';
import { ArrowUpRight } from 'lucide-react';

interface DestinationsProps {
  lang: Language;
}

const Destinations: React.FC<DestinationsProps> = ({ lang }) => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen pt-32 pb-20 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
            <h1 className="text-6xl md:text-8xl font-bold text-slate-800 mb-4">{TEXTS.nav_destinations[lang]}</h1>
            <p className="text-xl text-slate-500">Choose your next horizon.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {DESTINATIONS.map((dest, i) => (
                <motion.div
                    key={dest.id}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.1 }}
                    onClick={() => navigate(`/tours?q=${dest.name.en}`)}
                    className="group relative h-[400px] md:h-[500px] rounded-[3rem] overflow-hidden cursor-pointer shadow-xl"
                >
                    <img 
                        src={dest.image} 
                        alt={dest.name[lang]} 
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" 
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
                    
                    <div className="absolute bottom-0 left-0 p-8 md:p-12 w-full">
                        <span className="text-orange-400 font-bold uppercase tracking-widest mb-2 block">{dest.region}</span>
                        <div className="flex justify-between items-end">
                            <h2 className="text-5xl md:text-6xl font-bold text-white">{dest.name[lang]}</h2>
                            <div className="w-16 h-16 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center text-white group-hover:bg-white group-hover:text-slate-900 transition-colors">
                                <ArrowUpRight size={32} />
                            </div>
                        </div>
                        <p className="text-white/60 mt-4 text-lg">{dest.tourCount} {TEXTS.nav_tours[lang]}</p>
                    </div>
                </motion.div>
            ))}
        </div>
      </div>
    </div>
  );
};

export default Destinations;
