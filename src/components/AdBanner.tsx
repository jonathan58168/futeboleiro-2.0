
import React from 'react';

interface AdBannerProps {
  label?: string;
}

const AdBanner: React.FC<AdBannerProps> = ({ label = 'PUBLICIDADE' }) => {
  return (
    <div className="bg-[#1e293b]/50 border-2 border-dashed border-slate-700/50 rounded-2xl p-6 flex flex-col items-center justify-center text-center gap-3 hover:bg-slate-800/50 transition-colors group">
      <span className="text-[10px] font-bold text-slate-500 tracking-[0.2em]">{label}</span>
      <div className="space-y-1">
        <p className="text-slate-300 font-bold">Espaço disponível para anúncios</p>
        <p className="text-slate-500 text-xs">Apareça para milhares de apaixonados por futebol diariamente.</p>
      </div>
      <button className="mt-2 px-6 py-2 bg-slate-700 hover:bg-blue-600 text-white rounded-full text-xs font-black uppercase tracking-widest transition-all">
        Anuncie Aqui
      </button>
    </div>
  );
};

export default AdBanner;
