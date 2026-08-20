import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  ExternalLink, ChevronDown, ChevronUp, Star, Zap, Shield, 
  CheckCircle, ArrowRight, X, Award, TrendingUp, Code, Users
} from 'lucide-react';
import Seo from '../seo/Seo';
import { META_ESTATICAS } from '../seo/meta';
import { SITE } from '../seo/site';
import { PROYECTOS_PORTAFOLIO, ProyectoPortafolio } from '../data/portafolio';

const PortafolioPage: React.FC = () => {
  const [selectedProject, setSelectedProject] = useState<ProyectoPortafolio | null>(null);
  const [expandedPlan, setExpandedPlan] = useState<string | null>(null);
  const [filtro, setFiltro] = useState('todos');

  const top3 = PROYECTOS_PORTAFOLIO.filter(p => p.ranking).sort((a, b) => (a.ranking || 0) - (b.ranking || 0));
  const resto = PROYECTOS_PORTAFOLIO.filter(p => !p.ranking);

  const categorias = [...new Set(PROYECTOS_PORTAFOLIO.map(p => p.categoria))];

  const proyectosFiltrados = filtro === 'todos' 
    ? resto 
    : resto.filter(p => p.categoria === filtro);

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('es-CO', { style: 'currency', currency: 'COP', minimumFractionDigits: 0 }).format(price);
  };

  return (
    <div className="bg-black min-h-screen text-white font-spartan">
      <Seo
        title={META_ESTATICAS['/portafolio'].title}
        description={META_ESTATICAS['/portafolio'].description}
        path="/portafolio"
      />

      {/* Hero */}
      <section className="pt-32 pb-16 px-6 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-neon-red/5 to-transparent" />
        <div className="container mx-auto relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center max-w-4xl mx-auto"
          >
            <span className="text-neon-red font-mono text-sm tracking-widest uppercase">Portafolio</span>
            <h1 className="text-4xl md:text-6xl font-bold mt-4 mb-6">
              18 Proyectos de Software{' '}
              <span className="text-neon-red">Listos para Vender</span>
            </h1>
            <p className="text-gray-400 text-lg max-w-2xl mx-auto">
              Soluciones probadas y desplegadas. Compra la licencia o contrata nuestro servicio de implementación personalizada.
            </p>
          </motion.div>
        </div>
      </section>

      {/* PODIO TOP 3 */}
      <section className="py-16 px-6">
        <div className="container mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-2xl font-bold flex items-center justify-center gap-2">
              <Award className="text-yellow-500" size={24} />
              Top 3 Proyectos
            </h2>
            <p className="text-gray-500 mt-2">Los más completos y listos para el mercado</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-6xl mx-auto items-end">
            {/* SEGUNDO LUGAR - P-Urban */}
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="order-1 md:order-1"
            >
              <div 
                onClick={() => setSelectedProject(top3[1])}
                className="bg-neutral-900/80 border border-white/10 rounded-2xl p-6 cursor-pointer hover:border-cyan-500/50 transition-all hover:shadow-[0_0_30px_rgba(6,182,212,0.2)] group"
              >
                <div className="text-center">
                  <div className="w-16 h-16 rounded-full bg-neutral-800 border-2 border-gray-400 flex items-center justify-center mx-auto mb-4">
                    <span className="text-3xl">{top3[1]?.icono}</span>
                  </div>
                  <span className="text-xs font-mono text-gray-500 uppercase tracking-widest">#2</span>
                  <h3 className="text-xl font-bold mt-2">{top3[1]?.nombreCorto}</h3>
                  <p className="text-sm text-gray-400 mt-2">{top3[1]?.descripcionCorta}</p>
                  <div className="flex flex-wrap gap-2 justify-center mt-4">
                    {top3[1]?.tags.slice(0, 3).map(tag => (
                      <span key={tag} className="text-xs px-2 py-1 bg-white/5 rounded-full text-gray-400">{tag}</span>
                    ))}
                  </div>
                  <div className="mt-4 pt-4 border-t border-white/10">
                    <span className="text-neon-red font-bold text-lg">Desde {formatPrice(top3[1]?.planes[0].precio || 0)}</span>
                  </div>
                  <div className="h-20 bg-gradient-to-t from-cyan-900/30 to-transparent rounded-b-xl -mx-6 -mb-6 mt-4 flex items-end justify-center pb-4">
                    <span className="text-xs text-cyan-400 group-hover:text-cyan-300">Ver detalles →</span>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* PRIMER LUGAR - Colibrí */}
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="order-3 md:order-2"
            >
              <div 
                onClick={() => setSelectedProject(top3[0])}
                className="bg-neutral-900/80 border-2 border-yellow-500/50 rounded-2xl p-6 cursor-pointer hover:border-yellow-500 transition-all hover:shadow-[0_0_40px_rgba(234,179,8,0.3)] group relative"
              >
                <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                  <span className="bg-yellow-500 text-black text-xs font-bold px-3 py-1 rounded-full">#1 MÁS VENDIDO</span>
                </div>
                <div className="text-center">
                  <div className="w-20 h-20 rounded-full bg-neutral-800 border-2 border-yellow-500 flex items-center justify-center mx-auto mb-4 shadow-[0_0_20px_rgba(234,179,8,0.3)]">
                    <span className="text-4xl">{top3[0]?.icono}</span>
                  </div>
                  <h3 className="text-2xl font-bold mt-2">{top3[0]?.nombreCorto}</h3>
                  <p className="text-sm text-gray-400 mt-2">{top3[0]?.descripcionCorta}</p>
                  <div className="flex flex-wrap gap-2 justify-center mt-4">
                    {top3[0]?.tags.slice(0, 3).map(tag => (
                      <span key={tag} className="text-xs px-2 py-1 bg-yellow-500/10 border border-yellow-500/30 rounded-full text-yellow-400">{tag}</span>
                    ))}
                  </div>
                  <div className="mt-4 pt-4 border-t border-yellow-500/30">
                    <span className="text-yellow-500 font-bold text-xl">Desde {formatPrice(top3[0]?.planes[0].precio || 0)}</span>
                  </div>
                  <div className="h-24 bg-gradient-to-t from-yellow-900/30 to-transparent rounded-b-xl -mx-6 -mb-6 mt-4 flex items-end justify-center pb-4">
                    <span className="text-xs text-yellow-400 group-hover:text-yellow-300">Ver detalles →</span>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* TERCER LUGAR - P-Foodie */}
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="order-2 md:order-3"
            >
              <div 
                onClick={() => setSelectedProject(top3[2])}
                className="bg-neutral-900/80 border border-white/10 rounded-2xl p-6 cursor-pointer hover:border-orange-500/50 transition-all hover:shadow-[0_0_30px_rgba(249,115,22,0.2)] group"
              >
                <div className="text-center">
                  <div className="w-16 h-16 rounded-full bg-neutral-800 border-2 border-orange-400 flex items-center justify-center mx-auto mb-4">
                    <span className="text-3xl">{top3[2]?.icono}</span>
                  </div>
                  <span className="text-xs font-mono text-gray-500 uppercase tracking-widest">#3</span>
                  <h3 className="text-xl font-bold mt-2">{top3[2]?.nombreCorto}</h3>
                  <p className="text-sm text-gray-400 mt-2">{top3[2]?.descripcionCorta}</p>
                  <div className="flex flex-wrap gap-2 justify-center mt-4">
                    {top3[2]?.tags.slice(0, 3).map(tag => (
                      <span key={tag} className="text-xs px-2 py-1 bg-white/5 rounded-full text-gray-400">{tag}</span>
                    ))}
                  </div>
                  <div className="mt-4 pt-4 border-t border-white/10">
                    <span className="text-neon-red font-bold text-lg">Desde {formatPrice(top3[2]?.planes[0].precio || 0)}</span>
                  </div>
                  <div className="h-20 bg-gradient-to-t from-orange-900/30 to-transparent rounded-b-xl -mx-6 -mb-6 mt-4 flex items-end justify-center pb-4">
                    <span className="text-xs text-orange-400 group-hover:text-orange-300">Ver detalles →</span>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* FILTROS */}
      <section className="py-8 px-6 border-y border-white/5">
        <div className="container mx-auto">
          <div className="flex flex-wrap gap-2 justify-center">
            <button
              onClick={() => setFiltro('todos')}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${filtro === 'todos' ? 'bg-neon-red text-white' : 'bg-white/5 text-gray-400 hover:bg-white/10'}`}
            >
              Todos ({resto.length})
            </button>
            {categorias.map(cat => (
              <button
                key={cat}
                onClick={() => setFiltro(cat)}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${filtro === cat ? 'bg-neon-red text-white' : 'bg-white/5 text-gray-400 hover:bg-white/10'}`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* RESTO DE PROYECTOS */}
      <section className="py-16 px-6">
        <div className="container mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {proyectosFiltrados.map((proyecto, idx) => (
              <motion.div
                key={proyecto.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.05 }}
                onClick={() => setSelectedProject(proyecto)}
                className={`bg-neutral-900/50 border ${proyecto.color} rounded-xl p-5 cursor-pointer transition-all hover:scale-[1.02] group`}
              >
                <div className="flex items-start gap-3 mb-3">
                  <span className="text-2xl">{proyecto.icono}</span>
                  <div>
                    <h3 className="font-bold">{proyecto.nombreCorto}</h3>
                    <span className="text-xs text-gray-500">{proyecto.categoria}</span>
                  </div>
                </div>
                <p className="text-sm text-gray-400 mb-4 line-clamp-2">{proyecto.descripcionCorta}</p>
                <div className="flex flex-wrap gap-1 mb-4">
                  {proyecto.tags.slice(0, 3).map(tag => (
                    <span key={tag} className="text-xs px-2 py-0.5 bg-white/5 rounded text-gray-500">{tag}</span>
                  ))}
                </div>
                <div className="flex items-center justify-between pt-3 border-t border-white/5">
                  <span className="text-neon-red font-bold text-sm">Desde {formatPrice(proyecto.planes[0].precio)}</span>
                  <span className={`text-xs px-2 py-0.5 rounded-full ${proyecto.tipoVenta === 'licencia' ? 'bg-blue-500/10 text-blue-400' : proyecto.tipoVenta === 'servicio' ? 'bg-purple-500/10 text-purple-400' : 'bg-green-500/10 text-green-400'}`}>
                    {proyecto.tipoVenta === 'licencia' ? 'Licencia' : proyecto.tipoVenta === 'servicio' ? 'Servicio' : 'Ambos'}
                  </span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* MODAL DE DETALLE */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4"
            onClick={() => setSelectedProject(null)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-neutral-900 border border-white/10 rounded-2xl max-w-4xl w-full max-h-[85vh] overflow-y-auto"
            >
              {/* Header */}
              <div className="p-6 border-b border-white/10 sticky top-0 bg-neutral-900/95 backdrop-blur-sm z-10">
                <div className="flex items-start justify-between">
                  <div className="flex items-center gap-4">
                    <span className="text-4xl">{selectedProject.icono}</span>
                    <div>
                      <h2 className="text-2xl font-bold">{selectedProject.nombre}</h2>
                      <span className="text-sm text-gray-500">{selectedProject.categoria}</span>
                      {selectedProject.ranking && (
                        <span className="ml-2 text-xs bg-yellow-500/10 text-yellow-500 px-2 py-0.5 rounded-full">
                          #{selectedProject.ranking} Top
                        </span>
                      )}
                    </div>
                  </div>
                  <button onClick={() => setSelectedProject(null)} className="text-gray-500 hover:text-white">
                    <X size={24} />
                  </button>
                </div>
              </div>

              <div className="p-6 space-y-8">
                {/* Descripción */}
                <div>
                  <p className="text-gray-300 leading-relaxed">{selectedProject.descripcion}</p>
                </div>

                {/* Features */}
                <div>
                  <h3 className="font-bold text-lg mb-3 flex items-center gap-2">
                    <Zap size={18} className="text-yellow-500" /> Características Principales
                  </h3>
                  <div className="grid grid-cols-2 gap-2">
                    {selectedProject.features.map((feature, i) => (
                      <div key={i} className="flex items-center gap-2 text-sm text-gray-400">
                        <CheckCircle size={14} className="text-green-500 shrink-0" />
                        {feature}
                      </div>
                    ))}
                  </div>
                </div>

                {/* Tech Stack */}
                <div>
                  <h3 className="font-bold text-lg mb-3 flex items-center gap-2">
                    <Code size={18} className="text-blue-500" /> Tecnologías
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {selectedProject.techStack.map((tech, i) => (
                      <span key={i} className="px-3 py-1 bg-white/5 border border-white/10 rounded-full text-sm text-gray-300">
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Tipo de venta */}
                <div className="bg-black/30 rounded-xl p-4 border border-white/5">
                  <h3 className="font-bold text-lg mb-2 flex items-center gap-2">
                    <TrendingUp size={18} className="text-neon-red" /> Modalidad de Venta
                  </h3>
                  <p className="text-gray-400 text-sm">
                    {selectedProject.tipoVenta === 'licencia' && 'Compra la licencia perpetual y úsalo en tu negocio. Incluye soporte inicial y actualizaciones.'}
                    {selectedProject.tipoVenta === 'servicio' && 'Nuestro equipo implementa y configura el sistema para tu negocio. Incluye deploy, personalización y capacitación.'}
                    {selectedProject.tipoVenta === 'ambos' && 'Elige entre comprar la licencia o contratarnos para implementarlo con personalización completa.'}
                  </p>
                </div>

                {/* Planes */}
                <div>
                  <h3 className="font-bold text-lg mb-4 flex items-center gap-2">
                    <Users size={18} className="text-purple-500" /> Planes Disponibles
                  </h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                    {selectedProject.planes.map((plan, i) => (
                      <motion.div
                        key={i}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: i * 0.1 }}
                        className={`bg-black/40 border rounded-xl p-5 ${i === 1 ? 'border-neon-red/50 shadow-[0_0_20px_rgba(220,38,38,0.1)]' : 'border-white/10'}`}
                      >
                        {i === 1 && (
                          <span className="text-xs bg-neon-red text-white px-2 py-0.5 rounded-full mb-2 inline-block">Recomendado</span>
                        )}
                        <h4 className="font-bold text-lg">{plan.nombre}</h4>
                        <p className="text-sm text-gray-500 mt-1">{plan.descripcion}</p>
                        <div className="mt-4">
                          <span className="text-2xl font-bold text-neon-red">{formatPrice(plan.precio)}</span>
                          <span className="text-sm text-gray-500 ml-1">COP</span>
                          <span className="text-sm text-gray-600 block">~${plan.precioUSD} USD</span>
                        </div>
                        <ul className="mt-4 space-y-2">
                          {plan.incluye.map((item, j) => (
                            <li key={j} className="flex items-start gap-2 text-xs text-gray-400">
                              <CheckCircle size={12} className="text-green-500 shrink-0 mt-0.5" />
                              {item}
                            </li>
                          ))}
                        </ul>
                      </motion.div>
                    ))}
                  </div>
                </div>

                {/* CTA */}
                <div className="flex flex-col sm:flex-row gap-4 pt-4 border-t border-white/10">
                  <a
                    href={`https://wa.me/${SITE.phoneRaw}?text=Hola, me interesa el proyecto ${selectedProject.nombre}. ¿Pueden darme más información?`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 bg-green-600 hover:bg-green-500 text-white font-bold py-3 px-6 rounded-xl text-center transition-colors flex items-center justify-center gap-2"
                  >
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/></svg>
                    WhatsApp
                  </a>
                  {['p-book', 'p-urban', 'p-foodie'].includes(selectedProject.id) && (
                    <a
                      href={`/${selectedProject.id}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 bg-white/5 hover:bg-white/10 text-white font-bold py-3 px-6 rounded-xl text-center transition-colors border border-white/10 flex items-center justify-center gap-2"
                    >
                      <ExternalLink size={18} />
                      Ver página del producto
                    </a>
                  )}
                  <a
                    href={`mailto:david@plagocorp.co?subject=Interés en ${selectedProject.nombre}`}
                    className="flex-1 bg-white/5 hover:bg-white/10 text-white font-bold py-3 px-6 rounded-xl text-center transition-colors border border-white/10"
                  >
                    Correo Electrónico
                  </a>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default PortafolioPage;
