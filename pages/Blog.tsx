import React from 'react';
import { motion } from 'framer-motion';
import { Language } from '../types';
import { TEXTS, BLOG_POSTS } from '../constants';
import { User, Calendar } from 'lucide-react';

interface BlogProps {
  lang: Language;
}

const Blog: React.FC<BlogProps> = ({ lang }) => {
  return (
    <div className="min-h-screen pt-32 pb-20 px-4">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-6xl md:text-8xl font-bold text-center text-slate-800 mb-16">{TEXTS.nav_blog[lang]}</h1>

        <div className="space-y-16">
            {BLOG_POSTS.map((post, i) => (
                <motion.article 
                    key={post.id}
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    className="bg-white rounded-[2rem] p-4 md:p-8 shadow-xl border border-slate-100"
                >
                    <div className="h-64 md:h-96 rounded-[1.5rem] overflow-hidden mb-8 relative">
                         <img src={post.image} alt={post.title[lang]} className="w-full h-full object-cover hover:scale-105 transition-transform duration-700" />
                         <span className="absolute top-6 left-6 bg-white/90 backdrop-blur px-4 py-2 rounded-lg font-bold text-slate-900 uppercase tracking-widest text-sm">
                             {post.category[lang]}
                         </span>
                    </div>
                    <div className="px-4">
                        <div className="flex items-center gap-6 text-slate-400 text-sm font-bold uppercase tracking-wider mb-4">
                            <span className="flex items-center gap-2"><Calendar size={16} /> {post.date}</span>
                            <span className="flex items-center gap-2"><User size={16} /> {post.author}</span>
                        </div>
                        <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4 leading-tight hover:text-orange-600 transition-colors cursor-pointer">{post.title[lang]}</h2>
                        <p className="text-xl text-slate-500 leading-relaxed mb-6">{post.excerpt[lang]}</p>
                        <button className="text-orange-600 font-bold text-lg hover:underline">Read Article</button>
                    </div>
                </motion.article>
            ))}
        </div>
      </div>
    </div>
  );
};

export default Blog;
