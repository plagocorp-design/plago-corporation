import React from 'react';
import Seo from '../seo/Seo';
import { SITE } from '../seo/site';
import About from '../components/About';
import Philosophy from '../components/Philosophy';
import Process from '../components/Process';
import History from '../components/History';
import TechStack from '../components/TechStack';

const SobreNosotros: React.FC = () => {
  return (
    <div className="bg-black min-h-screen text-white font-spartan">
      <Seo
        title={`Sobre Nosotros | ${SITE.shortName}`}
        description="Conoce a Plago Corporation: nuestra historia, filosofía, proceso de trabajo y equipo."
        path="/sobre-nosotros"
      />

      {/* Hero de la página */}
      <div className="bg-neutral-900 border-b border-white/10 py-16">
        <div className="container mx-auto px-6 text-center">
          <p className="text-neon-red font-mono text-[10px] tracking-[0.2em] mb-2">SOBRE NOSOTROS</p>
          <h1 className="text-4xl md:text-5xl font-black uppercase mb-4">
            Conocé a <span className="text-neon-red">Plago Corp</span>
          </h1>
          <p className="text-gray-400 max-w-xl mx-auto">
            Nuestra historia, filosofía y el proceso que nos convierte en la agencia que tu negocio necesita.
          </p>
        </div>
      </div>

      <About />
      <Philosophy />
      <Process />
      <History />
      <TechStack />
    </div>
  );
};

export default SobreNosotros;
