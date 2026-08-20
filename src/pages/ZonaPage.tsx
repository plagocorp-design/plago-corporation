import React from 'react';
import { Link, Navigate, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, MapPin, Star, Target } from 'lucide-react';
import { getZona, ZONAS } from '../data/zonas';
import { SERVICIOS } from '../data/servicios';
import Seo from '../seo/Seo';
import { SITE } from '../seo/site';
import { breadcrumbs, faq, graph, organization, service } from '../seo/schema';

// Página de zona: /zonas/:zona — ciudades y localidades de Bogotá.
const ZonaPage: React.FC = () => {
  const { zona } = useParams<{ zona: string }>();
  const z = zona ? getZona(zona) : undefined;

  if (!z) return <Navigate to="/zonas" replace />;

  const path = `/zonas/${z.slug}`;
  const esLocalidad = z.tipo === 'localidad';
  const padre = z.padre ? getZona(z.padre) : undefined;

  const title = `Publicidad digital y marketing en ${z.nombre} | ${SITE.shortName}`;
  const description = `Agencia de marketing digital, desarrollo web y branding en ${z.nombre}${
    esLocalidad ? `, ${z.departamento}` : `, ${z.departamento}`
  }. ${z.intro.slice(0, 90)}`;

  const faqItems = [
    { q: `¿Trabajan con negocios en ${z.nombre}?`, a: `Sí. ${z.intro}` },
    { q: `¿Cuánto cuesta la publicidad digital en ${z.nombre}?`, a: `Nuestros planes para ${z.nombre} arrancan desde ${z.desde}. El valor final depende del alcance, los canales y el presupuesto de pauta. Te damos un número concreto en la primera llamada.` },
    { q: `¿Qué tan competido está el mercado en ${z.nombre}?`, a: z.competencia },
    { q: `¿Atienden presencialmente en ${z.nombre}?`, a: esLocalidad ? `Sí. Operamos desde Bogotá y coordinamos visitas presenciales en ${z.nombre} sin costo adicional.` : `Trabajamos de forma remota con reuniones periódicas por videollamada. Para proyectos que lo requieran coordinamos sesiones presenciales en ${z.nombre}.` },
  ];

  const jsonLd = graph(
    organization(),
    service({ name: 'Marketing digital y desarrollo', description: z.intro, path, cityName: z.nombre }),
    breadcrumbs([
      { name: 'Inicio', path: '/' },
      { name: 'Zonas', path: '/zonas' },
      ...(padre ? [{ name: padre.nombre, path: `/zonas/${padre.slug}` }] : []),
      { name: z.nombre, path },
    ]),
    faq(faqItems)
  );

  const hermanas = ZONAS.filter((x) => x.slug !== z.slug && (esLocalidad ? x.padre === z.padre : x.tipo === 'ciudad')).slice(0, 10);
  const localidades = z.slug === 'bogota' ? ZONAS.filter((x) => x.padre === 'bogota') : [];

  const waLink = `https://wa.me/${SITE.phoneRaw}?text=${encodeURIComponent(
    `Hola Plago Corp, tengo un negocio en ${z.nombre} y quiero información.`
  )}`;

  return (
    <div className="bg-black min-h-screen text-white font-spartan">
      <Seo
        title={title}
        description={description}
        path={path}
        keywords={`publicidad digital ${z.nombre}, agencia de marketing ${z.nombre}, agencia de publicidad ${z.nombre}, diseño web ${z.nombre}, SEO ${z.nombre}`}
        jsonLd={jsonLd}
      />

      <div className="fixed top-0 w-full z-50 bg-black/80 backdrop-blur-md border-b border-white/10 py-4">
        <div className="container mx-auto px-6 flex justify-between items-center">
          <Link to="/zonas" className="flex items-center gap-2 text-gray-400 hover:text-white transition-colors">
            <ArrowLeft size={16} />
            <span className="text-sm font-bold uppercase tracking-wide">Zonas</span>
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
            <li><Link to="/zonas" className="hover:text-neon-red">Zonas</Link></li>
            {padre && (<><li aria-hidden>/</li><li><Link to={`/zonas/${padre.slug}`} className="hover:text-neon-red">{padre.nombre}</Link></li></>)}
            <li aria-hidden>/</li>
            <li className="text-neon-red">{z.nombre}</li>
          </ol>
        </div>
      </nav>

      {/* Hero */}
      <section className="pt-6 pb-16 relative overflow-hidden">
        <div className="absolute inset-0 opacity-[0.07] pointer-events-none" style={{ backgroundImage: 'radial-gradient(circle at 50% 0%, #ff0033 0%, transparent 55%)' }} />
        <div className="container mx-auto px-6 relative z-10 max-w-4xl">
          <span className="inline-flex items-center gap-2 text-neon-red font-mono text-xs tracking-[0.25em] border border-neon-red/30 bg-neon-red/5 px-4 py-1.5 rounded-full mb-6">
            <MapPin size={12} /> {z.departamento.toUpperCase()}
          </span>
          <h1 className="text-4xl md:text-6xl font-black uppercase leading-none mb-6">
            Publicidad digital en <span className="text-neon-red">{z.nombre}</span> que sí se nota
          </h1>
          <p className="text-gray-300 text-lg leading-relaxed mb-4">{z.intro}</p>
          <p className="text-[11px] font-mono text-gray-500">DESDE {z.desde.toUpperCase()}</p>
          <div className="flex flex-wrap gap-4 mt-8">
            <a href={waLink} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 px-8 py-4 bg-neon-red text-white font-bold uppercase tracking-widest text-sm rounded-full hover:shadow-neon-strong transition-all">
              Solicitar asesoría <ArrowRight size={16} />
            </a>
          </div>
        </div>
      </section>

      {/* Cómo competimos aquí */}
      <section className="py-14 border-t border-white/5">
        <div className="container mx-auto px-6 max-w-5xl">
          <h2 className="text-2xl md:text-3xl font-black uppercase mb-4">
            Así competimos en {z.nombre}
          </h2>
          <p className="text-gray-400 leading-relaxed mb-10 max-w-3xl">
            <span className="text-white font-bold">Nivel de competencia: </span>{z.competencia}
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {z.porQueAqui.map((x) => (
              <div key={x.titulo} className="bg-neutral-900/40 border border-white/10 rounded-2xl p-6 hover:border-neon-red/40 transition-colors">
                <Target size={18} className="text-neon-red mb-4" />
                <h3 className="font-bold uppercase tracking-wide mb-2 text-sm">{x.titulo}</h3>
                <p className="text-gray-400 text-sm leading-relaxed">{x.texto}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Sectores y barrios */}
      <section className="py-14 border-t border-white/5">
        <div className="container mx-auto px-6 max-w-5xl grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-neutral-900/40 border border-white/10 rounded-2xl p-7">
            <h2 className="text-lg font-black uppercase mb-4">Sectores que más aprovechan</h2>
            <ul className="space-y-2">
              {z.sectores.map((x) => (
                <li key={x} className="flex items-start gap-2 text-gray-300 text-sm">
                  <Star size={13} className="text-neon-red mt-1 shrink-0" /> {x}
                </li>
              ))}
            </ul>
          </div>
          <div className="bg-neutral-900/40 border border-white/10 rounded-2xl p-7">
            <h2 className="text-lg font-black uppercase mb-4">
              {esLocalidad ? 'Barrios que cubrimos' : 'Zonas que cubrimos'}
            </h2>
            <div className="flex flex-wrap gap-2">
              {z.barrios.map((b) => (
                <span key={b} className="text-[11px] font-bold uppercase tracking-wider px-2.5 py-1 bg-white/5 border border-white/10 rounded-full text-gray-400">
                  {b}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Servicios en esta zona */}
      <section className="py-14 border-t border-white/5">
        <div className="container mx-auto px-6 max-w-5xl">
          <h2 className="text-2xl md:text-3xl font-black uppercase mb-8">Servicios en {z.nombre}</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {SERVICIOS.map((s) => (
              <Link
                key={s.slug}
                to={`/servicios/${s.slug}/${z.padre ?? z.slug}`}
                className="group bg-neutral-900/40 border border-white/10 rounded-xl p-5 hover:border-neon-red/40 transition-colors"
              >
                <h3 className="font-bold uppercase text-sm group-hover:text-neon-red transition-colors">
                  {s.nombre} en {z.nombre}
                </h3>
                <p className="text-gray-500 text-xs mt-2 leading-relaxed">{s.claim}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Localidades (solo Bogotá) */}
      {localidades.length > 0 && (
        <section className="py-14 border-t border-white/5">
          <div className="container mx-auto px-6 max-w-5xl">
            <h2 className="text-2xl md:text-3xl font-black uppercase mb-8">Cobertura por localidad</h2>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
              {localidades.map((l) => (
                <Link key={l.slug} to={`/zonas/${l.slug}`} className="bg-neutral-900/40 border border-white/10 rounded-xl p-4 hover:border-neon-red/40 transition-colors">
                  <span className="font-bold uppercase text-sm">{l.nombre}</span>
                  <p className="text-gray-600 text-[11px] mt-1">Desde {l.desde}</p>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* FAQ */}
      <section className="py-14 border-t border-white/5">
        <div className="container mx-auto px-6 max-w-4xl">
          <h2 className="text-2xl md:text-3xl font-black uppercase mb-8">
            Preguntas frecuentes sobre publicidad digital en {z.nombre}
          </h2>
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

      {/* Otras zonas */}
      <section className="py-14 border-t border-white/5">
        <div className="container mx-auto px-6 max-w-4xl">
          <h2 className="text-lg font-black uppercase mb-4">
            {esLocalidad ? 'Otras localidades de Bogotá' : 'Otras ciudades'}
          </h2>
          <div className="flex flex-wrap gap-2">
            {hermanas.map((x) => (
              <Link key={x.slug} to={`/zonas/${x.slug}`} className="text-xs font-bold uppercase tracking-wider px-3 py-2 bg-white/5 border border-white/10 rounded-full text-gray-400 hover:border-neon-red/50 hover:text-neon-red transition-colors">
                {x.nombre}
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 border-t border-white/5">
        <div className="container mx-auto px-6 max-w-3xl text-center">
          <h2 className="text-2xl md:text-4xl font-black uppercase mb-4">
            ¿Listo para destacar en {z.nombre}?
          </h2>
          <p className="text-gray-400 mb-8">Cuéntanos tu negocio y te decimos qué necesitas realmente.</p>
          <a href={waLink} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 px-8 py-4 bg-neon-red text-white font-bold uppercase tracking-widest text-sm rounded-full hover:shadow-neon-strong transition-all">
            Hablar por WhatsApp <ArrowRight size={16} />
          </a>
        </div>
      </section>
    </div>
  );
};

export default ZonaPage;
