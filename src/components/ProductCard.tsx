import { 
  CheckCircle2, XCircle, Star, ExternalLink, Heart, Flame, GitCompare, 
  Calendar, Sparkles, Loader2, Trophy, Lightbulb, ChevronRight 
} from 'lucide-react';
import { Product } from '../types';
import { motion, AnimatePresence } from 'motion/react';
import PriceAnalysis from './PriceAnalysis';
import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useWishlist } from '../context/WishlistContext';
import { useCompare } from '../context/CompareContext';
import { generateProductImage } from '../services/imageGenerationService';

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  const [showAllPrices, setShowAllPrices] = useState(false);
  const [justAddedToCompare, setJustAddedToCompare] = useState(false);
  const [justAddedToWishlist, setJustAddedToWishlist] = useState(false);
  const [isGenerating, setIsGenerating] = useState(false);
  const [alternativeImage, setAlternativeImage] = useState<string | null>(null);

  useEffect(() => {
    // Auto-generate image if the current image looks like a placeholder or is missing
    const isPlaceholder = (url: string) => {
      return !url || url.includes('placeholder') || url.includes('600x400') || url === '';
    };

    if (isPlaceholder(product.image) && !alternativeImage && !isGenerating) {
      handleGenerateImage();
    }
  }, [product.image, alternativeImage, isGenerating]);

  const { toggleWishlist, isInWishlist } = useWishlist();
  const { addToCompare, removeFromCompare, isInCompare, compareItems } = useCompare();
  const isWishlisted = isInWishlist(product.id);
  const isComparing = isInCompare(product.id);

  const getDifferentiators = () => {
    const others = compareItems.filter(item => item.id !== product.id);
    if (others.length === 0) return null;

    const highlights: string[] = [];
    
    // Check for best rating
    const isBestRated = others.every(o => product.rating >= o.rating);
    if (isBestRated && product.rating > 4.5) highlights.push("Melhor avaliação entre os comparados");

    // Check for best price
    const isCheapest = others.every(o => product.basePrice <= o.basePrice);
    if (isCheapest) highlights.push("Opção mais acessível na lista");

    // Check for unique pro
    const otherPros = new Set(others.flatMap(o => o.pros));
    const uniquePro = product.pros.find(p => !otherPros.has(p));
    if (uniquePro) highlights.push(`Diferencial: ${uniquePro}`);

    return highlights.slice(0, 2); // Show top 2
  };

  const differentiators = getDifferentiators();

  useEffect(() => {
    if (isComparing) {
      setJustAddedToCompare(true);
      const timer = setTimeout(() => setJustAddedToCompare(false), 800);
      return () => clearTimeout(timer);
    }
  }, [isComparing]);

  useEffect(() => {
    if (isWishlisted) {
      setJustAddedToWishlist(true);
      const timer = setTimeout(() => setJustAddedToWishlist(false), 800);
      return () => clearTimeout(timer);
    }
  }, [isWishlisted]);

  const toggleCompare = () => {
    if (isComparing) {
      removeFromCompare(product.id);
    } else {
      addToCompare(product);
    }
  };

  const handleGenerateImage = async () => {
    if (isGenerating) return;
    setIsGenerating(true);
    try {
      const newImage = await generateProductImage(product.name, product.description);
      setAlternativeImage(newImage);
    } catch (error) {
      console.error("Falha ao gerar imagem:", error);
    } finally {
      setIsGenerating(false);
    }
  };

  const displayImage = alternativeImage || product.image;

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="bg-white rounded-[2.5rem] shadow-sm border border-slate-100 overflow-hidden hover:shadow-xl transition-all duration-500"
      data-product-name={product.name}
    >
      <div className="grid grid-cols-1 lg:grid-cols-2">
        <div className="relative overflow-hidden group/image">
          <img 
            src={displayImage} 
            alt={product.name} 
            className="w-full h-full object-cover transition-transform duration-700 group-hover/image:scale-110 min-h-[400px]"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950/20 to-transparent" />

          {/* New Image Generation Button */}
          <button
            onClick={handleGenerateImage}
            disabled={isGenerating}
            className={`absolute bottom-6 left-6 p-4 rounded-2xl shadow-xl transition-all duration-300 z-10 flex items-center gap-2 font-black text-[10px] uppercase tracking-widest ${
              isGenerating ? 'bg-slate-800 text-white cursor-wait' : 'bg-white/90 backdrop-blur-md text-slate-900 lg:opacity-0 lg:group-hover/image:opacity-100 hover:bg-blue-600 hover:text-white'
            }`}
            title="Gerar Alternativa Visual com IA"
          >
            {isGenerating ? (
              <>
                <Loader2 className="w-5 h-5 animate-spin" />
                <span>Gerando...</span>
              </>
            ) : (
              <>
                <Sparkles className="w-5 h-5 text-blue-500 group-hover:text-white" />
                <span>Gerar Alternativa Visual</span>
              </>
            )}
          </button>
          
          <button
            onClick={() => toggleWishlist(product.id)}
            className={`absolute top-6 right-6 p-4 rounded-2xl shadow-xl transition-all duration-300 z-10 group/heart ${
              isWishlisted ? 'bg-rose-500 text-white' : 'bg-white/90 backdrop-blur-md text-slate-400 hover:text-rose-500'
            } ${justAddedToWishlist ? 'scale-125 !bg-rose-600' : ''}`}
          >
            <motion.div
              animate={justAddedToWishlist ? { scale: [1, 1.4, 1] } : {}}
              transition={{ duration: 0.5 }}
            >
              <Heart className={`w-6 h-6 transition-transform duration-300 ${isWishlisted ? 'fill-current scale-110' : 'group-hover/heart:scale-110'}`} />
            </motion.div>
            
            <AnimatePresence>
              {justAddedToWishlist && (
                <motion.span
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: -40 }}
                  exit={{ opacity: 0 }}
                  className="absolute left-1/2 -translate-x-1/2 whitespace-nowrap bg-rose-600 text-white text-[10px] font-black px-3 py-1.5 rounded-full shadow-lg"
                >
                  Favoritado!
                </motion.span>
              )}
            </AnimatePresence>
          </button>

          <button
            onClick={toggleCompare}
            className={`absolute top-24 right-6 p-4 rounded-2xl shadow-xl transition-all duration-300 z-10 group/compare ${
              isComparing ? 'bg-blue-600 text-white' : 'bg-white/90 backdrop-blur-md text-slate-400 hover:text-blue-600'
            } ${justAddedToCompare ? 'scale-110 !bg-blue-500' : ''}`}
            title={isComparing ? "Remover da Comparação" : "Adicionar para Comparar"}
          >
            <motion.div
              animate={justAddedToCompare ? { rotate: [0, -10, 10, -10, 0], scale: [1, 1.2, 1] } : {}}
              transition={{ duration: 0.5 }}
            >
              <GitCompare className={`w-6 h-6 transition-transform duration-300 ${isComparing ? 'scale-110' : 'group-hover/compare:scale-110'}`} />
            </motion.div>

            <AnimatePresence>
              {justAddedToCompare && (
                <motion.span
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: -40 }}
                  exit={{ opacity: 0 }}
                  className="absolute left-1/2 -translate-x-1/2 whitespace-nowrap bg-blue-600 text-white text-[10px] font-black px-3 py-1.5 rounded-full shadow-lg"
                >
                  Comparando!
                </motion.span>
              )}
            </AnimatePresence>
          </button>

          {product.badge && (
            <div className={`absolute top-6 left-6 px-5 py-2 rounded-2xl text-[10px] font-black uppercase tracking-[0.2em] shadow-lg flex items-center gap-2
              ${product.badge === 'Escolha Premium' ? 'bg-slate-900 text-white' : 
                product.badge === 'Melhor Custo-Benefício' ? 'bg-emerald-600 text-white' : 
                'bg-gradient-to-r from-orange-500 to-amber-500 text-white ring-4 ring-orange-500/20'}`}
            >
              {product.badge === 'Mais Vendido' && <Flame className="w-3 h-3 fill-current animate-pulse text-white" />}
              {product.badge}
            </div>
          )}
        </div>

        <div className="p-8 md:p-12 flex flex-col">
          <div className="mb-8">
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-1">
                {[...Array(5)].map((_, i) => (
                  <Star 
                    key={i} 
                    className={`w-4 h-4 ${i < Math.floor(product.rating) ? 'fill-amber-400 text-amber-400' : 'text-slate-200'}`} 
                  />
                ))}
                <span className="text-xs font-black text-slate-400 ml-2 uppercase tracking-widest">{product.rating} Avaliação Global</span>
              </div>
              
              {product.updatedAt && (
                <div className="flex items-center gap-1.5 text-[9px] font-bold text-slate-400 uppercase tracking-tighter bg-slate-50 px-2 py-1 rounded-lg">
                  <Calendar className="w-3 h-3" />
                  Atualizado: {new Date(product.updatedAt).toLocaleDateString('pt-BR', { day: '2-digit', month: 'short' })}
                </div>
              )}
            </div>
            <h3 className="text-3xl md:text-4xl font-black text-slate-900 mb-6 tracking-tight leading-tight">{product.name}</h3>
            
            <p className="text-slate-600 text-lg leading-relaxed mb-8">
              {product.description}
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-3">
                <h4 className="text-[10px] font-black text-emerald-600 uppercase tracking-widest flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4" /> Vantagens
                </h4>
                <ul className="space-y-2">
                  {product.pros.map((pro, index) => (
                    <li key={index} className="text-slate-600 text-sm font-medium">
                      {pro}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="space-y-3">
                <h4 className="text-[10px] font-black text-rose-500 uppercase tracking-widest flex items-center gap-2">
                  <XCircle className="w-4 h-4" /> Desvantagens
                </h4>
                <ul className="space-y-2">
                  {product.cons.map((con, index) => (
                    <li key={index} className="text-slate-600 text-sm font-medium">
                      {con}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          <AnimatePresence>
            {isComparing && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: 'auto', opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                className="overflow-hidden mb-8 border-t border-blue-50 pt-6"
              >
                <div className="bg-blue-50/50 rounded-2xl p-5 border border-blue-100 flex flex-col gap-4">
                  <div className="flex items-center gap-2">
                    <Trophy className="w-4 h-4 text-blue-600" />
                    <h4 className="text-[10px] font-black text-blue-900 uppercase tracking-widest">Resumo do Comparativo</h4>
                  </div>
                  
                  {differentiators && differentiators.length > 0 ? (
                    <div className="space-y-3">
                      {differentiators.map((text, i) => (
                        <div key={i} className="flex items-start gap-3">
                          <Lightbulb className="w-3.5 h-3.5 text-amber-500 mt-0.5 shrink-0" />
                          <p className="text-sm font-bold text-slate-700 leading-tight">{text}</p>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <p className="text-xs font-medium text-slate-500 italic">
                      {compareItems.length === 1 
                        ? "Primeiro item na comparação. Adicione mais para ver os diferenciais." 
                        : "Modelo equilibrado com características similares aos outros selecionados."}
                    </p>
                  )}
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          <div className="mt-auto space-y-3">
            <PriceAnalysis 
              storePrices={product.storePrices} 
              productName={product.name} 
              forceShowAll={showAllPrices}
            />
            
            <div className="flex flex-col gap-3">
              {!showAllPrices && (
                <button 
                  onClick={() => setShowAllPrices(true)}
                  className="w-full bg-slate-900 hover:bg-slate-800 text-white py-4 rounded-2xl font-black uppercase tracking-widest text-[10px] flex items-center justify-center gap-2 transition-all group"
                >
                  Ver Todas as Ofertas
                  <ExternalLink className="w-4 h-4 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                </button>
              )}

              <Link 
                to={`/produto/${product.id}`}
                className="w-full bg-white border-2 border-slate-900 text-slate-900 py-4 rounded-2xl font-black uppercase tracking-widest text-[10px] flex items-center justify-center gap-2 transition-all hover:bg-slate-50 group"
              >
                Ver Detalhes do Produto
                <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

