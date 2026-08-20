import React from 'react';
import { motion } from 'framer-motion';

const Philosophy: React.FC = () => {
  return (
    <section id="philosophy" className="py-32 bg-black flex flex-col items-center justify-center overflow-hidden relative">
      
      {/* Background Marquee Text */}
      <div className="absolute top-1/2 -translate-y-1/2 w-full select-none pointer-events-none overflow-hidden opacity-10">
        <motion.div 
          className="whitespace-nowrap text-[10rem] md:text-[15rem] font-black uppercase text-transparent stroke-text"
          style={{ WebkitTextStroke: '2px #fff' }}
          animate={{ x: [0, -1000] }}
          transition={{ repeat: Infinity, duration: 20, ease: "linear" }}
        >
          Strategy • Design • Technology • Future • Growth • 
        </motion.div>
      </div>

      <div className="container mx-auto px-6 text-center relative z-10">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <h2 className="text-3xl md:text-5xl lg:text-7xl font-black uppercase leading-tight tracking-tight">
            <span className="block text-white mb-2 filter drop-shadow-[0_0_10px_rgba(255,255,255,0.3)]">Si tus esfuerzos</span>
            <span className="block outline-text mb-4 opacity-70">no son suficientes</span>
            <span className="block text-neon-red text-2xl md:text-4xl mb-8 tracking-widest bg-clip-text text-transparent bg-gradient-to-r from-neon-red to-red-500">
              SOMOS EL EQUIPO QUE NECESITAS
            </span>
          </h2>
          
          <div className="w-24 h-1 bg-neon-red mx-auto mb-8 shadow-[0_0_15px_rgba(255,0,51,0.8)]"></div>
          
          <p className="text-gray-300 text-lg md:text-xl max-w-3xl mx-auto font-light leading-relaxed">
            En Plago Corp convertimos ideas en marcas y marcas en <strong className="text-white border-b border-neon-red pb-1">resultados exponenciales</strong>.
          </p>
        </motion.div>
      </div>
    </section>
  );
};

export default Philosophy;