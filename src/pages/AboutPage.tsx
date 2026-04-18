import SEO from '../components/SEO';
import { motion } from 'motion/react';
import { 
  ShieldCheck, Heart, Users, ExternalLink, 
  Instagram, Facebook, Youtube, Twitter, Pin as Pinterest, Scissors as TikTok 
} from 'lucide-react';

export default function AboutPage() {
  return (
    <main className="pt-32 pb-20">
      <SEO 
        title="Sobre Nós" 
        description="Conheça o ComparaTop e nossa missão de ajudar brasileiros a fazerem as melhores escolhas em tecnologia e casa."
      />

      <section className="container mx-auto px-4 md:px-6 mb-24 max-w-4xl">
        <div className="text-center mb-16">
          <span className="text-blue-600 font-black uppercase tracking-widest text-xs mb-4 block">Nossa História</span>
          <h1 className="text-4xl md:text-6xl font-black text-slate-900 tracking-tight leading-tight">
            Transparência na palma <br className="hidden md:block" /> da sua mão.
          </h1>
        </div>

        <div className="prose prose-slate prose-xl max-w-none text-slate-600 leading-relaxed font-medium mb-16">
          <p>
            O <strong>ComparaTop</strong> nasceu da frustração de comprar produtos que pareciam ótimos nas fotos, mas decepcionavam no uso diário. Em um mar de opções e reviews duvidosos, nossa missão é ser o seu filtro de confiança.
          </p>
          <p>
            Analisamos produtos de <i>Casa, Cozinha, Tecnologia e Escritório</i> com um olhar crítico: "Eu recomendaria isso para minha própria mãe?". Se a resposta for sim, o produto entra nas nossas listas.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-24">
          <div className="bg-white p-8 rounded-3xl border border-slate-100 shadow-sm text-center">
            <div className="w-14 h-14 bg-blue-100 text-blue-600 rounded-2xl flex items-center justify-center mx-auto mb-6">
              <ShieldCheck className="w-8 h-8" />
            </div>
            <h3 className="text-xl font-black text-slate-900 mb-3">Honestidade</h3>
            <p className="text-sm text-slate-500">Listamos prós e contras sem rodeios. Nenhum produto é perfeito.</p>
          </div>
          <div className="bg-white p-8 rounded-3xl border border-slate-100 shadow-sm text-center">
            <div className="w-14 h-14 bg-rose-100 text-rose-600 rounded-2xl flex items-center justify-center mx-auto mb-6">
              <Heart className="w-8 h-8" />
            </div>
            <h3 className="text-xl font-black text-slate-900 mb-3">Foco no Humano</h3>
            <p className="text-sm text-slate-500">Focamos em como o produto resolve problemas reais do seu dia a dia.</p>
          </div>
          <div className="bg-white p-8 rounded-3xl border border-slate-100 shadow-sm text-center">
            <div className="w-14 h-14 bg-indigo-100 text-indigo-600 rounded-2xl flex items-center justify-center mx-auto mb-6">
              <Users className="w-8 h-8" />
            </div>
            <h3 className="text-xl font-black text-slate-900 mb-3">Comunidade</h3>
            <p className="text-sm text-slate-500">Ouvimos o feedback dos nossos leitores para atualizar nossos guias.</p>
          </div>
        </div>

        <div className="bg-slate-950 rounded-[3rem] p-12 md:p-20 text-white relative overflow-hidden">
            <div className="absolute inset-0 opacity-10">
                <img src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?q=80&w=1200" alt="Equipe" className="w-full h-full object-cover" />
            </div>
            <div className="relative z-10 max-w-2xl">
                <h2 className="text-3xl md:text-5xl font-black mb-8 leading-tight">Como nos mantemos gratuitos?</h2>
                <div className="space-y-6 text-slate-300 text-lg">
                    <p>
                        Você deve ter notado botões que levam para lojas como Amazon e Mercado Livre. Quando você clica em um desses links e faz uma compra, nós podemos receber uma pequena porcentagem do valor da venda.
                    </p>
                    <p className="font-bold text-white">
                        Isso não aumenta o preço para você!
                    </p>
                    <p>
                        Pelo contrário, muitas vezes conseguimos cupons exclusivos. Essas comissões pagam nossos escritores, hospedagem do site e novas análises, sem cobrar nada de quem mais importa: <strong>Você.</strong>
                    </p>
                </div>
                <div className="mt-12 flex gap-4">
                    <a href="https://amazon.com.br" className="flex items-center gap-2 text-xs font-black uppercase tracking-widest text-blue-400 hover:text-white transition-colors">
                        Parceria Amazon <ExternalLink className="w-4 h-4" />
                    </a>
                    <a href="https://mercadolivre.com.br" className="flex items-center gap-2 text-xs font-black uppercase tracking-widest text-blue-400 hover:text-white transition-colors">
                        Parceria Mercado Livre <ExternalLink className="w-4 h-4" />
                    </a>
                </div>
            </div>
        </div>

        {/* Social Media Section */}
        <div className="mt-24 text-center">
            <h2 className="text-2xl font-black text-slate-900 mb-8 uppercase tracking-widest">Siga nossas Redes</h2>
            <div className="flex flex-wrap justify-center gap-6">
                {[
                    { icon: Instagram, label: 'Instagram', color: 'hover:bg-rose-500', href: import.meta.env.VITE_SOCIAL_INSTAGRAM },
                    { icon: Facebook, label: 'Facebook', color: 'hover:bg-blue-600', href: import.meta.env.VITE_SOCIAL_FACEBOOK },
                    { icon: Youtube, label: 'YouTube', color: 'hover:bg-red-600', href: import.meta.env.VITE_SOCIAL_YOUTUBE },
                    { icon: Twitter, label: 'Twitter', color: 'hover:bg-sky-500', href: import.meta.env.VITE_SOCIAL_TWITTER },
                    { icon: TikTok, label: 'TikTok', color: 'hover:bg-slate-900', href: import.meta.env.VITE_SOCIAL_TIKTOK },
                    { icon: Pinterest, label: 'Pinterest', color: 'hover:bg-rose-600', href: import.meta.env.VITE_SOCIAL_PINTEREST }
                ].map((social, i) => (
                    <motion.a
                        key={social.label}
                        href={social.href || '#'}
                        target="_blank"
                        rel="noopener noreferrer"
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: i * 0.1 }}
                        className={`flex flex-col items-center gap-3 p-6 rounded-[2rem] bg-white border border-slate-100 shadow-sm transition-all hover:scale-110 hover:text-white ${social.color} group`}
                    >
                        <social.icon className="w-8 h-8 group-hover:animate-bounce" />
                        <span className="text-[10px] font-black uppercase tracking-widest">{social.label}</span>
                    </motion.a>
                ))}
            </div>
        </div>
      </section>
    </main>
  );
}
