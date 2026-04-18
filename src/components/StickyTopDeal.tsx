import { motion, AnimatePresence } from 'motion/react';
import { useEffect, useState } from 'react';
import { Product } from '../types';
import { ShoppingCart, Star, TrendingUp } from 'lucide-react';

interface StickyTopDealProps {
  product: Product;
}

export default function StickyTopDeal({ product }: StickyTopDealProps) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      // Show after scrolling 800px
      setVisible(window.scrollY > 800);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const bestPrice = [...product.storePrices].sort((a, b) => a.price - b.price)[0];

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ y: -100 }}
          animate={{ y: 0 }}
          exit={{ y: -100 }}
          className="fixed top-20 left-0 right-0 z-40 bg-white/90 backdrop-blur-md border-b border-slate-200 shadow-xl"
        >
          <div className="container mx-auto px-4 py-3 flex items-center justify-between gap-4">
            <div className="flex items-center gap-4 overflow-hidden">
              <div className="relative shrink-0 hidden sm:block">
                <img 
                  src={product.image} 
                  alt={product.name} 
                  className="w-12 h-12 rounded-xl object-cover"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute -top-2 -right-2 bg-amber-400 text-[8px] font-black text-white px-1.5 py-0.5 rounded-full shadow-sm">
                  #1
                </div>
              </div>
              <div className="truncate">
                <div className="flex items-center gap-2 mb-0.5">
                  <div className="flex items-center gap-0.5">
                    <Star className="w-3 h-3 fill-amber-400 text-amber-400" />
                    <span className="text-[10px] font-black text-slate-400">{product.rating}</span>
                  </div>
                  {product.badge ? (
                    <span className={`text-[9px] font-black uppercase tracking-widest px-2 py-0.5 rounded inline-flex items-center gap-1
                      ${product.badge === 'Escolha Premium' ? 'bg-slate-900 text-white' : 
                        product.badge === 'Melhor Custo-Benefício' ? 'bg-emerald-50 text-emerald-600' : 
                        'bg-orange-100 text-orange-600'}`}
                    >
                      {product.badge}
                    </span>
                  ) : (
                    <span className="text-[9px] font-black text-emerald-600 uppercase tracking-widest bg-emerald-50 px-2 py-0.5 rounded">Escolha do Editor</span>
                  )}
                </div>
                <h4 className="text-sm font-black text-slate-900 truncate tracking-tight">{product.name}</h4>
              </div>
            </div>

            <div className="flex items-center gap-4 lg:gap-8">
              <div className="text-right hidden md:block">
                <div className="flex items-center justify-end gap-1 text-[10px] font-black text-slate-400 uppercase tracking-widest">
                  <TrendingUp className="w-3 h-3" />
                  Melhor Preço
                </div>
                <div className="text-lg font-black text-emerald-600">
                  {bestPrice.price.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })}
                </div>
              </div>

              <a
                href={bestPrice.url}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2.5 rounded-2xl font-black text-xs uppercase tracking-widest flex items-center gap-2 transition-all shadow-lg shadow-blue-600/20 active:scale-95 whitespace-nowrap"
              >
                <ShoppingCart className="w-4 h-4" />
                Comprar Agora
              </a>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
