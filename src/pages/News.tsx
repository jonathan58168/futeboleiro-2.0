
import React, { useState, useEffect } from 'react';
import { MOCK_NEWS } from '@/mockData';
import SectionTitle from '@/components/SectionTitle';
import NewsCard from '@/components/NewsCard';
import SEO from '@/components/SEO';
import { motion } from 'framer-motion';

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1
    }
  }
};

const News: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState('Tudo');

  const categories = ['Tudo', 'Brasileirão', 'Champions', 'Mercado', 'Lesões', 'Internacional'];

  const featured = MOCK_NEWS[0];
  const rest = MOCK_NEWS.slice(1);

  return (
    <div className="space-y-10 pb-12">
      <SEO 
        title="Últimas Notícias" 
        description="Fique por dentro de tudo o que acontece no mundo do futebol: contratações, lesões, resultados e bastidores."
      />
      <div className="flex items-center gap-3 overflow-x-auto no-scrollbar pb-2 -mx-4 px-4">
        {categories.map(cat => (
          <button
            key={cat}
            onClick={() => setActiveCategory(cat)}
            className={`px-6 py-3 rounded-2xl text-[10px] font-black uppercase tracking-[0.2em] transition-all border whitespace-nowrap ${activeCategory === cat ? 'bg-blue-600 border-blue-500 text-white shadow-xl shadow-blue-900/30' : 'bg-slate-800/50 text-slate-500 border-slate-700/50 hover:text-slate-300'}`}
          >
            {cat}
          </button>
        ))}
      </div>

      <motion.section
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5 }}
      >
        <div className="relative group cursor-pointer overflow-hidden rounded-[3rem] bg-slate-900 border border-slate-700/50 shadow-2xl">
          <div className="aspect-[16/9] md:aspect-[21/9] w-full relative overflow-hidden">
            <img src={featured.image} alt={featured.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-1000 ease-out" />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/40 to-transparent"></div>
          </div>
          <div className="absolute inset-0 p-8 md:p-12 flex flex-col justify-end gap-4">
            <motion.span 
              initial={{ x: -20, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ delay: 0.3 }}
              className="px-4 py-2 bg-blue-600 text-[10px] font-black uppercase tracking-[0.3em] w-fit rounded-xl shadow-[0_10px_20px_rgba(37,99,235,0.3)]"
            >
              {featured.category}
            </motion.span>
            <motion.h1 
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.4 }}
              className="text-2xl md:text-5xl font-black leading-tight text-white uppercase italic tracking-tighter max-w-4xl"
            >
              {featured.title}
            </motion.h1>
            <motion.p 
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.5 }}
              className="text-slate-300 text-sm md:text-base line-clamp-2 max-w-2xl font-medium opacity-80"
            >
              {featured.summary}
            </motion.p>
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.6 }}
              className="flex items-center gap-6 mt-4"
            >
              <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest flex items-center gap-2">
                <i className="fa-regular fa-clock text-blue-500"></i> {featured.publishedAt}
              </span>
              <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest flex items-center gap-2">
                <i className="fa-regular fa-comment text-blue-500"></i> 24 Comentários
              </span>
            </motion.div>
          </div>
        </div>
      </motion.section>

      <section className="space-y-8">
        <SectionTitle title="Últimas Notícias" icon="fa-newspaper" />
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 px-1 pb-4"
        >
          {rest.map(news => (
            <NewsCard key={news.id} news={news} />
          ))}
        </motion.div>
      </section>

      {/* Ad Native */}
      <div className="bg-[#1e293b] p-4 rounded-2xl border border-slate-700/50 flex gap-4 items-center">
        <div className="w-16 h-16 bg-blue-900/20 rounded-xl flex items-center justify-center text-blue-500 text-2xl">
           <i className="fa-solid fa-bullhorn"></i>
        </div>
        <div className="flex-1">
          <p className="text-[10px] font-black uppercase text-slate-500 tracking-widest">Patrocinado</p>
          <h4 className="font-bold text-sm">Aprenda a analisar dados de futebol como um profissional</h4>
        </div>
        <button className="p-2 text-slate-400">
          <i className="fa-solid fa-chevron-right"></i>
        </button>
      </div>
    </div>
  );
};

export default News;
