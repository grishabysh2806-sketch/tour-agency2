import React from 'react';
import { Language } from '../types';

interface AIConciergeProps {
  lang: Language;
}

const AIConcierge: React.FC<AIConciergeProps> = ({ lang }) => {
  return (
    <div className="min-h-screen pt-32 pb-20 px-4 flex items-center justify-center">
       <div className="text-center">
         <h1 className="text-4xl font-bold text-slate-800 mb-4">
            {lang === 'en' ? 'Page not available' : 'Страница недоступна'}
         </h1>
       </div>
    </div>
  );
};

export default AIConcierge;