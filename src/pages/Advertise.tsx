
import React, { useEffect } from 'react';
import SEO from '@/components/SEO';

const Advertise: React.FC = () => {
  // Forçar scroll para o topo ao montar ou trocar de página
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, []);
  return (
    <div className="space-y-12 pb-12">
      <SEO 
        title="Anuncie Conosco" 
        description="Conecte sua marca com milhões de torcedores apaixonados por futebol. Conheça nossos formatos de publicidade e parcerias."
      />
      <section className="text-center space-y-4 max-w-2xl mx-auto">
        <h1 className="text-4xl md:text-5xl font-black italic tracking-tighter leading-tight">
          Sua marca escalada no <span className="text-blue-500">Time Titular.</span>
        </h1>
        <p className="text-slate-400 text-lg">
          Conecte-se com milhões de torcedores engajados todos os meses no portal de resultados que mais cresce no Brasil.
        </p>
      </section>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {[
          { icon: 'fa-chart-line', title: '5M+', desc: 'Impressões mensais' },
          { icon: 'fa-clock', title: '8 min', desc: 'Tempo médio por sessão' },
          { icon: 'fa-users', title: '85%', desc: 'Público masculino 18-45' }
        ].map(stat => (
          <div key={stat.title} className="bg-[#1e293b] rounded-3xl p-8 border border-slate-700/50 text-center gap-2 flex flex-col items-center">
            <div className="w-12 h-12 bg-blue-600/10 rounded-full flex items-center justify-center text-blue-500 text-xl mb-2">
              <i className={`fa-solid ${stat.icon}`}></i>
            </div>
            <h3 className="text-3xl font-black text-white">{stat.title}</h3>
            <p className="text-slate-500 text-sm font-bold uppercase tracking-widest">{stat.desc}</p>
          </div>
        ))}
      </div>

      <section className="bg-gradient-to-br from-blue-600 to-indigo-700 rounded-3xl p-8 md:p-12 text-white shadow-2xl relative overflow-hidden">
        <div className="relative z-10 space-y-8">
           <div className="space-y-2">
            <h2 className="text-3xl font-black uppercase">Formatos de Anúncio</h2>
            <p className="text-blue-100 opacity-80">Escolha como você quer aparecer para nossa audiência.</p>
           </div>

           <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {[
                'Banners de Topo (728x90)',
                'Native In-feed (Cards entre jogos)',
                'Sponsorship de Ligas Específicas',
                'Vídeos Patrocinados no Feed',
                'Push Notifications Geocalizadas',
                'Branding no Scoreboard'
              ].map(format => (
                <div key={format} className="flex items-center gap-3 bg-white/10 backdrop-blur-md p-4 rounded-2xl border border-white/20">
                  <i className="fa-solid fa-check-circle text-blue-200"></i>
                  <span className="font-bold text-sm">{format}</span>
                </div>
              ))}
           </div>
        </div>
        {/* Abstract background art */}
        <div className="absolute -bottom-20 -right-20 w-80 h-80 bg-white/10 rounded-full blur-3xl"></div>
      </section>

      <section className="max-w-xl mx-auto space-y-8">
        <div className="text-center">
          <h2 className="text-2xl font-black uppercase tracking-tight">Entre em contato</h2>
          <p className="text-slate-500 text-sm">Preencha o formulário e nossa equipe de vendas retornará em breve.</p>
        </div>

        <form className="space-y-4 bg-[#1e293b] p-8 rounded-3xl border border-slate-700/50 shadow-xl" onSubmit={(e) => e.preventDefault()}>
          <div className="space-y-2">
            <label className="text-[10px] font-black uppercase tracking-widest text-slate-500 ml-1">Seu Nome</label>
            <input type="text" placeholder="Nome Completo" className="w-full bg-[#0f172a] border border-slate-700 rounded-xl p-4 text-sm focus:outline-none focus:border-blue-500" />
          </div>
          <div className="space-y-2">
            <label className="text-[10px] font-black uppercase tracking-widest text-slate-500 ml-1">E-mail Corporativo</label>
            <input type="email" placeholder="seuemail@empresa.com" className="w-full bg-[#0f172a] border border-slate-700 rounded-xl p-4 text-sm focus:outline-none focus:border-blue-500" />
          </div>
          <div className="space-y-2">
            <label className="text-[10px] font-black uppercase tracking-widest text-slate-500 ml-1">Mensagem (Opcional)</label>
            <textarea placeholder="Como podemos ajudar sua marca?" rows={4} className="w-full bg-[#0f172a] border border-slate-700 rounded-xl p-4 text-sm focus:outline-none focus:border-blue-500 resize-none"></textarea>
          </div>
          <button className="w-full py-4 bg-blue-600 hover:bg-blue-700 text-white rounded-xl font-black uppercase tracking-widest shadow-xl shadow-blue-900/30 transition-all active:scale-95">
            Enviar Proposta
          </button>
        </form>
      </section>

      <footer className="text-center py-12 border-t border-slate-800">
        <p className="text-slate-500 text-[10px] font-black uppercase tracking-widest">© 2024 FUTEBoleiro Media Group • Todos os direitos reservados</p>
      </footer>
    </div>
  );
};

export default Advertise;
