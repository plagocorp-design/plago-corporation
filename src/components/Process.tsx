import React from 'react';
import FadeIn from './ui/FadeIn';

const Process: React.FC = () => {
  const steps = [
    { num: '01', title: 'Análisis', desc: 'Auditoría profunda de tu marca y mercado.' },
    { num: '02', title: 'Estrategia', desc: 'Definición de roadmap y KPIs claros.' },
    { num: '03', title: 'Diseño/Dev', desc: 'Ejecución técnica y creativa de alto nivel.' },
    { num: '04', title: 'Lanzamiento', desc: 'Despliegue e impacto en el mercado.' },
    { num: '05', title: 'Optimización', desc: 'Mejora continua basada en datos.' },
  ];

  return (
    <section id="process" className="py-24 bg-neon-charcoal relative">
      <div className="container mx-auto px-6 relative z-10">
        <FadeIn>
           <h2 className="text-center text-4xl md:text-5xl font-black uppercase mb-20">Nuestro <span className="text-neon-red">Proceso</span></h2>
        </FadeIn>

        <div className="relative max-w-4xl mx-auto">
          {/* Central Line (Desktop) */}
          <div className="absolute left-1/2 transform -translate-x-1/2 h-full w-px bg-gradient-to-b from-transparent via-neon-red/50 to-transparent hidden md:block"></div>
          
          {/* Left Line (Mobile) */}
          <div className="absolute left-8 top-8 bottom-8 w-px bg-gradient-to-b from-neon-red/20 via-neon-red/50 to-transparent md:hidden"></div>

          <div className="space-y-12 relative">
            {steps.map((step, idx) => (
              <FadeIn key={idx} direction={idx % 2 === 0 ? 'left' : 'right'}>
                <div className={`flex flex-col md:flex-row items-center justify-between ${idx % 2 === 0 ? 'md:flex-row-reverse' : ''} group relative pl-20 md:pl-0`}>
                  
                  {/* Content Box */}
                  <div className="w-full md:w-5/12 bg-neutral-900 border border-white/5 p-8 hover:border-neon-red/30 transition-all hover:shadow-[0_0_20px_rgba(255,0,51,0.1)] rounded-2xl relative">
                    <div className="absolute -left-3 top-1/2 -translate-y-1/2 w-6 h-6 bg-neutral-900 border border-neon-red/50 rotate-45 hidden md:block"></div>
                    
                    <div className="text-neon-red font-black text-5xl mb-4 opacity-20 group-hover:opacity-100 transition-opacity absolute top-4 right-4">{step.num}</div>
                    <h3 className="text-2xl font-bold uppercase mb-3 text-white">{step.title}</h3>
                    <p className="text-gray-400 text-sm leading-relaxed">{step.desc}</p>
                  </div>

                  {/* Connector Dot (Desktop Center / Mobile Left) */}
                  <div className="absolute left-[31px] md:left-1/2 md:-translate-x-1/2 top-0 md:top-1/2 md:-translate-y-1/2 w-4 h-4 bg-black border-2 border-neon-red rounded-full shadow-[0_0_15px_#ff0033] z-10 group-hover:scale-150 transition-transform duration-300">
                    <div className="absolute inset-0 bg-neon-red opacity-50 rounded-full animate-ping"></div>
                  </div>

                  {/* Empty Spacer for layout balance */}
                  <div className="w-full md:w-5/12 hidden md:block"></div>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Process;