
import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { MOCK_MATCHES } from '@/mockData';
import { Match } from '@/types/types';
import SEO from '@/components/SEO';
import LoadingSpinner from '@/components/LoadingSpinner';
import { motion, AnimatePresence } from 'framer-motion';

const TeamLogo: React.FC<{ src: string; alt: string }> = ({ src, alt }) => {
  const [error, setError] = React.useState(false);

  return (
    <div className="w-full h-full flex items-center justify-center overflow-hidden">
      {error || !src ? (
        <div className="w-full h-full flex items-center justify-center bg-slate-800 rounded-2xl text-xl font-black text-slate-500 uppercase">
          {alt?.substring(0, 3) || 'FTB'}
        </div>
      ) : (
        <img 
          src={src} 
          alt={alt} 
          className="w-full h-full object-contain p-1" 
          onError={() => setError(true)}
          referrerPolicy="no-referrer"
        />
      )}
    </div>
  );
};

const PlayerJersey: React.FC<{ number: number; color?: string }> = ({ number, color = '#2563eb' }) => {
  return (
    <div className="relative w-8 h-8 sm:w-16 sm:h-16 flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
      <svg viewBox="0 0 100 100" className="w-full h-full drop-shadow-[0_2px_5px_rgba(0,0,0,0.5)] sm:drop-shadow-[0_5px_15px_rgba(0,0,0,0.5)]">
        {/* Jersey Body */}
        <path 
          d="M25,20 L75,20 L80,35 L70,40 L70,85 L30,85 L30,40 L20,35 Z" 
          fill={color} 
          className="transition-colors duration-300"
        />
        {/* Sleeves Detail */}
        <path d="M25,20 L20,35 L30,40 M75,20 L80,35 L70,40" fill="none" stroke="white" strokeWidth="2" opacity="0.3" />
        {/* Collar */}
        <path d="M40,20 Q50,30 60,20" fill="none" stroke="white" strokeWidth="3" opacity="0.5" />
        {/* Bottom Detail */}
        <rect x="30" y="80" width="40" height="5" fill="white" opacity="0.1" />
      </svg>
      {/* Number on Jersey */}
      <span className="absolute top-[45%] left-1/2 -translate-x-1/2 -translate-y-1/2 text-white font-black text-[7px] sm:text-xs tracking-tighter drop-shadow-md">
        {number}
      </span>
    </div>
  );
};

const MatchDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  
  // Initialize match state immediately to avoid blank screen during transition
  const [match, setMatch] = useState<Match | null>(() => {
    if (!id) return null;
    return MOCK_MATCHES.find(m => String(m.id) === String(id)) || null;
  });
  
  const [activeTab, setActiveTab] = useState('Estatísticas');
  const [lineupTeam, setLineupTeam] = useState<'home' | 'away'>('home');
  const [lineupViewMode, setLineupViewMode] = useState<'field' | 'list'>('field');

  // Update match if ID changes
  useEffect(() => {
    if (id) {
      const found = MOCK_MATCHES.find(m => String(m.id) === String(id));
      if (found) {
        setMatch(found);
      }
    } else {
      setMatch(null);
    }
  }, [id]);

  if (!match) {
    return <LoadingSpinner message="Sincronizando Partida..." />;
  }

  // Render Summary Tab
  const renderSummary = () => (
    <div className="space-y-10">
      <div className="flex flex-col items-center gap-3">
        <h3 className="text-sm font-black uppercase text-slate-400 tracking-[0.4em] italic">Principais Eventos</h3>
        <div className="w-16 h-1 bg-blue-600 rounded-full shadow-[0_0_15px_rgba(37,99,235,0.6)]"></div>
      </div>
      
      {match.events && match.events.length > 0 ? (
        <div className="relative max-w-3xl mx-auto py-6 md:py-10 px-4">
          {/* Timeline Line */}
          <div className="absolute left-1/2 top-0 bottom-0 w-[2px] bg-gradient-to-b from-transparent via-slate-700 to-transparent transform -translate-x-1/2"></div>
          
          <div className="space-y-8 md:space-y-12">
            {match.events.map((event, idx) => (
              <motion.div 
                initial={{ opacity: 0, x: event.team === 'home' ? -20 : 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                key={idx} 
                className={`relative flex items-center gap-4 md:gap-8 ${event.team === 'home' ? 'flex-row' : 'flex-row-reverse'}`}
              >
                {/* Team Content */}
                <div className={`flex-1 flex flex-col ${event.team === 'home' ? 'items-end text-right' : 'items-start text-left'}`}>
                  <span className="text-white font-black text-sm md:text-xl italic tracking-tight truncate w-full">{event.player}</span>
                  <span className="text-[8px] md:text-[10px] font-bold text-slate-500 uppercase tracking-widest mt-1">
                    {event.type === 'goal' ? 'GOOOOL!' : event.type === 'card-yellow' ? 'Cartão Amarelo' : 'Cartão Vermelho'}
                  </span>
                </div>

                {/* Icon Circle */}
                <div className="relative z-10 w-10 h-10 md:w-14 md:h-14 rounded-full bg-slate-900 border-2 border-slate-700 flex items-center justify-center shadow-2xl group overflow-hidden flex-shrink-0">
                  <div className="absolute inset-0 bg-blue-600/10 opacity-0 group-hover:opacity-100 transition-opacity"></div>
                  {event.type === 'goal' && <i className="fa-solid fa-futbol text-white text-base md:text-xl animate-pulse"></i>}
                  {event.type === 'card-yellow' && <div className="w-3 h-4 md:w-4 md:h-6 bg-yellow-400 rounded-sm shadow-[0_0_10px_rgba(250,204,21,0.5)]"></div>}
                  {event.type === 'card-red' && <div className="w-3 h-4 md:w-4 md:h-6 bg-red-500 rounded-sm shadow-[0_0_10px_rgba(239,68,68,0.5)]"></div>}
                </div>

                {/* Minute */}
                <div className="flex-1 flex items-center">
                  <span className={`px-3 py-1 md:px-4 md:py-1.5 rounded-full bg-slate-800 border border-slate-700 text-blue-500 text-[10px] md:text-sm font-black italic ${event.team === 'home' ? 'mr-auto' : 'ml-auto'}`}>
                    {event.minute}'
                  </span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      ) : (
        <div className="text-center py-24 text-slate-500 font-black uppercase tracking-widest italic opacity-50">Nenhum evento registrado</div>
      )}
    </div>
  );

  // Render Stats Tab
  const renderStats = () => (
    <div className="space-y-10 md:space-y-14">
      <div className="flex flex-col items-center gap-3">
        <h3 className="text-sm font-black uppercase text-slate-400 tracking-[0.4em] italic">Análise de Performance</h3>
        <div className="w-16 h-1 bg-blue-600 rounded-full shadow-[0_0_15px_rgba(37,99,235,0.6)]"></div>
      </div>
      {match.stats ? (
        <div className="space-y-10 md:space-y-14 max-w-5xl mx-auto px-4">
          {[
            { label: 'Posse de Bola', key: 'possession', suffix: '%' },
            { label: 'Finalizações', key: 'shots' },
            { label: 'No Alvo', key: 'shotsOnGoal' },
            { label: 'Escanteios', key: 'corners' },
            { label: 'Faltas', key: 'cards' }
          ].map((stat) => {
            const s = match.stats![stat.key as keyof typeof match.stats];
            const total = s.home + s.away;
            const homePct = total === 0 ? 50 : (s.home / total) * 100;
            
            return (
              <div key={stat.label} className="space-y-4 md:space-y-5">
                <div className="flex justify-between items-end px-1">
                  <div className="flex flex-col items-start min-w-0 flex-1">
                    <span className="text-2xl md:text-4xl font-black text-white leading-none tracking-tighter italic">{s.home}{stat.suffix || ''}</span>
                    <span className="text-[8px] md:text-[10px] font-black text-slate-600 uppercase tracking-widest mt-2 truncate w-full">{match.homeTeam.name}</span>
                  </div>
                  <span className="text-[9px] md:text-[11px] font-black uppercase tracking-[0.2em] md:tracking-[0.3em] text-blue-500 mb-2 italic whitespace-nowrap px-2">{stat.label}</span>
                  <div className="flex flex-col items-end min-w-0 flex-1 text-right">
                    <span className="text-2xl md:text-4xl font-black text-white leading-none tracking-tighter italic">{s.away}{stat.suffix || ''}</span>
                    <span className="text-[8px] md:text-[10px] font-black text-slate-600 uppercase tracking-widest mt-2 truncate w-full">{match.awayTeam.name}</span>
                  </div>
                </div>
                
                <div className="h-2.5 md:h-3.5 bg-transparent rounded-full flex relative border border-slate-700/30 p-0.5">
                  <motion.div 
                    initial={{ width: 0 }}
                    animate={{ width: `${homePct}%` }}
                    transition={{ duration: 1.2, ease: "circOut" }}
                    className="bg-blue-500 rounded-l-full h-full relative z-10 shadow-[0_0_20px_rgba(59,130,246,0.3)]"
                  />
                  <div className="w-[1px] h-full bg-slate-700 z-20"></div>
                  <motion.div 
                    initial={{ width: 0 }}
                    animate={{ width: `${100 - homePct}%` }}
                    transition={{ duration: 1.2, ease: "circOut" }}
                    className="bg-slate-400 rounded-r-full h-full relative z-10"
                  />
                </div>
              </div>
            );
          })}
        </div>
      ) : (
        <div className="text-center py-24 text-slate-500 font-black uppercase tracking-widest italic opacity-50">Dados Indisponíveis</div>
      )}
    </div>
  );

  // Render Lineups Tab
  const renderLineups = () => {
    const homePlayers = [
      { id: 1, name: 'Alisson', number: 1, position: 'Goleiro', x: 50, y: 92 },
      { id: 2, name: 'Trent A-A', number: 66, position: 'Defensor', x: 80, y: 75 },
      { id: 3, name: 'Van Dijk', number: 4, position: 'Defensor', x: 62, y: 80 },
      { id: 4, name: 'Konaté', number: 5, position: 'Defensor', x: 38, y: 80 },
      { id: 5, name: 'Robertson', number: 20, position: 'Defensor', x: 20, y: 75 },
      { id: 6, name: 'Mac Allister', number: 10, position: 'Meio-Campo', x: 50, y: 58 },
      { id: 7, name: 'Szoboszlai', number: 8, position: 'Meio-Campo', x: 72, y: 48 },
      { id: 8, name: 'Gravenberch', number: 38, position: 'Meio-Campo', x: 28, y: 48 },
      { id: 9, name: 'Salah', number: 11, position: 'Atacante', x: 75, y: 25 },
      { id: 10, name: 'Luis Díaz', number: 7, position: 'Atacante', x: 25, y: 25 },
      { id: 11, name: 'Darwin Núñez', number: 9, position: 'Atacante', x: 50, y: 10 },
    ];

    const awayPlayers = [
      { id: 1, name: 'Weverton', number: 21, position: 'Goleiro', x: 50, y: 92 },
      { id: 2, name: 'Mayke', number: 12, position: 'Defensor', x: 80, y: 75 },
      { id: 3, name: 'Gustavo Gómez', number: 15, position: 'Defensor', x: 62, y: 80 },
      { id: 4, name: 'Murilo', number: 26, position: 'Defensor', x: 38, y: 80 },
      { id: 5, name: 'Piquerez', number: 22, position: 'Defensor', x: 20, y: 75 },
      { id: 6, name: 'Aníbal Moreno', number: 5, position: 'Meio-Campo', x: 50, y: 58 },
      { id: 7, name: 'Richard Ríos', number: 27, position: 'Meio-Campo', x: 72, y: 48 },
      { id: 8, name: 'Zé Rafael', number: 8, position: 'Meio-Campo', x: 28, y: 48 },
      { id: 9, name: 'Estêvão', number: 41, position: 'Atacante', x: 75, y: 25 },
      { id: 10, name: 'Felipe Anderson', number: 9, position: 'Atacante', x: 25, y: 25 },
      { id: 11, name: 'Flaco López', number: 42, position: 'Atacante', x: 50, y: 10 },
    ];

    const currentPlayers = lineupTeam === 'home' ? homePlayers : awayPlayers;
    const currentTeam = lineupTeam === 'home' ? match.homeTeam : match.awayTeam;

    return (
      <div className="space-y-6">
        {/* Team Selector Tabs */}
        <div className="flex p-1 bg-slate-900/80 rounded-2xl border border-slate-800/50 backdrop-blur-xl w-full max-w-md mx-auto">
          <button
            onClick={() => setLineupTeam('home')}
            className={`flex-1 flex items-center justify-center gap-3 py-3 rounded-xl transition-all duration-300 ${
              lineupTeam === 'home' ? 'bg-blue-600 text-white shadow-lg' : 'text-slate-500 hover:text-slate-300'
            }`}
          >
            <div className="w-5 h-5">
              <TeamLogo src={match.homeTeam.logo} alt={match.homeTeam.name} />
            </div>
            <span className="text-[10px] font-black uppercase tracking-widest truncate">{match.homeTeam.name}</span>
          </button>
          <button
            onClick={() => setLineupTeam('away')}
            className={`flex-1 flex items-center justify-center gap-3 py-3 rounded-xl transition-all duration-300 ${
              lineupTeam === 'away' ? 'bg-blue-600 text-white shadow-lg' : 'text-slate-500 hover:text-slate-300'
            }`}
          >
            <div className="w-5 h-5">
              <TeamLogo src={match.awayTeam.logo} alt={match.awayTeam.name} />
            </div>
            <span className="text-[10px] font-black uppercase tracking-widest truncate">{match.awayTeam.name}</span>
          </button>
        </div>

        <div className="bg-slate-900/60 rounded-[2.5rem] border border-slate-800/50 p-4 sm:p-8">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 mb-8">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-slate-800 rounded-2xl p-2 flex items-center justify-center border border-slate-700">
                <TeamLogo src={currentTeam.logo} alt={currentTeam.name} />
              </div>
              <div>
                <h3 className="text-white font-black uppercase italic tracking-tighter text-lg">{currentTeam.name}</h3>
                <span className="text-slate-500 text-[10px] font-bold uppercase tracking-widest">4-3-3 Offensive</span>
              </div>
            </div>
            <div className="flex bg-slate-800/50 p-1 rounded-xl border border-slate-700/50">
              <button 
                onClick={() => setLineupViewMode('field')}
                className={`px-4 py-2 rounded-lg text-[10px] font-black uppercase tracking-widest transition-all ${
                  lineupViewMode === 'field' ? 'bg-blue-600 text-white' : 'text-slate-500 hover:text-white'
                }`}
              >
                CAMPO
              </button>
              <button 
                onClick={() => setLineupViewMode('list')}
                className={`px-4 py-2 rounded-lg text-[10px] font-black uppercase tracking-widest transition-all ${
                  lineupViewMode === 'list' ? 'bg-blue-600 text-white' : 'text-slate-500 hover:text-white'
                }`}
              >
                LISTA
              </button>
            </div>
          </div>

          <AnimatePresence mode="wait">
            {lineupViewMode === 'field' ? (
              <motion.div
                key="field"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                className="relative aspect-[1/2] sm:aspect-[4/5] w-full max-w-4xl mx-auto rounded-[2rem] border-4 border-white/10 shadow-2xl bg-[#1a3a1a]"
              >
                {/* Field Pattern & Lines */}
                <div className="absolute inset-0 bg-gradient-to-b from-[#2d5a27] to-[#1e4a1a] flex flex-col rounded-[1.8rem] overflow-hidden">
                  {[...Array(10)].map((_, i) => (
                    <div key={i} className={`flex-1 ${i % 2 === 0 ? 'bg-black/5' : 'bg-transparent'}`} />
                  ))}
                </div>
                
                {/* White Lines */}
                <div className="absolute inset-4 border-2 border-white/20 pointer-events-none rounded-[1.5rem]">
                  <div className="absolute top-1/2 left-0 right-0 h-0.5 bg-white/20" />
                  <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-32 h-32 border-2 border-white/20 rounded-full" />
                  <div className="absolute top-0 left-1/2 -translate-x-1/2 w-1/2 h-[15%] border-b-2 border-x-2 border-white/20" />
                  <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-1/2 h-[15%] border-t-2 border-x-2 border-white/20" />
                </div>

                {/* Players */}
                <div className="absolute inset-0 p-3 sm:p-12 overflow-hidden rounded-[1.8rem]">
                  {currentPlayers.map((player) => (
                    <motion.div
                      key={`${lineupTeam}-${player.id}`}
                      initial={{ scale: 0, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      transition={{ delay: player.id * 0.05, type: 'spring' }}
                      className={`absolute flex items-center gap-1 sm:gap-2 group cursor-pointer ${
                        player.position === 'Goleiro' ? 'flex-row' : 'flex-col'
                      }`}
                      style={{ 
                        left: `${player.x}%`, 
                        top: `${player.y}%`, 
                        transform: 'translate(-50%, -50%)',
                        zIndex: player.position === 'Goleiro' ? 40 : 25
                      }}
                    >
                      <div className="relative">
                        {/* Team Logo Badge/Balloon */}
                        <div className="absolute -top-1.5 -right-1 sm:-top-4 sm:-right-2 w-5 h-5 sm:w-10 sm:h-10 bg-white rounded-full p-0.5 sm:p-1 shadow-lg border border-slate-100 sm:border-2 z-20 group-hover:scale-110 transition-all duration-300 flex items-center justify-center">
                          <TeamLogo src={currentTeam.logo} alt={currentTeam.name} />
                          {/* Balloon Tail */}
                          <div className="absolute -bottom-0.5 left-1/2 -translate-x-1/2 w-0.5 sm:w-1.5 h-0.5 sm:h-1.5 bg-white rotate-45 border-r border-b border-slate-100"></div>
                        </div>

                        <PlayerJersey 
                          number={player.number} 
                          color={lineupTeam === 'home' ? '#dc2626' : '#059669'} 
                        />

                        <div className="absolute -bottom-0.5 -left-0.5 sm:-bottom-1 sm:-left-1 w-3 h-3 sm:w-6 sm:h-6 bg-blue-600 rounded-full border border-white sm:border-2 flex items-center justify-center z-10 shadow-lg">
                          <i className="fa-solid fa-star text-[4px] sm:text-[8px] text-white"></i>
                        </div>
                      </div>
                      <div className={`bg-slate-900/90 backdrop-blur-md px-1 sm:px-2 py-0.5 sm:py-1 rounded sm:rounded-md border border-slate-700/50 shadow-xl relative z-30 ${
                        player.position === 'Goleiro' ? 'ml-0.5 sm:ml-1' : ''
                      }`}>
                        <span className="text-[6px] sm:text-[10px] text-white font-black uppercase whitespace-nowrap tracking-tighter">{player.name}</span>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            ) : (
              <motion.div
                key="list"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                className="grid grid-cols-1 md:grid-cols-2 gap-4"
              >
                {currentPlayers.map((player) => (
                  <div key={`${lineupTeam}-list-${player.id}`} className="flex items-center gap-4 bg-slate-800/30 p-4 rounded-2xl border border-slate-700/30 hover:bg-slate-800/50 transition-colors group">
                    <span className="w-10 h-10 flex items-center justify-center bg-slate-900 rounded-xl text-xs font-black text-blue-500 border border-slate-700">#{player.number}</span>
                    <div className="flex-1">
                      <div className="text-sm font-black text-white uppercase tracking-tight">{player.name}</div>
                      <div className="text-[10px] font-bold text-slate-500 uppercase">{player.position}</div>
                    </div>
                    <div className="flex items-center gap-1">
                      {[...Array(5)].map((_, i) => (
                        <i key={i} className={`fa-solid fa-star text-[8px] ${i < 4 ? 'text-yellow-500' : 'text-slate-700'}`}></i>
                      ))}
                    </div>
                  </div>
                ))}
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Substitutos */}
        <div className="bg-slate-900/60 rounded-[2.5rem] border border-slate-800/50 p-6 sm:p-8">
          <h4 className="text-white font-black uppercase italic tracking-widest text-sm mb-6 flex items-center gap-3">
            <span className="w-2 h-2 bg-blue-600 rounded-full shadow-[0_0_10px_rgba(37,99,235,0.8)]"></span>
            Substitutos
          </h4>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {[1, 2, 3, 4, 5, 6].map((i) => (
              <div key={`${lineupTeam}-sub-${i}`} className="flex items-center gap-4 bg-slate-800/30 p-4 rounded-2xl border border-slate-700/30 hover:bg-slate-800/50 transition-colors group">
                <span className="text-slate-600 font-black group-hover:text-blue-500 transition-colors">#{10 + i + (lineupTeam === 'away' ? 20 : 0)}</span>
                <div className="flex-1">
                  <div className="text-[11px] font-black text-white uppercase tracking-tight">Jogador Reserva {i}</div>
                  <div className="text-[9px] font-bold text-slate-500 uppercase">Reserva</div>
                </div>
                <i className="fa-solid fa-arrow-right-arrow-left text-slate-700 text-[10px]"></i>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  };

  // Render H2H Tab
  const renderH2H = () => (
    <div className="space-y-10 md:space-y-14">
      <div className="flex flex-col items-center gap-3">
        <h3 className="text-sm font-black uppercase text-slate-400 tracking-[0.4em] italic">Confronto Direto</h3>
        <div className="w-16 h-1 bg-blue-600 rounded-full shadow-[0_0_15px_rgba(37,99,235,0.6)]"></div>
      </div>
      <div className="space-y-4 md:space-y-6 max-w-4xl mx-auto px-2">
        {[
          { date: '12 OUT 2023', homeScore: 1, awayScore: 2 },
          { date: '12 OUT 2023', homeScore: 2, awayScore: 0 },
          { date: '12 OUT 2023', homeScore: 0, awayScore: 3 },
          { date: '12 OUT 2023', homeScore: 1, awayScore: 1 },
          { date: '12 OUT 2023', homeScore: 2, awayScore: 1 }
        ].map((item, i) => (
          <div key={i} className="flex items-center justify-between p-4 md:p-10 bg-slate-900/40 rounded-[2rem] md:rounded-[3rem] border border-slate-800/50 hover:border-slate-700/50 transition-all relative overflow-hidden group">
            {/* Background Accent */}
            <div className="absolute inset-0 bg-blue-600/5 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none"></div>
            
            {/* Home Team */}
            <div className="flex items-center gap-2 md:gap-6 flex-1 justify-end min-w-0">
              <span className="text-[10px] md:text-sm font-black text-white uppercase italic tracking-tighter truncate">{match.homeTeam.name}</span>
              <div className="w-8 h-8 md:w-14 md:h-14 bg-slate-800/50 rounded-xl md:rounded-2xl p-1.5 md:p-3 border border-slate-700/50 flex items-center justify-center flex-shrink-0">
                <TeamLogo src={match.homeTeam.logo} alt={match.homeTeam.name} />
              </div>
            </div>

            {/* Score & Date */}
            <div className="flex flex-col items-center gap-2 md:gap-3 px-3 md:px-12 z-10">
              <div className="bg-slate-800/90 px-4 py-1.5 md:px-8 md:py-3 rounded-xl md:rounded-2xl border border-slate-700/50 shadow-2xl backdrop-blur-md">
                <span className="text-sm md:text-2xl font-black text-white tracking-widest italic flex items-center gap-2 md:gap-4">
                  <span>{item.homeScore}</span>
                  <span className="text-slate-600">-</span>
                  <span>{item.awayScore}</span>
                </span>
              </div>
              <span className="text-[7px] md:text-[10px] font-black text-slate-600 uppercase tracking-[0.2em] whitespace-nowrap">{item.date}</span>
            </div>

            {/* Away Team */}
            <div className="flex items-center gap-2 md:gap-6 flex-1 justify-start min-w-0">
              <div className="w-8 h-8 md:w-14 md:h-14 bg-slate-800/50 rounded-xl md:rounded-2xl p-1.5 md:p-3 border border-slate-700/50 flex items-center justify-center flex-shrink-0">
                <TeamLogo src={match.awayTeam.logo} alt={match.awayTeam.name} />
              </div>
              <span className="text-[10px] md:text-sm font-black text-white uppercase italic tracking-tighter truncate">{match.awayTeam.name}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );

  // Render Table Tab
  const renderTable = () => (
    <div className="space-y-10 md:space-y-14">
      <div className="flex flex-col items-center gap-3">
        <h3 className="text-sm font-black uppercase text-slate-400 tracking-[0.4em] italic">Classificação Atual</h3>
        <div className="w-16 h-1 bg-blue-600 rounded-full shadow-[0_0_15px_rgba(37,99,235,0.6)]"></div>
      </div>
      
      <div className="max-w-4xl mx-auto px-2">
        <div className="overflow-hidden rounded-[2rem] md:rounded-[3rem] bg-slate-900/40 border border-slate-800/50 backdrop-blur-sm">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-slate-800/50">
                <th className="px-6 md:px-10 py-8 text-[10px] md:text-xs font-black text-slate-500 uppercase tracking-widest">Pos</th>
                <th className="px-6 md:px-10 py-8 text-[10px] md:text-xs font-black text-slate-500 uppercase tracking-widest">Clube</th>
                <th className="px-6 md:px-10 py-8 text-[10px] md:text-xs font-black text-slate-500 uppercase tracking-widest text-right">P</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/30">
              {[1, 2, 3, 4, 5, 6, 7, 8].map((pos) => {
                const isHome = pos === 1;
                const isAway = pos === 2;
                const isCurrentMatchTeam = isHome || isAway;
                
                return (
                  <tr key={pos} className={`transition-colors ${isCurrentMatchTeam ? 'bg-blue-600/10' : 'hover:bg-slate-800/20'}`}>
                    <td className="px-6 md:px-10 py-6">
                      <span className={`w-8 h-8 md:w-10 md:h-10 flex items-center justify-center rounded-xl text-[10px] md:text-xs font-black shadow-lg ${pos <= 4 ? 'bg-blue-600 text-white shadow-blue-600/20' : 'bg-slate-800 text-slate-500'}`}>
                        {pos}
                      </span>
                    </td>
                    <td className="px-6 md:px-10 py-6">
                      <div className="flex items-center gap-3 md:gap-5">
                        <div className="w-8 h-8 md:w-12 md:h-12 bg-slate-900/80 rounded-xl md:rounded-2xl p-1.5 md:p-2.5 border border-slate-700/50 flex-shrink-0">
                          <TeamLogo 
                            src={isHome ? match.homeTeam.logo : isAway ? match.awayTeam.logo : ''} 
                            alt="Team" 
                          />
                        </div>
                        <span className={`text-xs md:text-base font-black uppercase italic tracking-tight ${isCurrentMatchTeam ? 'text-white' : 'text-slate-400'}`}>
                          {isHome ? match.homeTeam.name : isAway ? match.awayTeam.name : `Time ${pos}`}
                        </span>
                      </div>
                    </td>
                    <td className="px-6 md:px-10 py-6 text-right">
                      <span className={`text-xs md:text-base font-bold ${isCurrentMatchTeam ? 'text-white' : 'text-slate-500'}`}>12</span>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );

  const tabs = ['Resumo', 'Estatísticas', 'Escalações', 'H2H', 'Tabela'];

  return (
    <div className="space-y-6 relative z-10">
      <SEO 
        title={`${match.homeTeam.name} vs ${match.awayTeam.name}`} 
        description={`Acompanhe todos os lances de ${match.homeTeam.name} contra ${match.awayTeam.name} pela ${match.league}. Estatísticas, escalações e tempo real.`}
      />
      
      <div className="grid grid-cols-1 lg:grid-cols-1 gap-0">
        <div className="relative">
          {/* Botão Voltar - Posicionado de forma absoluta para não empurrar o card para baixo */}
          <motion.button 
            whileHover={{ scale: 1.05, x: -5 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => navigate(-1)}
            className="absolute -top-14 left-0 flex items-center gap-2 text-slate-500 hover:text-white transition-colors bg-slate-800/30 px-5 py-3 rounded-2xl border border-slate-700/50 text-[10px] font-black uppercase tracking-widest z-20 hidden lg:flex"
          >
            <i className="fa-solid fa-chevron-left"></i>
            <span>Voltar</span>
          </motion.button>

          {/* Botão Voltar para Mobile - Mantém o fluxo normal */}
          <div className="lg:hidden mb-4">
            <motion.button 
              whileTap={{ scale: 0.95 }}
              onClick={() => navigate(-1)}
              className="flex items-center gap-2 text-slate-500 hover:text-white transition-colors bg-slate-800/30 px-5 py-3 rounded-2xl border border-slate-700/50 text-[10px] font-black uppercase tracking-widest"
            >
              <i className="fa-solid fa-chevron-left"></i>
              <span>Voltar</span>
            </motion.button>
          </div>

          {/* Hero Scoreboard */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, ease: "easeOut" }}
            className="relative overflow-hidden rounded-[2.5rem] md:rounded-[3rem] bg-gradient-to-b from-slate-800 to-slate-950 border border-slate-700 shadow-2xl p-6 md:p-14 min-h-[300px] md:min-h-[450px] flex items-center justify-center"
          >
        <div className="absolute inset-0 opacity-10 pointer-events-none">
          <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_center,_var(--tw-gradient-from)_0%,_transparent_100%)] from-blue-600/20"></div>
        </div>

        <div className="relative z-10 flex flex-col items-center gap-6 md:gap-10">
          <motion.div 
            initial={{ y: -20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="text-center space-y-2"
          >
            <span className="px-4 md:px-5 py-1.5 bg-blue-600 text-white text-[9px] md:text-[10px] font-black uppercase tracking-[0.3em] rounded-full shadow-xl">
              {match.league}
            </span>
          </motion.div>

          <div className="flex items-center justify-between w-full max-w-4xl gap-2">
            <motion.div 
              initial={{ x: -30, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ delay: 0.3, type: "spring", stiffness: 100 }}
              className="flex-1 flex flex-col items-center gap-3 md:gap-5"
            >
              <motion.div 
                whileHover={{ rotate: 5, scale: 1.05 }}
                className="w-16 h-16 sm:w-24 sm:h-24 md:w-36 md:h-36 bg-slate-900/80 rounded-[1.5rem] md:rounded-[2.5rem] flex items-center justify-center p-3 md:p-6 border border-slate-700/50 shadow-2xl overflow-hidden backdrop-blur-sm"
              >
                <TeamLogo src={match.homeTeam.logo} alt={match.homeTeam.name} />
              </motion.div>
              <h2 className="text-[12px] sm:text-base md:text-2xl font-black text-center uppercase tracking-tighter leading-tight italic sm:whitespace-normal text-white">{match.homeTeam.name}</h2>
            </motion.div>

            <div className="flex flex-col items-center px-2 sm:px-6">
              <motion.div 
                initial={{ scale: 0.5, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ delay: 0.4, type: "spring" }}
                className="flex items-center gap-3 sm:gap-6 md:gap-12"
              >
                <span className="text-4xl sm:text-7xl md:text-9xl font-black tracking-tighter text-white drop-shadow-[0_10px_10px_rgba(0,0,0,0.5)]">{match.homeScore}</span>
                <span className="text-slate-700 font-black text-xl sm:text-5xl md:text-7xl italic">VS</span>
                <span className="text-4xl sm:text-7xl md:text-9xl font-black tracking-tighter text-white drop-shadow-[0_10px_10px_rgba(0,0,0,0.5)]">{match.awayScore}</span>
              </motion.div>
              <motion.div 
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.5 }}
                className="mt-4 sm:mt-6"
              >
                {match.status === 'LIVE' ? (
                  <div className="flex flex-col items-center gap-1 sm:gap-2">
                    <span className="text-red-500 text-xl sm:text-3xl font-black italic tracking-tighter">{match.minute}'</span>
                    <span className="px-3 sm:px-6 py-1 sm:py-2 bg-red-500/10 text-[9px] sm:text-[11px] text-red-500 font-black uppercase rounded-full aura-live border border-red-500/30">AO VIVO</span>
                  </div>
                ) : (
                  <span className="px-4 sm:px-8 py-2 sm:py-3 bg-slate-900 text-slate-400 text-[10px] sm:text-sm font-black uppercase rounded-xl sm:rounded-2xl border border-slate-700 tracking-widest">
                    {match.status}
                  </span>
                )}
              </motion.div>
            </div>

            <motion.div 
              initial={{ x: 30, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ delay: 0.3, type: "spring", stiffness: 100 }}
              className="flex-1 flex flex-col items-center gap-3 md:gap-5"
            >
              <motion.div 
                whileHover={{ rotate: -5, scale: 1.05 }}
                className="w-16 h-16 sm:w-24 sm:h-24 md:w-36 md:h-36 bg-slate-900/80 rounded-[1.5rem] md:rounded-[2.5rem] flex items-center justify-center p-3 md:p-6 border border-slate-700/50 shadow-2xl overflow-hidden backdrop-blur-sm"
              >
                <TeamLogo src={match.awayTeam.logo} alt={match.awayTeam.name} />
              </motion.div>
              <h2 className="text-[12px] sm:text-base md:text-2xl font-black text-center uppercase tracking-tighter leading-tight italic sm:whitespace-normal text-white">{match.awayTeam.name}</h2>
            </motion.div>
          </div>
        </div>
      </motion.div>
    </div>
  </div>

  {/* Navigation Tabs - Scrollable on mobile */}
  <div className="bg-slate-900/60 p-2 md:p-3 rounded-[1.5rem] md:rounded-[2.5rem] border border-slate-700/50 backdrop-blur-xl sticky top-0 z-40 overflow-x-auto no-scrollbar shadow-[0_10px_30px_-10px_rgba(0,0,0,0.5)]">
    <div className="flex items-center gap-1 md:gap-3 flex-nowrap pr-4 min-w-full md:min-w-max justify-between md:justify-start">
      {tabs.map((tab) => (
        <button
          key={tab}
          onClick={() => {
            setActiveTab(tab);
          }}
          className={`flex-1 md:flex-none px-4 md:px-10 py-3 md:py-4 rounded-2xl md:rounded-[2rem] text-[9px] md:text-xs font-black uppercase tracking-[0.1em] md:tracking-[0.2em] transition-all duration-500 whitespace-nowrap ${
            activeTab === tab 
              ? 'bg-blue-600 text-white shadow-[0_0_25px_rgba(37,99,235,0.4)] scale-105 z-10' 
              : 'text-slate-400 hover:text-white hover:bg-slate-800/80 bg-slate-800/30'
          }`}
        >
          {tab}
        </button>
      ))}
    </div>
  </div>

      {/* Tab Panels */}
      <div className="bg-slate-900/40 rounded-[3rem] border border-slate-700/50 p-6 md:p-10 min-h-[600px] shadow-2xl relative">
        <AnimatePresence mode="wait">
          <motion.div 
            key={`${match.id}-${activeTab}`}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.15 }}
            className="w-full"
          >
            {activeTab === 'Resumo' && renderSummary()}
            {activeTab === 'Estatísticas' && renderStats()}
            {activeTab === 'Escalações' && renderLineups()}
            {activeTab === 'H2H' && renderH2H()}
            {activeTab === 'Tabela' && renderTable()}
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
};

export default MatchDetail;
