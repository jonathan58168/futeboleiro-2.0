
import React, { useState, useEffect } from 'react';
import { MOCK_LEAGUES } from '@/mockData';
import SectionTitle from '@/components/SectionTitle';
import SEO from '@/components/SEO';
import { motion } from 'framer-motion';

const Leagues: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');

  const filteredLeagues = MOCK_LEAGUES.filter(l => 
    l.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
    l.country.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const countries = [
    { name: 'Brasil', flag: '🇧🇷' },
    { name: 'Inglaterra', flag: '🏴' },
    { name: 'Espanha', flag: '🇪🇸' },
    { name: 'Argentina', flag: '🇦🇷' },
    { name: 'Itália', flag: '🇮🇹' },
    { name: 'Alemanha', flag: '🇩🇪' },
    { name: 'França', flag: '🇫🇷' },
    { name: 'Portugal', flag: '🇵🇹' },
  ];

  return (
    <div className="space-y-12 pb-12">
      <SEO 
        title="Campeonatos e Ligas" 
        description="Explore as principais ligas de futebol do mundo: Brasileirão, Premier League, La Liga, Champions League e muito mais."
      />
      <section>
        <div className="relative w-full mb-10 group">
          <input 
            type="text" 
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Buscar por liga ou país..." 
            className="w-full bg-slate-900 border border-slate-700/50 rounded-[2rem] py-5 px-14 focus:outline-none focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 text-sm shadow-2xl transition-all"
          />
          <i className="fa-solid fa-magnifying-glass absolute left-6 top-1/2 -translate-y-1/2 text-slate-500 group-focus-within:text-blue-500 transition-colors"></i>
        </div>

        <SectionTitle title="Explorar por Região" icon="fa-earth-americas" />
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          {countries.map(country => (
            <motion.button 
              key={country.name} 
              whileHover={{ y: -5, scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="flex flex-col items-center justify-center gap-3 p-8 bg-slate-800/30 border border-slate-700/50 rounded-[2rem] hover:border-blue-500/50 hover:bg-slate-800/80 transition-all group shadow-lg"
            >
              <span className="text-5xl filter grayscale group-hover:grayscale-0 transition-all duration-500 drop-shadow-lg">{country.flag}</span>
              <span className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-500 group-hover:text-white">{country.name}</span>
            </motion.button>
          ))}
        </div>
      </section>

      <section className="space-y-6">
        <SectionTitle title="Ligas em Destaque" icon="fa-fire" />
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {filteredLeagues.map(league => (
            <motion.button 
              key={league.id} 
              whileHover={{ x: 5 }}
              className="flex items-center gap-5 p-5 bg-slate-800/40 border border-slate-700/50 rounded-[2.5rem] hover:border-blue-500/50 hover:bg-slate-800 transition-all text-left shadow-lg group"
            >
              <div className="w-16 h-16 bg-slate-900 rounded-3xl flex items-center justify-center text-3xl border border-slate-700/50 shadow-inner group-hover:bg-blue-600/10 group-hover:border-blue-500/30 transition-all">
                {league.icon}
              </div>
              <div>
                <h3 className="font-black text-lg leading-tight uppercase tracking-tighter">{league.name}</h3>
                <p className="text-[10px] font-bold text-slate-500 uppercase tracking-[0.2em] mt-1">{league.country}</p>
              </div>
              <div className="ml-auto w-10 h-10 flex items-center justify-center bg-slate-900 rounded-full text-slate-600 group-hover:bg-blue-600 group-hover:text-white transition-all shadow-lg">
                <i className="fa-solid fa-chevron-right text-[10px]"></i>
              </div>
            </motion.button>
          ))}
        </div>
      </section>

      {/* Premium League Ad */}
      <div className="bg-gradient-to-r from-blue-900/60 to-indigo-900/60 border border-blue-500/30 rounded-[2.5rem] p-10 flex flex-col md:flex-row items-center justify-between gap-8 relative overflow-hidden shadow-2xl group transition-all duration-500 hover:shadow-blue-500/10">
        <div className="absolute -top-10 -right-10 opacity-10 rotate-12 group-hover:rotate-[30deg] group-hover:scale-125 group-hover:translate-x-4 group-hover:-translate-y-4 transition-all duration-1000 ease-out">
           <i className="fa-solid fa-award text-[15rem]"></i>
        </div>
        <div className="space-y-2 relative z-10 text-center md:text-left">
          <p className="font-black uppercase tracking-[0.3em] text-blue-400 text-[10px] mb-2">Exclusivo Parceiros</p>
          <h3 className="text-3xl font-black italic tracking-tighter uppercase leading-none">Domine sua Liga Favorita</h3>
          <p className="text-sm text-slate-300 font-medium max-w-sm">Patrocine uma liga específica e ganhe destaque absoluto para todos os torcedores que a acompanham.</p>
        </div>
        <motion.button 
          whileHover={{ scale: 1.05, rotate: -2 }}
          whileTap={{ scale: 0.95 }}
          className="relative z-10 px-10 py-5 bg-blue-600 hover:bg-blue-500 text-white rounded-2xl font-black uppercase tracking-widest transition-all shadow-xl shadow-blue-900/40 whitespace-nowrap overflow-hidden group/btn"
        >
          <span className="relative z-10">Tornar-se Embaixador</span>
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover/btn:translate-x-full transition-transform duration-1000"></div>
        </motion.button>
      </div>
    </div>
  );
};

export default Leagues;
