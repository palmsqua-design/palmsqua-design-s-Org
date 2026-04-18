import { Link, useLocation } from 'react-router-dom';
import { 
  Search, Menu, X, ChevronRight, Send, Zap, MousePointer2, ExternalLink,
  Instagram, Facebook, Twitter, Youtube, Scissors as TikTok, Pin as Pinterest,
  Heart, GitCompare
} from 'lucide-react';
import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { useWishlist } from '../context/WishlistContext';
import { useCompare } from '../context/CompareContext';

export function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const { wishlist } = useWishlist();
  const { compareItems } = useCompare();
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 10);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => setIsMenuOpen(false), [location]);

  const navLinks = [
    { name: 'Início', path: '/' },
    { name: 'Telemóveis', path: '/categoria/Telemóveis' },
    { name: 'Smartwatches', path: '/categoria/Smartwatches' },
    { name: 'Informática', path: '/categoria/Informática' },
    { name: 'Tecnologia', path: '/categoria/Tecnologia' },
    { name: 'Cozinha', path: '/categoria/Cozinha' },
    { name: 'Ofertas', path: '#', featured: true },
  ];

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled ? 'bg-white/90 backdrop-blur-md shadow-sm border-b border-slate-100 py-3' : 'bg-transparent py-5'}`}>
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex items-center justify-between">
          <Link to="/" className="flex items-center gap-2 group">
            <div className="bg-blue-600 text-white p-2 rounded-lg group-hover:bg-blue-700 transition-colors">
              <Search className="w-6 h-6" />
            </div>
            <span className={`text-2xl font-black tracking-tight ${isScrolled ? 'text-slate-900' : 'text-slate-900'}`}>
              Compara<span className="text-blue-600">Top</span>
            </span>
          </Link>

          <div className="flex items-center gap-4 md:gap-8">
            <nav className="hidden md:flex items-center gap-8">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  to={link.path}
                  className={`text-sm font-bold uppercase tracking-wider transition-all flex items-center gap-2 ${
                    link.featured ? 'bg-emerald-600 text-white px-4 py-2 rounded-xl hover:bg-emerald-700 shadow-lg shadow-emerald-500/20 active:scale-95' :
                    location.pathname === link.path ? 'text-blue-600' : 'text-slate-600 hover:text-blue-600'
                  }`}
                >
                  {link.featured && <Zap className="w-4 h-4 fill-current" />}
                  {link.name}
                </Link>
              ))}
            </nav>

            <Link 
              to="/favoritos" 
              className={`relative p-2 rounded-xl transition-all ${location.pathname === '/favoritos' ? 'bg-rose-50 text-rose-500' : 'text-slate-600 hover:text-rose-500'}`}
              title="Minha Lista de Desejos"
            >
              <Heart className={`w-6 h-6 ${wishlist.length > 0 && location.pathname !== '/favoritos' ? 'fill-rose-500 text-rose-500 animate-pulse' : ''}`} />
              {wishlist.length > 0 && (
                <span className="absolute -top-1 -right-1 bg-rose-500 text-white text-[10px] font-black w-5 h-5 flex items-center justify-center rounded-full shadow-lg border-2 border-white">
                  {wishlist.length}
                </span>
              )}
            </Link>

            <Link 
              to="/comparar" 
              className={`relative p-2 rounded-xl transition-all ${location.pathname === '/comparar' ? 'bg-blue-50 text-blue-600' : 'text-slate-600 hover:text-blue-600'}`}
              title="Comparar Produtos"
            >
              <GitCompare className={`w-6 h-6 ${compareItems.length > 0 && location.pathname !== '/comparar' ? 'text-blue-600' : ''}`} />
              {compareItems.length > 0 && (
                <span className="absolute -top-1 -right-1 bg-blue-600 text-white text-[10px] font-black w-5 h-5 flex items-center justify-center rounded-full shadow-lg border-2 border-white">
                  {compareItems.length}
                </span>
              )}
            </Link>

            <button 
              className="md:hidden p-2 text-slate-900" 
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-white border-b border-slate-100 overflow-hidden"
          >
            <div className="container mx-auto px-4 py-8 flex flex-col gap-4">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  to={link.path}
                  className="flex items-center justify-between py-3 text-lg font-bold text-slate-900 border-b border-slate-50"
                  onClick={() => setIsMenuOpen(false)}
                >
                  {link.name}
                  <ChevronRight className="w-5 h-5 text-slate-400" />
                </Link>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

export function Footer() {
  return (
    <footer className="bg-slate-950 text-slate-400 pt-20 pb-10">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-20">
          <div className="space-y-6">
            <Link to="/" className="flex items-center gap-2 group">
              <div className="bg-blue-600 text-white p-2 rounded-lg">
                <Search className="w-6 h-6" />
              </div>
              <span className="text-2xl font-black tracking-tight text-white">
                Compara<span className="text-blue-600">Top</span>
              </span>
            </Link>
            <p className="text-sm leading-relaxed max-w-xs">
              Sua fonte número um para recomendações sinceras de produtos para casa e tecnologia. Ajudamos você a economizar tempo e dinheiro.
            </p>
            <div className="flex flex-wrap gap-3">
              <a href={import.meta.env.VITE_SOCIAL_INSTAGRAM || "#"} target="_blank" rel="noopener noreferrer" className="p-2 bg-slate-900 rounded-lg hover:text-rose-500 transition-colors" title="Instagram"><Instagram className="w-5 h-5" /></a>
              <a href={import.meta.env.VITE_SOCIAL_FACEBOOK || "#"} target="_blank" rel="noopener noreferrer" className="p-2 bg-slate-900 rounded-lg hover:text-blue-500 transition-colors" title="Facebook"><Facebook className="w-5 h-5" /></a>
              <a href={import.meta.env.VITE_SOCIAL_YOUTUBE || "#"} target="_blank" rel="noopener noreferrer" className="p-2 bg-slate-900 rounded-lg hover:text-red-500 transition-colors" title="YouTube"><Youtube className="w-5 h-5" /></a>
              <a href={import.meta.env.VITE_SOCIAL_TWITTER || "#"} target="_blank" rel="noopener noreferrer" className="p-2 bg-slate-900 rounded-lg hover:text-sky-500 transition-colors" title="Twitter"><Twitter className="w-5 h-5" /></a>
              <a href={import.meta.env.VITE_SOCIAL_TIKTOK || "#"} target="_blank" rel="noopener noreferrer" className="p-2 bg-slate-900 rounded-lg hover:text-white transition-colors" title="TikTok"><TikTok className="w-5 h-5" /></a>
              <a href={import.meta.env.VITE_SOCIAL_PINTEREST || "#"} target="_blank" rel="noopener noreferrer" className="p-2 bg-slate-900 rounded-lg hover:text-rose-600 transition-colors" title="Pinterest"><Pinterest className="w-5 h-5" /></a>
            </div>
          </div>

          <div>
            <h4 className="text-white font-bold mb-6 uppercase tracking-wider text-sm flex items-center gap-2">
              <Zap className="w-4 h-4 text-emerald-500" />
              Categorias Fatais
            </h4>
            <ul className="grid grid-cols-2 gap-x-4 gap-y-4">
              <li><Link to="/categoria/Telemóveis" className="hover:text-blue-400 transition-colors">Telemóveis</Link></li>
              <li><Link to="/categoria/Smartwatches" className="hover:text-blue-400 transition-colors">Smartwatches</Link></li>
              <li><Link to="/categoria/Informática" className="hover:text-blue-400 transition-colors">Informática</Link></li>
              <li><Link to="/categoria/Tecnologia" className="hover:text-blue-400 transition-colors">Tecnologia</Link></li>
              <li><Link to="/categoria/Cozinha" className="hover:text-blue-400 transition-colors">Cozinha</Link></li>
              <li><Link to="/categoria/Videogames" className="hover:text-blue-400 transition-colors">Videogames</Link></li>
              <li><Link to="/categoria/Áudio" className="hover:text-blue-400 transition-colors">Áudio</Link></li>
              <li><Link to="/categoria/Limpeza" className="hover:text-blue-400 transition-colors">Limpeza</Link></li>
              <li><Link to="/categoria/Escritório" className="hover:text-blue-400 transition-colors">Escritório</Link></li>
              <li><Link to="/categoria/Quarto" className="hover:text-blue-400 transition-colors">Quarto</Link></li>
              <li><Link to="/categoria/Viagem" className="hover:text-blue-400 transition-colors">Viagem</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-bold mb-6 uppercase tracking-wider text-sm flex items-center gap-2">
              <MousePointer2 className="w-4 h-4 text-blue-500" />
              Institucional
            </h4>
            <ul className="space-y-4">
              <li><Link to="/sobre" className="hover:text-blue-400 transition-colors">Sobre Nós</Link></li>
              <li><Link to="/politica-de-privacidade" className="hover:text-blue-400 transition-colors">Política de Privacidade</Link></li>
              <li><Link to="/termos-de-uso" className="hover:text-blue-400 transition-colors">Termos de Uso</Link></li>
              <li><Link to="/contato" className="hover:text-blue-400 transition-colors">Contato</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-bold mb-6 uppercase tracking-wider text-sm">ComparaNews</h4>
            <p className="text-sm mb-6 leading-relaxed">
              Receba os melhores comparativos e alertas de ofertas no seu e-mail.
            </p>
            <form className="relative" onSubmit={(e) => e.preventDefault()}>
              <input
                type="email"
                placeholder="Seu melhor e-mail"
                className="w-full bg-slate-900 border border-slate-800 rounded-xl px-4 py-4 text-sm focus:outline-none focus:border-blue-600 transition-colors"
                required
              />
              <button
                type="submit"
                className="absolute right-2 top-2 bottom-2 bg-blue-600 hover:bg-blue-700 text-white px-4 rounded-lg transition-colors"
              >
                <Send className="w-4 h-4" />
              </button>
            </form>
          </div>
        </div>

        <div className="border-t border-slate-900 pt-10 text-xs leading-relaxed text-center md:text-left">
          <div className="flex flex-col md:flex-row justify-between items-center gap-6">
            <p>
              © {new Date().getFullYear()} ComparaTop. Uma marca <strong>ODD SERVIÇOS</strong>. Todos os direitos reservados.
            </p>
            <p className="max-w-2xl text-slate-500 italic">
              Aviso de Afiliados: Este site participa de programas de afiliados (Amazon, Mercado Livre, Hotmart) e pode receber comissões por compras feitas através dos links. Isso ajuda a manter nosso conteúdo gratuito e imparcial.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
