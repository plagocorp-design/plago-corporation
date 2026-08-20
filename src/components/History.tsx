import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import FadeIn from './ui/FadeIn';
import { milestones } from '../data/milestones';

// Versión compacta. Los 32 hitos completos viven en /trayectoria: en la home
// ocupaban 18 pantallas y empujaban los servicios hasta la pantalla 22.
const DESTACADOS = [
  'history-quillants',
  'history-nexatecs',
  'history-purban',
  'history-colibri',
  'history-sologorras',
  'history-academy',
];

const History: React.FC = () => {
  const hitos = DESTACADOS.map((id) => milestones.find((m) => m.id === id)).filter(Boolean);

  return (
    <section id="history" className="py-24 bg-black relative overflow-hidden border-t border-white/5">
      <div
        className="absolute inset-0 opacity-10 pointer-events-none"
        style={{
          backgroundImage:
            'linear-gradient(0deg, rgba(255,255,255,0) 24%, rgba(255,0,51,.3) 25%, rgba(255,0,51,.3) 26%, rgba(255,255,255,0) 27%, rgba(255,255,255,0) 74%, rgba(255,0,51,.3) 75%, rgba(255,0,51,.3) 76%, rgba(255,255,255,0) 77%, rgba(255,255,255,0)), linear-gradient(90deg, rgba(255,255,255,0) 24%, rgba(255,0,51,.3) 25%, rgba(255,0,51,.3) 26%, rgba(255,255,255,0) 27%, rgba(255,255,255,0) 74%, rgba(255,0,51,.3) 75%, rgba(255,0,51,.3) 76%, rgba(255,255,255,0) 77%, rgba(255,255,255,0))',
          backgroundSize: '50px 50px',
        }}
      />

      <div className="container mx-auto px-6 relative z-10">
        <div className="text-center mb-14">
          <FadeIn>
            <h2 className="text-neon-red font-bold text-sm tracking-[0.3em] uppercase mb-4">
              Trayectoria
            </h2>
            <h3 className="text-4xl md:text-5xl font-black uppercase text-white mb-5">
              Nuestro <span className="text-gray-500">Recorrido</span>
            </h3>
            <p className="text-gray-400 max-w-2xl mx-auto">
              6 años transformando ideas en ecosistemas digitales funcionales. Más de 30 proyectos
              entregados entre productos propios, clientes corporativos y campañas.
            </p>
          </FadeIn>
        </div>

        {/* Cifras: prueba rápida antes del detalle */}
        <FadeIn>
          <div className="grid grid-cols-3 gap-4 max-w-2xl mx-auto mb-14">
            {[
              { n: '6', l: 'Años' },
              { n: '+30', l: 'Proyectos' },
              { n: '9', l: 'Productos propios' },
            ].map((c) => (
              <div key={c.l} className="text-center">
                <p className="text-4xl md:text-5xl font-black text-neon-red">{c.n}</p>
                <p className="text-[10px] font-mono uppercase tracking-widest text-gray-500 mt-1">
                  {c.l}
                </p>
              </div>
            ))}
          </div>
        </FadeIn>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {hitos.map((m, idx) => (
            <FadeIn key={m!.id} delay={(idx % 3) * 0.08}>
              <Link
                to={`/trayectoria#${m!.id}`}
                className="group block h-full bg-neutral-900/60 backdrop-blur-sm border border-white/10 p-6 rounded-2xl hover:border-neon-red/50 hover:-translate-y-1 transition-all duration-300"
              >
                <span className="inline-block bg-neon-red text-white text-[10px] font-black px-2.5 py-1 rounded-full mb-3">
                  {m!.year}
                </span>
                <h4 className="text-base font-black uppercase mb-2 group-hover:text-neon-red transition-colors">
                  {m!.title}
                </h4>
                <p className="text-gray-500 text-xs leading-relaxed line-clamp-3">{m!.desc}</p>
              </Link>
            </FadeIn>
          ))}
        </div>

        <FadeIn>
          <div className="mt-12 text-center">
            <Link
              to="/trayectoria"
              className="inline-flex items-center gap-2 px-8 py-4 border border-neon-red text-neon-red font-bold uppercase tracking-widest text-sm rounded-full hover:bg-neon-red hover:text-white hover:shadow-neon transition-all duration-300"
            >
              Ver los {milestones.length} proyectos
              <ArrowRight size={16} />
            </Link>
          </div>
        </FadeIn>
      </div>
    </section>
  );
};

export default History;
