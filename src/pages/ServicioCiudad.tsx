import React from 'react';
import { Link, Navigate, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, Check, MapPin, Clock, Users } from 'lucide-react';
import { getServicio, SERVICIOS } from '../data/servicios';
import { getCiudad, CIUDADES } from '../data/ciudades';
import Seo from '../seo/Seo';
import { SITE } from '../seo/site';
import { breadcrumbs, faq, graph, organization, service } from '../seo/schema';
import { tituloServicioCiudad, descripcionServicioCiudad } from '../seo/meta';

// Landing programática /servicios/:servicio/:ciudad
// El contenido combina datos propios del servicio + contexto real de la ciudad,
// de modo que ninguna de las páginas sea una copia de otra.
const ServicioCiudad: React.FC = () => {
  const { servicio: sSlug, ciudad: cSlug } = useParams<{ servicio: string; ciudad: string }>();
  const s = sSlug ? getServicio(sSlug) : undefined;
  const c = cSlug ? getCiudad(cSlug) : undefined;

  if (!s || !c) return <Navigate to="/servicios" replace />;

  const path = `/servicios/${s.slug}/${c.slug}`;
  // Título y descripción salen de src/seo/meta.ts, no de s.h1: el h1 está
  // escrito para la página y se pasa del corte de Google en móvil.
  const title = tituloServicioCiudad(s, c);
  const description = descripcionServicioCiudad(s, c);

  const faqItems = [
    ...s.faq,
    {
      q: `¿Trabajan con negocios en ${c.nombre}?`,
      a: `Sí. Atendemos clientes en ${c.nombre} y en todo el país. Trabajamos de forma remota con reuniones periódicas, y cuando el proyecto lo requiere coordinamos sesiones presenciales.`,
    },
  ];

  const jsonLd = graph(
    organization(),
    service({ name: s.nombre, description: s.descripcion, path, cityName: c.nombre }),
    breadcrumbs([
      { name: 'Inicio', path: '/' },
      { name: 'Servicios', path: '/servicios' },
      { name: s.nombre, path: `/servicios/${s.slug}` },
      { name: c.nombre, path },
    ]),
    faq(faqItems)
  );

  const otrasCiudades = CIUDADES.filter((x) => x.slug !== c.slug).slice(0, 8);
  const relacionados = s.relacionados.map(getServicio).filter(Boolean);

  return (
    <div className="bg-black min-h-screen text-white font-spartan">
      <Seo
        title={title}
        description={description}
        path={path}
        keywords={[...s.keywords.map((k) => `${k} ${c.nombre}`), `agencia ${c.nombre}`].join(', ')}
        jsonLd={jsonLd}
      />

      {/* Barra superior */}
      <div className="fixed top-0 w-full z-50 bg-black/80 backdrop-blur-md border-b border-white/10 py-4">
        <div className="container mx-auto px-6 flex justify-between items-center">
          <Link to="/servicios" className="flex items-center gap-2 text-gray-400 hover:text-white transition-colors">
            <ArrowLeft size={16} />
            <span className="text-sm font-bold uppercase tracking-wide">Servicios</span>
          </Link>
          <Link to="/" className="text-xl font-black tracking-tighter uppercase">
            Plago <span className="text-neon-red">Corp.</span>
          </Link>
        </div>
      </div>

      {/* Migas de pan visibles (refuerzan el JSON-LD) */}
      <nav aria-label="Migas de pan" className="pt-24 pb-2">
        <div className="container mx-auto px-6">
          <ol className="flex flex-wrap items-center gap-2 text-[11px] font-mono text-gray-600">
            <li><Link to="/" className="hover:text-neon-red">Inicio</Link></li>
            <li aria-hidden>/</li>
            <li><Link to="/servicios" className="hover:text-neon-red">Servicios</Link></li>
            <li aria-hidden>/</li>
            <li className="text-gray-400">{s.nombre}</li>
            <li aria-hidden>/</li>
            <li className="text-neon-red">{c.nombre}</li>
          </ol>
        </div>
      </nav>

      {/* Hero */}
      <section className="pt-6 pb-16 relative overflow-hidden">
        <div
          className="absolute inset-0 opacity-[0.07] pointer-events-none"
          style={{ backgroundImage: 'radial-gradient(circle at 50% 0%, #ff0033 0%, transparent 55%)' }}
        />
        <div className="container mx-auto px-6 relative z-10 max-w-4xl">
          <span className="inline-flex items-center gap-2 text-neon-red font-mono text-xs tracking-[0.25em] border border-neon-red/30 bg-neon-red/5 px-4 py-1.5 rounded-full mb-6">
            <MapPin size={12} /> {c.nombre.toUpperCase()} · {c.departamento.toUpperCase()}
          </span>

          <h1 className="text-4xl md:text-6xl font-black uppercase leading-none mb-6">
            {s.h1} en <span className="text-neon-red">{c.nombre}</span>
          </h1>

          <p className="text-gray-300 text-xl leading-relaxed mb-4">{s.claim}</p>
          <p className="text-gray-400 leading-relaxed">{s.descripcion}</p>

          <div className="flex flex-wrap gap-4 mt-8">
            <a
              href={`https://wa.me/${SITE.phoneRaw}?text=${encodeURIComponent(
                `Hola Plago Corp, quiero información sobre ${s.nombre.toLowerCase()} en ${c.nombre}.`
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-8 py-4 bg-neon-red text-white font-bold uppercase tracking-widest text-sm rounded-full hover:shadow-neon-strong transition-all"
            >
              Solicitar asesoría <ArrowRight size={16} />
            </a>
            <Link
              to="/#portfolio"
              className="inline-flex items-center gap-2 px-8 py-4 border border-white/20 text-white font-bold uppercase tracking-widest text-sm rounded-full hover:bg-white hover:text-black transition-all"
            >
              Ver proyectos
            </Link>
          </div>
        </div>
      </section>

      {/* Contexto local — contenido único por ciudad */}
      <section className="py-14 border-t border-white/5">
        <div className="container mx-auto px-6 max-w-4xl">
          <h2 className="text-2xl md:text-3xl font-black uppercase mb-5">
            El mercado {c.gentilicio} y tu negocio
          </h2>
          <p className="text-gray-400 leading-relaxed mb-8">{c.contexto}</p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-neutral-900/40 border border-white/10 rounded-2xl p-6">
              <h3 className="text-[11px] font-mono text-neon-red tracking-widest mb-3">SECTORES QUE ATENDEMOS</h3>
              <ul className="space-y-2">
                {c.sectores.map((x) => (
                  <li key={x} className="flex items-start gap-2 text-gray-300 text-sm">
                    <Check size={14} className="text-neon-red mt-0.5 shrink-0" /> {x}
                  </li>
                ))}
              </ul>
            </div>
            <div className="bg-neutral-900/40 border border-white/10 rounded-2xl p-6">
              <h3 className="text-[11px] font-mono text-neon-red tracking-widest mb-3">ZONAS DE COBERTURA</h3>
              <div className="flex flex-wrap gap-2">
                {c.zonas.map((z) => (
                  <span key={z} className="text-[11px] font-bold uppercase tracking-wider px-2.5 py-1 bg-white/5 border border-white/10 rounded-full text-gray-400">
                    {z}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Qué incluye */}
      <section className="py-14 border-t border-white/5">
        <div className="container mx-auto px-6 max-w-4xl">
          <h2 className="text-2xl md:text-3xl font-black uppercase mb-8">Qué incluye el servicio</h2>
          <div className="space-y-4">
            {s.incluye.map((i, idx) => (
              <div key={i.titulo} className="flex gap-5 bg-neutral-900/40 border border-white/10 rounded-2xl p-6 hover:border-neon-red/40 transition-colors">
                <span className="text-neon-red font-mono font-black text-lg shrink-0">
                  {String(idx + 1).padStart(2, '0')}
                </span>
                <div>
                  <h3 className="font-bold uppercase tracking-wide mb-1">{i.titulo}</h3>
                  <p className="text-gray-400 text-sm leading-relaxed">{i.detalle}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-10">
            <div className="bg-neon-red/5 border-l-2 border-neon-red pl-5 py-4">
              <p className="text-[10px] font-mono text-neon-red tracking-widest mb-2 flex items-center gap-1.5"><Clock size={11} /> PLAZO</p>
              <p className="text-gray-300 text-sm">{s.plazo}</p>
            </div>
            <div className="bg-neon-red/5 border-l-2 border-neon-red pl-5 py-4 md:col-span-2">
              <p className="text-[10px] font-mono text-neon-red tracking-widest mb-2 flex items-center gap-1.5"><Users size={11} /> PARA QUIÉN ES</p>
              <p className="text-gray-300 text-sm">{s.paraQuien}</p>
            </div>
          </div>

          <h3 className="text-lg font-black uppercase mt-10 mb-4">Entregables</h3>
          <ul className="grid grid-cols-1 md:grid-cols-2 gap-2">
            {s.entregables.map((e) => (
              <li key={e} className="flex items-start gap-2 text-gray-400 text-sm">
                <Check size={14} className="text-neon-red mt-0.5 shrink-0" /> {e}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* FAQ — alimenta el rich result */}
      <section className="py-14 border-t border-white/5">
        <div className="container mx-auto px-6 max-w-4xl">
          <h2 className="text-2xl md:text-3xl font-black uppercase mb-8">Preguntas frecuentes</h2>
          <div className="space-y-4">
            {faqItems.map((f) => (
              <details key={f.q} className="group bg-neutral-900/40 border border-white/10 rounded-2xl p-6 hover:border-neon-red/40 transition-colors">
                <summary className="font-bold cursor-pointer list-none flex justify-between items-start gap-4">
                  {f.q}
                  <span className="text-neon-red shrink-0 group-open:rotate-45 transition-transform">+</span>
                </summary>
                <p className="text-gray-400 text-sm leading-relaxed mt-4">{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* Enlazado interno — reparte autoridad entre las landings */}
      <section className="py-14 border-t border-white/5">
        <div className="container mx-auto px-6 max-w-4xl space-y-10">
          <div>
            <h2 className="text-lg font-black uppercase mb-4">
              {s.nombre} en otras ciudades
            </h2>
            <div className="flex flex-wrap gap-2">
              {otrasCiudades.map((x) => (
                <Link
                  key={x.slug}
                  to={`/servicios/${s.slug}/${x.slug}`}
                  className="text-xs font-bold uppercase tracking-wider px-3 py-2 bg-white/5 border border-white/10 rounded-full text-gray-400 hover:border-neon-red/50 hover:text-neon-red transition-colors"
                >
                  {x.nombre}
                </Link>
              ))}
            </div>
          </div>

          <div>
            <h2 className="text-lg font-black uppercase mb-4">Otros servicios en {c.nombre}</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {relacionados.map((r) => (
                <Link
                  key={r!.slug}
                  to={`/servicios/${r!.slug}/${c.slug}`}
                  className="group bg-neutral-900/40 border border-white/10 rounded-xl p-5 hover:border-neon-red/40 transition-colors"
                >
                  <h3 className="font-bold uppercase text-sm group-hover:text-neon-red transition-colors">{r!.nombre}</h3>
                  <p className="text-gray-500 text-xs mt-2 leading-relaxed">{r!.claim}</p>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 border-t border-white/5">
        <div className="container mx-auto px-6 max-w-3xl text-center">
          <h2 className="text-2xl md:text-4xl font-black uppercase mb-4">
            ¿Hablamos de tu proyecto en {c.nombre}?
          </h2>
          <p className="text-gray-400 mb-8">
            Cuéntanos qué necesitas y te respondemos con un plan de acción concreto en menos de 24 horas.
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

export default ServicioCiudad;
