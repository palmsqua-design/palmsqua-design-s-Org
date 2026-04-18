import { useEffect, useState } from 'react';
import { Timer, Zap, ShoppingCart } from 'lucide-react';
import { motion } from 'motion/react';
import { FlashDeal } from '../types';
import { flashDeals } from '../content';

function CountDown({ endTime }: { endTime: string }) {
  const [timeLeft, setTimeLeft] = useState<{ hours: number; minutes: number; seconds: number } | null>(null);

  useEffect(() => {
    const calculateTimeLeft = () => {
      const difference = new Date(endTime).getTime() - new Date().getTime();
      if (difference <= 0) {
        return null;
      }
      return {
        hours: Math.floor(difference / (1000 * 60 * 60)),
        minutes: Math.floor((difference / 1000 / 60) % 60),
        seconds: Math.floor((difference / 1000) % 60),
      };
    };

    setTimeLeft(calculateTimeLeft());

    const timer = setInterval(() => {
      const newTimeLeft = calculateTimeLeft();
      if (!newTimeLeft) {
        setTimeLeft(null);
        clearInterval(timer);
      } else {
        setTimeLeft(newTimeLeft);
      }
    }, 1000);

    return () => clearInterval(timer);
  }, [endTime]);

  if (!timeLeft) return (
    <div className="flex items-center gap-2 text-slate-400 font-black">
      <Timer className="w-4 h-4" />
      <span className="text-sm tracking-tighter uppercase tracking-widest text-[10px]">Expirado</span>
    </div>
  );

  return (
    <div className="flex items-center gap-2 text-rose-500 font-black">
      <Timer className="w-4 h-4 animate-pulse" />
      <span className="text-sm font-mono tracking-tighter">
        {timeLeft.hours.toString().padStart(2, '0')}:
        {timeLeft.minutes.toString().padStart(2, '0')}:
        {timeLeft.seconds.toString().padStart(2, '0')}
      </span>
    </div>
  );
}

export default function FlashDeals() {
  return (
    <section className="mb-24">
      <div className="flex items-end justify-between mb-12">
        <div>
          <span className="text-rose-600 font-black uppercase tracking-[0.2em] text-xs mb-3 block flex items-center gap-2">
            <Zap className="w-4 h-4 fill-rose-600" /> Ofertas Relâmpago
          </span>
          <h2 className="text-4xl md:text-5xl font-black text-slate-900 tracking-tight">Acaba em breve</h2>
        </div>
        <div className="hidden md:block">
           <div className="bg-rose-50 text-rose-600 px-4 py-2 rounded-2xl flex items-center gap-2 border border-rose-100">
             <div className="w-2 h-2 bg-rose-500 rounded-full animate-ping" />
             <span className="text-[10px] font-black uppercase tracking-widest">Atualizado agora</span>
           </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {flashDeals.map((deal) => (
          <motion.div
            key={deal.id}
            whileHover={{ y: -8 }}
            className="bg-white rounded-[2.5rem] border border-slate-100 shadow-sm overflow-hidden group hover:shadow-2xl hover:shadow-rose-500/10 transition-all duration-500 flex flex-col h-full"
          >
            <div className="aspect-square relative overflow-hidden bg-slate-50">
              <img 
                src={deal.image} 
                alt={deal.name} 
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                referrerPolicy="no-referrer"
              />
              <div className="absolute top-4 right-4 bg-rose-500 text-white font-black text-xs px-4 py-2 rounded-2xl shadow-xl shadow-rose-500/40 z-10">
                -{Math.round((1 - deal.dealPrice / deal.originalPrice) * 100)}%
              </div>
              <div className="absolute bottom-4 left-4 right-4 bg-white/90 backdrop-blur-md p-4 rounded-2xl flex items-center justify-between border border-white/50 shadow-lg">
                <CountDown endTime={deal.endTime} />
                <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">{deal.storeName}</span>
              </div>
            </div>
            
            <div className="p-8 flex flex-col flex-1">
              <h3 className="font-black text-slate-900 text-xl mb-6 line-clamp-2 leading-tight group-hover:text-rose-500 transition-colors">
                {deal.name}
              </h3>
              
              <div className="flex items-center justify-between mt-auto">
                <div className="flex flex-col">
                  <div className="flex items-center gap-1 mb-1">
                    <div className="w-1.5 h-1.5 bg-rose-500 rounded-full animate-pulse" />
                    <span className="text-[9px] font-black text-rose-500 uppercase tracking-tighter">Preço Live</span>
                  </div>
                  <span className="text-xs text-slate-400 line-through font-bold">
                    {deal.originalPrice.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })}
                  </span>
                  <span className="text-2xl font-black text-rose-600">
                    {deal.dealPrice.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })}
                  </span>
                </div>
                
                <a 
                  href={deal.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-slate-900 text-white p-4 rounded-2xl hover:bg-rose-500 transition-all transform active:scale-95 shadow-lg shadow-slate-900/10 hover:shadow-rose-500/20"
                >
                  <ShoppingCart className="w-6 h-6" />
                </a>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
