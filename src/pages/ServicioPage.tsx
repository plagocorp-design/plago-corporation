import React from 'react';
import { Link, Navigate, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, Check, Clock, Star, Users } from 'lucide-react';
import { getServicio, SERVICIOS } from '../data/servicios';
import { getDetalle } from '../data/servicios-detalle';
import { ZONAS } from '../data/zonas';
import Seo from '../seo/Seo';
import { SITE } from '../seo/site';
import { breadcrumbs, faq, graph, organization, service } from '../seo/schema';
import { tituloServicio, descripcionServicio } from '../seo/meta';
import { WHATSAPP_MENSAJES } from '../data/whatsapp-mensajes';

// Página de servicio: /servicios/:servicio
// Es la que responde "qué carajos vendo". Estructura: hero → diferenciadores →
// metodología → proceso 6 pasos → planes → FAQ → zonas → servicios relacionados.
const ServicioPage: React.FC = () => {
  const { servicio } = useParams<{ servicio: string }>();
  const s = servicio ? getServicio(servicio) : undefined;
  const d = servicio ? getDetalle(servicio) : undefined;

  if (!s || !d) return <Navigate to="/servicios" replace />;

  const path = `/servicios/${s.slug}`;
  const title = tituloServicio(s);
  const description = descripcionServicio(s);

  const jsonLd = graph(
    organization(),
    service({ name: s.nombre, description: s.descripcion, path }),
    breadcrumbs([
      { name: 'Inicio', path: '/' },
      { name: 'Servicios', path: '/servicios' },
      { name: s.nombre, path },
    ]),
    faq(s.faq)
  );

  const relacionados = s.relacionados.map(getServicio).filter(Boolean);
  const zonasDestacadas = ZONAS.filter((z) => z.tipo === 'ciudad').slice(0, 9);

  const waLink = `https://wa.me/${SITE.phoneRaw}?text=${encodeURIComponent(
    WHATSAPP_MENSAJES[s.slug] || `Hola, me interesa ${s.nombre.toLowerCase()} para mi negocio`
  )}`;

  return (
    <div className="bg-black min-h-screen text-white font-spartan">
      <Seo
        title={title}
        description={description}
        path={path}
        keywords={s.keywords.join(', ')}
        jsonLd={jsonLd}
      />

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

      <nav aria-label="Migas de pan" className="pt-24 pb-2">
        <div className="container mx-auto px-6">
          <ol className="flex flex-wrap items-center gap-2 text-[11px] font-mono text-gray-600">
            <li><Link to="/" className="hover:text-neon-red">Inicio</Link></li>
            <li aria-hidden>/</li>
            <li><Link to="/servicios" className="hover:text-neon-red">Servicios</Link></li>
            <li aria-hidden>/</li>
            <li className="text-neon-red">{s.nombre}</li>
          </ol>
        </div>
      </nav>

      {/* Hero */}
      <section className="pt-6 pb-16 relative overflow-hidden">
        <div className="absolute inset-0 opacity-[0.07] pointer-events-none" style={{ backgroundImage: 'radial-gradient(circle at 50% 0%, #ff0033 0%, transparent 55%)' }} />
        <div className="container mx-auto px-6 relative z-10 max-w-4xl">
          <h1 className="text-4xl md:text-6xl font-black uppercase leading-none mb-6">{s.h1}</h1>
          <p className="text-neon-red text-xl mb-5">{s.claim}</p>
          <p className="text-gray-400 leading-relaxed text-lg">{s.descripcion}</p>
          <div className="flex flex-wrap gap-4 mt-8">
            <a href={waLink} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 px-8 py-4 bg-neon-red text-white font-bold uppercase tracking-widest text-sm rounded-full hover:shadow-neon-strong transition-all">
              Solicitar asesoría <ArrowRight size={16} />
            </a>
            <a href="#planes" className="inline-flex items-center gap-2 px-8 py-4 border border-white/20 text-white font-bold uppercase tracking-widest text-sm rounded-full hover:bg-white hover:text-black transition-all">
              Ver planes
            </a>
          </div>
        </div>
      </section>

      {/* Diferenciadores */}
      <section className="py-14 border-t border-white/5">
        <div className="container mx-auto px-6 max-w-5xl">
          <h2 className="text-2xl md:text-3xl font-black uppercase mb-10">
            Por esto somos buena opción para tu {s.nombre.toLowerCase()}
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {d.diferenciadores.map((x) => (
              <div key={x.titulo} className="bg-neutral-900/40 border border-white/10 rounded-2xl p-6 hover:border-neon-red/40 transition-colors">
                <Star size={18} className="text-neon-red mb-4" />
                <h3 className="font-bold uppercase tracking-wide mb-2 text-sm">{x.titulo}</h3>
                <p className="text-gray-400 text-sm leading-relaxed">{x.texto}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Metodología */}
      <section className="py-14 border-t border-white/5">
        <div className="container mx-auto px-6 max-w-5xl">
          <h2 className="text-2xl md:text-3xl font-black uppercase mb-10">Nuestra metodología</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {d.metodologia.map((m) => (
              <div key={m.titulo} className="border-l-2 border-neon-red pl-5">
                <h3 className="font-bold uppercase tracking-wide mb-2 text-sm">{m.titulo}</h3>
                <p className="text-gray-400 text-sm leading-relaxed">{m.texto}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Proceso */}
      <section className="py-14 border-t border-white/5">
        <div className="container mx-auto px-6 max-w-4xl">
          <h2 className="text-2xl md:text-3xl font-black uppercase mb-10">Nuestro proceso en 6 pasos</h2>
          <div className="space-y-4">
            {d.proceso.map((p) => (
              <div key={p.paso} className="flex gap-5 bg-neutral-900/40 border border-white/10 rounded-2xl p-6 hover:border-neon-red/40 transition-colors">
                <span className="text-neon-red font-mono font-black text-lg shrink-0">{p.paso}</span>
                <div>
                  <h3 className="font-bold uppercase tracking-wide mb-1">{p.titulo}</h3>
                  <p className="text-gray-400 text-sm leading-relaxed">{p.texto}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-10">
            <div className="bg-neon-red/5 border-l-2 border-neon-red pl-5 py-4">
              <p className="text-[10px] font-mono text-neon-red tracking-widest mb-2 flex items-center gap-1.5"><Clock size={11} /> PLAZO</p>
              <p className="text-gray-300 text-sm">{s.plazo}</p>
            </div>
            <div className="bg-neon-red/5 border-l-2 border-neon-red pl-5 py-4">
              <p className="text-[10px] font-mono text-neon-red tracking-widest mb-2 flex items-center gap-1.5"><Users size={11} /> PARA QUIÉN ES</p>
              <p className="text-gray-300 text-sm">{s.paraQuien}</p>
            </div>
          </div>
        </div>
      </section>

      {/* Planes */}
      <section id="planes" className="py-14 border-t border-white/5 scroll-mt-24">
        <div className="container mx-auto px-6 max-w-5xl">
          <h2 className="text-2xl md:text-3xl font-black uppercase mb-3">Planes</h2>
          <p className="text-gray-500 text-sm mb-10">
            {d.mostrarPrecios
              ? 'Los valores son de referencia y se ajustan al alcance real de cada proyecto.'
              : 'Este servicio se cotiza a medida según alcance, roles e integraciones.'}
          </p>

          {d.mostrarPrecios && d.planes.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {d.planes.map((p) => (
                <div
                  key={p.nombre}
                  className={`rounded-2xl p-7 flex flex-col ${
                    p.destacado
                      ? 'bg-neon-red/10 border-2 border-neon-red shadow-neon'
                      : 'bg-neutral-900/40 border border-white/10'
                  }`}
                >
                  {p.destacado && (
                    <span className="self-start text-[9px] font-black uppercase tracking-widest bg-neon-red text-white px-2.5 py-1 rounded-full mb-4">
                      Más solicitado
                    </span>
                  )}
                  <h3 className="font-black uppercase text-lg mb-1">{p.nombre}</h3>
                  <p className="text-3xl font-black text-neon-red">{p.precio}</p>
                  <p className="text-[11px] font-mono text-gray-500 mb-4">{p.periodo}</p>
                  <p className="text-gray-400 text-sm mb-5">{p.para}</p>
                  <ul className="space-y-2 flex-1">
                    {p.incluye.map((i) => (
                      <li key={i} className="flex items-start gap-2 text-gray-300 text-sm">
                        <Check size={14} className="text-neon-red mt-0.5 shrink-0" /> {i}
                      </li>
                    ))}
                  </ul>
                  <a
                    href={`https://wa.me/${SITE.phoneRaw}?text=${encodeURIComponent(
                      (WHATSAPP_MENSAJES[s.slug] || `Hola, me interesa ${s.nombre.toLowerCase()} para mi negocio`) + ` — Plan ${p.nombre}`
                    )}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`mt-6 py-3 rounded-full text-center font-bold uppercase text-xs tracking-widest transition-all ${
                      p.destacado ? 'bg-neon-red text-white hover:shadow-neon-strong' : 'border border-white/20 hover:bg-white hover:text-black'
                    }`}
                  >
                    Lo quiero
                  </a>
                </div>
              ))}
            </div>
          ) : (
            <div className="bg-neutral-900/40 border border-white/10 rounded-2xl p-8 text-center">
              <p className="text-gray-300 mb-6">
                Cada proyecto de {s.nombre.toLowerCase()} tiene alcance distinto. Cuéntanos qué necesitas
                y te enviamos una propuesta con alcance, tiempos y valor cerrado.
              </p>
              <a href={waLink} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 px-8 py-4 bg-neon-red text-white font-bold uppercase tracking-widest text-sm rounded-full hover:shadow-neon-strong transition-all">
                Pedir cotización <ArrowRight size={16} />
              </a>
            </div>
          )}
        </div>
      </section>

      {/* Entregables */}
      <section className="py-14 border-t border-white/5">
        <div className="container mx-auto px-6 max-w-4xl">
          <h2 className="text-xl font-black uppercase mb-6">Qué recibes</h2>
          <ul className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {s.entregables.map((e) => (
              <li key={e} className="flex items-start gap-2 text-gray-400 text-sm">
                <Check size={15} className="text-neon-red mt-0.5 shrink-0" /> {e}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-14 border-t border-white/5">
        <div className="container mx-auto px-6 max-w-4xl">
          <h2 className="text-2xl md:text-3xl font-black uppercase mb-8">Preguntas frecuentes</h2>
          <div className="space-y-4">
            {s.faq.map((f) => (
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

      {/* Cobertura */}
      <section className="py-14 border-t border-white/5">
        <div className="container mx-auto px-6 max-w-4xl space-y-10">
          <div>
            <h2 className="text-lg font-black uppercase mb-4">{s.nombre} por ciudad</h2>
            <div className="flex flex-wrap gap-2">
              {zonasDestacadas.map((z) => (
                <Link
                  key={z.slug}
                  to={`/servicios/${s.slug}/${z.slug}`}
                  className="text-xs font-bold uppercase tracking-wider px-3 py-2 bg-white/5 border border-white/10 rounded-full text-gray-400 hover:border-neon-red/50 hover:text-neon-red transition-colors"
                >
                  {z.nombre}
                </Link>
              ))}
            </div>
          </div>

          <div>
            <h2 className="text-lg font-black uppercase mb-4">Servicios relacionados</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {relacionados.map((r) => (
                <Link key={r!.slug} to={`/servicios/${r!.slug}`} className="group bg-neutral-900/40 border border-white/10 rounded-xl p-5 hover:border-neon-red/40 transition-colors">
                  <h3 className="font-bold uppercase text-sm group-hover:text-neon-red transition-colors">{r!.nombre}</h3>
                  <p className="text-gray-500 text-xs mt-2 leading-relaxed">{r!.claim}</p>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 border-t border-white/5">
        <div className="container mx-auto px-6 max-w-3xl text-center">
          <h2 className="text-2xl md:text-4xl font-black uppercase mb-4">¿Empezamos?</h2>
          <p className="text-gray-400 mb-8">Respondemos con un plan de acción concreto en menos de 24 horas.</p>
          <a href={waLink} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 px-8 py-4 bg-neon-red text-white font-bold uppercase tracking-widest text-sm rounded-full hover:shadow-neon-strong transition-all">
            Hablar por WhatsApp <ArrowRight size={16} />
          </a>
        </div>
      </section>
    </div>
  );
};

export default ServicioPage;
