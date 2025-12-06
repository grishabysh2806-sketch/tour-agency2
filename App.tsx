import React, { useState } from 'react';
import { HashRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';

import Navbar from './components/Navbar';
import Footer from './components/Footer';
import LiveBackground from './components/LiveBackground';
import Home from './pages/Home';
import Tours from './pages/Tours';
import Destinations from './pages/Destinations';
import Blog from './pages/Blog';
import Cart from './pages/Cart';
import Account from './pages/Account';
import { Language } from './types';
import { GlobalProvider } from './context/GlobalContext';

const Content = () => {
    const location = useLocation();
    const [lang, setLang] = useState<Language>('en');

    const toggleLang = () => {
      setLang(prev => prev === 'en' ? 'ru' : 'en');
    };

    return (
        <div className="relative min-h-screen text-slate-900 selection:bg-orange-300 selection:text-orange-900">
          <LiveBackground />
          <Navbar lang={lang} toggleLang={toggleLang} />
          
          <AnimatePresence mode="wait">
            <Routes location={location} key={location.pathname}>
              <Route path="/" element={<Home lang={lang} />} />
              <Route path="/tours" element={<Tours lang={lang} />} />
              <Route path="/destinations" element={<Destinations lang={lang} />} />
              <Route path="/blog" element={<Blog lang={lang} />} />
              <Route path="/cart" element={<Cart lang={lang} />} />
              <Route path="/account" element={<Account lang={lang} />} />
            </Routes>
          </AnimatePresence>

          <Footer lang={lang} />
        </div>
    );
};

const App: React.FC = () => {
  return (
    <GlobalProvider>
        <Router>
            <Content />
        </Router>
    </GlobalProvider>
  );
};

export default App;