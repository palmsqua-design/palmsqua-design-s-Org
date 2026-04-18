import { motion } from 'motion/react';

interface AdBannerProps {
  type: 'leaderboard' | 'rectangle' | 'sidebar';
  className?: string;
}

export default function AdBanner({ type, className }: AdBannerProps) {
  const styles = {
    leaderboard: 'w-full h-32 md:h-48',
    rectangle: 'w-full aspect-video md:aspect-[4/3]',
    sidebar: 'w-full h-96'
  };

  return (
    <div className={`relative ${styles[type]} ${className || ''} bg-slate-50 border border-slate-100 rounded-3xl overflow-hidden flex flex-col items-center justify-center group`}>
      <div className="absolute top-3 right-3 flex items-center gap-2">
        <span className="text-[9px] font-black text-slate-300 uppercase tracking-widest bg-white/80 px-2 py-0.5 rounded shadow-sm">
          Anúncio Publicitário
        </span>
      </div>
      
      <div className="text-center p-6">
        <div className="w-12 h-12 bg-slate-200 rounded-full mx-auto mb-4 flex items-center justify-center group-hover:scale-110 transition-transform">
          <svg className="w-6 h-6 text-slate-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
        </div>
        <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-1">Espaço Reservado</p>
        <p className="text-[10px] text-slate-300 font-medium">Google AdSense / Parceiros</p>
      </div>
      
      {/* Decorative dots for tech feel */}
      <div className="absolute bottom-0 left-0 p-4 grid grid-cols-4 gap-1 opacity-20">
        {[...Array(12)].map((_, i) => (
          <div key={i} className="w-1 h-1 bg-slate-400 rounded-full" />
        ))}
      </div>

      <motion.div 
        className="absolute inset-0 bg-blue-600/5 opacity-0 group-hover:opacity-100 transition-opacity"
        initial={false}
      />
    </div>
  );
}
