import React from 'react';
import { VideoItem } from '@/types/types';
import { motion } from 'framer-motion';

/**
 * VideoCard component to display video highlights with refined hover effects and animations.
 * @param video - The video data to display.
 */
interface VideoCardProps {
  video: VideoItem;
}

interface VideoThumbnailProps {
  src: string;
  alt: string;
  youtubeId?: string;
}

const VideoThumbnail: React.FC<VideoThumbnailProps> = ({ src, alt, youtubeId }) => {
  const [error, setError] = React.useState(false);
  const [useFallback, setUseFallback] = React.useState(false);

  // If first image fails, try YouTube thumbnail as fallback
  const handleImageError = () => {
    if (!useFallback && youtubeId) {
      setUseFallback(true);
    } else {
      setError(true);
    }
  };

  const currentSrc = React.useMemo(() => {
    let baseSrc = useFallback && youtubeId 
      ? `https://img.youtube.com/vi/${youtubeId}/mqdefault.jpg` 
      : src;
    
    if (!baseSrc) return '';
    
    // Usar proxy wsrv.nl para garantir carregamento e redimensionamento
    return `https://wsrv.nl/?url=${encodeURIComponent(baseSrc)}&w=640&h=360&fit=cover`;
  }, [useFallback, youtubeId, src]);

  if ((!currentSrc && !youtubeId) || error) {
    return (
      <div className="w-full h-full bg-slate-800 flex flex-col items-center justify-center gap-2">
        <i className="fa-solid fa-image text-slate-700 text-3xl"></i>
        <span className="text-[8px] font-black text-slate-600 uppercase tracking-widest">Preview Indisponível</span>
      </div>
    );
  }

  return (
    <img 
      src={currentSrc} 
      alt={alt} 
      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-1000 ease-out" 
      onError={handleImageError}
      referrerPolicy="no-referrer"
    />
  );
};

const VideoCard: React.FC<VideoCardProps> = ({ video }) => {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      whileHover={{ y: -5 }}
      className="group cursor-pointer"
    >
      <div className="relative aspect-video rounded-[2rem] overflow-hidden bg-slate-800 border border-slate-700/50 shadow-lg group-hover:shadow-2xl group-hover:border-blue-500/30 transition-all duration-500">
        {/* Thumbnail with zoom effect and YouTube fallback */}
        <VideoThumbnail src={video.thumbnail} alt={video.title} youtubeId={video.youtubeId} />
        
        {/* Play overlay with refined animation */}
        <div className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-500 backdrop-blur-[2px]">
          <motion.div 
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            className="w-16 h-16 bg-blue-600 rounded-full flex items-center justify-center text-white text-2xl shadow-[0_0_30px_rgba(37,99,235,0.6)] scale-75 group-hover:scale-100 transition-all duration-500"
          >
            <i className="fa-solid fa-play translate-x-1"></i>
          </motion.div>
        </div>
        
        {/* Labels */}
        <div className="absolute bottom-4 left-4 right-4 flex justify-between items-end">
          <span className="px-3 py-1.5 bg-black/60 backdrop-blur-md text-[9px] font-black text-white rounded-xl border border-white/10 uppercase tracking-[0.2em]">
            {video.league}
          </span>
          <span className="px-3 py-1.5 bg-blue-600 text-[9px] font-black text-white rounded-xl shadow-lg">
            {video.duration}
          </span>
        </div>
      </div>
      
      <div className="mt-4 px-1">
        <h3 className="font-black text-lg leading-tight group-hover:text-blue-400 transition-colors uppercase italic tracking-tighter">
          {video.title}
        </h3>
        <div className="flex items-center gap-2 mt-3">
          <div className="w-8 h-8 rounded-xl bg-blue-900/40 border border-blue-500/20 flex items-center justify-center group-hover:border-blue-500/50 transition-colors">
            <i className="fa-solid fa-tv text-[10px] text-blue-400"></i>
          </div>
          <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest group-hover:text-slate-300 transition-colors">
            {video.channel}
          </p>
        </div>
      </div>
    </motion.div>
  );
};

export default VideoCard;
