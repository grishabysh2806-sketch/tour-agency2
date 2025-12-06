import React, { useState, useRef } from 'react';
import { motion } from 'framer-motion';
import { Link, useNavigate } from 'react-router-dom';
import { 
  ArrowRight, Star, Search, MapPin, Calendar, 
  Users, DollarSign, Heart, Video, 
  MessageCircle, ShieldCheck, Plane
} from 'lucide-react';
import { Language } from '../types';
import { TEXTS, TOURS, BLOG_POSTS, REVIEWS } from '../constants';
import Sun3D from '../components/Sun3D';
import { useGlobal } from '../context/GlobalContext';

interface HomeProps {
  lang: Language;
}

const Home: React.FC<HomeProps> = ({ lang }) => {
  const navigate = useNavigate();
  const { addToCart, toggleFavorite, favorites } = useGlobal();
  
  // Search State
  const [origin, setOrigin] = useState('');
  const [destination, setDestination] = useState('');
  const [dateStart, setDateStart] = useState('');
  const [dateEnd, setDateEnd] = useState('');
  const [passengers, setPassengers] = useState('1');
  
  // Refs for focusing inputs on container click
  const originRef = useRef<HTMLInputElement>(null);
  const destRef = useRef<HTMLInputElement>(null);
  const dateStartRef = useRef<HTMLInputElement>(null);
  const dateEndRef = useRef<HTMLInputElement>(null);
  
  const [activeTab, setActiveTab] = useState('popular');
  
  // Constructor state
  const [constrStep, setConstrStep] = useState({ dest: 'Bali', hotel: '5 Star', extra: false });

  const handleSearch = () => {
    // Navigate with all params for ticket generation
    navigate(`/tours?origin=${origin}&dest=${destination}&date=${dateStart}&return=${dateEnd}&pax=${passengers}`);
  };

  const calculateTotal = () => {
    let base = constrStep.dest === 'Bali' ? 1200 : constrStep.dest === 'Tokyo' ? 2400 : 1800;
    if (constrStep.hotel === '5 Star') base += 500;
    if (constrStep.extra) base += 300;
    return base;
  };

  const handleConstructorAdd = () => {
      // Create a custom tour object
      const customTour = {
          id: `custom-${Date.now()}`,
          title: { en: `Custom Trip to ${constrStep.dest}`, ru: `Свой тур: ${constrStep.dest}` },
          price: calculateTotal(),
          image: 'https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?q=80&w=1000&auto=format&fit=crop',
          description: { en: `Custom built package including ${constrStep.hotel} hotel.`, ru: `Собранный пакет, включая отель ${constrStep.hotel}.` },
          duration: 'Custom',
          rating: 5.0,
          location: constrStep.dest
      };
      addToCart(customTour);
      alert(lang === 'en' ? 'Custom trip added to cart!' : 'Тур добавлен в корзину!');
  };

  return (
    <div className="min-h-screen">
      {/* 2. HERO SECTION WITH FLIGHT SEARCH */}
      <section className="relative pt-32 pb-20 px-4 md:px-8 min-h-[90vh] flex flex-col justify-center items-center overflow-hidden">
        
        {/* LIVE 3D SUN ANIMATION */}
        <Sun3D />

        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center max-w-6xl mx-auto mb-12 z-10 relative"
        >
          <h1 className="text-7xl md:text-9xl font-display font-black leading-[0.85] tracking-tighter mb-8 drop-shadow-2xl text-transparent bg-clip-text bg-gradient-to-r from-orange-600 via-rose-500 to-orange-600">
            {lang === 'en' ? 'CHASE THE SUN' : 'СЛЕДУЙ ЗА СОЛНЦЕМ'}
          </h1>
          <p className="text-xl md:text-2xl text-slate-600 font-medium max-w-2xl mx-auto bg-white/30 backdrop-blur-sm p-4 rounded-2xl">
            {lang === 'en' ? 'Forget the ordinary. Curated escape routes to paradise.' : 'Забудь о банальности. Маршруты побега в рай.'}
          </p>
        </motion.div>

        {/* Flight Search Bar Style */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.3 }}
          className="w-full max-w-6xl z-20 relative"
        >
           <div className="bg-white rounded-3xl md:rounded-full shadow-2xl p-3 flex flex-col md:flex-row gap-2 border border-slate-100">
               {/* Origin */}
               <div 
                  onClick={() => originRef.current?.focus()}
                  className="flex-1 px-6 py-3 border-b md:border-b-0 md:border-r border-slate-100 relative group cursor-pointer hover:bg-slate-50 transition-colors rounded-2xl md:rounded-l-full md:rounded-r-none"
               >
                  <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block mb-1 pointer-events-none">{TEXTS.search_from[lang]}</label>
                  <input 
                    ref={originRef}
                    type="text" 
                    value={origin}
                    onChange={(e) => setOrigin(e.target.value)}
                    placeholder="AMS"
                    className="w-full font-bold text-slate-800 outline-none uppercase placeholder-slate-300 bg-transparent text-lg"
                  />
               </div>

               {/* Destination */}
               <div 
                  onClick={() => destRef.current?.focus()}
                  className="flex-1 px-6 py-3 border-b md:border-b-0 md:border-r border-slate-100 cursor-pointer hover:bg-slate-50 transition-colors"
               >
                  <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block mb-1 pointer-events-none">{TEXTS.search_where[lang]}</label>
                  <input 
                    ref={destRef}
                    type="text" 
                    value={destination}
                    onChange={(e) => setDestination(e.target.value)}
                    placeholder={lang === 'en' ? "Bali" : "Бали"}
                    className="w-full font-bold text-slate-800 outline-none placeholder-slate-300 bg-transparent text-lg"
                  />
               </div>

               {/* Dates */}
               <div 
                  onClick={() => dateStartRef.current?.showPicker()}
                  className="flex-[0.8] px-6 py-3 border-b md:border-b-0 md:border-r border-slate-100 cursor-pointer hover:bg-slate-50 transition-colors"
               >
                  <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block mb-1 pointer-events-none">{TEXTS.search_when[lang]}</label>
                  <div className="flex items-center gap-2">
                     <Calendar size={18} className="text-slate-400"/>
                     <input 
                        ref={dateStartRef}
                        type="date" 
                        value={dateStart}
                        onChange={(e) => setDateStart(e.target.value)}
                        className="w-full font-bold text-slate-800 outline-none placeholder-slate-300 bg-transparent"
                     />
                  </div>
               </div>
               
                {/* Return Date */}
               <div 
                  onClick={() => dateEndRef.current?.showPicker()}
                  className="flex-[0.8] px-6 py-3 border-b md:border-b-0 md:border-r border-slate-100 cursor-pointer hover:bg-slate-50 transition-colors"
               >
                  <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block mb-1 pointer-events-none">{TEXTS.search_return[lang]}</label>
                   <div className="flex items-center gap-2">
                     <Calendar size={18} className="text-slate-400"/>
                     <input 
                        ref={dateEndRef}
                        type="date" 
                        value={dateEnd}
                        onChange={(e) => setDateEnd(e.target.value)}
                        className="w-full font-bold text-slate-800 outline-none placeholder-slate-300 bg-transparent"
                     />
                  </div>
               </div>

               {/* Passengers */}
               <div className="flex-[0.8] px-6 py-3 hover:bg-slate-50 transition-colors rounded-2xl md:rounded-none">
                  <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block mb-1 pointer-events-none">{TEXTS.search_passengers[lang]}</label>
                  <div className="relative">
                    <select 
                       value={passengers}
                       onChange={(e) => setPassengers(e.target.value)}
                       className="w-full font-bold text-slate-800 outline-none bg-transparent cursor-pointer appearance-none relative z-10"
                    >
                       <option value="1">1 Passenger</option>
                       <option value="2">2 Passengers</option>
                       <option value="3+">3+ Passengers</option>
                    </select>
                    <Users size={16} className="absolute right-0 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" />
                  </div>
               </div>

               {/* Button */}
               <div className="p-1">
                 <button 
                    onClick={handleSearch}
                    className="w-full h-full bg-orange-500 hover:bg-orange-600 text-white font-bold rounded-2xl md:rounded-full px-8 py-4 md:py-0 transition-all shadow-lg hover:shadow-orange-500/30 flex items-center justify-center gap-2 whitespace-nowrap active:scale-95"
                 >
                    {TEXTS.search_btn[lang]}
                 </button>
               </div>
           </div>
        </motion.div>
      </section>

      {/* 3. PERSONALIZED SHOWCASE */}
      <section className="py-20 px-4 md:px-12 max-w-8xl mx-auto">
         <div className="flex flex-col md:flex-row justify-between items-end mb-12">
            <div>
               <h2 className="text-4xl md:text-5xl font-display font-bold text-slate-900 mb-4">{TEXTS.sec_showcase[lang]}</h2>
               <div className="flex gap-4">
                  {['popular', 'hot', 'new'].map(tab => (
                     <button 
                       key={tab}
                       onClick={() => setActiveTab(tab)}
                       className={`px-4 py-2 rounded-full text-sm font-bold uppercase tracking-wider transition-all ${
                          activeTab === tab ? 'bg-orange-500 text-white shadow-lg shadow-orange-500/30' : 'bg-white text-slate-600 hover:bg-orange-50 border border-slate-100'
                       }`}
                     >
                       {tab}
                     </button>
                  ))}
               </div>
            </div>
            <div className="flex gap-2 mt-4 md:mt-0">
               <button onClick={() => navigate('/tours')} className="p-3 rounded-full bg-slate-900 text-white hover:bg-orange-600 transition-colors"><ArrowRight size={20}/></button>
            </div>
         </div>

         <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {TOURS.slice(0, 4).map((tour) => (
               <motion.div 
                 key={tour.id}
                 whileHover={{ y: -10 }}
                 className="group bg-white rounded-3xl overflow-hidden shadow-xl hover:shadow-2xl hover:shadow-orange-500/10 transition-all duration-300 relative border border-slate-100 flex flex-col"
               >
                  <div className="relative h-72 overflow-hidden">
                     <img src={tour.image} alt={tour.title[lang]} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                     <button 
                        onClick={(e) => { e.stopPropagation(); toggleFavorite(tour); }}
                        className={`absolute top-4 right-4 p-2 rounded-full text-white transition-colors ${favorites.find(f => f.id === tour.id) ? 'bg-rose-500' : 'bg-white/40 hover:bg-rose-500'}`}
                     >
                        <Heart size={20} fill={favorites.find(f => f.id === tour.id) ? "white" : "none"} />
                     </button>
                     {tour.discount && (
                        <span className="absolute top-4 left-4 bg-red-500 text-white text-xs font-bold px-3 py-1.5 rounded-full shadow-lg">-{tour.discount}%</span>
                     )}
                  </div>
                  <div className="p-6 flex-1 flex flex-col">
                     <div className="flex justify-between items-start mb-2">
                        <h3 className="text-xl font-bold text-slate-900 leading-tight">{tour.title[lang]}</h3>
                        <div className="flex items-center gap-1 text-orange-500 font-bold text-sm bg-orange-50 px-2 py-1 rounded"><Star size={14} fill="currentColor"/> {tour.rating}</div>
                     </div>
                     <p className="text-slate-500 text-sm mb-4 line-clamp-2">{tour.description[lang]}</p>
                     <div className="flex justify-between items-end border-t border-slate-100 pt-4 mt-auto">
                        <div>
                           <p className="text-xs text-slate-400 uppercase font-bold">Price</p>
                           <p className="text-2xl font-display font-bold text-slate-900">${tour.price}</p>
                        </div>
                        <button 
                            onClick={() => addToCart(tour)}
                            className="text-xs font-bold bg-slate-900 text-white px-4 py-2 rounded-lg hover:bg-orange-600 transition-colors"
                        >
                            + Add
                        </button>
                     </div>
                  </div>
               </motion.div>
            ))}
         </div>
      </section>

      {/* 4. INTERACTIVE MAP VISUALIZATION */}
      <section className="py-20 bg-slate-900 text-white overflow-hidden relative rounded-[3rem] mx-4 shadow-2xl">
         <div className="absolute inset-0 opacity-20 pointer-events-none">
            {/* Abstract Map Dots */}
         </div>
         <div className="max-w-7xl mx-auto px-4 relative z-10 flex flex-col items-center text-center">
             <h2 className="text-4xl md:text-5xl font-display font-bold mb-8">{TEXTS.sec_map[lang]}</h2>
             <div className="w-full max-w-4xl aspect-video bg-white/5 rounded-3xl border border-white/10 backdrop-blur-sm relative flex items-center justify-center overflow-hidden">
                 <img src="https://simplemaps.com/static/demos/resources/svg-library/svgs/world.svg" className="w-full h-full object-cover opacity-20 invert" alt="World Map" />
                 <p className="absolute top-4 left-4 text-white/50 font-mono text-xs uppercase tracking-widest">[ Interactive - Click Points ]</p>
                 
                 {/* Clickable Hotspot: Europe */}
                 <button 
                    onClick={() => navigate('/tours?q=Europe')}
                    className="absolute top-[28%] left-[53%] group cursor-pointer"
                 >
                    <div className="w-4 h-4 bg-orange-500 rounded-full animate-ping absolute" />
                    <div className="w-4 h-4 bg-orange-500 rounded-full relative z-10 box-shadow-glow" />
                    <div className="absolute left-6 top-1/2 -translate-y-1/2 bg-white text-slate-900 px-4 py-2 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity w-48 text-left shadow-xl pointer-events-none z-20">
                       <p className="font-bold">Europe</p>
                       <p className="text-xs text-slate-500">Explore Italy, France, Alps</p>
                    </div>
                 </button>

                 {/* Clickable Hotspot: Asia */}
                 <button 
                    onClick={() => navigate('/tours?q=Asia')}
                    className="absolute top-[35%] left-[75%] group cursor-pointer"
                 >
                    <div className="w-4 h-4 bg-orange-500 rounded-full animate-ping absolute animation-delay-500" />
                    <div className="w-4 h-4 bg-orange-500 rounded-full relative z-10 box-shadow-glow" />
                    <div className="absolute left-6 top-1/2 -translate-y-1/2 bg-white text-slate-900 px-4 py-2 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity w-48 text-left shadow-xl pointer-events-none z-20">
                       <p className="font-bold">Asia</p>
                       <p className="text-xs text-slate-500">Bali, Tokyo, Maldives</p>
                    </div>
                 </button>

                 {/* Clickable Hotspot: Americas */}
                 <button 
                    onClick={() => navigate('/tours?q=Americas')}
                    className="absolute top-[30%] left-[25%] group cursor-pointer"
                 >
                    <div className="w-4 h-4 bg-orange-500 rounded-full animate-ping absolute animation-delay-1000" />
                    <div className="w-4 h-4 bg-orange-500 rounded-full relative z-10 box-shadow-glow" />
                    <div className="absolute left-6 top-1/2 -translate-y-1/2 bg-white text-slate-900 px-4 py-2 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity w-48 text-left shadow-xl pointer-events-none z-20">
                       <p className="font-bold">Americas</p>
                       <p className="text-xs text-slate-500">USA, Brazil, Mexico</p>
                    </div>
                 </button>

             </div>
         </div>
      </section>

      {/* 5. TOUR CONSTRUCTOR */}
      <section className="py-20 px-4 max-w-7xl mx-auto">
         <h2 className="text-4xl md:text-5xl font-display font-bold text-center text-slate-900 mb-12">{TEXTS.sec_constructor[lang]}</h2>
         <div className="flex flex-col lg:flex-row gap-12 items-center">
            <div className="w-full lg:w-1/2">
                <div className="bg-white rounded-[2rem] p-8 shadow-2xl border border-slate-100">
                    {/* Step 1 */}
                    <div className="mb-8">
                       <h4 className="text-sm font-bold text-slate-400 uppercase mb-4">{TEXTS.constr_step1[lang]}</h4>
                       <div className="flex gap-4">
                          {['Bali', 'Tokyo', 'Paris'].map(city => (
                             <button 
                                key={city} 
                                onClick={() => setConstrStep({...constrStep, dest: city})}
                                className={`flex-1 py-4 rounded-xl font-bold border-2 transition-all ${
                                   constrStep.dest === city ? 'border-orange-500 bg-orange-50 text-orange-700' : 'border-slate-100 text-slate-500 hover:border-slate-300'
                                }`}
                             >
                                {city}
                             </button>
                          ))}
                       </div>
                    </div>

                    {/* Step 2 */}
                    <div className="mb-8">
                       <h4 className="text-sm font-bold text-slate-400 uppercase mb-4">{TEXTS.constr_step2[lang]}</h4>
                       <div className="grid grid-cols-2 gap-4">
                          {['3 Star', '5 Star'].map(h => (
                             <button 
                                key={h} 
                                onClick={() => setConstrStep({...constrStep, hotel: h})}
                                className={`py-3 rounded-xl font-medium border transition-all ${
                                   constrStep.hotel === h ? 'bg-slate-900 text-white border-slate-900' : 'bg-white text-slate-600 border-slate-200 hover:border-slate-300'
                                }`}
                             >
                                {h}
                             </button>
                          ))}
                       </div>
                    </div>

                    {/* Step 3 */}
                    <div className="mb-8">
                       <h4 className="text-sm font-bold text-slate-400 uppercase mb-4">{TEXTS.constr_step3[lang]}</h4>
                       <label className="flex items-center gap-4 cursor-pointer p-4 rounded-xl border border-slate-200 hover:border-orange-300 transition-colors bg-slate-50">
                          <div className={`w-6 h-6 rounded-md border-2 flex items-center justify-center transition-colors ${constrStep.extra ? 'bg-orange-500 border-orange-500' : 'border-slate-300 bg-white'}`}>
                             {constrStep.extra && <div className="w-2 h-2 bg-white rounded-full" />}
                          </div>
                          <input type="checkbox" className="hidden" onChange={() => setConstrStep({...constrStep, extra: !constrStep.extra})} checked={constrStep.extra} />
                          <span className="font-medium text-slate-700">Add VIP Transfer & Insurance (+$300)</span>
                       </label>
                    </div>

                    {/* Result */}
                    <div className="pt-8 border-t border-slate-100 flex justify-between items-center">
                       <div>
                          <p className="text-sm text-slate-400">{TEXTS.constr_total[lang]}</p>
                          <p className="text-4xl font-display font-bold text-slate-900">${calculateTotal()}</p>
                       </div>
                       <button 
                        onClick={handleConstructorAdd}
                        className="px-8 py-4 bg-orange-500 text-white rounded-xl font-bold shadow-lg hover:shadow-orange-500/30 hover:scale-105 transition-all"
                       >
                          {TEXTS.constr_save[lang]}
                       </button>
                    </div>
                </div>
            </div>
            
            <div className="w-full lg:w-1/2 relative">
               <div className="absolute inset-0 bg-gradient-to-tr from-orange-400 to-rose-400 rounded-full filter blur-[80px] opacity-20"></div>
               <img 
                  src="https://images.unsplash.com/photo-1507525428034-b723cf961d3e?q=80&w=1000&auto=format&fit=crop" 
                  alt="Custom Trip" 
                  className="relative z-10 rounded-[3rem] shadow-2xl rotate-2 hover:rotate-0 transition-transform duration-500 border-4 border-white"
               />
            </div>
         </div>
      </section>

      {/* 6. BLOG & INSPIRATION */}
      <section className="py-20 px-4 md:px-12 bg-slate-50">
         <div className="max-w-7xl mx-auto">
            <div className="flex justify-between items-center mb-12">
               <h2 className="text-4xl font-display font-bold text-slate-900">{TEXTS.sec_blog[lang]}</h2>
               <Link to="/blog" className="text-orange-600 font-bold hover:underline flex items-center gap-1">View All <ArrowRight size={16}/></Link>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
               {BLOG_POSTS.slice(0, 3).map((post) => (
                  <Link to="/blog" key={post.id} className="group cursor-pointer">
                     <div className="overflow-hidden rounded-3xl mb-4 h-64 shadow-md">
                        <img src={post.image} alt={post.title[lang]} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                     </div>
                     <span className="text-xs font-bold text-orange-600 bg-orange-100 px-2 py-1 rounded mb-2 inline-block uppercase tracking-widest">{post.category[lang]}</span>
                     <h3 className="text-2xl font-bold text-slate-900 mt-2 mb-2 group-hover:text-orange-600 transition-colors leading-tight">{post.title[lang]}</h3>
                     <p className="text-sm text-slate-400 font-medium">{post.date}</p>
                  </Link>
               ))}
            </div>
         </div>
      </section>

      {/* 7. LOYALTY PROGRAM */}
      <section className="py-20 px-4">
         <div className="max-w-6xl mx-auto bg-gradient-to-r from-slate-900 to-slate-800 rounded-[3rem] p-12 md:p-20 text-white relative overflow-hidden shadow-2xl">
            <div className="absolute top-0 right-0 w-96 h-96 bg-orange-400 rounded-full mix-blend-overlay filter blur-[100px] opacity-30"></div>
            <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-12">
               <div className="max-w-lg text-center md:text-left">
                  <h2 className="text-4xl md:text-6xl font-display font-bold mb-6 text-white">{TEXTS.sec_loyalty[lang]}</h2>
                  <p className="text-lg opacity-80 mb-8 leading-relaxed">
                     {lang === 'en' 
                        ? 'Earn 5% back on every trip. Unlock Silver and Gold tiers for exclusive access and free upgrades.' 
                        : 'Получайте 5% кешбэка. Откройте уровни Silver и Gold для эксклюзивного доступа и апгрейдов.'}
                  </p>
                  <div className="flex gap-4 justify-center md:justify-start">
                     <button onClick={() => navigate('/account')} className="px-8 py-4 bg-white text-slate-900 rounded-full font-bold hover:bg-orange-50 transition-colors shadow-lg">Join Club</button>
                  </div>
               </div>
               <div className="flex gap-4">
                  <div className="w-32 h-48 bg-gradient-to-br from-amber-200 to-amber-500 rounded-2xl shadow-2xl transform -rotate-6 flex flex-col justify-end p-4 border border-amber-200/50">
                     <span className="font-bold text-amber-900 tracking-wider">GOLD</span>
                  </div>
                  <div className="w-32 h-48 bg-gradient-to-br from-slate-300 to-slate-500 rounded-2xl shadow-2xl transform rotate-6 flex flex-col justify-end p-4 translate-y-8 border border-slate-400/50">
                     <span className="font-bold text-slate-900 tracking-wider">SILVER</span>
                  </div>
               </div>
            </div>
         </div>
      </section>

      {/* 8. CALENDAR & EVENTS */}
      <section className="py-20 px-4 max-w-7xl mx-auto">
         <h2 className="text-4xl font-display font-bold text-slate-900 mb-12 text-center">{TEXTS.sec_calendar[lang]}</h2>
         <div className="flex overflow-x-auto gap-6 pb-8 snap-x no-scrollbar">
            {['JAN', 'FEB', 'MAR', 'APR', 'MAY', 'JUN'].map((month, i) => (
               <div key={month} onClick={() => navigate(`/tours?month=${month}`)} className="snap-center min-w-[220px] h-[320px] bg-white rounded-3xl p-6 shadow-xl flex flex-col justify-between border border-slate-100 hover:border-orange-300 transition-colors group cursor-pointer relative overflow-hidden">
                  <div className="absolute top-0 right-0 w-24 h-24 bg-orange-100 rounded-bl-full -mr-8 -mt-8 opacity-50 group-hover:scale-150 transition-transform duration-500"></div>
                  <h3 className="text-6xl font-display font-black text-slate-100 group-hover:text-orange-500/20 transition-colors z-10">{month}</h3>
                  <div className="z-10 relative">
                     <span className="bg-green-100 text-green-700 text-xs font-bold px-2 py-1 rounded mb-2 inline-block">Low Prices</span>
                     <p className="font-bold text-2xl text-slate-800 leading-tight mb-1">{i % 2 === 0 ? 'Skiing in Alps' : 'Cherry Blossom'}</p>
                     <p className="text-xs text-slate-500 font-medium">Best time for travel</p>
                  </div>
               </div>
            ))}
         </div>
      </section>

      {/* 9. SOCIAL PROOF */}
      <section className="py-20 px-4 bg-orange-50/50">
         <div className="max-w-7xl mx-auto">
            <div className="flex flex-col md:flex-row justify-between items-center mb-16 gap-8">
               <div className="text-center md:text-left">
                   <h2 className="text-4xl font-display font-bold text-slate-900">{TEXTS.sec_proof[lang]}</h2>
                   <div className="flex items-center gap-2 mt-4 text-green-700 font-bold bg-green-100 px-4 py-2 rounded-full inline-flex border border-green-200">
                      <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
                      47 tours booked today
                   </div>
               </div>
               <div className="flex gap-12 text-center">
                  <div>
                     <p className="text-5xl font-display font-bold text-slate-900">15k+</p>
                     <p className="text-sm font-bold text-slate-400 uppercase tracking-widest mt-2">Happy Clients</p>
                  </div>
                  <div>
                     <p className="text-5xl font-display font-bold text-slate-900">4.9</p>
                     <p className="text-sm font-bold text-slate-400 uppercase tracking-widest mt-2">Avg Rating</p>
                  </div>
               </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
               {REVIEWS.map(review => (
                  <div key={review.id} className="bg-white p-8 rounded-[2rem] shadow-sm border border-slate-100 flex gap-6 hover:shadow-lg transition-shadow">
                     <img src={review.avatar} alt={review.user} className="w-16 h-16 rounded-full object-cover border-4 border-slate-50" />
                     <div>
                        <h4 className="font-bold text-lg text-slate-900">{review.user}</h4>
                        <div className="flex text-yellow-400 mb-3">
                           {[...Array(5)].map((_, i) => <Star key={i} size={14} fill="currentColor" />)}
                        </div>
                        <p className="text-slate-600 italic leading-relaxed">"{review.text[lang]}"</p>
                        <p className="text-xs text-orange-500 mt-4 font-bold uppercase tracking-wider">Tour: {review.tourName[lang]}</p>
                     </div>
                  </div>
               ))}
            </div>
         </div>
      </section>

      {/* 10. EXPERT HELP */}
      <section className="py-20 px-4 max-w-5xl mx-auto text-center">
         <h2 className="text-4xl font-display font-bold text-slate-900 mb-12">{TEXTS.sec_help[lang]}</h2>
         <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <button className="group flex flex-col items-center justify-center gap-6 p-8 bg-white rounded-[2.5rem] shadow-xl shadow-slate-200/50 hover:shadow-2xl hover:-translate-y-2 transition-all border border-slate-50">
               <div className="w-16 h-16 bg-blue-50 text-blue-600 rounded-2xl flex items-center justify-center group-hover:bg-blue-600 group-hover:text-white transition-colors">
                  <MessageCircle size={28} />
               </div>
               <span className="font-bold text-slate-800 text-lg">Live Chat</span>
            </button>
            <button className="group flex flex-col items-center justify-center gap-6 p-8 bg-white rounded-[2.5rem] shadow-xl shadow-slate-200/50 hover:shadow-2xl hover:-translate-y-2 transition-all border border-slate-50">
               <div className="w-16 h-16 bg-green-50 text-green-600 rounded-2xl flex items-center justify-center group-hover:bg-green-600 group-hover:text-white transition-colors">
                  <Video size={28} />
               </div>
               <span className="font-bold text-slate-800 text-lg">Video Call</span>
            </button>
            <button className="group flex flex-col items-center justify-center gap-6 p-8 bg-white rounded-[2.5rem] shadow-xl shadow-slate-200/50 hover:shadow-2xl hover:-translate-y-2 transition-all border border-slate-50">
               <div className="w-16 h-16 bg-orange-50 text-orange-600 rounded-2xl flex items-center justify-center group-hover:bg-orange-600 group-hover:text-white transition-colors">
                  <ShieldCheck size={28} />
               </div>
               <span className="font-bold text-slate-800 text-lg">Guarantee</span>
            </button>
         </div>
      </section>
    </div>
  );
};

export default Home;