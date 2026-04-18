import { articles } from '../content';
import { Product } from '../types';
import { useWishlist } from '../context/WishlistContext';
import ProductCard from '../components/ProductCard';
import SEO from '../components/SEO';
import { Heart, ArrowLeft, ShoppingBag } from 'lucide-react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';

export default function WishlistPage() {
  const { wishlist } = useWishlist();
  
  // Get all unique products from all articles
  const allProducts = articles.flatMap(article => article.products);
  const wishlistProducts = allProducts.filter(product => wishlist.includes(product.id));

  return (
    <main className="pt-32 pb-20 container mx-auto px-4 md:px-6">
      <SEO 
        title="Minha Lista de Desejos" 
        description="Veja os produtos que você salvou no ComparaTop."
      />
      
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-16">
        <div>
          <Link to="/" className="inline-flex items-center gap-2 text-slate-400 hover:text-blue-600 font-bold uppercase tracking-widest text-[10px] mb-4 transition-colors">
            <ArrowLeft className="w-4 h-4" /> Voltar para Início
          </Link>
          <h1 className="text-4xl md:text-5xl font-black text-slate-900 tracking-tight flex items-center gap-4">
            <Heart className="w-10 h-10 text-rose-500 fill-rose-500" />
            Minha Lista
          </h1>
        </div>
        
        <div className="bg-slate-50 border border-slate-100 px-6 py-4 rounded-[2rem] flex items-center gap-4">
          <div className="w-12 h-12 bg-white rounded-2xl shadow-sm flex items-center justify-center">
            <ShoppingBag className="w-6 h-6 text-blue-600" />
          </div>
          <div>
            <span className="block text-[10px] font-black text-slate-400 uppercase tracking-widest leading-none mb-1">Total de Itens</span>
            <span className="text-xl font-black text-slate-900">{wishlist.length}</span>
          </div>
        </div>
      </div>

      {wishlistProducts.length > 0 ? (
        <div className="grid grid-cols-1 gap-12 max-w-5xl mx-auto">
          <AnimatePresence mode="popLayout">
            {wishlistProducts.map((product) => (
              <motion.div 
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                key={product.id}
              >
                <ProductCard product={product} />
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      ) : (
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-slate-50 border border-dashed border-slate-200 rounded-[3rem] p-16 text-center max-w-2xl mx-auto"
        >
          <div className="w-24 h-24 bg-white rounded-full flex items-center justify-center mx-auto mb-8 shadow-sm">
            <Heart className="w-12 h-12 text-slate-200" />
          </div>
          <h3 className="text-2xl font-black text-slate-900 mb-4">Sua lista está vazia</h3>
          <p className="text-slate-500 mb-8 leading-relaxed">
            Você ainda não salvou nenhum produto. Navegue pelos nossos comparativos e clique no coração para guardar os itens que você mais gostou!
          </p>
          <Link 
            to="/"
            className="inline-flex bg-blue-600 text-white px-8 py-4 rounded-2xl font-black uppercase tracking-widest text-xs hover:bg-blue-700 transition-all shadow-lg shadow-blue-600/20 active:scale-95"
          >
            Explorar Comparativos
          </Link>
        </motion.div>
      )}
    </main>
  );
}
