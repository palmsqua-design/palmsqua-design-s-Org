import { useParams, Link, Navigate } from 'react-router-dom';
import { articles } from '../content';
import { motion } from 'motion/react';
import { 
  ChevronRight, 
  Calendar, 
  Tag, 
  HelpCircle, 
  Award, 
  ArrowLeft,
  Info,
  Flame
} from 'lucide-react';
import ProductCard from '../components/ProductCard';
import SocialShare from '../components/SocialShare';
import SEO from '../components/SEO';
import AdBanner from '../components/AdBanner';
import StickyTopDeal from '../components/StickyTopDeal';
import { useEffect } from 'react';

export default function ArticlePage() {
  const { slug } = useParams();
  const article = articles.find(a => a.slug === slug);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [slug]);

  if (!article) {
    return <Navigate to="/" replace />;
  }

  const articleUrl = `https://comparatop.com.br/artigo/${article.slug}`;

  // Find the featured product (badge 'Escolha Premium' or highest rating)
  const featuredProduct = article.products.find(p => p.badge === 'Escolha Premium') || 
                           [...article.products].sort((a, b) => b.rating - a.rating)[0];

  return (
    <main className="pt-24 pb-20">
      <StickyTopDeal product={featuredProduct} />
      <SEO 
        title={article.title} 
        description={article.description} 
        image={article.heroImage}
        url={articleUrl}
      />

      {/* Breadcrumbs */}
      <nav className="container mx-auto px-4 md:px-6 mb-8 flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-slate-400">
        <Link to="/" className="hover:text-blue-600">Início</Link>
        <ChevronRight className="w-3 h-3" />
        <Link to={`/categoria/${article.category}`} className="hover:text-blue-600">{article.category}</Link>
        <ChevronRight className="w-3 h-3" />
        <span className="text-slate-900 truncate max-w-[200px]">{article.title}</span>
      </nav>

      {/* Header */}
      <section className="container mx-auto px-4 md:px-6 mb-16">
        <div className="max-w-4xl">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-5xl lg:text-6xl font-black text-slate-900 leading-[1.1] mb-8 tracking-tight"
          >
            {article.title}
          </motion.h1>

          <div className="flex flex-wrap items-center gap-6 mb-10 border-y border-slate-100 py-6">
            <div className="flex items-center gap-2">
              <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center text-blue-600 font-bold">
                ODD
              </div>
              <div>
                <span className="block text-[10px] font-black text-slate-400 uppercase tracking-widest">Escrito por</span>
                <span className="text-sm font-bold text-slate-900">Equipe ODD SERVIÇOS</span>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <Calendar className="w-4 h-4 text-slate-400" />
              <span className="text-sm font-bold text-slate-600">
                {new Date(article.publishedDate).toLocaleDateString('pt-BR', { day: '2-digit', month: 'long', year: 'numeric' })}
              </span>
            </div>
            <div className="flex items-center gap-2">
              <Tag className="w-4 h-4 text-slate-400" />
              <span className="text-sm font-bold text-slate-600">{article.category}</span>
            </div>
            <div className="ml-auto hidden md:block">
              <SocialShare title={article.title} url={articleUrl} />
            </div>
          </div>

          <div className="aspect-[21/9] rounded-[2rem] overflow-hidden mb-12 shadow-2xl shadow-slate-200">
            <img 
              src={article.heroImage} 
              alt={article.title} 
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
          </div>

          <p className="text-xl md:text-2xl text-slate-600 leading-relaxed font-medium mb-12 first-letter:text-5xl first-letter:font-black first-letter:text-blue-600 first-letter:mr-3 first-letter:float-left">
            {article.intro}
          </p>

          <AdBanner type="leaderboard" className="mb-12" />
        </div>
      </section>

      {/* Comparison Table */}
      <section className="container mx-auto px-4 md:px-6 mb-24">
        <div className="bg-slate-900 rounded-[2.5rem] p-8 md:p-12 overflow-x-auto">
          <div className="flex items-center gap-3 mb-8">
            <Award className="w-8 h-8 text-blue-400" />
            <h2 className="text-2xl font-black text-white">Tabela Comparativa</h2>
          </div>
          
          <div className="overflow-x-auto pb-4">
            <table className="w-full min-w-[800px] border-collapse">
              <thead>
                <tr className="border-b border-slate-800">
                  <th className="sticky left-0 bg-slate-900 z-10 text-left py-6 px-6 text-slate-400 font-black uppercase tracking-widest text-[10px] border-r border-slate-800">
                    Especificação
                  </th>
                  {article.products.map(product => (
                    <th key={product.id} className="py-6 px-4 text-center min-w-[200px]">
                      <div className="flex flex-col items-center">
                        <img 
                          src={product.image} 
                          alt={product.name} 
                          className="w-16 h-16 rounded-xl object-cover mb-3 shadow-lg" 
                          referrerPolicy="no-referrer" 
                        />
                        {product.badge && (
                          <div className={`text-[8px] font-black uppercase tracking-widest px-2 py-0.5 rounded-full mb-2 flex items-center gap-1
                            ${product.badge === 'Escolha Premium' ? 'bg-white text-slate-900' : 
                              product.badge === 'Melhor Custo-Benefício' ? 'bg-emerald-500 text-white' : 
                              'bg-orange-500 text-white'}`}
                          >
                            {product.badge === 'Mais Vendido' && <Flame className="w-2 h-2 fill-current" />}
                            {product.badge}
                          </div>
                        )}
                        <span className="block text-xs font-black text-white leading-tight max-w-[150px]">
                          {product.name}
                        </span>
                      </div>
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {Object.keys(article.products[0].specs).map(specKey => (
                  <tr key={specKey} className="border-b border-slate-800/50 hover:bg-white/5 transition-colors">
                    <td className="sticky left-0 bg-slate-900 z-10 py-5 px-6 text-[10px] font-black uppercase tracking-widest text-blue-400 border-r border-slate-800">
                      {specKey}
                    </td>
                    {article.products.map(product => (
                      <td key={product.id} className="py-5 px-4 text-center text-slate-300 text-sm font-medium">
                        {product.specs[specKey]}
                      </td>
                    ))}
                  </tr>
                ))}
                <tr className="hover:bg-white/5 transition-colors">
                  <td className="sticky left-0 bg-slate-900 z-10 py-8 px-6 text-[10px] font-black uppercase tracking-widest text-emerald-500 border-r border-slate-800">
                    Melhor Preço
                  </td>
                  {article.products.map(product => {
                    const bestPrice = Math.min(...product.storePrices.map(p => p.price));
                    return (
                      <td key={product.id} className="py-8 px-4 text-center">
                        <div className="flex flex-col items-center gap-2">
                          <span className="bg-emerald-600/20 text-emerald-400 px-3 py-1.5 rounded-lg font-black text-sm border border-emerald-600/30 whitespace-nowrap">
                            {bestPrice.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })}
                          </span>
                          <span className="text-[9px] text-slate-500 font-bold uppercase tracking-widest">
                            Em {product.storePrices.sort((a, b) => a.price - b.price)[0].storeName}
                          </span>
                        </div>
                      </td>
                    );
                  })}
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Product Cards */}
      <section className="container mx-auto px-4 md:px-6 mb-24 max-w-5xl">
        <div className="space-y-16">
          {article.products.map((product, index) => (
            <div key={product.id} id={`product-${product.id}`}>
              <div className="flex items-center gap-4 mb-6">
                <span className="flex items-center justify-center w-10 h-10 rounded-full bg-slate-900 text-white font-black">
                  {index + 1}
                </span>
                <h2 className="text-3xl font-black text-slate-900 tracking-tight">{product.name}</h2>
              </div>
              <ProductCard product={product} />
              {index === 1 && <AdBanner type="rectangle" className="my-12" />}
            </div>
          ))}
        </div>
      </section>

      {/* Final Verdict */}
      <section className="container mx-auto px-4 md:px-6 mb-24 max-w-4xl">
        <div className="bg-blue-600 rounded-[2.5rem] p-10 md:p-16 text-white relative overflow-hidden">
          <div className="absolute top-0 right-0 p-10 opacity-10">
            <Award className="w-48 h-48" />
          </div>
          <div className="relative z-10">
            <h2 className="text-4xl font-black mb-8 tracking-tight italic">Veredicto Final: Qual Escolher?</h2>
            <div className="prose prose-invert max-w-none">
              <p className="text-xl leading-relaxed text-blue-50 font-medium">
                {article.verdict}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="container mx-auto px-4 md:px-6 mb-24 max-w-4xl">
        <div className="flex items-center gap-3 mb-12">
          <HelpCircle className="w-8 h-8 text-blue-600" />
          <h2 className="text-3xl font-black text-slate-900 tracking-tight">Perguntas Frequentes</h2>
        </div>
        <div className="space-y-4">
          {article.faq.map((item, index) => (
            <details 
              key={index} 
              className="group bg-white rounded-3xl border border-slate-100 p-6 md:p-8 [&_summary::-webkit-details-marker]:hidden cursor-pointer"
            >
              <summary className="flex items-center justify-between font-black text-lg md:text-xl text-slate-900">
                {item.question}
                <ChevronRight className="w-6 h-6 text-slate-300 group-open:rotate-90 transition-transform" />
              </summary>
              <div className="mt-6 text-slate-600 leading-relaxed font-medium">
                {item.answer}
              </div>
            </details>
          ))}
        </div>
      </section>

      {/* Footer Share (Mobile) */}
      <div className="container mx-auto px-4 md:hidden mb-12">
        <SocialShare title={article.title} url={articleUrl} />
      </div>

      {/* CTA section */}
      <section className="container mx-auto px-4 md:px-6">
        <div className="bg-slate-50 border border-slate-100 rounded-[2.5rem] p-12 text-center">
            <div className="flex items-center justify-center gap-2 text-slate-400 mb-6">
                <Info className="w-4 h-4" />
                <span className="text-[10px] font-black uppercase tracking-widest underline decoration-slate-200">Transparência</span>
            </div>
            <p className="text-slate-500 italic max-w-2xl mx-auto text-sm">
                "Nosso objetivo é fornecer informações completas e imparciais. Os preços e disponibilidade podem variar de acordo com cada marketplace. Ao comprar pelos nossos links, você ajuda a manter este site ativo."
            </p>
            <Link to="/" className="mt-10 inline-flex items-center gap-2 text-blue-600 font-black uppercase tracking-widest text-xs hover:gap-4 transition-all">
                <ArrowLeft className="w-4 h-4" />
                Voltar para a Home
            </Link>
        </div>
      </section>
    </main>
  );
}
