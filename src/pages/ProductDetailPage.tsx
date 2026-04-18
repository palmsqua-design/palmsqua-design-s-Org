import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { articles } from '../content';
import { Product, StorePrice } from '../types';
import { motion, AnimatePresence } from 'motion/react';
import { 
  ArrowLeft, Star, CheckCircle2, XCircle, ShoppingCart, 
  ShieldCheck, Truck, RefreshCw, Zap, Bell, Share2, Heart, GitCompare, Trophy, User
} from 'lucide-react';
import SEO from '../components/SEO';
import PriceAnalysis from '../components/PriceAnalysis';
import PriceHistoryChart from '../components/PriceHistoryChart';
import { useWishlist } from '../context/WishlistContext';
import { useCompare } from '../context/CompareContext';

export default function ProductDetailPage() {
  const { productId } = useParams<{ productId: string }>();
  const [product, setProduct] = useState<Product | null>(null);
  const { toggleWishlist, isInWishlist } = useWishlist();
  const { addToCompare, isInCompare, removeFromCompare } = useCompare();

  useEffect(() => {
    if (productId) {
      const foundProduct = articles
        .flatMap(article => article.products)
        .find(p => p.id === productId);
      setProduct(foundProduct || null);
    }
  }, [productId]);

  if (!product) {
    return (
      <div className="pt-40 pb-20 text-center">
        <h2 className="text-2xl font-black text-slate-900 mb-4">Produto não encontrado</h2>
        <Link to="/" className="text-blue-600 font-bold hover:underline">Voltar para o início</Link>
      </div>
    );
  }

  const isWishlisted = isInWishlist(product.id);
  const isComparing = isInCompare(product.id);
  const [bestFoundPrice, setBestFoundPrice] = useState<StorePrice | null>(null);
  const [allPrices, setAllPrices] = useState<StorePrice[]>([]);

  const mockReviews = [
    {
      id: 1,
      user: "Mariana Silva",
      rating: 5,
      title: "Melhor custo-benefício que já tive!",
      comment: "Comprei após ver a análise aqui no ComparaTop e não me arrependi. A entrega foi super rápida e o produto superou as expectativas.",
      date: "Há 2 dias"
    },
    {
      id: 2,
      user: "Rodrigo Matos",
      rating: 4,
      title: "Muito bom, entrega rápida",
      comment: "Aparelho excelente para o uso diário. O único ponto é que a bateria poderia durar um pouco mais, mas pelo preço está ótimo.",
      date: "Há 1 semana"
    },
    {
      id: 3,
      user: "Ana Julia",
      rating: 5,
      title: "Exatamente o que eu precisava",
      comment: "O guia do ComparaTop me ajudou a escolher o modelo certo para mim. Recomendo muito o site e o produto!",
      date: "Há 2 semanas"
    }
  ];

  return (
    <main className="pt-32 pb-20">
      <SEO 
        title={`${product.name} | ComparaTop`}
        description={`Análise detalhada, preços e especificações para ${product.name}.`}
      />

      <div className="container mx-auto px-4 md:px-6">
        <Link to="/" className="inline-flex items-center gap-2 text-[10px] font-black uppercase tracking-[0.2em] text-slate-400 hover:text-blue-600 mb-12 transition-colors">
          <ArrowLeft className="w-4 h-4" /> Voltar para Pesquisa
        </Link>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20">
          {/* Left Column: Image and Badges */}
          <div className="lg:col-span-6 space-y-8">
            <div className="relative aspect-square rounded-[3rem] overflow-hidden border border-slate-100 shadow-2xl bg-slate-50">
              <img 
                src={product.image} 
                alt={product.name} 
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
              {product.badge && (
                <div className="absolute top-8 left-8 bg-blue-600 text-white px-6 py-2.5 rounded-2xl text-[10px] font-black uppercase tracking-widest shadow-xl">
                  {product.badge}
                </div>
              )}
            </div>

            <div className="grid grid-cols-3 gap-4">
              <div className="bg-slate-50 p-6 rounded-3xl border border-slate-100 flex flex-col items-center text-center gap-3">
                <ShieldCheck className="w-6 h-6 text-emerald-600" />
                <span className="text-[9px] font-black text-slate-400 uppercase tracking-widest">Garantia Oficial</span>
              </div>
              <div className="bg-slate-50 p-6 rounded-3xl border border-slate-100 flex flex-col items-center text-center gap-3">
                <Truck className="w-6 h-6 text-blue-600" />
                <span className="text-[9px] font-black text-slate-400 uppercase tracking-widest">Entrega Rápida</span>
              </div>
              <div className="bg-slate-50 p-6 rounded-3xl border border-slate-100 flex flex-col items-center text-center gap-3">
                <RefreshCw className="w-6 h-6 text-amber-600" />
                <span className="text-[9px] font-black text-slate-400 uppercase tracking-widest">7 Dias Grátis</span>
              </div>
            </div>
          </div>

          {/* Right Column: Info and Buying */}
          <div className="lg:col-span-6 space-y-10">
            <div>
              <div className="flex items-center gap-4 mb-4">
                <div className="flex items-center gap-1">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className={`w-4 h-4 ${i < Math.floor(product.rating) ? 'fill-amber-400 text-amber-400' : 'text-slate-200'}`} />
                  ))}
                </div>
                <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">{product.rating} de 5.0 baseados em 1.500+ vendas</span>
              </div>

              <h1 className="text-4xl md:text-6xl font-black text-slate-900 mb-6 tracking-tight leading-none">
                {product.name}
              </h1>

              <p className="text-slate-600 text-lg md:text-xl leading-relaxed">
                {product.description}
              </p>
            </div>

            <div className="p-8 bg-slate-950 rounded-[2.5rem] shadow-2xl relative overflow-hidden group">
              <div className="absolute top-0 right-0 w-32 h-32 bg-blue-600/20 blur-3xl -mr-16 -mt-16" />
              <div className="relative z-10">
                <div className="flex items-end justify-between mb-8">
                  <div>
                    <span className="block text-[10px] font-black text-slate-500 uppercase tracking-[0.2em] mb-2">
                      {bestFoundPrice ? `Melhor Oferta na ${bestFoundPrice.storeName}` : 'Melhor Oferta Hoje'}
                    </span>
                    <span className="text-5xl font-black text-white tracking-tighter">
                      {(bestFoundPrice?.price || product.storePrices[0]?.price).toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })}
                    </span>
                  </div>
                  {bestFoundPrice ? (
                    <div className="bg-emerald-500/10 text-emerald-400 px-4 py-2 rounded-xl border border-emerald-500/20 flex items-center gap-2">
                      <Trophy className="w-4 h-4 text-emerald-400" />
                      <span className="text-[10px] font-black uppercase tracking-widest">Melhor Valor</span>
                    </div>
                  ) : (
                    <div className="bg-emerald-500/10 text-emerald-400 px-4 py-2 rounded-xl border border-emerald-500/20 flex items-center gap-2">
                      <Zap className="w-4 h-4 fill-emerald-400" />
                      <span className="text-[10px] font-black uppercase tracking-widest">Preço em Queda</span>
                    </div>
                  )}
                </div>

                <div className="flex flex-col sm:flex-row gap-4">
                  <a 
                    href={bestFoundPrice?.url || product.storePrices[0]?.url} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="flex-1 bg-blue-600 hover:bg-blue-700 text-white py-5 rounded-2xl font-black uppercase tracking-widest text-xs flex items-center justify-center gap-3 shadow-xl transition-all active:scale-95"
                  >
                    <ShoppingCart className="w-5 h-5" /> Ir para a Loja
                  </a>
                  <button 
                    onClick={() => toggleWishlist(product.id)}
                    className={`p-5 rounded-2xl border-2 transition-all active:scale-95 flex items-center justify-center ${
                      isWishlisted ? 'bg-rose-600 border-rose-600 text-white' : 'border-slate-800 text-white hover:bg-slate-800'
                    }`}
                  >
                    <Heart className={`w-5 h-5 ${isWishlisted ? 'fill-current' : ''}`} />
                  </button>
                  <button 
                    onClick={() => isComparing ? removeFromCompare(product.id) : addToCompare(product)}
                    className={`p-5 rounded-2xl border-2 transition-all active:scale-95 flex items-center justify-center ${
                      isComparing ? 'bg-blue-600 border-blue-600 text-white' : 'border-slate-800 text-white hover:bg-slate-800'
                    }`}
                  >
                    <GitCompare className="w-5 h-5" />
                  </button>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="space-y-4">
                <h4 className="text-[10px] font-black text-emerald-600 uppercase tracking-widest flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4" /> Prós
                </h4>
                <ul className="space-y-3">
                  {product.pros.map((pro, index) => (
                    <li key={index} className="text-slate-700 text-sm font-bold flex items-center gap-3">
                      <div className="w-1.5 h-1.5 bg-emerald-500 rounded-full" /> {pro}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="space-y-4">
                <h4 className="text-[10px] font-black text-rose-500 uppercase tracking-widest flex items-center gap-2">
                  <XCircle className="w-4 h-4" /> Contras
                </h4>
                <ul className="space-y-3">
                  {product.cons.map((con, index) => (
                    <li key={index} className="text-slate-700 text-sm font-bold flex items-center gap-3">
                      <div className="w-1.5 h-1.5 bg-rose-500 rounded-full" /> {con}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Quick Offers Section */}
            <div className="pt-8 border-t border-slate-100">
              <h4 className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-6 leading-none">Melhores Ofertas Rápidas</h4>
              <div className="space-y-3">
                {(allPrices.length > 0 ? allPrices.slice(0, 3) : product.storePrices.slice(0, 3)).map((offer, idx) => (
                  <a 
                    key={idx}
                    href={offer.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between p-4 bg-slate-50 border border-slate-100 rounded-2xl hover:bg-white hover:border-blue-200 hover:shadow-md transition-all group"
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 bg-white border border-slate-100 rounded-lg flex items-center justify-center font-black text-[10px] text-slate-400">
                        {offer.storeName[0]}
                      </div>
                      <span className="text-xs font-black text-slate-900">{offer.storeName}</span>
                    </div>
                    <div className="flex items-center gap-4">
                      <span className="text-sm font-black text-slate-900">
                        {offer.price.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })}
                      </span>
                      <div className="px-3 py-1.5 bg-blue-600 group-hover:bg-blue-700 text-white rounded-xl text-[9px] font-black uppercase tracking-widest">
                        Comprar
                      </div>
                    </div>
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Full Specifications */}
        <div className="mt-32">
          <div className="mb-12">
            <h2 className="text-3xl font-black text-slate-900 uppercase tracking-tight mb-4">Ficha <span className="text-blue-600">Técnica</span></h2>
            <div className="w-20 h-1.5 bg-blue-600 rounded-full" />
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {Object.entries(product.specs).map(([label, value]) => (
              <div key={label} className="bg-white border border-slate-100 p-8 rounded-3xl shadow-sm hover:shadow-md transition-shadow">
                <span className="block text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2">{label}</span>
                <span className="text-lg font-black text-slate-900">{value}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Price Tracking */}
        <div className="mt-32">
          <div className="mb-12">
            <h2 className="text-3xl font-black text-slate-900 uppercase tracking-tight mb-4">Onde <span className="text-blue-600">Comprar</span></h2>
            <div className="w-20 h-1.5 bg-blue-600 rounded-full" />
          </div>
          <PriceAnalysis 
            productName={product.name} 
            storePrices={product.storePrices} 
            forceShowAll 
            onBestPriceFound={(price) => setBestFoundPrice(price)}
            onPricesUpdated={(prices) => setAllPrices(prices)}
          />

          <PriceHistoryChart 
            currentPrice={bestFoundPrice?.price || product.storePrices[0]?.price} 
            productName={product.name} 
          />
          
          {product.id === 'c1' && bestFoundPrice && (
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="mt-8 flex justify-center"
            >
              <a 
                href={bestFoundPrice.url}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full md:w-auto min-w-[300px] bg-emerald-600 hover:bg-emerald-700 text-white py-6 px-12 rounded-3xl font-black uppercase tracking-[0.2em] text-sm flex items-center justify-center gap-4 shadow-[0_20px_50px_rgba(16,185,129,0.3)] transition-all hover:-translate-y-1 active:scale-95 group"
              >
                <Zap className="w-6 h-6 fill-white animate-pulse" />
                Comprar Agora na {bestFoundPrice.storeName}
              </a>
            </motion.div>
          )}
        </div>

        {/* User Reviews */}
        <div className="mt-32">
          <div className="mb-12 flex items-center justify-between">
            <div>
              <h2 className="text-3xl font-black text-slate-900 uppercase tracking-tight mb-4">Reviews de <span className="text-blue-600">Usuários</span></h2>
              <div className="w-20 h-1.5 bg-blue-600 rounded-full" />
            </div>
            <div className="hidden sm:flex items-center gap-6">
              <div className="text-right">
                <span className="block text-2xl font-black text-slate-900 leading-none mb-1">{product.rating}</span>
                <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Média Geral</span>
              </div>
              <div className="flex items-center gap-1">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className={`w-4 h-4 ${i < Math.floor(product.rating) ? 'fill-amber-400 text-amber-400' : 'text-slate-200'}`} />
                ))}
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {mockReviews.map((review) => (
              <div key={review.id} className="bg-white border border-slate-100 p-8 rounded-[2.5rem] shadow-sm hover:shadow-xl transition-all hover:-translate-y-1">
                <div className="flex items-center justify-between mb-6">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-slate-100 rounded-2xl flex items-center justify-center">
                      <User className="w-5 h-5 text-slate-400" />
                    </div>
                    <div>
                      <span className="block text-xs font-black text-slate-900">{review.user}</span>
                      <span className="text-[9px] font-bold text-slate-400 uppercase tracking-widest">{review.date}</span>
                    </div>
                  </div>
                  <div className="flex items-center gap-0.5">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className={`w-2.5 h-2.5 ${i < review.rating ? 'fill-amber-400 text-amber-400' : 'text-slate-200'}`} />
                    ))}
                  </div>
                </div>
                <h4 className="text-lg font-black text-slate-900 mb-3 leading-tight">{review.title}</h4>
                <p className="text-slate-600 text-sm leading-relaxed mb-6 italic">
                  "{review.comment}"
                </p>
                <div className="pt-6 border-t border-slate-50 flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                  <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Compra Verificada</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </main>
  );
}
