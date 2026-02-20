import React from 'react';
import { NewsItem } from '@/types/types';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

/**
 * NewsCard component to display news items with refined hover effects and animations.
 * @param news - The news data to display.
 * @param horizontal - If true, displays in a horizontal layout.
 */
interface NewsCardProps {
  news: NewsItem;
  horizontal?: boolean;
}

const NewsImage: React.FC<{ src: string; alt: string }> = ({ src, alt }) => {
  const [error, setError] = React.useState(false);

  const proxyUrl = React.useMemo(() => {
    if (!src) return '';
    // Unsplash usually works fine, but let's use the proxy if it's an external URL that might block
    // Or if we want to ensure resizing/optimization
    if (src.includes('unsplash.com') || src.includes('http')) {
      return `https://wsrv.nl/?url=${encodeURIComponent(src)}&w=800&h=400&fit=cover`;
    }
    return src;
  }, [src]);

  if (error || !src) {
    return (
      <div className="w-full h-full bg-slate-800 flex items-center justify-center">
        <i className="fa-solid fa-newspaper text-slate-700 text-4xl"></i>
      </div>
    );
  }

  return (
    <img 
      src={proxyUrl} 
      alt={alt} 
      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-1000 ease-out" 
      onError={() => setError(true)}
      referrerPolicy="no-referrer"
    />
  );
};

const NewsCard: React.FC<NewsCardProps> = ({ news, horizontal = false }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      whileHover={{ y: -5 }}
      className="h-full"
    >
      <Link 
        to={`/noticias`} 
        className={`group flex ${horizontal ? 'flex-row' : 'flex-col'} h-full bg-slate-800/40 border border-slate-700/50 rounded-[2.5rem] hover:border-blue-500/30 hover:bg-slate-800 transition-all duration-500 shadow-lg hover:shadow-2xl relative`}
      >
        <div className={`${horizontal ? 'w-1/3' : 'aspect-[21/9]'} overflow-hidden relative rounded-t-[2.5rem] ${horizontal ? 'rounded-l-[2.5rem] rounded-tr-none' : ''}`}>
          <NewsImage src={news.image} alt={news.title} />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
        </div>
        
        <div className={`p-8 space-y-4 flex-1 flex flex-col justify-center ${horizontal ? 'py-4' : ''}`}>
          <div className="flex items-center justify-between">
            <span className="px-3 py-1 bg-blue-600/10 text-blue-500 text-[9px] font-black uppercase tracking-[0.2em] rounded-lg border border-blue-500/20 group-hover:bg-blue-600 group-hover:text-white transition-all duration-300">
              {news.category}
            </span>
            <span className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">{news.publishedAt}</span>
          </div>
          
          <h3 className={`${horizontal ? 'text-lg' : 'text-xl'} font-black leading-tight group-hover:text-blue-400 transition-colors line-clamp-2 uppercase italic tracking-tighter`}>
            {news.title}
          </h3>
          
          {!horizontal && news.summary && (
            <p className="text-slate-500 text-xs font-medium line-clamp-2 opacity-80 group-hover:opacity-100 transition-opacity">
              {news.summary}
            </p>
          )}

          <div className="pt-2 flex items-center gap-2 text-blue-500 text-[10px] font-black uppercase tracking-widest opacity-0 group-hover:opacity-100 translate-x-[-10px] group-hover:translate-x-0 transition-all duration-500">
            Ler Matéria Completa <i className="fa-solid fa-arrow-right"></i>
          </div>
        </div>
      </Link>
    </motion.div>
  );
};

export default NewsCard;
