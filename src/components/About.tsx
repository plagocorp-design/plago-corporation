import React from 'react';
import FadeIn from './ui/FadeIn';

const About: React.FC = () => {
  return (
    <section id="about" className="py-24 bg-neon-charcoal relative overflow-hidden">
      {/* Decorative background elements */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-neon-red/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>
      
      <div className="container mx-auto px-6 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          <FadeIn direction="right">
            <h2 className="text-neon-red font-bold text-sm tracking-[0.3em] uppercase mb-6">La Visión</h2>
            <h3 className="text-4xl md:text-5xl font-black mb-10 uppercase leading-none">
              ¿Quiénes <br/> <span className="text-transparent bg-clip-text bg-gradient-to-r from-white to-gray-500">Somos?</span>
            </h3>
            
            <div className="space-y-8 text-gray-300 text-lg leading-relaxed">
              <p>
                <strong className="text-white">Plago Corporation</strong> es una agencia creativa especializada en marketing digital, branding y soluciones tecnológicas.
              </p>
              <p>
                Liderada por <strong className="text-neon-red">David Jaimes</strong>, no solo somos creativos, somos arquitectos de ecosistemas digitales. Ayudamos a marcas y negocios a crecer mediante estrategias innovadoras y desarrollo de software propio.
              </p>
            </div>

            <div className="flex flex-wrap gap-4 mt-12">
              {['Enfoque Joven', 'Resultados Reales', 'Tecnología Punta'].map((tag, i) => (
                <span key={i} className="px-5 py-2.5 bg-white/5 border border-white/10 text-xs uppercase tracking-widest font-bold hover:border-neon-red/50 transition-colors cursor-default rounded-full">
                  {tag}
                </span>
              ))}
            </div>
          </FadeIn>

          <FadeIn direction="left" className="relative mt-10 lg:mt-0">
            <div className="relative w-full aspect-square md:aspect-[4/3] bg-neutral-900 border border-white/10 p-3 rounded-2xl">
              {/* Abstract representation of "Structure" or a glitched image */}
              <div className="w-full h-full bg-neutral-800 relative overflow-hidden group rounded-xl">
                 <img 
                    src="https://picsum.photos/800/600?grayscale" 
                    alt="Plago Team working" 
                    className="w-full h-full object-cover opacity-60 group-hover:opacity-80 transition-opacity duration-500 scale-100 group-hover:scale-105"
                 />
                 <div className="absolute inset-0 bg-gradient-to-tr from-neon-red/20 to-transparent mix-blend-overlay"></div>
                 
                 {/* Cyberpunk overlay UI elements */}
                 <div className="absolute top-4 left-4 w-2 h-2 bg-neon-red rounded-full"></div>
                 <div className="absolute top-4 right-4 w-2 h-2 bg-white rounded-full"></div>
                 <div className="absolute bottom-4 left-4 w-2 h-2 bg-white rounded-full"></div>
                 <div className="absolute bottom-4 right-4 w-2 h-2 bg-neon-red rounded-full"></div>
                 
                 <div className="absolute bottom-8 left-8 text-xs font-mono text-neon-red bg-black/50 px-2 py-1 rounded">
                   SYS.STATUS: ONLINE
                 </div>
              </div>
            </div>
            {/* Floating accent card */}
            <div className="absolute -bottom-6 -left-6 bg-black border border-neon-red p-6 shadow-neon hidden md:block rounded-2xl">
              <p className="text-3xl font-bold text-white">100%</p>
              <p className="text-xs text-gray-400 uppercase tracking-wider">Compromiso Digital</p>
            </div>
          </FadeIn>
        </div>
      </div>
    </section>
  );
};

export default About;