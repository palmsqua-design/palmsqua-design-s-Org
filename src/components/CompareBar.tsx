import React from 'react';
import { useCompare } from '../context/CompareContext';
import { motion, AnimatePresence } from 'motion/react';
import { X, GitCompare, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function CompareBar() {
  const { compareItems, removeFromCompare, clearCompare } = useCompare();

  return (
    <AnimatePresence>
      {compareItems.length > 0 && (
        <motion.div
          initial={{ y: 100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 100, opacity: 0 }}
          className="fixed bottom-0 left-0 right-0 z-50 bg-white shadow-[0_-10px_40px_rgba(0,0,0,0.1)] border-t border-slate-100 px-4 py-4 md:px-8"
        >
          <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-6 overflow-x-auto no-scrollbar pb-2 md:pb-0 w-full md:w-auto">
              <div className="hidden md:flex flex-col">
                <span className="text-[10px] font-black uppercase tracking-widest text-slate-400">Comparar</span>
                <span className="text-sm font-bold text-slate-900">{compareItems.length} {compareItems.length === 1 ? 'Produto' : 'Produtos'}</span>
              </div>
              
              <div className="flex items-center gap-3">
                <AnimatePresence mode="popLayout">
                  {compareItems.map((product) => (
                    <motion.div 
                      layout
                      initial={{ scale: 0, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      exit={{ scale: 0, opacity: 0 }}
                      key={product.id} 
                      className="relative group shrink-0"
                    >
                      <div className="w-14 h-14 rounded-xl overflow-hidden border border-slate-200 bg-slate-50">
                        <img src={product.image} alt={product.name} className="w-full h-full object-cover" />
                      </div>
                      <button
                        onClick={() => removeFromCompare(product.id)}
                        className="absolute -top-1 -right-1 bg-slate-900 text-white p-1 rounded-full shadow-lg opacity-0 group-hover:opacity-100 transition-opacity"
                      >
                        <X className="w-2 h-2" />
                      </button>
                    </motion.div>
                  ))}
                </AnimatePresence>
                {compareItems.length < 4 && (
                  <div className="w-14 h-14 rounded-xl border-2 border-dashed border-slate-200 flex items-center justify-center text-slate-300">
                    <span className="text-xl">+</span>
                  </div>
                )}
              </div>
            </div>

            <div className="flex items-center gap-4 w-full md:w-auto">
              <button
                onClick={clearCompare}
                className="text-xs font-black uppercase tracking-widest text-slate-400 hover:text-rose-500 transition-colors px-4 py-2"
              >
                Limpar
              </button>
              <Link
                to="/comparar"
                className="flex-1 md:flex-none bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-2xl font-black uppercase tracking-widest text-xs flex items-center justify-center gap-3 shadow-xl shadow-blue-500/20 transition-all hover:scale-105 active:scale-95"
              >
                <GitCompare className="w-4 h-4" />
                Comparar Agora
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
