
import React, { useState, useMemo, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { MOCK_MATCHES, MOCK_NEWS } from '@/mockData';
import MatchCard from '@/components/MatchCard';
import NewsCard from '@/components/NewsCard';
import SectionTitle from '@/components/SectionTitle';
import AdBanner from '@/components/AdBanner';
import SEO from '@/components/SEO';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1
    }
  }
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { 
    opacity: 1, 
    y: 0,
    transition: { duration: 0.5, ease: "easeOut" }
  }
};

const Home: React.FC = () => {
  // Estado para a data selecionada (objeto Date real)
  const [selectedDate, setSelectedDate] = useState(new Date());
  const [isCalendarOpen, setIsCalendarOpen] = useState(false);
  const [modalTarget, setModalTarget] = useState<HTMLElement | null>(null);
  // viewDate controla qual mês o calendário está mostrando no momento
  const [viewDate, setViewDate] = useState(new Date());

  useEffect(() => {
    setModalTarget(document.getElementById('modal-root') || document.body);
  }, []);

  // Sincroniza viewDate com selectedDate quando o calendário abre
  useEffect(() => {
    if (isCalendarOpen) {
      setViewDate(new Date(selectedDate));
    }
  }, [isCalendarOpen]); // Removido selectedDate para evitar loop ou comportamento estranho ao selecionar

  // Gerar datas dinâmicas para a barra horizontal (sempre em volta de HOJE ou da data selecionada)
  const dynamicDates = useMemo(() => {
    const dates = [];
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    
    // Se a data selecionada estiver fora do intervalo padrão (Ontem a +5 dias),
    // centralizamos a lista na data selecionada.
    const baseDateForRange = new Date(today);
    const diffDays = Math.floor((selectedDate.getTime() - today.getTime()) / (1000 * 60 * 60 * 24));
    
    // Se a data selecionada for antes de ontem ou depois de 5 dias a partir de hoje
    if (diffDays < -1 || diffDays > 5) {
      baseDateForRange.setTime(selectedDate.getTime());
    }

    for (let i = -1; i < 6; i++) {
      const d = new Date(baseDateForRange);
      d.setDate(baseDateForRange.getDate() + i);
      
      // Lógica de labels baseada na data REAL de hoje
      const isToday = d.getDate() === today.getDate() && d.getMonth() === today.getMonth() && d.getFullYear() === today.getFullYear();
      
      const yesterday = new Date(today);
      yesterday.setDate(today.getDate() - 1);
      const isYesterday = d.getDate() === yesterday.getDate() && d.getMonth() === yesterday.getMonth() && d.getFullYear() === yesterday.getFullYear();
      
      const tomorrow = new Date(today);
      tomorrow.setDate(today.getDate() + 1);
      const isTomorrow = d.getDate() === tomorrow.getDate() && d.getMonth() === tomorrow.getMonth() && d.getFullYear() === tomorrow.getFullYear();

      let label = new Intl.DateTimeFormat('pt-BR', { weekday: 'short' }).format(d).replace('.', '');
      if (isYesterday) label = 'Ontem';
      if (isToday) label = 'Hoje';
      if (isTomorrow) label = 'Amanhã';

      dates.push({
        label: label.toUpperCase(),
        day: d.getDate(),
        month: new Intl.DateTimeFormat('pt-BR', { month: 'short' }).format(d).toUpperCase().replace('.', ''),
        fullDate: d
      });
    }
    return dates;
  }, [selectedDate]);

  // Verifica se uma data da lista horizontal é a selecionada
  const isDateSelected = (d1: Date, d2: Date) => {
    return d1.getDate() === d2.getDate() &&
           d1.getMonth() === d2.getMonth() &&
           d1.getFullYear() === d2.getFullYear();
  };

  // Filtra jogos
  const liveMatches = MOCK_MATCHES.filter(m => m.status === 'LIVE');
  const brasileiraoMatches = MOCK_MATCHES.filter(m => m.league === 'Brasileirão Série A');
  const otherMatches = MOCK_MATCHES.filter(m => 
    m.status !== 'LIVE' && 
    m.league !== 'Brasileirão Série A'
  );

  // Lógica do Calendário Modal
  const currentMonthName = new Intl.DateTimeFormat('pt-BR', { month: 'long' }).format(viewDate);
  const currentYear = viewDate.getFullYear();
  
  const daysInMonth = new Date(currentYear, viewDate.getMonth() + 1, 0).getDate();
  const firstDayOfMonth = new Date(currentYear, viewDate.getMonth(), 1).getDay();
  const emptyDays = Array.from({ length: firstDayOfMonth }, (_, i) => i);
  const monthDays = Array.from({ length: daysInMonth }, (_, i) => i + 1);

  const handlePrevMonth = () => {
    setViewDate(new Date(viewDate.getFullYear(), viewDate.getMonth() - 1, 1));
  };

  const handleNextMonth = () => {
    setViewDate(new Date(viewDate.getFullYear(), viewDate.getMonth() + 1, 1));
  };

  const handlePrevYear = () => {
    setViewDate(new Date(viewDate.getFullYear() - 1, viewDate.getMonth(), 1));
  };

  const handleNextYear = () => {
    setViewDate(new Date(viewDate.getFullYear() + 1, viewDate.getMonth(), 1));
  };

  const handleSelectDay = (day: number) => {
    const newDate = new Date(viewDate.getFullYear(), viewDate.getMonth(), day);
    setSelectedDate(newDate);
    setIsCalendarOpen(false);
  };

  const [activeLiveIndex, setActiveLiveIndex] = useState(0);
  const liveScrollRef = React.useRef<HTMLDivElement>(null);
  const isJumping = React.useRef(false);
  const autoplayRef = React.useRef<NodeJS.Timeout | null>(null);
  const intendedIndex = React.useRef<number>(0);

  // Função para iniciar o autoplay
  const startAutoplay = () => {
    stopAutoplay();
    autoplayRef.current = setInterval(() => {
      if (!isJumping.current) {
        scrollLive('right');
      }
    }, 5000);
  };

  // Função para parar o autoplay
  const stopAutoplay = () => {
    if (autoplayRef.current) {
      clearInterval(autoplayRef.current);
    }
  };

  useEffect(() => {
    startAutoplay();
    return () => stopAutoplay();
  }, [liveMatches.length]);

  const displayMatches = useMemo(() => {
    if (liveMatches.length === 0) return [];
    return Array(10).fill(liveMatches).flat();
  }, [liveMatches]);

  const getTotalItemWidth = () => {
    const el = liveScrollRef.current;
    if (!el) return 0;
    const cards = el.querySelectorAll('[data-card-wrapper]');
    if (cards.length < 2) return (cards[0]?.clientWidth || 0) + 16;
    
    const rect1 = cards[0].getBoundingClientRect();
    const rect2 = cards[1].getBoundingClientRect();
    return Math.abs(rect2.left - rect1.left);
  };

  useEffect(() => {
    const el = liveScrollRef.current;
    if (el && displayMatches.length > 0) {
      const timer = setTimeout(() => {
        const totalItemWidth = getTotalItemWidth();
        const startIdx = liveMatches.length * 5;
        intendedIndex.current = startIdx;
        el.scrollLeft = totalItemWidth * startIdx;
      }, 100);
      return () => clearTimeout(timer);
    }
  }, [displayMatches.length, liveMatches.length]);

  const scrollLive = (direction: 'left' | 'right') => {
    const el = liveScrollRef.current;
    if (el && !isJumping.current) {
      const totalItemWidth = getTotalItemWidth();
      
      if (direction === 'right') {
        intendedIndex.current += 1;
      } else {
        intendedIndex.current -= 1;
      }

      el.scrollTo({
        left: intendedIndex.current * totalItemWidth,
        behavior: 'smooth'
      });
    }
  };

  useEffect(() => {
    const el = liveScrollRef.current;
    if (!el || displayMatches.length === 0) return;

    const handleScroll = () => {
      const totalItemWidth = getTotalItemWidth();
      if (totalItemWidth === 0 || isJumping.current) return;

      const scrollLeft = el.scrollLeft;
      const currentIndex = Math.round(scrollLeft / totalItemWidth);
      
      const dotIndex = ((currentIndex % liveMatches.length) + liveMatches.length) % liveMatches.length;
      setActiveLiveIndex(dotIndex);

      if (Math.abs(scrollLeft - (intendedIndex.current * totalItemWidth)) > totalItemWidth) {
        intendedIndex.current = currentIndex;
      }

      const totalMatches = liveMatches.length;
      if (currentIndex < totalMatches * 2 || currentIndex > totalMatches * 8) {
        isJumping.current = true;
        
        const newTargetIndex = (totalMatches * 5) + dotIndex;
        intendedIndex.current = newTargetIndex;
        
        el.style.scrollSnapType = 'none';
        el.scrollLeft = newTargetIndex * totalItemWidth;
        
        requestAnimationFrame(() => {
          el.style.scrollSnapType = 'x mandatory';
          setTimeout(() => {
            isJumping.current = false;
          }, 100);
        });
      }
    };

    el.addEventListener('scroll', handleScroll, { passive: true });
    return () => el.removeEventListener('scroll', handleScroll);
  }, [displayMatches.length, liveMatches.length]);

  return (
    <div className="space-y-10 pb-12">
      <SEO 
        title="Início" 
        description="Acompanhe placares ao vivo, notícias e os melhores momentos do futebol mundial no FUTEBoleiro 2.0."
      />

      {/* Dynamic Date Header */}
      <div className="relative -mx-4 px-4 py-2 overflow-x-auto no-scrollbar scroll-smooth flex items-center">
        <div className="flex items-center gap-3 pr-4 flex-nowrap min-w-max">
          {dynamicDates.map((d, i) => {
            const isSelected = isDateSelected(selectedDate, d.fullDate);
            return (
              <motion.button
                key={i}
                whileHover={{ y: -5 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setSelectedDate(d.fullDate)}
                className={`relative flex flex-col items-center justify-center min-w-[70px] h-[85px] rounded-[1.8rem] transition-all duration-300 ${isSelected ? 'text-white' : 'bg-slate-800/30 text-slate-500 border border-slate-700/30 hover:bg-slate-800/60'}`}
              >
                {isSelected && (
                  <motion.div 
                    layoutId="home-date-bg"
                    className="absolute inset-0 bg-blue-600 rounded-[1.8rem] shadow-[0_10px_20px_rgba(37,99,235,0.3)]"
                    transition={{ type: 'spring', bounce: 0.2, duration: 0.6 }}
                  />
                )}
                <span className="relative z-10 text-[8px] font-black uppercase tracking-wider mb-0.5 opacity-70">{d.label}</span>
                <span className="relative z-10 text-xl font-black">{d.day}</span>
                <span className="relative z-10 text-[8px] font-bold opacity-60 uppercase">{d.month}</span>
              </motion.button>
            );
          })}
          
          <motion.button 
            whileHover={{ y: -5 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setIsCalendarOpen(true)}
            className={`min-w-[70px] h-[85px] rounded-[1.8rem] border flex flex-col items-center justify-center transition-all group ${isCalendarOpen ? 'bg-blue-600 border-blue-500 text-white shadow-[0_10px_20px_rgba(37,99,235,0.3)]' : 'bg-slate-800/30 border-slate-700/30 text-slate-500 hover:text-white hover:bg-slate-700/50'}`}
          >
            <i className="fa-solid fa-calendar-days text-xl group-hover:scale-110 transition-transform"></i>
            <span className="text-[8px] font-black uppercase mt-1 opacity-60">Outros</span>
          </motion.button>
        </div>
      </div>

      {/* Calendar Modal */}
      {modalTarget && createPortal(
        <AnimatePresence>
          {isCalendarOpen && (
            <div className="fixed inset-0 z-[9999] flex items-center justify-center p-4 overflow-hidden">
              <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={() => setIsCalendarOpen(false)}
                className="absolute inset-0 bg-slate-950/40 backdrop-blur-sm"
              />
              <motion.div 
                initial={{ scale: 0.9, opacity: 0, y: 20 }}
                animate={{ scale: 1, opacity: 1, y: 0 }}
                exit={{ scale: 0.9, opacity: 0, y: 20 }}
                className="relative w-full max-w-sm bg-slate-900/80 border border-white/10 rounded-[3rem] p-8 shadow-[0_0_50px_rgba(0,0,0,0.5)] overflow-hidden backdrop-blur-2xl"
              >
                {/* Decorative background elements */}
                <div className="absolute -top-24 -right-24 w-48 h-48 bg-blue-600/10 blur-[80px] rounded-full pointer-events-none" />
                <div className="absolute -bottom-24 -left-24 w-48 h-48 bg-blue-600/10 blur-[80px] rounded-full pointer-events-none" />

                <div className="relative z-10 space-y-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <h3 className="text-2xl font-black uppercase tracking-tighter italic text-white">Escolher Data</h3>
                      <div className="flex items-center gap-2 mt-1">
                        <span className="w-2 h-2 bg-blue-500 rounded-full animate-pulse" />
                        <p className="text-[11px] font-black text-blue-500 uppercase tracking-[0.2em]">{currentMonthName} {currentYear}</p>
                      </div>
                    </div>
                    <motion.button 
                      whileHover={{ scale: 1.1, rotate: 90 }}
                      whileTap={{ scale: 0.9 }}
                      onClick={() => setIsCalendarOpen(false)} 
                      className="w-10 h-10 flex items-center justify-center bg-slate-800/80 hover:bg-red-500/20 hover:text-red-500 rounded-2xl text-slate-400 transition-all duration-300"
                    >
                      <i className="fa-solid fa-xmark"></i>
                    </motion.button>
                  </div>

                  {/* Year & Month Selectors */}
                  <div className="space-y-3">
                    <div className="flex items-center justify-between bg-slate-800/40 p-1.5 rounded-2xl border border-slate-700/30">
                      <motion.button 
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.9 }}
                        onClick={handlePrevYear}
                        className="w-9 h-9 flex items-center justify-center hover:bg-slate-700/50 rounded-xl transition-all text-slate-500 hover:text-white"
                      >
                        <i className="fa-solid fa-angles-left text-[10px]"></i>
                      </motion.button>
                      <span className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-400">
                        {currentYear}
                      </span>
                      <motion.button 
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.9 }}
                        onClick={handleNextYear}
                        className="w-9 h-9 flex items-center justify-center hover:bg-slate-700/50 rounded-xl transition-all text-slate-500 hover:text-white"
                      >
                        <i className="fa-solid fa-angles-right text-[10px]"></i>
                      </motion.button>
                    </div>

                    <div className="flex items-center justify-between bg-slate-800/40 p-1.5 rounded-2xl border border-slate-700/30">
                      <motion.button 
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.9 }}
                        onClick={handlePrevMonth}
                        className="w-9 h-9 flex items-center justify-center hover:bg-slate-700/50 rounded-xl transition-all text-slate-500 hover:text-white"
                      >
                        <i className="fa-solid fa-chevron-left text-[10px]"></i>
                      </motion.button>
                      <span className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-200">
                        {currentMonthName}
                      </span>
                      <motion.button 
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.9 }}
                        onClick={handleNextMonth}
                        className="w-9 h-9 flex items-center justify-center hover:bg-slate-700/50 rounded-xl transition-all text-slate-500 hover:text-white"
                      >
                        <i className="fa-solid fa-chevron-right text-[10px]"></i>
                      </motion.button>
                    </div>
                  </div>

                  <div className="bg-slate-800/20 p-4 rounded-[2rem] border border-slate-700/20">
                    <div className="grid grid-cols-7 gap-1">
                      {['D','S','T','Q','Q','S','S'].map((day, i) => (
                        <div key={i} className="text-center text-[9px] font-black text-slate-600 uppercase mb-3 tracking-tighter">{day}</div>
                      ))}
                      
                      {emptyDays.map(empty => (
                        <div key={`empty-${empty}`} className="w-full aspect-square"></div>
                      ))}

                      {monthDays.map(day => {
                        const thisDate = new Date(viewDate.getFullYear(), viewDate.getMonth(), day);
                        const isSelected = isDateSelected(selectedDate, thisDate);
                        const isToday = isDateSelected(new Date(), thisDate);
                        
                        return (
                          <motion.button
                            key={day}
                            whileHover={{ scale: 1.1 }}
                            whileTap={{ scale: 0.9 }}
                            onClick={() => handleSelectDay(day)}
                            className={`relative w-full aspect-square rounded-xl text-xs font-bold flex items-center justify-center transition-all ${
                              isSelected 
                                ? 'text-white z-10' 
                                : isToday 
                                  ? 'text-blue-500 bg-blue-500/10' 
                                  : 'hover:bg-slate-700/50 text-slate-400'
                            }`}
                          >
                            {isSelected && (
                              <motion.div 
                                layoutId="active-day"
                                className="absolute inset-0 bg-blue-600 rounded-xl shadow-[0_0_20px_rgba(37,99,235,0.4)]"
                                transition={{ type: 'spring', bounce: 0.2, duration: 0.6 }}
                              />
                            )}
                            <span className="relative z-10">{day}</span>
                          </motion.button>
                        );
                      })}
                    </div>
                  </div>

                  <div className="flex gap-3 pt-2">
                    <button 
                      onClick={() => { setSelectedDate(new Date()); setViewDate(new Date()); setIsCalendarOpen(false); }}
                      className="flex-1 py-4 bg-slate-800/80 text-slate-400 rounded-2xl text-[10px] font-black uppercase tracking-widest hover:text-white transition-all border border-slate-700/50 hover:bg-slate-700 group"
                    >
                      <i className="fa-solid fa-clock-rotate-left mr-2 group-hover:rotate-[-120deg] transition-transform duration-500"></i>
                      Hoje
                    </button>
                    <button 
                      onClick={() => setIsCalendarOpen(false)}
                      className="flex-1 py-4 bg-blue-600 text-white rounded-2xl text-[10px] font-black uppercase tracking-widest hover:bg-blue-500 transition-all shadow-[0_10px_20px_rgba(37,99,235,0.2)] active:scale-95"
                    >
                      Confirmar
                    </button>
                  </div>
                </div>
              </motion.div>
            </div>
          )}
        </AnimatePresence>,
        modalTarget
      )}

      {/* Main Info Header */}
      <div className="flex items-center justify-between px-1">
        <div className="space-y-1">
           <h2 className="text-2xl font-black uppercase tracking-tighter italic">
             {isDateSelected(selectedDate, new Date()) ? 'Partidas de Hoje' : `Jogos de ${new Intl.DateTimeFormat('pt-BR', { day: 'numeric', month: 'long' }).format(selectedDate)}`}
           </h2>
           <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest">Resultados e agenda atualizados</p>
        </div>
      </div>

      {/* Live Matches Hero Section - Carousel Mode */}
      {liveMatches.length > 0 && isDateSelected(selectedDate, new Date()) && (
        <motion.section 
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="space-y-6 relative"
        >
          <div className="flex items-center justify-between">
            <SectionTitle title="Acontecendo Agora" icon="fa-tower-broadcast" />
            <Link 
              to="/ao-vivo" 
              className="text-[10px] font-black uppercase tracking-widest text-blue-500 hover:text-white transition-colors flex items-center gap-2 group"
            >
              Ver Tudo
              <i className="fa-solid fa-chevron-right text-[8px] group-hover:translate-x-1 transition-transform"></i>
            </Link>
          </div>
          
          <div 
            className="relative group/carousel"
            onMouseEnter={stopAutoplay}
            onMouseLeave={startAutoplay}
            onTouchStart={stopAutoplay}
            onTouchEnd={() => {
              // Pequeno delay para voltar o autoplay após o toque
              setTimeout(startAutoplay, 3000);
            }}
          >
            {/* Carousel Arrows - Desktop Only */}
            <div className="hidden lg:block">
              <button 
                onClick={() => scrollLive('left')}
                className="absolute -left-6 top-1/2 -translate-y-1/2 z-20 w-12 h-12 bg-slate-900/80 border border-white/10 rounded-full flex items-center justify-center text-white hover:bg-blue-600 hover:border-blue-500 transition-all shadow-2xl opacity-0 group-hover/carousel:opacity-100 -translate-x-4 group-hover/carousel:translate-x-0"
              >
                <i className="fa-solid fa-chevron-left"></i>
              </button>
              <button 
                onClick={() => scrollLive('right')}
                className="absolute -right-6 top-1/2 -translate-y-1/2 z-20 w-12 h-12 bg-slate-900/80 border border-white/10 rounded-full flex items-center justify-center text-white hover:bg-blue-600 hover:border-blue-500 transition-all shadow-2xl opacity-0 group-hover/carousel:opacity-100 translate-x-4 group-hover/carousel:translate-x-0"
              >
                <i className="fa-solid fa-chevron-right"></i>
              </button>
            </div>

            <div className="relative -mx-4">
              <div 
                ref={liveScrollRef}
                className="flex gap-4 overflow-x-auto no-scrollbar snap-x snap-mandatory pb-8 pt-2 px-10"
              >
                {displayMatches.map((match, idx) => (
                  <motion.div 
                    key={`${match.id}-${idx}`} 
                    data-card-wrapper
                    initial={{ scale: 0.9, opacity: 0.6 }}
                    whileInView={{ scale: 1, opacity: 1 }}
                    viewport={{ once: false, amount: 0.6 }}
                    transition={{ 
                      type: "spring",
                      stiffness: 300,
                      damping: 30
                    }}
                    className="min-w-[80vw] xs:min-w-[350px] sm:min-w-[400px] lg:min-w-[450px] snap-center"
                  >
                    <MatchCard match={match} featured />
                  </motion.div>
                ))}
              </div>
            </div>
            
            {/* Scroll Indicator Dots */}
             <div className="flex justify-center gap-2 mt-2">
               {liveMatches.map((_, idx) => (
                 <div 
                   key={idx}
                   className={`w-1.5 h-1.5 rounded-full transition-all duration-300 ${activeLiveIndex === idx ? 'bg-blue-500 w-4' : 'bg-slate-700'}`}
                 />
               ))}
             </div>
          </div>
        </motion.section>
      )}

      {/* Brasileirão Highlight Section */}
      {brasileiraoMatches.length > 0 && (
        <motion.section 
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="space-y-6"
        >
          <SectionTitle title="Brasileirão Série A" icon="fa-trophy" />
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 px-1 pb-4">
            {brasileiraoMatches.map(match => (
              <motion.div key={match.id} variants={itemVariants}>
                <MatchCard match={match} />
              </motion.div>
            ))}
          </div>
        </motion.section>
      )}

      {/* Daily Matches */}
      <motion.section 
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="space-y-6"
      >
        <SectionTitle title="Agenda Programada" icon="fa-star" />
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 px-1 pb-4">
          {otherMatches.map(match => (
            <motion.div key={match.id} variants={itemVariants}>
              <MatchCard match={match} />
            </motion.div>
          ))}
        </div>
      </motion.section>

      {/* In-Feed Advertisement */}
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
      >
        <AdBanner label="PATROCINADO" />
      </motion.div>

      {/* Fresh News Section */}
      <motion.section 
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="space-y-6"
      >
        <SectionTitle title="Notícias do Momento" icon="fa-newspaper" viewAllLink="/noticias" />
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {MOCK_NEWS.slice(0, 2).map((news) => (
            <motion.div key={news.id} variants={itemVariants}>
              <NewsCard news={news} />
            </motion.div>
          ))}
        </div>
      </motion.section>
    </div>
  );
};

export default Home;
