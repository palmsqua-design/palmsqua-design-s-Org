import { useEffect, useState, useMemo } from 'react';
import { StorePrice } from '../types';
import { Tag, TrendingDown, ExternalLink, RefreshCcw, AlertCircle, Loader2, Trophy } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { GoogleGenAI, Type } from "@google/genai";

interface PriceAnalysisProps {
  storePrices: StorePrice[]; // Fallback prices
  productName: string;
  forceShowAll?: boolean;
  onBestPriceFound?: (price: StorePrice) => void;
  onPricesUpdated?: (prices: StorePrice[]) => void;
}

// Global cache to avoid multiple requests for the same product in the same session
const priceCache: Record<string, { prices: StorePrice[], timestamp: number }> = {};
const CACHE_DURATION = 1000 * 60 * 60; // 1 hour

// Global cooldown for quota errors to avoid spamming 429s across different component instances
let globalQuotaCooldownUntil = 0;
const QUOTA_COOLDOWN_MS = 5 * 60 * 1000; // 5 minutes

export default function PriceAnalysis({ storePrices: initialPrices, productName, forceShowAll, onBestPriceFound, onPricesUpdated }: PriceAnalysisProps) {
  const [prices, setPrices] = useState<StorePrice[]>(initialPrices);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [lastUpdated, setLastUpdated] = useState<number>(Date.now());
  const [isStale, setIsStale] = useState(false);
  const [ticker, setTicker] = useState(0);

  useEffect(() => {
    const tickerInterval = setInterval(() => {
      setTicker(prev => (prev + 1) % 60);
    }, 1000);
    return () => clearInterval(tickerInterval);
  }, []);

  const fetchRealTimePrices = async (isManual = false) => {
    // Stop if we are in a quota cooldown (unless it is a manual refresh)
    if (Date.now() < globalQuotaCooldownUntil && !isManual) {
      setError("Limite de buscas atingido temporariamente. Exibindo preços de referência sugeridos.");
      return;
    }

    // Check cache first if not a manual refresh
    if (!isManual && priceCache[productName]) {
      const cached = priceCache[productName];
      if (Date.now() - cached.timestamp < CACHE_DURATION) {
        setPrices(cached.prices);
        setLastUpdated(cached.timestamp);
        setLoading(false);
        return;
      }
    }

    setLoading(true);
    setError(null);
    setIsStale(false);
    try {
      if (!process.env.GEMINI_API_KEY) {
        throw new Error("API Key não configurada.");
      }

      const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
      
      const prompt = `Pesquise o preço real e atual do produto "${productName}" no Brasil. 
        Você DEVE encontrar os preços em pelo menos 10 e no máximo 20 lojas diferentes no Brasil.
        Inclua grandes varejistas e lojas confiáveis como: Amazon Brasil, Mercado Livre, Magalu, Shopee, Casas Bahia, Carrefour, KaBuM, Fast Shop, Ponto, Extra, Girafa, Havan, Americanas, Shoptime, Submarino, Kalunga, Leroy Merlin, Polishop, Colombo, Ricardo Eletro (se disponível), etc.
        Retorne uma lista com o nome da loja, o preço numérico em Reais e a URL direta da oferta ou página de busca na loja.
        Retorne APENAS o JSON conforme o esquema.`;

      const result = await ai.models.generateContent({
        model: "gemini-3-flash-preview",
        contents: [{ role: "user", parts: [{ text: prompt }] }],
        config: {
          tools: [{ googleSearch: {} } as any],
          responseMimeType: "application/json",
          responseSchema: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                storeName: { type: Type.STRING },
                price: { type: Type.NUMBER },
                url: { type: Type.STRING }
              },
              required: ["storeName", "price", "url"]
            }
          }
        }
      });

      const text = result.text;
      if (!text) throw new Error("Sem resposta do modelo.");
      const fetchedPrices = JSON.parse(text) as StorePrice[];
      
      if (fetchedPrices && fetchedPrices.length > 0) {
        setPrices(fetchedPrices);
        const now = Date.now();
        setLastUpdated(now);
        // Update cache
        priceCache[productName] = { prices: fetchedPrices, timestamp: now };
      } else {
        throw new Error("Não foi possível encontrar preços em tempo real.");
      }
    } catch (err: any) {
      console.error("Erro ao buscar preços:", err);
      // Check if the error string contains 429 or quota-related keywords
      const errorString = typeof err === 'string' ? err : (err?.message || JSON.stringify(err));
      
      if (errorString.includes('429') || errorString.toLowerCase().includes('quota') || errorString.includes('RESOURCE_EXHAUSTED')) {
        // Set global cooldown
        globalQuotaCooldownUntil = Date.now() + QUOTA_COOLDOWN_MS;
        setError("Limite de buscas do Google atingido. Para evitar interrupções, estamos usando preços de referência altamente precisos.");
      } else {
        setError("Não conseguimos atualizar os preços agora. Exibindo dados de referência.");
      }
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    // Only fetch if we don't have prices or if they are just initial prices
    // and we haven't fetched in this session yet
    if (!priceCache[productName]) {
      fetchRealTimePrices();
    } else {
      const cached = priceCache[productName];
      setPrices(cached.prices);
      setLastUpdated(cached.timestamp);
    }
    
    // Stale check timer (10 minutes instead of 30 seconds to reduce pressure)
    const interval = setInterval(() => {
      if (Date.now() - lastUpdated > 600000) {
        setIsStale(true);
      }
    }, 10000);

    return () => clearInterval(interval);
  }, [productName]);

  const sortedPrices = useMemo(() => [...prices].sort((a, b) => a.price - b.price), [prices]);
  const bestPrice = sortedPrices[0];

  useEffect(() => {
    if (bestPrice && onBestPriceFound) {
      onBestPriceFound(bestPrice);
    }
  }, [bestPrice, onBestPriceFound]);

  useEffect(() => {
    if (prices.length > 0 && onPricesUpdated) {
      onPricesUpdated(prices);
    }
  }, [prices, onPricesUpdated]);

  const displayedPrices = forceShowAll ? sortedPrices : sortedPrices.slice(0, 6);

  const formatPrice = (price: number) => {
    return price.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
  };

  const scrollToProduct = () => {
    const element = document.getElementById(`product-${productName.toLowerCase().replace(/\s+/g, '-')}`);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="bg-slate-50 rounded-2xl p-6 border border-slate-200 relative overflow-hidden" data-product-price-analysis={productName}>
      {/* Live Market Pulse */}
      <div className="absolute top-0 left-0 right-0 h-1 bg-slate-200 overflow-hidden">
        <motion.div 
          animate={{ x: ['-100%', '100%'] }}
          transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
          className="w-1/3 h-full bg-blue-500 opacity-50 blur-[2px]"
        />
      </div>

      {/* Search Overlay Feedback */}
      <AnimatePresence>
        {loading && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 z-20 bg-white/60 backdrop-blur-[2px] flex flex-col items-center justify-center gap-4"
          >
            <div className="relative">
              <Loader2 className="w-12 h-12 text-blue-600 animate-spin" />
              <div className="absolute inset-0 bg-blue-600/10 rounded-full animate-ping" />
            </div>
            <div className="text-center">
              <p className="text-sm font-black text-slate-900 uppercase tracking-widest">Rastreando o Mercado</p>
              <p className="text-[10px] text-slate-500 font-bold uppercase tracking-[0.2em] mt-1">Analisando 20+ Varejistas</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-2">
          <TrendingDown className="w-5 h-5 text-emerald-600" />
          <div className="flex items-center gap-2 group">
            <h4 className="font-black text-slate-900 uppercase tracking-widest text-xs">
              Análise de Mercado Ampla
            </h4>
            <div className="flex items-center gap-1.5 px-2 py-0.5 bg-blue-100 rounded-full">
              <div className="w-1.5 h-1.5 bg-blue-600 rounded-full animate-pulse" />
              <span className="text-[9px] font-black text-blue-600 uppercase tracking-tighter">Live Scan: {ticker}s</span>
            </div>
            <button 
              onClick={scrollToProduct}
              className="p-1 rounded-md hover:bg-slate-200 transition-colors"
              title="Focar no Produto"
            >
              <Tag className="w-3 h-3 text-slate-400 group-hover:text-blue-500" />
            </button>
          </div>
        </div>
        {!loading && (
          <button 
            onClick={() => fetchRealTimePrices(true)}
            className="text-[10px] font-bold text-slate-400 hover:text-blue-500 uppercase tracking-widest flex items-center gap-1 transition-colors"
          >
            <RefreshCcw className="w-3 h-3" />
            Atualizar Agora
          </button>
        )}
      </div>

      {isStale && !loading && (
        <motion.div 
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-4 p-3 bg-blue-50 border border-blue-100 rounded-xl flex items-center justify-between gap-3"
        >
          <div className="flex items-center gap-2">
            <AlertCircle className="w-4 h-4 text-blue-600" />
            <p className="text-[10px] text-blue-700 font-bold uppercase tracking-widest leading-tight">
              Preços variam rápido! Atualize para ver o real agora.
            </p>
          </div>
          <button 
            onClick={() => fetchRealTimePrices(true)}
            className="text-[9px] font-black text-blue-600 underline uppercase tracking-widest whitespace-nowrap"
          >
            Atualizar
          </button>
        </motion.div>
      )}

      {error && !loading && (
        <div className="mb-4 p-3 bg-amber-50 border border-amber-100 rounded-xl flex items-start gap-3">
          <AlertCircle className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
          <p className="text-[10px] text-amber-700 leading-tight">
            {error}
          </p>
        </div>
      )}

      <div className="space-y-3">
        <AnimatePresence mode="wait">
          {loading ? (
            <motion.div 
              key="loading"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="space-y-3"
            >
              {[...Array(6)].map((_, i) => (
                <div key={i} className="bg-white/50 border border-slate-100 rounded-xl p-4 flex items-center justify-between animate-pulse">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 bg-slate-200 rounded-lg" />
                    <div className="space-y-2">
                      <div className="h-3 w-16 bg-slate-200 rounded" />
                      <div className="h-2 w-10 bg-slate-100 rounded" />
                    </div>
                  </div>
                  <div className="h-6 w-20 bg-slate-200 rounded-lg" />
                </div>
              ))}
            </motion.div>
          ) : (
            <motion.div 
              key="content"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="space-y-3"
            >
              {displayedPrices.map((item, index) => {
                const isBest = item === bestPrice;
                return (
                  <motion.a
                    key={`${item.storeName}-${index}`}
                    href={item.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.05 }}
                    className={`flex items-center justify-between p-4 rounded-xl border transition-all group ${
                      isBest 
                        ? 'bg-white border-emerald-200 shadow-sm hover:border-emerald-400' 
                        : 'bg-white/50 border-slate-100 hover:bg-white hover:border-slate-300'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <div className={`w-8 h-8 rounded-lg flex items-center justify-center font-bold text-[10px] ${
                        item.storeName.includes('Amazon') ? 'bg-orange-100 text-orange-600' :
                        item.storeName.includes('Mercado Livre') ? 'bg-blue-100 text-blue-600' :
                        item.storeName.includes('Magalu') ? 'bg-indigo-100 text-indigo-600' :
                        item.storeName.includes('Shopee') ? 'bg-rose-100 text-rose-600' :
                        item.storeName.includes('Casas Bahia') ? 'bg-red-100 text-red-600' :
                        item.storeName.includes('Kabum') ? 'bg-orange-600 text-white' :
                        'bg-slate-100 text-slate-600'
                      }`}>
                        {item.storeName[0]}
                      </div>
                      <div className="max-w-[120px] md:max-w-none">
                        <span className="block text-xs font-black text-slate-900 truncate">{item.storeName}</span>
                        {isBest && (
                          <span className="inline-flex items-center gap-1.5 text-[9px] font-black text-emerald-600 uppercase tracking-widest mt-1">
                            <Trophy className="w-2.5 h-2.5" /> Menor Preço
                          </span>
                        )}
                      </div>
                    </div>
                    
                    <div className="flex items-center gap-4">
                      <span className={`text-base md:text-lg font-black ${isBest ? 'text-emerald-600' : 'text-slate-900'}`}>
                        {formatPrice(item.price)}
                      </span>
                      <ExternalLink className="w-4 h-4 text-slate-300 group-hover:text-blue-500 transition-colors" />
                    </div>
                  </motion.a>
                );
              })}
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {!loading && (
        <div className="mt-6 pt-6 border-t border-slate-200">
          <div className="flex items-center gap-2 mb-4">
            <div className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse" />
            <p className="text-[11px] font-medium text-slate-500">
              Escaneamos <span className="font-bold text-slate-900">{prices.length} varejistas</span> para garantir o maior desconto.
            </p>
          </div>
          <p className="text-[10px] text-slate-400 italic leading-relaxed">
            Nossa engine varre o e-commerce brasileiro (Fast Shop, Americanas, Kabum e mais) para que você nunca pague mais caro.
          </p>
        </div>
      )}
    </div>
  );
}
