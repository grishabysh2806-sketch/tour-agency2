import React from 'react';
import { motion } from 'framer-motion';
import { Language } from '../types';
import { TEXTS } from '../constants';
import { useGlobal } from '../context/GlobalContext';
import { Trash2, ShoppingBag, ArrowRight } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

interface CartProps {
  lang: Language;
}

const Cart: React.FC<CartProps> = ({ lang }) => {
  const { cart, removeFromCart } = useGlobal();
  const navigate = useNavigate();

  const total = cart.reduce((acc, item) => acc + item.price, 0);

  return (
    <div className="min-h-screen pt-32 pb-20 px-4">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl md:text-6xl font-bold text-slate-800 mb-8">{TEXTS.cart_title[lang]}</h1>

        {cart.length === 0 ? (
            <div className="text-center py-20 bg-white rounded-[2rem] border border-slate-100">
                <ShoppingBag size={64} className="mx-auto text-slate-200 mb-6" />
                <p className="text-2xl text-slate-400 mb-8">{TEXTS.cart_empty[lang]}</p>
                <button onClick={() => navigate('/tours')} className="bg-slate-900 text-white px-8 py-3 rounded-xl font-bold">Go Shopping</button>
            </div>
        ) : (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                <div className="md:col-span-2 space-y-4">
                    {cart.map(item => (
                        <motion.div 
                            layout
                            key={item.id} 
                            className="bg-white p-4 rounded-2xl shadow-sm border border-slate-100 flex gap-4 items-center"
                        >
                            <img src={item.image} alt={item.title[lang]} className="w-24 h-24 rounded-xl object-cover" />
                            <div className="flex-1">
                                <h3 className="font-bold text-lg text-slate-900">{item.title[lang]}</h3>
                                <p className="text-slate-500">{item.duration}</p>
                            </div>
                            <div className="text-right">
                                <p className="font-bold text-xl">${item.price}</p>
                                <button 
                                    onClick={() => removeFromCart(item.id)}
                                    className="text-red-400 hover:text-red-600 mt-2 p-2"
                                >
                                    <Trash2 size={18} />
                                </button>
                            </div>
                        </motion.div>
                    ))}
                </div>
                
                <div className="md:col-span-1">
                    <div className="bg-slate-900 text-white p-8 rounded-[2rem] sticky top-32">
                        <h3 className="text-2xl font-bold mb-6">{TEXTS.constr_total[lang]}</h3>
                        <div className="flex justify-between text-lg mb-4 opacity-70">
                            <span>Subtotal</span>
                            <span>${total}</span>
                        </div>
                        <div className="flex justify-between text-lg mb-8 opacity-70">
                            <span>Taxes</span>
                            <span>$0</span>
                        </div>
                        <div className="h-px bg-white/20 mb-8" />
                        <div className="flex justify-between text-3xl font-bold mb-8">
                            <span>Total</span>
                            <span>${total}</span>
                        </div>
                        <button className="w-full bg-orange-500 py-4 rounded-xl font-bold text-lg hover:bg-orange-600 transition-colors flex items-center justify-center gap-2">
                            {TEXTS.cart_checkout[lang]} <ArrowRight />
                        </button>
                    </div>
                </div>
            </div>
        )}
      </div>
    </div>
  );
};

export default Cart;
