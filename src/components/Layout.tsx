
import React, { useState, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import LoadingSpinner from './LoadingSpinner';

interface LayoutProps {
  children: React.ReactNode;
}

const Layout: React.FC<LayoutProps> = ({ children }) => {
  const location = useLocation();
  const navigate = useNavigate();
  const [searchOpen, setSearchOpen] = useState(false);
  const [desktopSearchOpen, setDesktopSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [isPageLoading, setIsPageLoading] = useState(true);

  // Efeito para o carregamento inicial da página (apenas ao acessar o site)
  useEffect(() => {
    const timer = setTimeout(() => {
      setIsPageLoading(false);
    }, 1500); // 1.5s de carregamento inicial para impacto visual

    return () => clearTimeout(timer);
  }, []);

  const handleSearch = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearchQuery(e.target.value);
    // Aqui você pode adicionar lógica de debounced search se necessário
  };

  const handleNavClick = (path: string) => {
    navigate(path);
    setSearchOpen(false); // Fecha o search overlay se estiver aberto ao mudar de página
  };

  const isActive = (path: string) => location.pathname === path;

  // Scroll to top on route change
  React.useEffect(() => {
    // Only scroll if we are not in a preview environment that might handle this differently
    // or if the path has actually changed. We use a check to avoid unnecessary scrolls.
    if (!window.location.href.includes('preview') && window.scrollY !== 0) {
      window.scrollTo(0, 0);
    }
  }, [location.pathname]);

  const navItems = [
    { label: 'Hoje', icon: 'fa-calendar-day', path: '/' },
    { label: 'Ao Vivo', icon: 'fa-tower-broadcast', path: '/ao-vivo' },
    { label: 'Ligas', icon: 'fa-trophy', path: '/ligas' },
    { label: 'Notícias', icon: 'fa-newspaper', path: '/noticias' },
    { label: 'Anuncie', icon: 'fa-bullhorn', path: '/anuncie' },
  ];

  return (
    <div className="flex flex-col min-h-screen bg-[#0f172a]">
      <AnimatePresence>
        {isPageLoading && (
          <motion.div
            key="initial-loader"
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5 }}
            className="fixed inset-0 z-[9999] bg-[#0f172a] flex items-center justify-center"
          >
            <LoadingSpinner message="Preparando o Campo..." />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Top Header - Fixo no topo com desfoque */}
      <header className="glass-header fixed top-0 left-0 right-0 z-50 w-full border-b border-white/5 shadow-xl">
        <div className="w-full h-16 md:h-20 px-4 md:px-8 lg:px-12 flex items-center justify-between gap-4">
          
          {/* Logo Section */}
          <Link to="/" className="flex items-center gap-3 group shrink-0">
            <div className="w-10 h-10 md:w-12 md:h-12 overflow-hidden rounded-full shadow-lg shadow-green-900/30 group-hover:scale-110 transition-transform">
              <img 
                src="/logo.png" 
                alt="FUTEBoleiro" 
                className="w-full h-full object-cover"
              />
            </div>
            <div className="flex flex-col">
              <span className="text-xl md:text-2xl font-black tracking-tighter italic">
                FUTE<span className="text-blue-500">Boleiro</span>
              </span>
              <span className="hidden md:block text-[10px] font-bold text-slate-500 uppercase tracking-widest -mt-1">Portal Oficial de Resultados</span>
            </div>
          </Link>

          {/* Desktop Navigation - Centralizada e Premium */}
          <nav className="hidden lg:flex items-center gap-1 bg-slate-950/40 p-1.5 rounded-2xl border border-white/5 backdrop-blur-md">
            {navItems.map((item) => {
              const active = isActive(item.path);
              return (
                <Link
                  key={item.label}
                  to={item.path}
                  className={`relative px-6 py-2.5 rounded-xl text-[10px] font-black uppercase tracking-[0.2em] transition-all duration-300 ${active ? 'text-white' : 'text-slate-400 hover:text-white'}`}
                >
                  {active && (
                    <motion.div 
                      layoutId="header-nav-indicator"
                      className="absolute inset-0 bg-gradient-to-r from-blue-600 to-blue-500 rounded-xl shadow-[0_8px_20px_rgba(37,99,235,0.4)]"
                      transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                    />
                  )}
                  <span className="relative z-10 flex items-center gap-2">
                    <div className="relative">
                      <i className={`fa-solid ${item.icon} text-[10px]`}></i>
                      {item.label === 'Ao Vivo' && (
                        <span className="absolute -top-1 -right-1 w-2 h-2 bg-red-500 rounded-full aura-live border border-[#0f172a]"></span>
                      )}
                    </div>
                    {item.label}
                  </span>
                </Link>
              );
            })}
          </nav>

          {/* Desktop Search & CTA */}
          <div className="flex items-center gap-4">
            <div className="hidden md:flex items-center relative">
              <AnimatePresence>
                {desktopSearchOpen && (
                  <motion.div
                    initial={{ width: 0, opacity: 0 }}
                    animate={{ width: 240, opacity: 1 }}
                    exit={{ width: 0, opacity: 0 }}
                    transition={{ duration: 0.4, ease: "circOut" }}
                    className="overflow-hidden"
                  >
                    <input 
                      autoFocus
                      type="text" 
                      value={searchQuery}
                      onChange={handleSearch}
                      placeholder="Buscar partidas, times..." 
                      className="w-60 bg-slate-900/80 border border-slate-700/50 rounded-xl py-2.5 pl-10 pr-4 focus:outline-none focus:border-blue-500 focus:bg-slate-900 focus:ring-4 focus:ring-blue-500/10 transition-all text-xs font-medium"
                    />
                  </motion.div>
                )}
              </AnimatePresence>
              
              <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                onClick={() => setDesktopSearchOpen(!desktopSearchOpen)}
                className={`relative z-10 w-10 h-10 flex items-center justify-center rounded-xl transition-all ${desktopSearchOpen ? 'text-blue-500 bg-blue-500/10 -ml-10' : 'text-slate-400 hover:text-white bg-slate-800'}`}
              >
                <i className={`fa-solid ${desktopSearchOpen ? 'fa-xmark' : 'fa-magnifying-glass'} ${desktopSearchOpen ? 'text-sm' : 'text-[10px]'}`}></i>
              </motion.button>
            </div>
            
            <motion.button 
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setSearchOpen(!searchOpen)}
              className="md:hidden w-10 h-10 flex items-center justify-center text-slate-400 hover:text-white bg-slate-800 rounded-xl transition-colors"
            >
              <i className="fa-solid fa-magnifying-glass text-lg"></i>
            </motion.button>

            <motion.div
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="hidden lg:block"
            >
              <Link to="/anuncie" className="flex items-center gap-2 px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-xl text-xs font-black uppercase tracking-widest transition-all shadow-lg shadow-blue-900/30">
                <i className="fa-solid fa-bullhorn"></i>
                <span>Anuncie</span>
              </Link>
            </motion.div>
          </div>
        </div>

        {/* Search Overlay for Mobile */}
        <AnimatePresence>
          {searchOpen && (
            <motion.div 
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="md:hidden overflow-hidden bg-slate-900/95 backdrop-blur-xl border-b border-slate-700"
            >
              <div className="p-4">
                <div className="relative">
                  <input 
                    autoFocus
                    type="text" 
                    value={searchQuery}
                    onChange={handleSearch}
                    placeholder="Times, ligas ou notícias..." 
                    className="w-full bg-slate-800 border border-slate-700 rounded-xl py-4 px-12 focus:outline-none focus:border-blue-500 text-sm"
                  />
                  <i className="fa-solid fa-magnifying-glass absolute left-5 top-1/2 -translate-y-1/2 text-slate-400"></i>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* Main Content Layout - Com padding superior maior para compensar header fixo e Full Width */}
      <div className="flex-1 w-full mx-auto p-4 md:p-6 lg:p-12 pt-24 md:pt-32 lg:pt-36 pb-32 md:pb-10 grid grid-cols-1 lg:grid-cols-12 gap-8 md:gap-12">
        
        {/* Main Section */}
        <div className="lg:col-span-8 w-full">
          <AnimatePresence mode="wait">
            <motion.div
              key={location.pathname}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.3 }}
            >
              {children}
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Sidebar Section */}
        <aside className="lg:col-span-4 h-full">
          <div className="sticky top-[120px] space-y-10 pb-10">
            
            {/* Widget: Top Brasileirão */}
            <motion.div 
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              className="bg-slate-800/40 rounded-[2.5rem] p-6 md:p-8 border border-slate-700/50 shadow-2xl hover:bg-slate-800/60 transition-colors"
            >
              <div className="flex items-center justify-between mb-8">
                 <h3 className="text-xs font-black uppercase tracking-[0.2em] text-slate-400">Top Brasileirão</h3>
                 <Link to="/ligas" className="text-[10px] font-bold text-blue-500 hover:text-white uppercase tracking-widest transition-colors flex items-center gap-1 group">
                   Ver Tabela
                   <i className="fa-solid fa-chevron-right text-[8px] group-hover:translate-x-1 transition-transform"></i>
                 </Link>
              </div>
              <div className="space-y-6">
                 {[
                   { pos: 1, team: 'Flamengo', pts: 26, color: 'bg-red-500' },
                   { pos: 2, team: 'Palmeiras', pts: 24, color: 'bg-green-600' },
                   { pos: 3, team: 'Bahia', pts: 23, color: 'bg-blue-600' },
                   { pos: 4, team: 'Botafogo', pts: 22, color: 'bg-black' },
                 ].map(t => (
                   <motion.div 
                    key={t.pos} 
                    whileHover={{ x: 5 }}
                    className="flex items-center justify-between group cursor-pointer"
                   >
                      <div className="flex items-center gap-5">
                        <span className="text-xs font-black text-slate-600 w-4 group-hover:text-blue-500 transition-colors">{t.pos}</span>
                        <div className={`w-9 h-9 ${t.color} rounded-xl flex items-center justify-center text-[10px] font-bold text-white shadow-lg border border-white/10 group-hover:scale-110 group-hover:rotate-6 transition-all duration-300`}>
                          {t.team[0]}
                        </div>
                        <span className="text-sm font-black text-slate-300 uppercase tracking-tight group-hover:text-white transition-colors">{t.team}</span>
                      </div>
                      <span className="text-sm font-black text-blue-500 group-hover:scale-110 transition-transform">{t.pts}</span>
                   </motion.div>
                 ))}
              </div>
            </motion.div>

            {/* Sidebar Ad Premium */}
            <motion.div 
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="bg-gradient-to-br from-slate-800 to-slate-950 rounded-[2.5rem] p-6 md:p-8 border border-slate-700/50 shadow-2xl relative overflow-hidden group"
            >
              <span className="absolute top-4 right-6 text-[8px] font-black text-slate-600 uppercase tracking-widest">Patrocinado</span>
              <div className="space-y-6">
                <div className="aspect-video rounded-3xl overflow-hidden bg-slate-900 shadow-inner border border-slate-700/30 relative">
                  <img src="https://images.unsplash.com/photo-1504450758481-7338eba7524a?auto=format&fit=crop&q=80&w=800" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-1000 grayscale group-hover:grayscale-0" alt="Sponsor" />
                  <div className="absolute inset-0 bg-blue-600/10 opacity-0 group-hover:opacity-100 transition-opacity" />
                </div>
                <div className="space-y-3 text-center">
                  <h3 className="text-xl font-black leading-tight uppercase italic tracking-tighter transition-colors group-hover:text-blue-400">
                    O Futuro das <span className="text-blue-500">Odds</span> é Agora!
                  </h3>
                  <p className="text-slate-400 text-[11px] font-medium leading-relaxed px-2 opacity-80">Cadastre-se hoje e tenha acesso a estatísticas avançadas em tempo real.</p>
                </div>
                <motion.button 
                  whileHover={{ scale: 1.05, y: -2 }}
                  whileTap={{ scale: 0.95 }}
                  className="w-full py-4 bg-white text-slate-950 rounded-2xl font-black uppercase tracking-widest shadow-xl transition-all hover:bg-blue-600 hover:text-white text-xs"
                >
                  Conhecer Plataforma
                </motion.button>
              </div>
            </motion.div>

            {/* Newsletter */}
            <motion.div 
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="bg-pitch rounded-[2.5rem] p-6 md:p-8 text-white shadow-2xl relative overflow-hidden group"
            >
               <div className="absolute -bottom-10 -right-10 opacity-10 rotate-45 group-hover:rotate-12 group-hover:scale-125 transition-transform duration-1000">
                  <i className="fa-solid fa-futbol text-[12rem]"></i>
               </div>
               <div className="relative z-10 space-y-5">
                 <h3 className="text-xl font-black tracking-tight leading-none uppercase">Resumo da Rodada</h3>
                 <p className="text-green-100 text-xs font-medium opacity-80 leading-relaxed">Não perca nenhum lance. Receba os melhores momentos por e-mail.</p>
                 <div className="relative">
                    <input type="email" placeholder="Seu melhor e-mail" className="w-full bg-white/10 border border-white/20 rounded-2xl py-3.5 px-5 text-xs placeholder:text-white/30 focus:outline-none focus:bg-white/20 focus:ring-4 focus:ring-white/5 transition-all" />
                    <div className="absolute right-2 top-1/2 -translate-y-1/2 flex items-center justify-center">
                      <motion.button 
                        whileHover={{ scale: 1.1, rotate: -5 }}
                        whileTap={{ scale: 0.9 }}
                        className="w-9 h-9 bg-white text-green-700 rounded-xl flex items-center justify-center shadow-lg transition-transform"
                      >
                         <i className="fa-solid fa-paper-plane text-xs"></i>
                      </motion.button>
                    </div>
                 </div>
               </div>
            </motion.div>

          </div>
        </aside>
      </div>

      {/* Mobile Bottom Navigation - Floating Premium Dock */}
       <div className="md:hidden fixed bottom-8 left-0 right-0 z-[100] px-6">
         <nav className="h-20 bg-slate-900/90 backdrop-blur-2xl border border-white/5 rounded-[2rem] flex justify-around items-center shadow-[0_20px_50px_rgba(0,0,0,0.5)] px-2">
           {navItems.map((item) => {
             const active = isActive(item.path);
             return (
               <button
                 key={item.label}
                 onClick={() => handleNavClick(item.path)}
                 className="relative flex flex-col items-center justify-center flex-1 h-16 transition-all"
               >
                 {active && (
                   <motion.div 
                     layoutId="mobile-bottom-nav" 
                     className="absolute inset-x-1 inset-y-1 bg-blue-600/10 rounded-[1.5rem]" 
                     transition={{ type: 'spring', bounce: 0.2, duration: 0.6 }} 
                   />
                 )}
                 
                 <div className="relative z-10 flex flex-col items-center gap-1">
                   <div className="relative">
                     <i className={`fa-solid ${item.icon} text-xl transition-all duration-300 ${active ? 'text-blue-500 scale-110' : 'text-slate-500'}`}></i>
                     {item.label === 'Ao Vivo' && (
                       <span className={`absolute -top-1 -right-1 w-2.5 h-2.5 bg-red-500 rounded-full aura-live border-2 ${active ? 'border-slate-900' : 'border-slate-900'} shadow-lg`}></span>
                     )}
                   </div>
                   <span className={`text-[10px] font-black uppercase tracking-tight transition-colors duration-300 ${active ? 'text-blue-500' : 'text-slate-500'}`}>
                     {item.label}
                   </span>
                 </div>
               </button>
             );
           })}
         </nav>
       </div>
    </div>
  );
};

export default Layout;
