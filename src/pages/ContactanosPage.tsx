import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowLeft, ArrowRight, MessageCircle, Send, CheckCircle, ChevronLeft, ChevronRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { addDoc, collection, serverTimestamp } from 'firebase/firestore';
import { db } from '../lib/firebase';
import Seo from '../seo/Seo';
import { META_ESTATICAS } from '../seo/meta';

const CTAS = [
  {
    id: 'web',
    keyword: 'WEB',
    titulo: 'Tu página web no vende',
    subtitulo: 'Revisamos tu web actual y te mandamos qué está fallando.',
    descripcion: 'Analizamos tu página, velocidad, diseño, contenido y estructura. Te enviamos un diagnóstico gratis en 5 minutos.',
    color: 'from-red-600 to-red-900',
    accent: '#ff0033',
    icono: '🌐',
    whatsapp: 'Hola, vi el diagnóstico gratis de página web en Instagram. Quiero que revisen la mía.',
  },
  {
    id: 'branding',
    keyword: 'MARCA',
    titulo: 'Tu marca no se ve profesional',
    subtitulo: 'Creamos una identidad que genere confianza y te diferencie.',
    descripcion: 'Logo, paleta de colores, tipografía, manual de marca. Todo lo que necesitas para que tu negocio se vea serio.',
    color: 'from-purple-600 to-purple-900',
    accent: '#a855f7',
    icono: '🎨',
    whatsapp: 'Hola, vi el contenido de branding en Instagram. Quiero saber cómo mejorar la imagen de mi marca.',
  },
  {
    id: 'seo',
    keyword: 'GOOGLE',
    titulo: 'No apareces en Google',
    subtitulo: 'Que cuando busquen lo que vendes, te encuentren a ti.',
    descripcion: 'Optimizamos tu presencia en Google Maps y buscador. SEO local, Google Business Profile, reseñas y contenido.',
    color: 'from-blue-600 to-blue-900',
    accent: '#3b82f6',
    icono: '🔍',
    whatsapp: 'Hola, vi el contenido de SEO local en Instagram. No aparezco en Google y quiero cambiar eso.',
  },
  {
    id: 'whatsapp',
    keyword: 'AUTOMATIZA',
    titulo: 'Pierdes clientes por WhatsApp',
    subtitulo: 'Automatiza respuestas y nunca más pierdas una venta.',
    descripcion: 'Chatbots, respuestas automáticas, catálogo digital, recordatorios. Tu WhatsApp trabaja 24/7.',
    color: 'from-green-600 to-green-900',
    accent: '#22c55e',
    icono: '💬',
    whatsapp: 'Hola, vi el contenido de automatización de WhatsApp en Instagram. Quiero automatizar mi negocio.',
  },
  {
    id: 'redes',
    keyword: 'REDES',
    titulo: 'No tienes presencia en redes',
    subtitulo: 'Creamos y gestionamos tus redes sociales.',
    descripcion: 'Estrategia de contenido, diseño de publicaciones, programación, community management y reportes.',
    color: 'from-pink-600 to-pink-900',
    accent: '#ec4899',
    icono: '📱',
    whatsapp: 'Hola, vi el contenido de marketing digital en Instagram. Quiero saber cómo crear presencia en redes.',
  },
  {
    id: 'ecommerce',
    keyword: 'TIENDA',
    titulo: 'Tu tienda no vende online',
    subtitulo: 'Creamos una tienda que convierta visitas en compras.',
    descripcion: 'Tienda online profesional, pasarela de pago, catálogo, inventario y panel de administración.',
    color: 'from-orange-600 to-orange-900',
    accent: '#f97316',
    icono: '🛒',
    whatsapp: 'Hola, vi el contenido de e-commerce en Instagram. Quiero vender por internet.',
  },
];

const ContactanosPage: React.FC = () => {
  const [selected, setSelected] = useState<string | null>(null);
  const [formData, setFormData] = useState({ nombre: '', telefono: '', email: '', mensaje: '' });
  const [enviado, setEnviado] = useState(false);
  const [enviando, setEnviando] = useState(false);
  const carouselRef = useRef<HTMLDivElement>(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);

  const cta = CTAS.find((c) => c.id === selected);

  const checkScroll = () => {
    const el = carouselRef.current;
    if (!el) return;
    setCanScrollLeft(el.scrollLeft > 10);
    setCanScrollRight(el.scrollLeft < el.scrollWidth - el.clientWidth - 10);
  };

  useEffect(() => {
    checkScroll();
    const el = carouselRef.current;
    el?.addEventListener('scroll', checkScroll);
    return () => el?.removeEventListener('scroll', checkScroll);
  }, []);

  const scroll = (dir: 'left' | 'right') => {
    const el = carouselRef.current;
    if (!el) return;
    el.scrollBy({ left: dir === 'left' ? -320 : 320, behavior: 'smooth' });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!cta || enviando) return;
    setEnviando(true);
    try {
      await addDoc(collection(db, 'contact_leads'), {
        nombre: formData.nombre,
        telefono: formData.telefono,
        email: formData.email,
        mensaje: formData.mensaje || `Interesado en: ${cta.titulo}`,
        servicio: cta.titulo,
        keyword: cta.keyword,
        fuente: 'landing_contactanos',
        timestamp: serverTimestamp(),
        estado: 'nuevo',
      });
      setEnviado(true);
    } catch {
      alert('Error al enviar. Intenta de nuevo.');
    }
    setEnviando(false);
  };

  const openWhatsApp = () => {
    if (!cta) return;
    window.open(`https://wa.me/573216886568?text=${encodeURIComponent(cta.whatsapp)}`, '_blank');
  };

  return (
    <div className="bg-black min-h-screen text-white font-spartan">
      <Seo
        title={META_ESTATICAS['/contactanos'].title}
        description={META_ESTATICAS['/contactanos'].description}
        path="/contactanos"
        keywords="contactar agencia marketing digital Colombia, diagnóstico gratis página web, cotizar servicios digitales"
      />

      {/* Header */}
      <div className="fixed top-0 w-full z-50 bg-black/80 backdrop-blur-md border-b border-white/10 py-4">
        <div className="container mx-auto px-6 flex justify-between items-center">
          <Link to="/" className="flex items-center gap-2 text-gray-400 hover:text-white transition-colors">
            <ArrowLeft size={16} />
            <span className="text-sm font-bold uppercase tracking-wide">Volver</span>
          </Link>
          <Link to="/" className="text-xl font-black tracking-tighter uppercase">
            Plago <span className="text-neon-red">Corp.</span>
          </Link>
        </div>
      </div>

      {/* Hero */}
      <section className="pt-32 pb-12 relative overflow-hidden">
        <div
          className="absolute inset-0 opacity-[0.07] pointer-events-none"
          style={{ backgroundImage: 'radial-gradient(circle at 50% 0%, #ff0033 0%, transparent 55%)' }}
        />
        <div className="container mx-auto px-6 relative z-10 text-center">
          <span className="inline-block text-neon-red font-mono text-xs tracking-[0.3em] border border-neon-red/30 bg-neon-red/5 px-4 py-1.5 rounded-full mb-6">
            DIAGNÓSTICO GRATIS
          </span>
          <h1 className="text-5xl md:text-7xl font-black uppercase leading-none mb-6">
            Te decimos <br />
            <span className="text-neon-red">por qué la tuya no vende.</span>
          </h1>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Elige qué necesitas y te mandamos un diagnóstico en 5 minutos. Sin compromiso.
          </p>
        </div>
      </section>

      {/* Carrusel de CTAs */}
      <section className="py-12">
        <div className="container mx-auto px-6 relative">
          {canScrollLeft && (
            <button
              onClick={() => scroll('left')}
              className="absolute left-0 top-1/2 -translate-y-1/2 z-10 bg-black/80 border border-white/20 rounded-full p-2 hover:border-neon-red/50 transition-colors hidden md:block"
            >
              <ChevronLeft size={20} />
            </button>
          )}
          {canScrollRight && (
            <button
              onClick={() => scroll('right')}
              className="absolute right-0 top-1/2 -translate-y-1/2 z-10 bg-black/80 border border-white/20 rounded-full p-2 hover:border-neon-red/50 transition-colors hidden md:block"
            >
              <ChevronRight size={20} />
            </button>
          )}

          <div
            ref={carouselRef}
            className="flex gap-4 overflow-x-auto scrollbar-hide pb-4 snap-x snap-mandatory"
            style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
          >
            {CTAS.map((c) => (
              <motion.button
                key={c.id}
                onClick={() => setSelected(c.id === selected ? null : c.id)}
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                className={`flex-shrink-0 w-[280px] md:w-[300px] snap-start text-left rounded-2xl p-6 border-2 transition-all duration-300 ${
                  selected === c.id
                    ? 'border-opacity-100 bg-gradient-to-br ' + c.color
                    : 'border-white/10 bg-neutral-900/60 hover:border-white/20'
                }`}
                style={selected === c.id ? { borderColor: c.accent } : {}}
              >
                <span className="text-3xl mb-3 block">{c.icono}</span>
                <h3 className="text-lg font-black uppercase mb-2">{c.titulo}</h3>
                <p className="text-gray-400 text-sm mb-4">{c.subtitulo}</p>
                <div
                  className="inline-block px-4 py-2 rounded-full text-xs font-bold uppercase tracking-widest"
                  style={{ backgroundColor: c.accent + '20', color: c.accent }}
                >
                  Comenta "{c.keyword}"
                </div>
              </motion.button>
            ))}
          </div>
        </div>
      </section>

      {/* Formulario o WhatsApp */}
      <AnimatePresence mode="wait">
        {cta && (
          <motion.section
            key={cta.id}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.4 }}
            className="py-12 border-t border-white/5"
          >
            <div className="container mx-auto px-6 max-w-2xl">
              <div className="bg-neutral-900/60 border border-white/10 rounded-2xl p-8">
                <h2 className="text-2xl font-black uppercase mb-2">{cta.titulo}</h2>
                <p className="text-gray-400 mb-6">{cta.descripcion}</p>

                {!enviado ? (
                  <>
                    {/* Botones de acción */}
                    <div className="flex flex-col sm:flex-row gap-3 mb-6">
                      <button
                        onClick={openWhatsApp}
                        className="flex items-center justify-center gap-2 px-6 py-4 bg-green-600 text-white font-bold uppercase tracking-widest text-sm rounded-full hover:bg-green-500 transition-colors flex-1"
                      >
                        <MessageCircle size={18} />
                        Enviar por WhatsApp
                      </button>
                      <button
                        onClick={() => {
                          const el = document.getElementById('form-contacto');
                          el?.scrollIntoView({ behavior: 'smooth' });
                        }}
                        className="flex items-center justify-center gap-2 px-6 py-4 border border-white/20 text-white font-bold uppercase tracking-widest text-sm rounded-full hover:border-neon-red/50 transition-colors flex-1"
                      >
                        <Send size={18} />
                        Llenar formulario
                      </button>
                    </div>

                    {/* Formulario */}
                    <form id="form-contacto" onSubmit={handleSubmit} className="space-y-4">
                      <div>
                        <label className="text-xs font-bold uppercase tracking-widest text-gray-500 mb-1 block">Nombre</label>
                        <input
                          type="text"
                          required
                          value={formData.nombre}
                          onChange={(e) => setFormData({ ...formData, nombre: e.target.value })}
                          className="w-full bg-black/50 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-gray-600 focus:outline-none focus:border-neon-red/50 transition-colors"
                          placeholder="Tu nombre"
                        />
                      </div>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <label className="text-xs font-bold uppercase tracking-widest text-gray-500 mb-1 block">Teléfono</label>
                          <input
                            type="tel"
                            required
                            value={formData.telefono}
                            onChange={(e) => setFormData({ ...formData, telefono: e.target.value })}
                            className="w-full bg-black/50 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-gray-600 focus:outline-none focus:border-neon-red/50 transition-colors"
                            placeholder="321 688 6568"
                          />
                        </div>
                        <div>
                          <label className="text-xs font-bold uppercase tracking-widest text-gray-500 mb-1 block">Email</label>
                          <input
                            type="email"
                            required
                            value={formData.email}
                            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                            className="w-full bg-black/50 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-gray-600 focus:outline-none focus:border-neon-red/50 transition-colors"
                            placeholder="tu@email.com"
                          />
                        </div>
                      </div>
                      <div>
                        <label className="text-xs font-bold uppercase tracking-widest text-gray-500 mb-1 block">Cuéntanos (opcional)</label>
                        <textarea
                          value={formData.mensaje}
                          onChange={(e) => setFormData({ ...formData, mensaje: e.target.value })}
                          className="w-full bg-black/50 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-gray-600 focus:outline-none focus:border-neon-red/50 transition-colors h-24 resize-none"
                          placeholder="Describre tu situación..."
                        />
                      </div>
                      <button
                        type="submit"
                        disabled={enviando}
                        className="w-full py-4 bg-neon-red text-white font-bold uppercase tracking-widest text-sm rounded-full hover:shadow-neon-strong transition-all disabled:opacity-50"
                      >
                        {enviando ? 'Enviando...' : 'Enviar solicitud'}
                      </button>
                    </form>
                  </>
                ) : (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="text-center py-8"
                  >
                    <CheckCircle size={48} className="text-green-500 mx-auto mb-4" />
                    <h3 className="text-xl font-black uppercase mb-2">Solicitud enviada</h3>
                    <p className="text-gray-400 mb-6">Te contactamos en menos de 24 horas.</p>
                    <button
                      onClick={() => {
                        setEnviado(false);
                        setSelected(null);
                        setFormData({ nombre: '', telefono: '', email: '', mensaje: '' });
                      }}
                      className="text-neon-red text-sm font-bold uppercase tracking-widest hover:underline"
                    >
                      Enviar otra solicitud
                    </button>
                  </motion.div>
                )}
              </div>
            </div>
          </motion.section>
        )}
      </AnimatePresence>

      {/* CTA final */}
      {!selected && (
        <section className="py-16 border-t border-white/5">
          <div className="container mx-auto px-6 text-center max-w-2xl">
            <h2 className="text-2xl md:text-3xl font-black uppercase mb-4">
              ¿No sabes cuál elegir?
            </h2>
            <p className="text-gray-400 mb-8">
              Escríbenos por WhatsApp y te orientamos gratis.
            </p>
            <a
              href="https://wa.me/573216886568?text=Hola%2C%20quiero%20una%20asesor%C3%ADa%20digital%20gratis"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-8 py-4 bg-green-600 text-white font-bold uppercase tracking-widest text-sm rounded-full hover:bg-green-500 transition-colors"
            >
              <MessageCircle size={18} />
              Escribir por WhatsApp
            </a>
          </div>
        </section>
      )}
    </div>
  );
};

export default ContactanosPage;
