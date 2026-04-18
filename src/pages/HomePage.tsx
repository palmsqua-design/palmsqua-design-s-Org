import { useState } from 'react';
import { Link } from 'react-router-dom';
import { articles } from '../content';
import { motion, AnimatePresence } from 'motion/react';
import { 
  ChevronRight, ArrowRight, Star, TrendingUp, ShoppingCart, Zap, 
  Filter, LayoutGrid, CheckCircle2 
} from 'lucide-react';
import SEO from '../components/SEO';
import AdBanner from '../components/AdBanner';
import FlashDeals from '../components/FlashDeals';

export default function HomePage() {
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);

  const categories = Array.from(new Set(articles.map(a => a.category)));

  const filteredArticles = selectedCategory 
    ? articles.filter(a => a.category === selectedCategory)
    : articles;

  const featuredArticle = articles[0];
  const displayArticles = selectedCategory ? filteredArticles : filteredArticles.slice(1);
  const remainingArticles = articles.slice(4);

  return (
    <main className="pt-24 pb-20">
      <SEO 
        title="O Melhor Guia de Comparações" 
        description="ComparaTop ajuda você a escolher os melhores produtos de tecnologia e casa com análises honestas e comparativos detalhados."
        type="website"
      />

      {/* Hero Section */}
      <section className="container mx-auto px-4 md:px-6 mb-20">
        <div className="bg-slate-900 rounded-[2.5rem] overflow-hidden relative">
          <div className="absolute inset-0 opacity-40">
            <img 
              src={featuredArticle.heroImage} 
              alt={featuredArticle.title} 
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/60 to-transparent" />
          </div>
          
          <div className="relative z-10 p-8 md:p-16 lg:p-24 max-w-4xl">
            <span className="inline-block bg-blue-600 text-white text-xs font-black uppercase tracking-widest px-4 py-1.5 rounded-full mb-6">
              Destaque do Mês
            </span>
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-black text-white leading-[1.1] mb-8 tracking-tight">
              {featuredArticle.title}
            </h1>
            <p className="text-slate-300 text-lg md:text-xl mb-10 leading-relaxed max-w-2xl">
              {featuredArticle.description}
            </p>
            <Link 
              to={`/artigo/${featuredArticle.slug}`}
              className="inline-flex items-center gap-2 bg-white text-slate-950 px-8 py-4 rounded-2xl font-black text-lg hover:bg-blue-600 hover:text-white transition-all transform hover:scale-105 active:scale-95"
            >
              Ler Comparativo Completo
              <ArrowRight className="w-6 h-6" />
            </Link>
          </div>
        </div>

        <AdBanner type="leaderboard" className="mt-12" />
      </section>

      <section className="container mx-auto px-4 md:px-6">
        <FlashDeals />
      </section>

      {/* Articles Grid with Sidebar Filter */}
      <section className="container mx-auto px-4 md:px-6 mb-24">
        <div className="flex flex-col lg:flex-row gap-12">
          {/* Sidebar Filter */}
          <aside className="lg:w-64 shrink-0">
            <div className="sticky top-28 bg-white p-6 md:p-8 rounded-[2rem] border border-slate-100 shadow-sm">
              <div className="flex items-center gap-3 mb-8">
                <div className="bg-blue-600 p-2 rounded-xl text-white">
                  <Filter className="w-5 h-5" />
                </div>
                <h2 className="text-xl font-black text-slate-900 tracking-tight">Filtros</h2>
              </div>

              <div className="space-y-2">
                <button
                  onClick={() => setSelectedCategory(null)}
                  className={`w-full flex items-center justify-between px-4 py-3 rounded-xl font-bold text-sm transition-all ${
                    selectedCategory === null 
                      ? 'bg-blue-600 text-white shadow-lg shadow-blue-500/20' 
                      : 'text-slate-500 hover:bg-slate-50'
                  }`}
                >
                   <div className="flex items-center gap-2">
                     <LayoutGrid className="w-4 h-4" />
                     Todos
                   </div>
                   {selectedCategory === null && <CheckCircle2 className="w-4 h-4" />}
                </button>

                {categories.map((cat) => (
                  <button
                    key={cat}
                    onClick={() => setSelectedCategory(cat)}
                    className={`w-full flex items-center justify-between px-4 py-3 rounded-xl font-bold text-sm transition-all ${
                      selectedCategory === cat 
                        ? 'bg-blue-600 text-white shadow-lg shadow-blue-500/20' 
                        : 'text-slate-500 hover:bg-slate-50'
                    }`}
                  >
                    <span>{cat}</span>
                    <div className="flex items-center gap-2">
                      <span className={`text-[10px] ${selectedCategory === cat ? 'text-blue-200' : 'text-slate-300'}`}>
                        {articles.filter(a => a.category === cat).length}
                      </span>
                      {selectedCategory === cat && <CheckCircle2 className="w-4 h-4" />}
                    </div>
                  </button>
                ))}
              </div>

              <div className="mt-8 pt-8 border-t border-slate-50">
                <AdBanner type="rectangle" />
              </div>
            </div>
          </aside>

          {/* Main Grid */}
          <div className="flex-1">
            <div className="flex items-center justify-between mb-12">
              <div>
                <span className="text-blue-600 font-black uppercase tracking-widest text-xs mb-2 block">
                  {selectedCategory || 'Novidades'}
                </span>
                <h1 className="text-4xl font-black text-slate-900 tracking-tight">
                  {selectedCategory ? `Análises de ${selectedCategory}` : 'Análises Recentes'}
                </h1>
              </div>
              <p className="text-slate-400 text-sm font-bold uppercase tracking-widest hidden sm:block">
                {displayArticles.length} Artigos Encontrados
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <AnimatePresence mode="popLayout">
                {displayArticles.map((article) => (
                  <motion.article 
                    layout
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.9 }}
                    transition={{ duration: 0.3 }}
                    key={article.id}
                    className="group cursor-pointer bg-white rounded-3xl overflow-hidden border border-slate-100 shadow-sm hover:shadow-xl transition-all"
                  >
                    <Link to={`/artigo/${article.slug}`}>
                      <div className="aspect-[16/10] overflow-hidden relative">
                        <img 
                          src={article.heroImage} 
                          alt={article.title} 
                          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                          referrerPolicy="no-referrer"
                        />
                        <div className="absolute top-4 left-4">
                          <span className="bg-white/90 backdrop-blur-md text-slate-900 text-[10px] font-black uppercase tracking-[0.2em] px-3 py-1.5 rounded-full shadow-sm">
                            {article.category}
                          </span>
                        </div>
                      </div>
                      <div className="p-8">
                        <h3 className="text-2xl font-black text-slate-900 leading-tight mb-4 group-hover:text-blue-600 transition-colors">
                          {article.title}
                        </h3>
                        <p className="text-slate-500 text-sm leading-relaxed line-clamp-2">
                          {article.description}
                        </p>
                        <div className="mt-8 flex items-center justify-between border-t border-slate-50 pt-6">
                          <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">
                            {new Date(article.publishedDate).toLocaleDateString('pt-BR', { month: 'long', year: 'numeric' })}
                          </span>
                          <span className="flex items-center gap-1 text-blue-600 font-black text-xs uppercase tracking-widest">
                            Explorar
                            <ArrowRight className="w-4 h-4" />
                          </span>
                        </div>
                      </div>
                    </Link>
                  </motion.article>
                ))}
              </AnimatePresence>
            </div>

            {displayArticles.length === 0 && (
              <div className="text-center py-24 bg-slate-50 rounded-[2rem] border-2 border-dashed border-slate-200">
                <p className="text-slate-500 font-bold">Nenhum artigo encontrado nesta categoria.</p>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Featured Categories (Bento Style) - Hidden if category selected for cleaner UI */}
      {!selectedCategory && (
        <section className="bg-slate-50 py-24 mb-24">
          <div className="container mx-auto px-4 md:px-6">
            <div className="text-center mb-16">
              <h2 className="text-4xl font-black text-slate-900 tracking-tight mb-4">Escolha por Categoria</h2>
              <p className="text-slate-500 max-w-xl mx-auto">Navegue pelos nossos guias especializados em cada área da sua casa.</p>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4 md:gap-6">
              {[
                { name: 'Telemóveis', icon: '📱', color: 'bg-blue-100 text-blue-600' },
                { name: 'Smartwatches', icon: '⌚', color: 'bg-emerald-100 text-emerald-600' },
                { name: 'Informática', icon: '💻', color: 'bg-indigo-100 text-indigo-600' },
                { name: 'Tecnologia', icon: '🤖', color: 'bg-purple-100 text-purple-600' },
                { name: 'Cozinha', icon: '🍳', color: 'bg-orange-100 text-orange-600' },
                { name: 'Videogames', icon: '🎮', color: 'bg-red-100 text-red-600' },
                { name: 'Áudio', icon: '🎧', color: 'bg-rose-100 text-rose-600' },
                { name: 'Limpeza', icon: '🧹', color: 'bg-cyan-100 text-cyan-600' },
                { name: 'Escritório', icon: '🪑', color: 'bg-amber-100 text-amber-600' },
                { name: 'Quarto', icon: '🛏️', color: 'bg-slate-100 text-slate-600' },
                { name: 'Viagem', icon: '✈️', color: 'bg-sky-100 text-sky-600' }
              ].map((cat) => {
                const count = articles.filter(a => a.category === cat.name).length;
                return (
                  <Link 
                    key={cat.name}
                    to={`/categoria/${cat.name}`}
                    className="bg-white p-6 rounded-[2rem] border border-slate-100 shadow-sm hover:shadow-md transition-all text-center group"
                  >
                    <div className={`w-12 h-12 md:w-16 md:h-16 ${cat.color} rounded-2xl flex items-center justify-center text-2xl md:text-3xl mb-4 mx-auto group-hover:scale-110 transition-transform`}>
                      {cat.icon}
                    </div>
                    <h3 className="font-black text-slate-900 mb-1 text-sm md:text-base">{cat.name}</h3>
                    <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">{count} Artigos</span>
                  </Link>
                );
              })}
            </div>
          </div>
        </section>
      )}

      {/* More Articles List - Integrated into main filtered grid if needed, but keeping separate for now or hiding */}
      {!selectedCategory && (
        <section className="container mx-auto px-4 md:px-6">
          <h2 className="text-3xl font-black text-slate-900 tracking-tight mb-12">Mais Comparativos</h2>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {remainingArticles.map((article) => (
              <Link 
                key={article.id}
                to={`/artigo/${article.slug}`}
                className="flex items-center gap-6 p-4 bg-white rounded-3xl border border-slate-100 hover:border-blue-200 hover:shadow-lg transition-all group"
              >
                <div className="w-32 h-32 md:w-40 md:h-40 shrink-0 rounded-2xl overflow-hidden">
                  <img 
                    src={article.heroImage} 
                    alt={article.title} 
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform"
                    referrerPolicy="no-referrer"
                  />
                </div>
                <div className="flex-1 min-w-0">
                  <span className="text-[10px] font-black text-blue-600 uppercase tracking-[0.2em] mb-2 block">
                    {article.category}
                  </span>
                  <h3 className="text-lg md:text-xl font-black text-slate-900 mb-2 line-clamp-2 leading-tight">
                    {article.title}
                  </h3>
                  <div className="flex items-center gap-4">
                     <div className="flex items-center gap-1 text-amber-500">
                       <Star className="w-3 h-3 fill-current" />
                       <span className="text-[10px] font-bold">4.8 Avaliação</span>
                     </div>
                     <div className="flex items-center gap-1 text-emerald-600">
                       <TrendingUp className="w-3 h-3" />
                       <span className="text-[10px] font-bold uppercase tracking-widest text-[#2f855a]">Mais Lido</span>
                     </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>

          <div className="mt-16 flex justify-center">
              <AdBanner type="leaderboard" />
          </div>
        </section>
      )}
    </main>
  );
}
