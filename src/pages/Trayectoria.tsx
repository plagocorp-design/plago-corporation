import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { milestones } from '../data/milestones';
import Seo from '../seo/Seo';
import { META_ESTATICAS } from '../seo/meta';
import { SITE } from '../seo/site';
import { breadcrumbs, graph, organization } from '../seo/schema';

// Los 32 hitos vivían en la home y ocupaban 18 pantallas de scroll, empujando
// los servicios hasta la pantalla 22. Aquí tienen su propia URL: siguen siendo
// un activo de contenido, pero ya no bloquean la conversión del inicio.
const Trayectoria: React.FC = () => {
  const jsonLd = graph(
    organization(),
    breadcrumbs([
      { name: 'Inicio', path: '/' },
      { name: 'Trayectoria', path: '/trayectoria' },
    ])
  );

  return (
    <div className="bg-black min-h-screen text-white font-spartan">
      <Seo
        title={META_ESTATICAS['/trayectoria'].title}
        description={META_ESTATICAS['/trayectoria'].description}
        path="/trayectoria"
        keywords="Plago Corporation proyectos, casos de éxito agencia Colombia, portafolio Plago, David Jaimes proyectos"
        jsonLd={jsonLd}
      />

      <div className="fixed top-0 w-full z-50 bg-black/80 backdrop-blur-md border-b border-white/10 py-4">
        <div className="container mx-auto px-6 flex justify-between items-center">
          <Link to="/" className="flex items-center gap-2 text-gray-400 hover:text-white transition-colors">
            <ArrowLeft size={16} />
            <span className="text-sm font-bold uppercase tracking-wide">Volver al sitio</span>
          </Link>
          <Link to="/" className="text-xl font-black tracking-tighter uppercase">
            Plago <span className="text-neon-red">Corp.</span>
          </Link>
        </div>
      </div>

      <section className="pt-32 pb-16 relative overflow-hidden">
        <div
          className="absolute inset-0 opacity-[0.07] pointer-events-none"
          style={{ backgroundImage: 'radial-gradient(circle at 50% 0%, #ff0033 0%, transparent 55%)' }}
        />
        <div className="container mx-auto px-6 relative z-10 text-center">
          <span className="inline-block text-neon-red font-mono text-xs tracking-[0.3em] border border-neon-red/30 bg-neon-red/5 px-4 py-1.5 rounded-full mb-6">
            TRAYECTORIA
          </span>
          <h1 className="text-5xl md:text-7xl font-black uppercase leading-none mb-6">
            Nuestro <span className="text-neon-red">recorrido.</span>
          </h1>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            6 años transformando ideas en ecosistemas digitales funcionales. Más de 30 proyectos
            entregados entre productos propios, clientes corporativos y campañas.
          </p>
        </div>
      </section>

      <section className="py-14 border-t border-white/5">
        <div className="container mx-auto px-6 max-w-4xl">
          <div className="relative">
            <div className="absolute left-4 top-0 bottom-0 w-px bg-gradient-to-b from-transparent via-neon-red/40 to-transparent" />

            <div className="space-y-8">
              {milestones.map((m, i) => (
                <motion.article
                  key={m.id}
                  id={m.id}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-60px' }}
                  transition={{ duration: 0.4, delay: (i % 4) * 0.05 }}
                  className="relative pl-12 scroll-mt-24"
                >
                  <span className="absolute left-4 top-6 -translate-x-1/2 w-3 h-3 bg-black border-2 border-neon-red rounded-full shadow-[0_0_8px_#ff0033]" />

                  <div className="bg-neutral-900/50 border border-white/10 rounded-2xl p-6 hover:border-neon-red/40 transition-colors">
                    <div className="flex flex-wrap items-center gap-3 mb-3">
                      <span className="bg-neon-red text-white text-[10px] font-black px-2.5 py-1 rounded-full">
                        {m.year}
                      </span>
                      <span className="text-[11px] font-mono uppercase tracking-widest text-gray-500">
                        {m.subtitle}
                      </span>
                    </div>

                    <h2 className="text-xl font-black uppercase mb-3">{m.title}</h2>
                    <p className="text-gray-400 text-sm leading-relaxed mb-4">{m.desc}</p>

                    <div className="flex flex-wrap gap-2">
                      {m.tags.map((t) => (
                        <span
                          key={t}
                          className="text-[10px] font-bold uppercase tracking-wider px-2 py-1 bg-white/5 border border-white/10 rounded text-gray-500"
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>
                </motion.article>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 border-t border-white/5">
        <div className="container mx-auto px-6 max-w-3xl text-center">
          <h2 className="text-2xl md:text-4xl font-black uppercase mb-4">
            ¿Tu proyecto es el siguiente?
          </h2>
          <p className="text-gray-400 mb-8">
            Cuéntanos qué necesitas y te respondemos con un plan concreto en menos de 24 horas.
          </p>
          <Link
            to="/#contact"
            className="inline-flex items-center gap-2 px-8 py-4 bg-neon-red text-white font-bold uppercase tracking-widest text-sm rounded-full hover:shadow-neon-strong transition-all"
          >
            Iniciar transmisión <ArrowRight size={16} />
          </Link>
        </div>
      </section>
    </div>
  );
};

export default Trayectoria;
