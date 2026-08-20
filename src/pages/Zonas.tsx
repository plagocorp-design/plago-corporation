import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, ArrowRight, MapPin } from 'lucide-react';
import { ZONAS } from '../data/zonas';
import Seo from '../seo/Seo';
import { SITE } from '../seo/site';
import { breadcrumbs, graph, organization } from '../seo/schema';

const Zonas: React.FC = () => {
  const ciudades = ZONAS.filter((z) => z.tipo === 'ciudad');
  const localidades = ZONAS.filter((z) => z.tipo === 'localidad');

  const jsonLd = graph(
    organization(),
    breadcrumbs([
      { name: 'Inicio', path: '/' },
      { name: 'Zonas', path: '/zonas' },
    ]),
    {
      '@type': 'ItemList',
      itemListElement: ZONAS.map((z, i) => ({
        '@type': 'ListItem',
        position: i + 1,
        name: z.nombre,
        url: `${SITE.url}/zonas/${z.slug}`,
      })),
    }
  );

  const Tarjeta: React.FC<{ z: (typeof ZONAS)[number] }> = ({ z }) => (
    <Link
      to={`/zonas/${z.slug}`}
      className="group bg-neutral-900/40 border border-white/10 rounded-2xl p-6 hover:border-neon-red/40 transition-colors block"
    >
      <div className="flex items-center gap-2 mb-3">
        <MapPin size={14} className="text-neon-red" />
        <h3 className="font-black uppercase group-hover:text-neon-red transition-colors">{z.nombre}</h3>
      </div>
      <p className="text-gray-500 text-xs leading-relaxed mb-3">{z.intro.slice(0, 120)}…</p>
      <p className="text-[10px] font-mono text-gray-600">DESDE {z.desde.toUpperCase()}</p>
    </Link>
  );

  return (
    <div className="bg-black min-h-screen text-white font-spartan">
      <Seo
        title={`Cobertura por ciudad y localidad en Colombia | ${SITE.shortName}`}
        description="Publicidad digital, desarrollo web y branding en Bogotá, Medellín, Cali, Barranquilla, Bucaramanga, Manizales, Villavicencio, Tunja, Zipaquirá y las localidades de Bogotá."
        path="/zonas"
        keywords="agencia de publicidad Bogotá, marketing digital Medellín, publicidad digital Cali, agencia Fontibón, marketing Chapinero"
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
        <div className="absolute inset-0 opacity-[0.07] pointer-events-none" style={{ backgroundImage: 'radial-gradient(circle at 50% 0%, #ff0033 0%, transparent 55%)' }} />
        <div className="container mx-auto px-6 relative z-10 text-center">
          <span className="inline-block text-neon-red font-mono text-xs tracking-[0.3em] border border-neon-red/30 bg-neon-red/5 px-4 py-1.5 rounded-full mb-6">
            ZONAS
          </span>
          <h1 className="text-5xl md:text-7xl font-black uppercase leading-none mb-6">
            Dónde <span className="text-neon-red">trabajamos.</span>
          </h1>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Operamos desde Bogotá para todo el país. Cada mercado tiene su dinámica y su nivel de
            competencia: aquí te contamos cómo atacamos el tuyo.
          </p>
        </div>
      </section>

      <section className="py-14 border-t border-white/5">
        <div className="container mx-auto px-6">
          <h2 className="text-2xl font-black uppercase mb-8">Ciudades</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {ciudades.map((z) => <Tarjeta key={z.slug} z={z} />)}
          </div>
        </div>
      </section>

      <section className="py-14 border-t border-white/5">
        <div className="container mx-auto px-6">
          <h2 className="text-2xl font-black uppercase mb-3">Localidades de Bogotá</h2>
          <p className="text-gray-500 text-sm mb-8">
            Bogotá no es un solo mercado. Trabajamos cada localidad con su propia estrategia.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {localidades.map((z) => <Tarjeta key={z.slug} z={z} />)}
          </div>
        </div>
      </section>

      <section className="py-16 border-t border-white/5">
        <div className="container mx-auto px-6 max-w-3xl text-center">
          <h2 className="text-2xl md:text-3xl font-black uppercase mb-4">¿No ves tu ciudad?</h2>
          <p className="text-gray-400 mb-8">Trabajamos en remoto con todo el país. Escríbenos igual.</p>
          <Link to="/#contact" className="inline-flex items-center gap-2 px-8 py-4 bg-neon-red text-white font-bold uppercase tracking-widest text-sm rounded-full hover:shadow-neon-strong transition-all">
            Contactar <ArrowRight size={16} />
          </Link>
        </div>
      </section>
    </div>
  );
};

export default Zonas;
