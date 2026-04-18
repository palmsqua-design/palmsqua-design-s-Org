import React from 'react';
import { useCompare } from '../context/CompareContext';
import { Helmet } from 'react-helmet-async';
import { motion } from 'motion/react';
import { ArrowLeft, Trash2, Check, X, Star, ShoppingCart } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function ComparePage() {
  const { compareItems, removeFromCompare, clearCompare } = useCompare();

  // Get all unique spec keys across all products
  const allSpecKeys: string[] = Array.from(
    new Set(compareItems.flatMap((p) => Object.keys(p.specs || {})))
  );

  const formatPrice = (price: number) => {
    return price.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
  };

  if (compareItems.length === 0) {
    return (
      <main className="pt-40 pb-20 container mx-auto px-4 text-center">
        <GitCompareIcon className="w-16 h-16 text-slate-200 mx-auto mb-6" />
        <h1 className="text-3xl font-black text-slate-900 mb-4 uppercase tracking-tighter">Comparação Vazia</h1>
        <p className="text-slate-500 mb-8">Você ainda não selecionou produtos para comparar.</p>
        <Link to="/" className="inline-flex bg-slate-900 text-white px-8 py-4 rounded-2xl font-black uppercase tracking-widest text-xs">
          Explorar Produtos
        </Link>
      </main>
    );
  }

  return (
    <main className="pt-32 pb-20 container mx-auto px-4 md:px-6">
      <Helmet>
        <title>Comparar Produtos | ComparaTop</title>
      </Helmet>

      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-12">
        <div>
          <Link to="/" className="inline-flex items-center gap-2 text-xs font-black uppercase tracking-widest text-slate-400 hover:text-blue-600 transition-colors mb-4">
            <ArrowLeft className="w-4 h-4" />
            Voltar para Início
          </Link>
          <h1 className="text-4xl md:text-5xl font-black text-slate-900 tracking-tighter uppercase">
            Comparar <span className="text-blue-600">Produtos</span>
          </h1>
        </div>
        <button
          onClick={clearCompare}
          className="flex items-center gap-2 text-xs font-black uppercase tracking-widest text-rose-500 hover:bg-rose-50 px-6 py-3 rounded-2xl transition-all"
        >
          <Trash2 className="w-4 h-4" />
          Limpar Comparação
        </button>
      </div>

      <div className="overflow-x-auto pb-8">
        <table className="w-full min-w-[800px] border-separate border-spacing-x-4">
          <thead>
            <tr>
              <th className="w-48"></th>
              {compareItems.map((product) => (
                <th key={product.id} className="min-w-[250px] align-top">
                  <div className="bg-white rounded-[2rem] p-6 border border-slate-100 shadow-sm relative group mb-4">
                    <button
                      onClick={() => removeFromCompare(product.id)}
                      className="absolute top-4 right-4 p-2 bg-slate-50 text-slate-400 hover:text-rose-500 rounded-full opacity-0 group-hover:opacity-100 transition-opacity"
                    >
                      <X className="w-4 h-4" />
                    </button>
                    <div className="aspect-square rounded-2xl overflow-hidden mb-4 bg-slate-50">
                      <img src={product.image} alt={product.name} className="w-full h-full object-cover" />
                    </div>
                    <div className="flex items-center gap-1 mb-2">
                      <Star className="w-3 h-3 fill-amber-400 text-amber-400" />
                      <span className="text-[10px] font-black text-slate-400">{product.rating}</span>
                    </div>
                    <h3 className="text-sm font-black text-slate-900 line-clamp-2 mb-4 h-10 leading-tight">
                      {product.name}
                    </h3>
                    <div className="text-xl font-black text-blue-600 mb-6">
                      {formatPrice(product.storePrices[0]?.price || product.basePrice)}
                    </div>
                    <a
                      href={product.storePrices[0]?.url || '#'}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full bg-slate-900 text-white py-3 rounded-xl font-black uppercase tracking-widest text-[9px] flex items-center justify-center gap-2 hover:bg-slate-800 transition-all"
                    >
                      <ShoppingCart className="w-3 h-3" />
                      Ver Oferta
                    </a>
                  </div>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            <tr className="bg-slate-50">
              <td className="p-4 rounded-l-2xl">
                <span className="text-[10px] font-black uppercase tracking-widest text-slate-400">Destaque</span>
              </td>
              {compareItems.map((product) => (
                <td key={product.id} className="p-4 text-center last:rounded-r-2xl">
                  {product.badge ? (
                    <span className="inline-block px-3 py-1 bg-blue-100 text-blue-700 text-[9px] font-black uppercase tracking-widest rounded-full">
                      {product.badge}
                    </span>
                  ) : (
                    <span className="text-slate-300">-</span>
                  )}
                </td>
              ))}
            </tr>

            {allSpecKeys.map((key) => (
              <tr key={key} className="border-b border-slate-50">
                <td className="py-6 px-4">
                  <span className="text-xs font-bold text-slate-600 uppercase tracking-wide">{key}</span>
                </td>
                {compareItems.map((product) => (
                  <td key={product.id} className="py-6 px-4 text-center">
                    <span className="text-sm font-medium text-slate-900">
                      {product.specs[key] || <span className="text-slate-200">N/A</span>}
                    </span>
                  </td>
                ))}
              </tr>
            ))}

            <tr>
              <td className="py-6 px-4 align-top">
                <span className="text-xs font-bold text-slate-600 uppercase tracking-wide">Vantagens</span>
              </td>
              {compareItems.map((product) => (
                <td key={product.id} className="py-6 px-4 align-top">
                  <ul className="space-y-2">
                    {product.pros.map((pro, idx) => (
                      <li key={idx} className="flex items-start gap-2 text-[11px] text-emerald-600 font-bold leading-tight">
                        <Check className="w-3 h-3 shrink-0 mt-0.5" />
                        {pro}
                      </li>
                    ))}
                  </ul>
                </td>
              ))}
            </tr>

            <tr>
              <td className="py-6 px-4 align-top border-t border-slate-50">
                <span className="text-xs font-bold text-slate-600 uppercase tracking-wide">Desvantagens</span>
              </td>
              {compareItems.map((product) => (
                <td key={product.id} className="py-6 px-4 align-top border-t border-slate-50">
                  <ul className="space-y-2">
                    {product.cons.map((con, idx) => (
                      <li key={idx} className="flex items-start gap-2 text-[11px] text-rose-500 font-bold leading-tight">
                        <X className="w-3 h-3 shrink-0 mt-0.5" />
                        {con}
                      </li>
                    ))}
                  </ul>
                </td>
              ))}
            </tr>
          </tbody>
        </table>
      </div>

      <div className="mt-20 p-12 bg-slate-900 rounded-[3rem] text-center text-white relative overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-blue-600/20 rounded-full blur-3xl -mr-32 -mt-32" />
        <div className="relative z-10">
          <h2 className="text-3xl font-black mb-4 uppercase tracking-tighter">Ainda em dúvida?</h2>
          <p className="text-slate-400 mb-8 max-w-lg mx-auto leading-relaxed">
            Consulte nossos guias detalhados ou entre em contato para uma recomendação personalizada.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4">
            <Link to="/sobre" className="bg-white text-slate-900 px-8 py-4 rounded-2xl font-black uppercase tracking-widest text-xs transition-transform hover:-translate-y-1">
              Falar com Consultor
            </Link>
            <Link to="/" className="bg-slate-800 text-white px-8 py-4 rounded-2xl font-black uppercase tracking-widest text-xs transition-transform hover:-translate-y-1">
              Ver Outros Artigos
            </Link>
          </div>
        </div>
      </div>
    </main>
  );
}

function GitCompareIcon({ className }: { className?: string }) {
  return (
    <svg 
      xmlns="http://www.w3.org/2000/svg" 
      width="24" 
      height="24" 
      viewBox="0 0 24 24" 
      fill="none" 
      stroke="currentColor" 
      strokeWidth="2" 
      strokeLinecap="round" 
      strokeLinejoin="round" 
      className={className}
    >
      <circle cx="18" cy="18" r="3" />
      <circle cx="6" cy="6" r="3" />
      <path d="M13 6h3a2 2 0 0 1 2 2v7" />
      <path d="M11 18H8a2 2 0 0 1-2-2V9" />
    </svg>
  );
}
