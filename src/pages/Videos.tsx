
import React, { useEffect } from 'react';
import { MOCK_VIDEOS } from '@/mockData';
import SectionTitle from '@/components/SectionTitle';
import VideoCard from '@/components/VideoCard';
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

const Videos: React.FC = () => {
  // Forçar scroll para o topo ao montar ou trocar de página
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, []);

  return (
    <div className="space-y-12 pb-12">
      <SEO 
        title="Gols e Highlights" 
        description="Assista aos melhores momentos, gols e vídeos exclusivos dos principais campeonatos de futebol."
      />
      <motion.section
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="space-y-8"
      >
        <SectionTitle title="Gols e Highlights" icon="fa-clapperboard" />
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="grid grid-cols-1 sm:grid-cols-2 gap-8 px-1 pb-4"
        >
          {MOCK_VIDEOS.map(video => (
            <VideoCard key={video.id} video={video} />
          ))}
        </motion.div>
      </motion.section>

      {/* Categories */}
      <section>
        <SectionTitle title="Canais Recomendados" icon="fa-hashtag" />
        <div className="flex gap-4 overflow-x-auto no-scrollbar pb-4 -mx-4 px-4">
          {['Brasileirão Play', 'ESPN Brasil', 'CazéTV', 'OneFootball', 'FootoTV'].map(channel => (
             <div key={channel} className="flex flex-col items-center gap-2 min-w-[100px] text-center">
                <div className="w-20 h-20 rounded-full bg-[#1e293b] border-2 border-slate-700 flex items-center justify-center overflow-hidden p-1">
                  <div className="w-full h-full rounded-full bg-slate-800 flex items-center justify-center text-xl text-slate-500 font-black italic">
                    {channel[0]}
                  </div>
                </div>
                <span className="text-[10px] font-black uppercase tracking-widest text-slate-400">{channel}</span>
             </div>
          ))}
        </div>
      </section>

      {/* Video Ad */}
      <div className="bg-[#1e293b] rounded-3xl p-8 border border-slate-700/50 flex flex-col items-center justify-center text-center gap-4">
        <div className="w-16 h-16 bg-red-500/10 rounded-full flex items-center justify-center text-red-500 text-3xl">
           <i className="fa-brands fa-youtube"></i>
        </div>
        <div>
          <h2 className="text-xl font-black uppercase tracking-tighter">Nosso Canal Oficial</h2>
          <p className="text-slate-500 text-sm mt-1">Inscreva-se para vídeos exclusivos, análises e muito mais!</p>
        </div>
        <button className="px-8 py-3 bg-red-600 hover:bg-red-700 text-white rounded-2xl font-black uppercase tracking-widest shadow-xl shadow-red-900/20 transition-all active:scale-95">
          Inscrever-se Agora
        </button>
      </div>
    </div>
  );
};

export default Videos;
