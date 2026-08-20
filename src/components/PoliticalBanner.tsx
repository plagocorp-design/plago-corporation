import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import FadeIn from './ui/FadeIn';

// Sección "#SINLÍMITES" — copia literal del texto publicado en plago.co.
// Clases del <section> tomadas del DOM: "py-20 border-t border-white/5 relative overflow-hidden"
const PoliticalBanner: React.FC = () => (
  <section className="py-20 border-t border-white/5 relative overflow-hidden">
    <div
      className="absolute inset-0 opacity-[0.06] pointer-events-none"
      style={{
        backgroundImage:
          'radial-gradient(circle at 20% 30%, #ff0033 0%, transparent 45%), radial-gradient(circle at 80% 70%, #ff0033 0%, transparent 45%)',
      }}
    />
    <div className="container mx-auto px-6 relative z-10">
      <FadeIn>
        <div className="max-w-4xl mx-auto text-center space-y-6">
          <span className="inline-block text-neon-red font-mono text-xs tracking-[0.3em] border border-neon-red/30 bg-neon-red/5 px-4 py-1.5 rounded-full">
            #SINLÍMITES
          </span>

          <h2 className="text-3xl md:text-5xl font-black uppercase leading-tight">
            Más que tecnología. <span className="text-neon-red">Transformación real.</span>
          </h2>

          <p className="text-gray-400 text-lg leading-relaxed">
            Plago Corp no solo construye software — también construye comunidad. David Jaimes,
            nuestro CEO, está candidato a Edil de la JAL de Fontibón con el movimiento
            #SinLímites, un plan de gobierno basado en datos reales, juventud enfocada y control
            político férreo.
          </p>

          <p className="text-gray-400 text-lg leading-relaxed">
            Plago Academy nace directamente del Eje 4 de la campaña:{' '}
            <span className="text-white font-bold">Fontibón CreaTIvo</span> — formación práctica
            en IA y programación para los jóvenes de la localidad.
          </p>

          <a
            href="https://soydavidjaimes.vercel.app"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-8 py-4 bg-neon-red text-white font-bold uppercase tracking-widest text-sm rounded-full hover:shadow-neon-strong transition-all duration-300"
          >
            Conoce la campaña
            <ArrowUpRight size={18} />
          </a>
        </div>
      </FadeIn>
    </div>
  </section>
);

export default PoliticalBanner;
