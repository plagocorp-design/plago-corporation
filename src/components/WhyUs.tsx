import React from 'react';
import { Rocket, Target, Lightbulb } from 'lucide-react';
import ScrollReveal from './ui/ScrollReveal';
import TextReveal from './ui/TextReveal';
import TiltCard from './ui/TiltCard';
import LineReveal from './ui/LineReveal';

const WhyUs: React.FC = () => {
  return (
    <section id="whyus" className="py-24 bg-neon-charcoal relative overflow-hidden">
      <div
        className="absolute inset-0 z-0 opacity-10 pointer-events-none"
        style={{
          backgroundImage:
            'linear-gradient(rgba(255, 255, 255, 0.1) 1px, rgba(255, 255, 255, 0) 1px), linear-gradient(90deg, rgba(255, 255, 255, 0.1) 1px, rgba(255, 255, 255, 0) 1px)',
          backgroundSize: '40px 40px',
        }}
      />

      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-neon-red/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="container mx-auto px-6 relative z-10">
        <div className="text-center mb-16">
          <TextReveal
            text="¿Por qué Elegirnos?"
            as="h2"
            className="text-3xl md:text-5xl font-black uppercase tracking-tight"
          />
        </div>

        <LineReveal className="h-20 mb-12" />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <ScrollReveal animation="fadeUp" delay={0}>
            <TiltCard className="h-full">
              <div className="group bg-neutral-900/50 backdrop-blur-md border border-white/5 p-8 h-full hover:border-neon-red transition-all duration-500 rounded-2xl hover:shadow-[0_0_60px_rgba(255,0,51,0.2)]">
                <div className="w-14 h-14 bg-black border border-white/10 rounded-xl flex items-center justify-center mb-6 group-hover:bg-neon-red group-hover:text-white group-hover:border-neon-red transition-colors duration-300 group-hover:scale-110 group-hover:rotate-6">
                  <Rocket className="text-neon-red group-hover:text-white w-7 h-7 transition-colors" />
                </div>
                <h3 className="text-xl font-bold uppercase mb-4 text-gray-100 group-hover:text-white">
                  Estrategias Personalizadas
                </h3>
                <p className="text-gray-400 text-sm leading-relaxed group-hover:text-gray-300">
                  No usamos moldes. Diseñamos planes de acción a la medida de tus objetivos
                  específicos, analizando tu mercado al milímetro.
                </p>
              </div>
            </TiltCard>
          </ScrollReveal>

          <ScrollReveal animation="fadeUp" delay={0.15}>
            <TiltCard className="h-full" glareColor="rgba(255, 255, 255, 0.1)">
              <div className="group bg-neutral-900/50 backdrop-blur-md border border-white/5 p-8 h-full hover:border-white/40 transition-all duration-500 rounded-2xl hover:shadow-[0_0_60px_rgba(255,255,255,0.08)]">
                <div className="w-14 h-14 bg-black border border-white/10 rounded-xl flex items-center justify-center mb-6 group-hover:bg-white group-hover:text-black transition-colors duration-300 group-hover:scale-110 group-hover:-rotate-6">
                  <Target className="text-white group-hover:text-black w-7 h-7 transition-colors" />
                </div>
                <h3 className="text-xl font-bold uppercase mb-4 text-gray-100 group-hover:text-white">
                  Enfoque en Resultados
                </h3>
                <p className="text-gray-400 text-sm leading-relaxed group-hover:text-gray-300">
                  Los likes no pagan facturas. Nos centramos obsesivamente en la conversión, las
                  ventas y el crecimiento real de tu ROI.
                </p>
              </div>
            </TiltCard>
          </ScrollReveal>

          <ScrollReveal animation="fadeUp" delay={0.3}>
            <TiltCard className="h-full">
              <div className="group bg-neutral-900/50 backdrop-blur-md border border-white/5 p-8 h-full hover:border-neon-red transition-all duration-500 rounded-2xl hover:shadow-[0_0_60px_rgba(255,0,51,0.2)]">
                <div className="w-14 h-14 bg-black border border-white/10 rounded-xl flex items-center justify-center mb-6 group-hover:bg-neon-red group-hover:text-white group-hover:border-neon-red transition-colors duration-300 group-hover:scale-110 group-hover:rotate-6">
                  <Lightbulb className="text-white group-hover:text-white w-7 h-7 transition-colors" />
                </div>
                <h3 className="text-xl font-bold uppercase mb-4 text-gray-100 group-hover:text-white">
                  Creatividad + Tecnología
                </h3>
                <p className="text-gray-400 text-sm leading-relaxed group-hover:text-gray-300">
                  Fusionamos diseño visual de alto impacto con la ingeniería de software más limpia
                  para crear ecosistemas digitales robustos.
                </p>
              </div>
            </TiltCard>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
};

export default WhyUs;
