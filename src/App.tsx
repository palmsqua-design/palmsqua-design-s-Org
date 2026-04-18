import { BrowserRouter as Router, Routes, Route, useParams, Link } from 'react-router-dom';
import { HelmetProvider } from 'react-helmet-async';
import { Header, Footer } from './components/Navigation';
import CompareBar from './components/CompareBar';
import HomePage from './pages/HomePage';
import ArticlePage from './pages/ArticlePage';
import AboutPage from './pages/AboutPage';
import WishlistPage from './pages/WishlistPage';
import ComparePage from './pages/ComparePage';
import ProductDetailPage from './pages/ProductDetailPage';
import { WishlistProvider } from './context/WishlistContext';
import { CompareProvider } from './context/CompareContext';
import { articles } from './content';

export default function App() {
  return (
    <HelmetProvider>
      <WishlistProvider>
        <CompareProvider>
          <Router>
            <div className="min-h-screen bg-white">
              <Header />
              <Routes>
                <Route path="/" element={<HomePage />} />
                <Route path="/artigo/:slug" element={<ArticlePage />} />
                <Route path="/sobre" element={<AboutPage />} />
                <Route path="/favoritos" element={<WishlistPage />} />
                <Route path="/comparar" element={<ComparePage />} />
                <Route path="/produto/:productId" element={<ProductDetailPage />} />
                <Route path="/categoria/:category" element={
                  <CategoryPage />
                } />
              </Routes>
              <CompareBar />
              <Footer />
            </div>
          </Router>
        </CompareProvider>
      </WishlistProvider>
    </HelmetProvider>
  );
}

function CategoryPage() {
  const { category } = useParams<{ category: string }>();
  const filteredArticles = articles.filter(a => a.category === category);

  return (
    <main className="pt-32 pb-20 container mx-auto px-4 md:px-6">
      <h1 className="text-4xl font-black text-slate-900 mb-12">Categoria: {category}</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {filteredArticles.map((article) => (
          <article key={article.id} className="bg-white rounded-3xl overflow-hidden border border-slate-100 shadow-sm">
             <Link to={`/artigo/${article.slug}`}>
                <div className="aspect-[16/10] overflow-hidden">
                  <img src={article.heroImage} alt={article.title} className="w-full h-full object-cover" />
                </div>
                <div className="p-8">
                  <h3 className="text-2xl font-black text-slate-900 leading-tight mb-4">
                    {article.title}
                  </h3>
                  <p className="text-slate-500 text-sm leading-relaxed line-clamp-2">
                    {article.description}
                  </p>
                </div>
              </Link>
          </article>
        ))}
      </div>
    </main>
  );
}

