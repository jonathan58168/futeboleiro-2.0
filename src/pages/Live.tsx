
import React, { useState, useEffect } from 'react';
import { MOCK_MATCHES } from '@/mockData';
import MatchCard from '@/components/MatchCard';
import SectionTitle from '@/components/SectionTitle';
import SEO from '@/components/SEO';
import { motion } from 'framer-motion';

const Live: React.FC = () => {
  const [filter, setFilter] = useState('Todos');

  const filters = ['Todos', 'Com Gols', 'Brasil', 'Série A', 'Internacional'];
  const liveMatches = MOCK_MATCHES.filter(m => {
    const isLive = m.status === 'LIVE';
    if (!isLive) return false;
    
    if (filter === 'Todos') return true;
    if (filter === 'Com Gols') return (m.homeScore + m.awayScore) > 0;
    if (filter === 'Brasil') return m.country === 'Brasil';
    if (filter === 'Série A') return m.league.includes('Série A');
    if (filter === 'Internacional') return m.country !== 'Brasil';
    return true;
  });

  return (
    <div className="space-y-8 pb-12">
      <SEO 
        title="Jogos Ao Vivo" 
        description="Acompanhe placares ao vivo, estatísticas e resultados em tempo real de futebol de todo o mundo."
      />
      {/* Scrollable Filters */}
      <div className="flex items-center gap-3 overflow-x-auto no-scrollbar -mx-4 px-4 pb-2">
        <div className="flex items-center gap-3 flex-nowrap pr-4 min-w-max">
          {filters.map(f => {
            const active = filter === f;
            return (
              <motion.button
                key={f}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setFilter(f)}
                className={`whitespace-nowrap px-6 py-3 rounded-2xl text-[10px] font-black uppercase tracking-[0.2em] transition-all border ${active ? 'bg-blue-600 border-blue-500 text-white shadow-xl shadow-blue-900/30' : 'bg-slate-800/50 border-slate-700/50 text-slate-500 hover:text-slate-300'}`}
              >
                {f}
              </motion.button>
            );
          })}
        </div>
      </div>

      <section>
        <div className="flex items-center gap-4 mb-8">
          <div className="w-12 h-12 bg-red-500/10 rounded-2xl flex items-center justify-center text-red-500 aura-live border border-red-500/20">
             <i className="fa-solid fa-tower-broadcast text-xl"></i>
          </div>
          <div className="flex-1">
            <h1 className="text-2xl font-black uppercase tracking-tighter">Jogos em Tempo Real</h1>
            <p className="text-xs font-bold text-slate-500 uppercase tracking-widest">{liveMatches.length} partidas ativas agora</p>
          </div>
        </div>

        {liveMatches.length > 0 ? (
          <motion.div 
            initial="hidden"
            animate="visible"
            variants={{
              hidden: { opacity: 0 },
              visible: { opacity: 1, transition: { staggerChildren: 0.1 } }
            }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-1 gap-8 px-1 pb-4"
          >
            {liveMatches.map(match => (
              <motion.div 
                key={match.id} 
                variants={{
                  hidden: { opacity: 0, y: 10 },
                  visible: { opacity: 1, y: 0 }
                }}
              >
                <MatchCard match={match} featured />
              </motion.div>
            ))}
          </motion.div>
        ) : (
          <div className="bg-slate-800/40 rounded-[2.5rem] border border-slate-700/50 p-20 flex flex-col items-center justify-center text-center gap-6 shadow-2xl">
            <div className="w-20 h-20 bg-slate-900 rounded-[2rem] flex items-center justify-center text-slate-700 text-4xl shadow-inner">
              <i className="fa-solid fa-cloud-moon"></i>
            </div>
            <div className="space-y-2">
              <h3 className="text-xl font-black uppercase tracking-tight">Vazio por aqui...</h3>
              <p className="text-slate-500 text-sm max-w-xs mx-auto">Não temos partidas ao vivo no momento. Confira a agenda do dia.</p>
            </div>
            <button className="px-8 py-4 bg-blue-600 hover:bg-blue-700 text-white rounded-2xl font-black uppercase tracking-widest shadow-xl shadow-blue-900/20 transition-all active:scale-95">
              Ver Próximos Jogos
            </button>
          </div>
        )}
      </section>

      {/* Ad Native */}
      <div className="bg-[#1e293b]/50 border-2 border-dashed border-slate-700/50 rounded-[2rem] p-8 flex flex-col items-center justify-center text-center gap-4">
         <div className="w-12 h-12 bg-slate-800 rounded-full flex items-center justify-center text-slate-600">
           <i className="fa-solid fa-bullhorn text-xl"></i>
         </div>
         <div className="space-y-1">
            <h4 className="font-black uppercase tracking-tighter">Alcance milhares de torcedores</h4>
            <p className="text-xs text-slate-500 font-medium">Anuncie sua marca nas partidas ao vivo e tenha 10x mais visibilidade.</p>
         </div>
         <button className="px-6 py-2.5 bg-slate-700 hover:bg-blue-600 text-white rounded-xl text-[10px] font-black uppercase tracking-[0.2em] transition-all">
           Saiba Mais
         </button>
      </div>
    </div>
  );
};

export default Live;
