
import React from 'react';
import { motion } from 'framer-motion';

/**
 * Componente de carregamento que exibe uma bola de futebol girando.
 * Utilizado para feedbacks visuais durante requisições assíncronas ou trocas de página.
 */
const LoadingSpinner: React.FC<{ message?: string }> = ({ message = 'Carregando...' }) => {
  return (
    <div className="flex flex-col items-center justify-center py-20 text-center relative z-50">
      <motion.div
        animate={{ 
          rotate: 360,
          scale: [1, 1.1, 1],
        }}
        transition={{ 
          rotate: { duration: 2, repeat: Infinity, ease: "linear" },
          scale: { duration: 1, repeat: Infinity, ease: "easeInOut" }
        }}
        className="relative w-16 h-16 mb-6"
      >
        {/* Sombra da bola */}
        <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-12 h-2 bg-black/20 rounded-full blur-sm animate-pulse" />
        
        {/* SVG da Bola de Futebol */}
        <svg viewBox="0 0 100 100" className="w-full h-full drop-shadow-[0_0_15px_rgba(255,255,255,0.2)]">
          {/* Corpo da bola */}
          <circle cx="50" cy="50" r="48" fill="white" stroke="#1e293b" strokeWidth="2" />
          
          {/* Gomos da bola (Pentágonos Pretos) */}
          {/* Centro */}
          <path d="M50 35 L62 45 L58 60 L42 60 L38 45 Z" fill="#1e293b" />
          
          {/* Topo */}
          <path d="M50 0 L60 15 L40 15 Z" fill="#1e293b" />
          
          {/* Direita Superior */}
          <path d="M90 25 L85 45 L100 40 L100 15 Z" fill="#1e293b" />
          
          {/* Direita Inferior */}
          <path d="M85 65 L90 85 L100 80 L100 55 Z" fill="#1e293b" />
          
          {/* Esquerda Superior */}
          <path d="M10 25 L15 45 L0 40 L0 15 Z" fill="#1e293b" />
          
          {/* Esquerda Inferior */}
          <path d="M15 65 L10 85 L0 80 L0 55 Z" fill="#1e293b" />
          
          {/* Base */}
          <path d="M50 100 L60 85 L40 85 Z" fill="#1e293b" />

          {/* Linhas de conexão para efeito de gomos */}
          <g stroke="#1e293b" strokeWidth="1" fill="none">
            <line x1="50" y1="35" x2="50" y2="15" />
            <line x1="62" y1="45" x2="85" y2="45" />
            <line x1="58" y1="60" x2="85" y2="65" />
            <line x1="42" y1="60" x2="15" y2="65" />
            <line x1="38" y1="45" x2="15" y2="45" />
            <line x1="50" y1="85" x2="50" y2="60" />
            
            <line x1="40" y1="15" x2="15" y2="25" />
            <line x1="60" y1="15" x2="85" y2="25" />
          </g>
        </svg>
      </motion.div>
      
      <p className="text-slate-500 font-black uppercase tracking-[0.3em] italic animate-pulse">
        {message}
      </p>
    </div>
  );
};

export default LoadingSpinner;
