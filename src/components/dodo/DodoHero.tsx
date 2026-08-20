import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

const DoduHero: React.FC = () => {
  return (
    <section className="min-h-screen bg-gradient-to-br from-orange-500 via-orange-600 to-red-600 flex items-center justify-center relative overflow-hidden">
      {/* Animated background patterns */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-0 left-0 w-full h-full">
          <svg className="w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
            <defs>
              <pattern id="grid" width="10" height="10" patternUnits="userSpaceOnUse">
                <path d="M 10 0 L 0 0 0 10" fill="none" stroke="white" strokeWidth="0.5"/>
              </pattern>
            </defs>
            <rect width="100" height="100" fill="url(#grid)" />
          </svg>
        </div>
      </div>

      {/* Floating shapes */}
      <motion.div 
        animate={{ 
          y: [0, -20, 0],
          rotate: [0, 5, 0]
        }}
        transition={{ 
          duration: 6, 
          repeat: Infinity,
          ease: "easeInOut"
        }}
        className="absolute top-20 right-20 w-32 h-32 bg-white/10 rounded-full blur-xl"
      />
      <motion.div 
        animate={{ 
          y: [0, 20, 0],
          rotate: [0, -5, 0]
        }}
        transition={{ 
          duration: 8, 
          repeat: Infinity,
          ease: "easeInOut"
        }}
        className="absolute bottom-32 left-16 w-48 h-48 bg-yellow-300/20 rounded-full blur-2xl"
      />
      <motion.div 
        animate={{ 
          scale: [1, 1.2, 1],
          opacity: [0.3, 0.5, 0.3]
        }}
        transition={{ 
          duration: 4, 
          repeat: Infinity,
          ease: "easeInOut"
        }}
        className="absolute top-1/2 left-1/4 w-24 h-24 bg-white/10 rounded-full blur-lg"
      />

      {/* Dodo mascot floating */}
      <motion.div
        animate={{
          y: [0, -15, 0],
          rotate: [-5, 5, -5]
        }}
        transition={{
          duration: 4,
          repeat: Infinity,
          ease: "easeInOut"
        }}
        className="absolute right-10 top-1/4 hidden lg:block"
      >
        <div className="relative">
          <div className="w-64 h-64 bg-white/10 rounded-full flex items-center justify-center backdrop-blur-sm border-2 border-white/20">
            <span className="text-9xl">🦤</span>
          </div>
          <motion.div
            animate={{
              scale: [1, 1.1, 1],
              opacity: [0.5, 1, 0.5]
            }}
            transition={{
              duration: 2,
              repeat: Infinity,
              ease: "easeInOut"
            }}
            className="absolute -top-4 -right-4 w-12 h-12 bg-yellow-400 rounded-full flex items-center justify-center shadow-lg"
          >
            <span className="text-xl">✨</span>
          </motion.div>
        </div>
      </motion.div>

      <div className="container mx-auto px-6 py-20 relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          {/* Dodu logo with glow */}
          <motion.div
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.8, type: "spring", delay: 0.1 }}
            className="mb-8"
          >
            <div className="inline-block relative">
              <div className="absolute inset-0 bg-white/30 blur-xl rounded-full"></div>
              <img 
                src="/images/Dodu logos Con fondo/Imagotipo fondo naranja - dodo y letras blancos.png" 
                alt="Dodu Logo" 
                className="w-56 h-auto mx-auto relative z-10"
              />
            </div>
          </motion.div>

          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="inline-block mb-8"
          >
            <div className="bg-white/20 backdrop-blur-md px-6 py-2 rounded-full border border-white/30">
              <span className="text-white font-medium text-sm">
                🎓 Servicio exclusivo para estudiantes universitarios en Colombia
              </span>
            </div>
          </motion.div>

          {/* Launch badge */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.4, delay: 0.35 }}
            className="inline-block mb-8"
          >
            <div className="bg-gradient-to-r from-red-400 to-yellow-400 text-white px-6 py-2 rounded-full font-bold shadow-lg">
              🚀 PRECIO DE LANZAMIENTO - 20% DE DESCUENTO
            </div>
          </motion.div>

          {/* Main title with gradient text */}
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.5 }}
            className="text-5xl md:text-7xl font-bold text-white mb-6 leading-tight"
          >
            No solo te entregamos el trabajo.
            <br />
            <motion.span
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.9 }}
              className="inline-block bg-gradient-to-r from-yellow-200 to-yellow-400 bg-clip-text text-transparent"
            >
              Te enseñamos cómo se hizo.
            </motion.span>
          </motion.h1>

          {/* Subtitle */}
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.7 }}
            className="text-xl md:text-2xl text-white/90 mb-12 max-w-2xl mx-auto leading-relaxed"
          >
            Resolvemos tu tarea universitaria y te explicamos el proceso paso a paso, 
            para que realmente aprendas y no solo copies.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.9 }}
            className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-12"
          >
            <Link
              to="/dodu/solicitar"
              className="group relative bg-white text-orange-600 font-bold py-4 px-10 rounded-full text-lg transition-all duration-300 shadow-2xl hover:shadow-3xl hover:scale-105 overflow-hidden"
            >
              <div className="absolute inset-0 bg-gradient-to-r from-orange-400 to-orange-600 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              <span className="relative z-10 flex items-center gap-2">
                Subir mi tarea
                <motion.span
                  animate={{ x: [0, 5, 0] }}
                  transition={{ duration: 1.5, repeat: Infinity }}
                >
                  →
                </motion.span>
              </span>
            </Link>
            <button className="bg-white/10 backdrop-blur-md text-white font-semibold py-4 px-8 rounded-full text-lg border border-white/30 hover:bg-white/20 transition-all duration-300">
              Ver precios
            </button>
          </motion.div>

          {/* Stats */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 1.1 }}
            className="grid grid-cols-3 gap-8 max-w-2xl mx-auto"
          >
            <div className="text-center">
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ duration: 0.5, delay: 1.3, type: "spring" }}
                className="text-4xl font-bold text-white mb-1"
              >
                500+
              </motion.div>
              <div className="text-white/70 text-sm">Estudiantes ayudados</div>
            </div>
            <div className="text-center">
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ duration: 0.5, delay: 1.4, type: "spring" }}
                className="text-4xl font-bold text-white mb-1"
              >
                98%
              </motion.div>
              <div className="text-white/70 text-sm">Satisfacción</div>
            </div>
            <div className="text-center">
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ duration: 0.5, delay: 1.5, type: "spring" }}
                className="text-4xl font-bold text-white mb-1"
              >
                24h
              </motion.div>
              <div className="text-white/70 text-sm">Entrega promedio</div>
            </div>
          </motion.div>

          {/* Trust badges */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1.7 }}
            className="mt-16 flex flex-wrap justify-center gap-6"
          >
            {[
              { icon: '🎓', text: 'Enfocado en Colombia' },
              { icon: '💡', text: 'Explicaciones claras' },
              { icon: '⚡', text: 'Entrega rápida' },
              { icon: '🔒', text: 'Pago seguro' },
              { icon: '📚', text: 'Material adicional' }
            ].map((badge, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.4, delay: 1.9 + index * 0.1 }}
                className="flex items-center gap-2 bg-white/10 backdrop-blur-md px-4 py-2 rounded-full border border-white/20"
              >
                <span className="text-xl">{badge.icon}</span>
                <span className="text-white text-sm font-medium">{badge.text}</span>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8, delay: 2.2 }}
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
      >
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="text-white/50"
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
          </svg>
        </motion.div>
      </motion.div>
    </section>
  );
};

export default DoduHero;
