import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowLeft, Check, ChevronDown, ChevronRight, MessageCircle } from 'lucide-react';
import MockupApp from '../components/MockupApp';
import Seo from '../seo/Seo';
import { SITE } from '../seo/site';
import { P_SYSTEMS, PSystem } from '../data/p-systems';

const PSystemPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const system = P_SYSTEMS.find(s => s.slug === slug);
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  useEffect(() => {
    setOpenFaq(null);
  }, [slug]);

  if (!system) {
    return (
      <div className="bg-black min-h-screen flex items-center justify-center text-white">
        <div className="text-center">
          <h1 className="text-4xl font-bold mb-4">Producto no encontrado</h1>
          <Link to="/portafolio" className="text-neon-red hover:underline">← Volver al portafolio</Link>
        </div>
      </div>
    );
  }

  const colorMap: Record<string, { bg: string; border: string; text: string; glow: string; gradient: string }> = {
    pink: { bg: 'bg-pink-500', border: 'border-pink-500', text: 'text-pink-500', glow: 'shadow-[0_0_30px_rgba(236,72,153,0.3)]', gradient: 'from-pink-500/10 to-transparent' },
    cyan: { bg: 'bg-cyan-500', border: 'border-cyan-500', text: 'text-cyan-500', glow: 'shadow-[0_0_30px_rgba(6,182,212,0.3)]', gradient: 'from-cyan-500/10 to-transparent' },
    orange: { bg: 'bg-orange-500', border: 'border-orange-500', text: 'text-orange-500', glow: 'shadow-[0_0_30px_rgba(249,115,22,0.3)]', gradient: 'from-orange-500/10 to-transparent' },
  };
  const colors = colorMap[system.color] || colorMap.pink;

  const formatPrice = (price: number) => new Intl.NumberFormat('es-CO', { style: 'currency', currency: 'COP', minimumFractionDigits: 0 }).format(price);

  return (
    <div className="bg-black min-h-screen text-white font-spartan">
      <Seo
        title={`${system.nombre} | ${SITE.shortName}`}
        description={system.descripcion}
        path={`/${system.slug}`}
        keywords={`${system.nombre}, software para ${system.paraQuien[0]}, ${system.paraQuien[1] || ''}`}
      />

      {/* Top Bar */}
      <div className="fixed top-0 w-full z-50 bg-black/80 backdrop-blur-md border-b border-white/10">
        <div className="container mx-auto px-6 h-14 flex items-center justify-between">
          <Link to="/portafolio" className="flex items-center gap-2 text-gray-400 hover:text-white transition-colors text-sm">
            <ArrowLeft size={16} /> Portafolio
          </Link>
          <div className="flex items-center gap-2">
            <span className="text-xl">{system.icono}</span>
            <span className="font-bold">{system.nombre}</span>
          </div>
          <a
            href={`https://wa.me/${SITE.phoneRaw}?text=${encodeURIComponent(system.ctaWhatsapp)}`}
            target="_blank"
            rel="noopener noreferrer"
            className={`${colors.bg} text-white px-4 py-1.5 rounded-full text-sm font-bold hover:opacity-90 transition-opacity`}
          >
            WhatsApp
          </a>
        </div>
      </div>

      {/* Hero */}
      <section className="pt-24 pb-16 px-6 relative overflow-hidden">
        <div className={`absolute inset-0 bg-gradient-to-b ${colors.gradient}`} />
        <div className="container mx-auto relative z-10 text-center max-w-4xl">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }}>
            <span className={`text-sm font-mono tracking-widest uppercase ${colors.text}`}>P-System</span>
            <h1 className="text-5xl md:text-7xl font-black mt-4 mb-6">
              {system.nombre}
            </h1>
            <p className="text-xl md:text-2xl text-gray-400 mb-4">{system.tagline}</p>
            <p className="text-gray-500 max-w-2xl mx-auto mb-8">{system.descripcion}</p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href={`https://wa.me/${SITE.phoneRaw}?text=${encodeURIComponent(system.ctaWhatsapp)}`}
                target="_blank"
                rel="noopener noreferrer"
                className={`${colors.bg} text-white px-8 py-3 rounded-full font-bold text-lg hover:opacity-90 transition-opacity inline-flex items-center justify-center gap-2`}
              >
                <MessageCircle size={20} /> Solicitar Demo Gratis
              </a>
              <a
                href="#planes"
                className="border border-white/20 text-white px-8 py-3 rounded-full font-bold text-lg hover:bg-white/5 transition-colors inline-flex items-center justify-center gap-2"
              >
                Ver Planes <ChevronDown size={18} />
              </a>
            </div>
          </motion.div>

          {/* Mockup visual */}
          <div className="mt-12">
            <MockupApp type={system.mockup} color={system.color} />
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-20 px-6">
        <div className="container mx-auto">
          <h2 className="text-3xl font-black text-center mb-12">¿Qué incluye {system.nombre}?</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {system.features.map((feature, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                viewport={{ once: true }}
                className="bg-neutral-900/50 border border-white/10 rounded-2xl p-6 hover:border-white/20 transition-colors"
              >
                <span className="text-3xl mb-4 block">{feature.icono}</span>
                <h3 className="font-bold text-lg mb-2">{feature.titulo}</h3>
                <p className="text-gray-400 text-sm leading-relaxed">{feature.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Para quién */}
      <section className="py-16 px-6 border-y border-white/5">
        <div className="container mx-auto text-center">
          <h2 className="text-3xl font-black mb-8">¿Para quién es {system.nombre}?</h2>
          <div className="flex flex-wrap gap-3 justify-center max-w-3xl mx-auto">
            {system.paraQuien.map((item, i) => (
              <span key={i} className="px-4 py-2 bg-white/5 border border-white/10 rounded-full text-gray-300">
                {item}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* Planes */}
      <section id="planes" className="py-20 px-6">
        <div className="container mx-auto">
          <h2 className="text-3xl font-black text-center mb-4">Planes y Precios</h2>
          <p className="text-gray-500 text-center mb-12">Inversión única. Sin mensualidades. Sin comisiones.</p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
            {system.planes.map((plan, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                viewport={{ once: true }}
                className={`bg-neutral-900/50 border rounded-2xl p-6 relative ${plan.popular ? `${colors.border} ${colors.glow}` : 'border-white/10'}`}
              >
                {plan.popular && (
                  <span className={`absolute -top-3 left-1/2 -translate-x-1/2 ${colors.bg} text-white text-xs font-bold px-3 py-1 rounded-full`}>
                    MÁS POPULAR
                  </span>
                )}
                <h3 className="font-bold text-xl mb-2">{plan.nombre}</h3>
                <p className="text-gray-500 text-sm mb-4">{plan.desc}</p>
                <div className="mb-6">
                  <span className="text-3xl font-black">{formatPrice(plan.precio)}</span>
                  <span className="text-gray-500 text-sm ml-1">COP</span>
                  <span className="text-gray-600 text-sm block">~${plan.precioUSD} USD</span>
                </div>
                <ul className="space-y-3 mb-6">
                  {plan.incluye.map((item, j) => (
                    <li key={j} className="flex items-start gap-2 text-sm text-gray-400">
                      <Check size={16} className={`${colors.text} shrink-0 mt-0.5`} />
                      {item}
                    </li>
                  ))}
                </ul>
                <a
                  href={`https://wa.me/${SITE.phoneRaw}?text=${encodeURIComponent(`Hola, me interesa el plan ${plan.nombre} de ${system.nombre}. ¿Pueden darme más información?`)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`block w-full text-center py-3 rounded-xl font-bold transition-all ${plan.popular ? `${colors.bg} text-white hover:opacity-90` : 'border border-white/20 text-white hover:bg-white/5'}`}
                >
                  Contratar Plan {plan.nombre}
                </a>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-20 px-6 border-t border-white/5">
        <div className="container mx-auto max-w-3xl">
          <h2 className="text-3xl font-black text-center mb-12">Preguntas Frecuentes</h2>
          <div className="space-y-3">
            {system.faq.map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                className="bg-neutral-900/50 border border-white/10 rounded-xl overflow-hidden"
              >
                <button
                  onClick={() => setOpenFaq(openFaq === i ? null : i)}
                  className="w-full flex items-center justify-between p-5 text-left"
                >
                  <span className="font-bold text-sm pr-4">{item.q}</span>
                  <ChevronDown
                    size={18}
                    className={`text-gray-500 shrink-0 transition-transform ${openFaq === i ? 'rotate-180' : ''}`}
                  />
                </button>
                <AnimatePresence>
                  {openFaq === i && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.2 }}
                    >
                      <div className="px-5 pb-5 text-sm text-gray-400 leading-relaxed border-t border-white/5 pt-4">
                        {item.a}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Final */}
      <section className="py-20 px-6">
        <div className="container mx-auto text-center">
          <div className={`bg-neutral-900/50 border ${colors.border} rounded-2xl p-12 max-w-3xl mx-auto ${colors.glow}`}>
            <span className="text-5xl mb-4 block">{system.icono}</span>
            <h2 className="text-3xl font-black mb-4">¿Listo para empezar con {system.nombre}?</h2>
            <p className="text-gray-400 mb-8 max-w-xl mx-auto">
              Agenda una demo gratuita sin compromiso. Te mostramos cómo funciona con datos reales de tu negocio.
            </p>
            <a
              href={`https://wa.me/${SITE.phoneRaw}?text=${encodeURIComponent(system.ctaWhatsapp)}`}
              target="_blank"
              rel="noopener noreferrer"
              className={`${colors.bg} text-white px-10 py-4 rounded-full font-bold text-lg hover:opacity-90 transition-opacity inline-flex items-center gap-2`}
            >
              <MessageCircle size={20} /> Hablar por WhatsApp
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};

export default PSystemPage;
