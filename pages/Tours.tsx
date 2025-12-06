import React, { useMemo } from 'react';
import { motion } from 'framer-motion';
import { useLocation } from 'react-router-dom';
import { Language, Tour } from '../types';
import { TEXTS, TOURS } from '../constants';
import { MapPin, Clock, DollarSign, Heart, ShoppingBag, Plane, ArrowRight } from 'lucide-react';
import { useGlobal } from '../context/GlobalContext';

interface ToursProps {
  lang: Language;
}

const Tours: React.FC<ToursProps> = ({ lang }) => {
  const { search } = useLocation();
  const query = new URLSearchParams(search);
  const searchTerm = query.get('q') || '';
  const filterTag = query.get('tag') || '';
  const maxBudget = query.get('budget');
  
  // New Search Params for Tickets
  const origin = query.get('origin');
  const dest = query.get('dest');
  const date = query.get('date');
  const pax = query.get('pax');
  
  const { addToCart, toggleFavorite, favorites, cart } = useGlobal();

  // If specific flight search is performed, generate dynamic "Tickets/Packages"
  const dynamicTours: Tour[] = useMemo(() => {
    if (origin && dest) {
        return [
            {
                id: 'gen-1',
                title: { en: `Flight: ${origin} to ${dest}`, ru: `Рейс: ${origin} — ${dest}` },
                price: 850,
                image: 'https://images.unsplash.com/photo-1436491865332-7a61a109cc05?q=80&w=1000&auto=format&fit=crop',
                description: { en: `Direct flight from ${origin} to ${dest}. Includes hotel transfer.`, ru: `Прямой рейс ${origin} - ${dest}. Включает трансфер в отель.` },
                duration: 'Flight + 5 Days',
                rating: 4.8,
                location: dest,
                tags: ['Flight', 'Dynamic']
            },
            {
                id: 'gen-2',
                title: { en: `Premium Pkg: ${origin} -> ${dest}`, ru: `Премиум: ${origin} -> ${dest}` },
                price: 1450,
                image: 'https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?q=80&w=1000&auto=format&fit=crop',
                description: { en: `Business class flight from ${origin} to ${dest} + 5 Star Hotel.`, ru: `Бизнес-класс ${origin} - ${dest} + Отель 5 звезд.` },
                duration: '7 Days',
                rating: 5.0,
                location: dest,
                tags: ['Luxury', 'Dynamic']
            },
            {
                id: 'gen-3',
                title: { en: `Budget Trip: ${dest}`, ru: `Эконом тур: ${dest}` },
                price: 520,
                image: 'https://images.unsplash.com/photo-1500835556837-99ac94a94552?q=80&w=1000&auto=format&fit=crop',
                description: { en: `Economy flight from ${origin} and hostel accommodation.`, ru: `Эконом перелет из ${origin} и проживание в хостеле.` },
                duration: '5 Days',
                rating: 4.2,
                location: dest,
                tags: ['Economy', 'Dynamic']
            }
        ];
    }
    return [];
  }, [origin, dest]);

  const displayedTours = useMemo(() => {
    // If we have dynamic results, show them. Otherwise filter static.
    if (dynamicTours.length > 0) return dynamicTours;

    return TOURS.filter(tour => {
      const matchesSearch = searchTerm 
        ? tour.title[lang].toLowerCase().includes(searchTerm.toLowerCase()) || 
          tour.location.toLowerCase().includes(searchTerm.toLowerCase())
        : true;
      const matchesTag = filterTag ? tour.tags?.includes(filterTag) : true;
      const matchesBudget = maxBudget ? tour.price <= parseInt(maxBudget) : true;
      
      return matchesSearch && matchesTag && matchesBudget;
    });
  }, [searchTerm, filterTag, maxBudget, lang, dynamicTours]);

  return (
    <div className="min-h-screen pt-32 pb-20 px-4">
      <div className="max-w-6xl mx-auto">
        <motion.div
           initial={{ opacity: 0, y: 20 }}
           animate={{ opacity: 1, y: 0 }}
           className="text-center mb-16"
        >
            <h1 className="text-6xl md:text-8xl font-bold text-slate-800 mb-4">
              {dynamicTours.length > 0 ? (lang === 'en' ? 'Found Tickets' : 'Найденные Билеты') : TEXTS.nav_tours[lang]}
            </h1>
            
            {origin && dest && (
                 <div className="flex items-center justify-center gap-4 text-2xl font-bold text-orange-500 bg-orange-50 inline-flex px-8 py-4 rounded-2xl mb-4">
                    <span className="uppercase">{origin}</span>
                    <Plane className="rotate-90" />
                    <span className="uppercase">{dest}</span>
                 </div>
            )}
            
            {searchTerm && <p className="text-xl text-slate-500">Searching for: <span className="font-bold text-orange-500">"{searchTerm}"</span></p>}
        </motion.div>

        {displayedTours.length === 0 ? (
           <div className="text-center py-20">
               <p className="text-2xl text-slate-400">No tours found matching your criteria. Try "Bali" or "Ski".</p>
           </div>
        ) : (
          <div className="space-y-24">
            {displayedTours.map((tour, index) => {
              const isFav = favorites.some(f => f.id === tour.id);
              const inCart = cart.some(c => c.id === tour.id);
              const isDynamic = tour.id.startsWith('gen-');

              return (
                <motion.div 
                  key={tour.id}
                  initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{ duration: 0.8 }}
                  className={`flex flex-col ${index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'} items-center gap-12 group`}
                >
                  {/* Image Side */}
                  <div className="w-full md:w-1/2 relative">
                    <div className="absolute inset-0 bg-orange-400 rounded-[3rem] transform rotate-3 group-hover:rotate-6 transition-transform duration-500 opacity-20 blur-xl"></div>
                    <div className="relative overflow-hidden rounded-[2rem] shadow-2xl aspect-[4/5] md:aspect-square">
                        <img 
                            src={tour.image} 
                            alt={tour.title[lang]} 
                            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                        />
                        <button 
                            onClick={() => toggleFavorite(tour)}
                            className="absolute top-6 right-6 p-4 bg-white/10 backdrop-blur-md rounded-full text-white hover:bg-white hover:text-rose-500 transition-colors border border-white/20"
                        >
                            <Heart fill={isFav ? "currentColor" : "none"} className={isFav ? "text-rose-500" : ""} />
                        </button>
                    </div>
                  </div>

                  {/* Text Side */}
                  <div className="w-full md:w-1/2 space-y-6">
                    {isDynamic ? (
                         <div className="inline-flex items-center gap-2 bg-blue-50 text-blue-600 px-3 py-1 rounded-full text-sm font-bold uppercase tracking-wider">
                            <Plane size={14} /> Flight Offer
                         </div>
                    ) : (
                        <div className="text-8xl font-bold text-slate-100 -mb-16 -ml-4 pointer-events-none select-none">
                            0{index + 1}
                        </div>
                    )}
                    
                    <h2 className="text-4xl md:text-5xl font-bold text-slate-800 relative z-10 leading-tight">{tour.title[lang]}</h2>
                    
                    <div className="flex flex-wrap gap-4 text-slate-600 font-medium relative z-10">
                        <span className="flex items-center gap-2 bg-slate-100 px-3 py-1 rounded-full"><MapPin size={18} /> {tour.location}</span>
                        <span className="flex items-center gap-2 bg-slate-100 px-3 py-1 rounded-full"><Clock size={18} /> {tour.duration}</span>
                        <span className="flex items-center gap-2 bg-slate-100 px-3 py-1 rounded-full"><DollarSign size={18} /> {tour.price}</span>
                    </div>
                    <p className="text-xl text-slate-700 leading-relaxed font-light glass-panel p-6 rounded-2xl bg-white/50 backdrop-blur-sm border border-slate-100 relative z-10">
                        {tour.description[lang]}
                    </p>
                    <motion.button 
                        onClick={() => addToCart(tour)}
                        whileHover={{ scale: 1.05, backgroundColor: '#ea580c' }}
                        whileTap={{ scale: 0.95 }}
                        className={`px-8 py-4 text-white rounded-xl font-bold tracking-wide shadow-lg flex items-center gap-2 ${inCart ? 'bg-green-600' : 'bg-slate-900'}`}
                    >
                        <ShoppingBag size={20} />
                        {inCart 
                            ? (lang === 'en' ? 'In Bag' : 'В корзине') 
                            : (lang === 'en' ? 'Book Ticket' : 'Забронировать')
                        }
                    </motion.button>
                  </div>
                </motion.div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};

export default Tours;