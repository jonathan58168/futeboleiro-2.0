
import React from 'react';
import { Match } from '@/types/types';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';

interface MatchCardProps {
  match: Match;
  featured?: boolean;
}

const TeamLogo: React.FC<{ src: string; alt: string }> = ({ src, alt }) => {
  const [error, setError] = React.useState(false);

  if (error || !src) {
    return (
      <div className="w-full h-full flex items-center justify-center bg-slate-800 rounded-lg text-[10px] font-black text-slate-500 uppercase">
        {alt.substring(0, 3)}
      </div>
    );
  }

  return (
    <img 
      src={src} 
      alt={alt} 
      className="w-full h-full object-contain" 
      onError={() => setError(true)}
      referrerPolicy="no-referrer"
    />
  );
};

const MatchCard: React.FC<MatchCardProps> = ({ match, featured = false }) => {
  const navigate = useNavigate();

  const isLive = match.status === 'LIVE';
  const isFinished = match.status === 'FT';

  // Layout diferenciado para o Carrossel (Featured)
  if (featured) {
    return (
      <motion.div 
        whileHover={{ y: -5 }}
        whileTap={{ scale: 0.98 }}
        onClick={() => navigate(`/partida/${match.id}`)}
        className="group cursor-pointer bg-slate-800/40 border border-slate-700/50 rounded-[2.5rem] p-6 md:p-8 transition-all shadow-2xl hover:bg-slate-800/80 hover:border-blue-500/30 relative overflow-hidden h-full flex flex-col"
      >
        {/* Background Glow on Hover */}
        <div className="absolute inset-0 bg-gradient-to-br from-blue-600/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-[2.5rem] pointer-events-none" />

        {/* Background Trophy Silhouette */}
        <div className="absolute inset-0 flex items-center justify-center opacity-[0.03] pointer-events-none">
          <i className="fa-solid fa-trophy text-[15rem]"></i>
        </div>

        <div className="relative z-10 flex flex-col h-full">
          {/* Header: League & Status */}
          <div className="flex items-center justify-between mb-4 sm:mb-8">
            <div className="flex items-center gap-2">
              <div className="w-1.5 h-1.5 bg-blue-500 rounded-full shadow-[0_0_8px_rgba(59,130,246,0.5)]"></div>
              <span className="text-[9px] sm:text-[10px] font-black text-slate-400 uppercase tracking-[0.1em] sm:tracking-[0.2em]">{match.league}</span>
            </div>
            {isLive ? (
              <div className="flex items-center gap-1 sm:gap-2 px-2 sm:px-3 py-0.5 sm:py-1 bg-red-500/20 rounded-full aura-live border border-red-500/30 shadow-[0_0_15px_rgba(239,68,68,0.2)]">
                <div className="w-1.5 h-1.5 bg-red-500 rounded-full animate-pulse"></div>
                <span className="text-[9px] sm:text-[10px] font-black text-red-500 uppercase tracking-widest">AO VIVO</span>
              </div>
            ) : (
              <span className="text-[9px] sm:text-[10px] font-black text-slate-500 uppercase tracking-widest bg-slate-900/50 px-2 sm:px-3 py-0.5 sm:py-1 rounded-full border border-slate-700/50">{match.status}</span>
            )}
          </div>

          {/* Main Content: Logos & Score */}
          <div className="flex items-center justify-between gap-2 mb-6">
            {/* Team A */}
            <div className="flex-1 flex flex-col items-center gap-2">
              <div className="w-14 h-14 sm:w-20 sm:h-20 bg-slate-900 rounded-[1.2rem] sm:rounded-[1.5rem] flex items-center justify-center p-3 sm:p-4 border border-slate-700/50 shadow-2xl group-hover:border-blue-500/30 transition-all">
                <TeamLogo src={match.homeTeam.logo} alt={match.homeTeam.name} />
              </div>
              <h3 className="text-[9px] sm:text-[11px] font-black text-center uppercase tracking-tighter text-slate-200 group-hover:text-white transition-colors line-clamp-2 min-h-[2.5em] flex items-center justify-center leading-tight">{match.homeTeam.name}</h3>
            </div>

            {/* Score Container */}
            <div className="flex flex-col items-center justify-center px-1">
              <div className="flex items-center gap-2 sm:gap-4">
                <span className="text-3xl sm:text-6xl font-black text-white tracking-tighter italic leading-none">{match.homeScore}</span>
                <span className="text-xl sm:text-2xl font-black text-slate-700 italic leading-none">-</span>
                <span className="text-3xl sm:text-6xl font-black text-white tracking-tighter italic leading-none">{match.awayScore}</span>
              </div>
              {isLive ? (
                <div className="mt-2 flex flex-col items-center">
                  <span className="text-red-500 text-[10px] sm:text-xs font-black italic animate-pulse">{match.minute}'</span>
                </div>
              ) : (
                <div className="mt-2 bg-slate-900/80 border border-slate-700/50 px-2 sm:px-3 py-0.5 rounded text-[7px] sm:text-[8px] font-black text-slate-500 tracking-widest">VS</div>
              )}
            </div>

            {/* Team B */}
            <div className="flex-1 flex flex-col items-center gap-2">
              <div className="w-14 h-14 sm:w-20 sm:h-20 bg-slate-900 rounded-[1.2rem] sm:rounded-[1.5rem] flex items-center justify-center p-3 sm:p-4 border border-slate-700/50 shadow-2xl group-hover:border-blue-500/30 transition-all">
                <TeamLogo src={match.awayTeam.logo} alt={match.awayTeam.name} />
              </div>
              <h3 className="text-[9px] sm:text-[11px] font-black text-center uppercase tracking-tighter text-slate-200 group-hover:text-white transition-colors line-clamp-2 min-h-[2.5em] flex items-center justify-center leading-tight">{match.awayTeam.name}</h3>
            </div>
          </div>

          {/* Bottom Action */}
          <div className="mt-auto pt-4 border-t border-slate-700/30 flex justify-center">
            <span className="text-[9px] font-black text-slate-500 uppercase tracking-[0.3em] group-hover:text-blue-500 transition-all flex items-center gap-2">
              Ver Detalhes 
              <i className="fa-solid fa-arrow-right-long text-[10px] opacity-0 group-hover:opacity-100 group-hover:translate-x-1 transition-all"></i>
            </span>
          </div>
        </div>
      </motion.div>
    );
  }

  // Layout Padrão para Listas
  return (
    <motion.div 
      whileHover={{ 
        y: -8,
        transition: { duration: 0.3, ease: "easeOut" }
      }}
      whileTap={{ scale: 0.98 }}
      onClick={() => navigate(`/partida/${match.id}`)}
      className={`group cursor-pointer bg-slate-800/40 border border-slate-700/50 rounded-[2.5rem] p-6 md:p-8 transition-all shadow-lg hover:shadow-[0_20px_40px_rgba(0,0,0,0.4)] hover:bg-slate-800/80 hover:border-blue-500/30 relative overflow-hidden ${featured ? 'ring-1 ring-blue-500/30' : ''}`}
    >
      {/* Background Glow on Hover */}
      <div className={`absolute inset-0 bg-gradient-to-br transition-opacity duration-500 rounded-[2.5rem] pointer-events-none ${featured ? 'from-blue-600/10 via-transparent to-blue-900/10 opacity-100' : 'from-blue-600/5 to-transparent opacity-0 group-hover:opacity-100'}`} />
      
      {/* Decorative background for featured matches */}
      {featured && (
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 opacity-[0.03] pointer-events-none">
          <i className="fa-solid fa-futbol text-[12rem] rotate-12"></i>
        </div>
      )}
      
      <div className="relative z-10">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-3 overflow-hidden">
            <div className="w-2 h-2 bg-blue-500 rounded-full flex-shrink-0 shadow-[0_0_10px_rgba(59,130,246,0.5)]"></div>
            <span className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] truncate">
              {match.league}
            </span>
          </div>
          <div>
            {isLive ? (
              <div className="flex items-center gap-2 px-4 py-1.5 bg-red-500/10 rounded-full aura-live border border-red-500/20">
                <div className="w-1.5 h-1.5 bg-red-500 rounded-full shadow-[0_0_8px_rgba(239,68,68,0.5)]"></div>
                <span className="text-[10px] font-black text-red-500 uppercase tracking-tighter">{match.minute}'</span>
              </div>
            ) : (
              <span className={`text-[10px] font-black px-4 py-1.5 rounded-full uppercase tracking-widest border border-slate-700/50 shadow-inner ${isFinished ? 'bg-slate-900 text-slate-500' : 'bg-slate-900 text-blue-400 border-blue-500/20'}`}>
                {match.status}
              </span>
            )}
          </div>
        </div>

        <div className="grid grid-cols-11 gap-4 items-center">
          {/* Team A */}
          <div className="col-span-4 flex flex-col items-center gap-3">
            <motion.div 
              whileHover={{ rotate: 5, scale: 1.1 }}
              className="w-16 h-16 md:w-20 md:h-20 bg-slate-900 rounded-[1.5rem] flex items-center justify-center p-4 border border-slate-700/50 shadow-2xl group-hover:border-blue-500/30 transition-all duration-500"
            >
              <TeamLogo src={match.homeTeam.logo} alt={match.homeTeam.name} />
            </motion.div>
            <span className="text-[11px] md:text-xs font-black text-center uppercase tracking-tighter line-clamp-1 w-full text-slate-200 group-hover:text-white transition-colors">
              {match.homeTeam.name}
            </span>
          </div>

          {/* Score */}
          <div className="col-span-3 flex flex-col items-center">
            <div className="flex items-center gap-3 md:gap-5">
              <span className={`text-3xl md:text-5xl font-black tracking-tighter italic ${isFinished && match.homeScore < match.awayScore ? 'text-slate-500' : 'text-white'}`}>
                {match.homeScore}
              </span>
              <span className="text-slate-700 font-black text-2xl md:text-3xl italic opacity-50">-</span>
              <span className={`text-3xl md:text-5xl font-black tracking-tighter italic ${isFinished && match.awayScore < match.homeScore ? 'text-slate-500' : 'text-white'}`}>
                {match.awayScore}
              </span>
            </div>
            {isLive && (
               <span className="text-[8px] text-red-500 font-black mt-2 uppercase tracking-[0.3em] animate-pulse">AO VIVO</span>
            )}
          </div>

          {/* Team B */}
          <div className="col-span-4 flex flex-col items-center gap-3">
            <motion.div 
              whileHover={{ rotate: -5, scale: 1.1 }}
              className="w-16 h-16 md:w-20 md:h-20 bg-slate-900 rounded-[1.5rem] flex items-center justify-center p-4 border border-slate-700/50 shadow-2xl group-hover:border-blue-500/30 transition-all duration-500"
            >
              <TeamLogo src={match.awayTeam.logo} alt={match.awayTeam.name} />
            </motion.div>
            <span className="text-[11px] md:text-xs font-black text-center uppercase tracking-tighter line-clamp-1 w-full text-slate-200 group-hover:text-white transition-colors">
              {match.awayTeam.name}
            </span>
          </div>
        </div>

        <div className="mt-8 pt-5 border-t border-slate-700/30 flex justify-center overflow-hidden">
          <motion.span 
            className="text-[10px] font-black text-slate-500 uppercase tracking-[0.3em] group-hover:text-blue-500 transition-all duration-500 flex items-center gap-3"
          >
            <span className="w-0 group-hover:w-4 h-[1px] bg-blue-500 transition-all duration-500"></span>
            Ver Detalhes 
            <i className="fa-solid fa-arrow-right-long text-[10px] translate-x-[-10px] group-hover:translate-x-0 opacity-0 group-hover:opacity-100 transition-all duration-500"></i>
          </motion.span>
        </div>
      </div>
    </motion.div>
  );
};

export default MatchCard;
