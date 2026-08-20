import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { SERVICIOS } from '../data/servicios';
import { CIUDADES } from '../data/ciudades';
import Seo from '../seo/Seo';
import { META_ESTATICAS } from '../seo/meta';
import { SITE } from '../seo/site';
import { breadcrumbs, graph, organization } from '../seo/schema';

// Hub de servicios: concentra autoridad y enlaza a las 96 landings.
const Servicios: React.FC = () => {
  const jsonLd = graph(
    organization(),
    breadcrumbs([
      { name: 'Inicio', path: '/' },
      { name: 'Servicios', path: '/servicios' },
    ]),
    {
      '@type': 'ItemList',
      itemListElement: SERVICIOS.map((s, i) => ({
        '@type': 'ListItem',
        position: i + 1,
        name: s.nombre,
        url: `${SITE.url}/servicios/${s.slug}/bogota`,
      })),
    }
  );

  return (
    <div className="bg-black min-h-screen text-white font-spartan">
      <Seo
        title={META_ESTATICAS['/servicios'].title}
        description={META_ESTATICAS['/servicios'].description}
        path="/servicios"
        keywords="agencia de marketing digital Colombia, desarrollo web Colombia, agencia de publicidad, branding, software a medida"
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
            SERVICIOS
          </span>
          <h1 className="text-5xl md:text-7xl font-black uppercase leading-none mb-6">
            Todo lo que <br />
            <span className="text-neon-red">necesitas.</span>
          </h1>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Estrategia, diseño y tecnología bajo un mismo equipo. Cobertura en las principales
            ciudades de Colombia.
          </p>
        </div>
      </section>

      <section className="py-14 border-t border-white/5">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {SERVICIOS.map((s) => (
              <div key={s.slug} className="bg-neutral-900/40 border border-white/10 rounded-2xl p-7 hover:border-neon-red/40 transition-colors">
                <h2 className="text-xl font-black uppercase mb-2">
                  <Link to={`/servicios/${s.slug}`} className="hover:text-neon-red transition-colors">
                    {s.nombre}
                  </Link>
                </h2>
                <p className="text-neon-red text-sm mb-3">{s.claim}</p>
                <p className="text-gray-400 text-sm leading-relaxed mb-5">
                  {s.descripcion.slice(0, 180)}…
                </p>
                <Link
                  to={`/servicios/${s.slug}`}
                  className="inline-flex items-center gap-1.5 text-xs font-black uppercase tracking-widest text-neon-red hover:text-white transition-colors mb-5"
                >
                  Ver servicio <ArrowRight size={13} />
                </Link>
                <div className="flex flex-wrap gap-2">
                  {CIUDADES.slice(0, 6).map((c) => (
                    <Link
                      key={c.slug}
                      to={`/servicios/${s.slug}/${c.slug}`}
                      className="text-[11px] font-bold uppercase tracking-wider px-2.5 py-1.5 bg-white/5 border border-white/10 rounded-full text-gray-400 hover:border-neon-red/50 hover:text-neon-red transition-colors"
                    >
                      {c.nombre}
                    </Link>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Índice completo: asegura que el rastreador llegue a las 96 URLs */}
      <section className="py-14 border-t border-white/5">
        <div className="container mx-auto px-6">
          <h2 className="text-lg font-black uppercase mb-6">Cobertura por ciudad</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {CIUDADES.map((c) => (
              <div key={c.slug}>
                <h3 className="text-sm font-black uppercase text-neon-red mb-3">{c.nombre}</h3>
                <ul className="space-y-1.5">
                  {SERVICIOS.map((s) => (
                    <li key={s.slug}>
                      <Link
                        to={`/servicios/${s.slug}/${c.slug}`}
                        className="text-gray-500 hover:text-white text-xs transition-colors"
                      >
                        {s.nombre} en {c.nombre}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 border-t border-white/5">
        <div className="container mx-auto px-6 max-w-3xl text-center">
          <h2 className="text-2xl md:text-3xl font-black uppercase mb-4">¿No sabes por dónde empezar?</h2>
          <p className="text-gray-400 mb-8">Cuéntanos tu situación y te decimos qué necesitas realmente.</p>
          <Link
            to="/#contact"
            className="inline-flex items-center gap-2 px-8 py-4 bg-neon-red text-white font-bold uppercase tracking-widest text-sm rounded-full hover:shadow-neon-strong transition-all"
          >
            Hablar con el equipo <ArrowRight size={16} />
          </Link>
        </div>
      </section>
    </div>
  );
};

export default Servicios;
