import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';

import { motion } from 'framer-motion';
import { ArrowLeft, ChevronDown, Library, Search } from 'lucide-react';
import { TERMS } from '../data/terms';
import Seo from '../seo/Seo';
import { META_ESTATICAS } from '../seo/meta';

// El volcado de este archivo en las sesiones de Grok venía truncado: se recuperó
// la lista de términos (parcial, ver src/data/terms.ts) pero NO el JSX original.
// Este componente está reescrito siguiendo el lenguaje visual del resto del sitio.

const BancoConocimiento: React.FC = () => {
  const [query, setQuery] = useState('');
  const [cat, setCat] = useState<string>('todas');
  const [abierto, setAbierto] = useState<string | null>(null);

  const categorias = useMemo(
    () => ['todas', ...Array.from(new Set(TERMS.map((t) => t.cat)))],
    []
  );

  const filtrados = useMemo(() => {
    const q = query.trim().toLowerCase();
    return TERMS.filter((t) => {
      const okCat = cat === 'todas' || t.cat === cat;
      const okQ =
        !q ||
        t.name.toLowerCase().includes(q) ||
        t.short.toLowerCase().includes(q) ||
        t.def.toLowerCase().includes(q);
      return okCat && okQ;
    });
  }, [query, cat]);

  return (
    <div className="bg-black min-h-screen text-white font-spartan">
      <Seo
        title={META_ESTATICAS['/academy/banco'].title}
        description={META_ESTATICAS['/academy/banco'].description}
        path="/academy/banco"
      />

      {/* Barra superior */}
      <div className="fixed top-0 w-full z-50 bg-black/80 backdrop-blur-md border-b border-white/10 py-4">
        <div className="container mx-auto px-6 flex justify-between items-center">
          <Link
            to="/academy"
            className="flex items-center gap-2 text-gray-400 hover:text-white transition-colors"
          >
            <ArrowLeft size={16} />
            <span className="text-sm font-bold uppercase tracking-wide">Academy</span>
          </Link>
          <Link to="/" className="text-xl font-black tracking-tighter uppercase">
            Plago <span className="text-neon-red">Corp.</span>
          </Link>
        </div>
      </div>

      {/* Hero */}
      <section className="pt-32 pb-16 relative overflow-hidden">
        <div
          className="absolute inset-0 opacity-[0.07] pointer-events-none"
          style={{ backgroundImage: 'radial-gradient(circle at 50% 0%, #ff0033 0%, transparent 55%)' }}
        />
        <div className="container mx-auto px-6 relative z-10 text-center">
          <span className="inline-flex items-center gap-2 text-neon-red font-mono text-xs tracking-[0.3em] border border-neon-red/30 bg-neon-red/5 px-4 py-1.5 rounded-full mb-6">
            <Library size={12} />
            RECURSOS DEL CURSO
          </span>
          <h1 className="text-5xl md:text-6xl font-black uppercase leading-none mb-6">
            Banco de <br />
            <span className="text-neon-red">conocimiento.</span>
          </h1>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Términos técnicos explicados de forma simple. Referencia rápida para consultar antes y
            durante los cursos.
          </p>
        </div>
      </section>

      {/* Buscador + filtros */}
      <section className="py-10 border-t border-white/5">
        <div className="container mx-auto px-6 max-w-4xl">
          <div className="relative mb-6">
            <Search size={18} className="absolute left-5 top-1/2 -translate-y-1/2 text-gray-500" />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Buscar término…"
              className="w-full bg-neutral-900/40 border border-white/10 rounded-full pl-12 pr-5 py-4 text-sm focus:outline-none focus:border-neon-red transition-colors"
            />
          </div>

          <div className="flex flex-wrap gap-2 justify-center">
            {categorias.map((c) => (
              <button
                key={c}
                onClick={() => setCat(c)}
                className={`px-4 py-2 text-[11px] font-bold uppercase tracking-wider rounded-full border transition-colors ${
                  cat === c
                    ? 'bg-neon-red border-neon-red text-white'
                    : 'bg-white/5 border-white/10 text-gray-400 hover:border-neon-red/50'
                }`}
              >
                {c}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Listado */}
      <section className="py-10 pb-24 border-t border-white/5">
        <div className="container mx-auto px-6 max-w-4xl space-y-3">
          <p className="text-center text-xs font-mono text-gray-600 mb-6">
            {filtrados.length} TÉRMINO{filtrados.length === 1 ? '' : 'S'}
          </p>

          {filtrados.map((t) => {
            const open = abierto === t.name;
            return (
              <motion.div
                key={t.name}
                initial={{ opacity: 0, y: 8 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="bg-neutral-900/40 border border-white/10 rounded-2xl overflow-hidden hover:border-neon-red/40 transition-colors"
              >
                <button
                  onClick={() => setAbierto(open ? null : t.name)}
                  className="w-full flex items-center justify-between gap-4 p-5 text-left"
                >
                  <div>
                    <h2 className="font-black uppercase tracking-wide">{t.name}</h2>
                    <p className="text-gray-500 text-sm mt-1">{t.short}</p>
                  </div>
                  <ChevronDown
                    size={18}
                    className={`shrink-0 text-neon-red transition-transform ${open ? 'rotate-180' : ''}`}
                  />
                </button>

                {open && (
                  <div className="px-5 pb-5 space-y-4 border-t border-white/5 pt-4">
                    <p className="text-gray-300 text-sm leading-relaxed">{t.def}</p>
                    <div className="bg-neon-red/5 border-l-2 border-neon-red pl-4 py-3 rounded-r-lg">
                      <p className="text-[10px] font-mono text-neon-red tracking-widest mb-1">ANALOGÍA</p>
                      <p className="text-gray-400 text-sm leading-relaxed">{t.analogy}</p>
                    </div>
                  </div>
                )}
              </motion.div>
            );
          })}
        </div>
      </section>
    </div>
  );
};

export default BancoConocimiento;
