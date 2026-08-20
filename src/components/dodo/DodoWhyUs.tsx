import React from 'react';
import { motion } from 'framer-motion';

const DoduWhyUs: React.FC = () => {
  const benefits = [
    {
      icon: '🎓',
      title: 'No solo resolvemos, te enseñamos',
      description: 'Nuestra diferencia principal es que te explicamos cómo se hizo el trabajo, no solo te entregamos el resultado.',
      color: 'from-blue-500 to-blue-600'
    },
    {
      icon: '💡',
      title: 'Explicaciones claras',
      description: 'Paso a paso, en lenguaje sencillo, para que realmente entiendas el tema.',
      color: 'from-yellow-500 to-yellow-600'
    },
    {
      icon: '🇨🇴',
      title: 'Enfocado en Colombia',
      description: 'Entendemos las necesidades de los estudiantes universitarios colombianos.',
      color: 'from-green-500 to-green-600'
    },
    {
      icon: '📦',
      title: 'Entrega ordenada',
      description: 'Archivos bien organizados, con explicaciones y material adicional cuando aplica.',
      color: 'from-purple-500 to-purple-600'
    }
  ];

  return (
    <section className="py-24 bg-white relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-0 left-0 w-full h-full">
        <div className="absolute top-20 left-20 w-96 h-96 bg-blue-100 rounded-full opacity-40 blur-3xl" />
        <div className="absolute bottom-20 right-20 w-80 h-80 bg-orange-100 rounded-full opacity-40 blur-3xl" />
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            ¿Por qué elegir Dodu?
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Más que un servicio de tareas, tu aliado para aprender y aprobar tus materias
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {benefits.map((benefit, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: index % 2 === 0 ? -30 : 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="group"
            >
              <div className="relative bg-white rounded-3xl shadow-xl hover:shadow-2xl transition-all duration-500 p-8 border border-gray-100 group-hover:border-orange-200">
                {/* Icon container */}
                <motion.div
                  whileHover={{ scale: 1.1, rotate: 5 }}
                  transition={{ duration: 0.3 }}
                  className={`w-16 h-16 rounded-2xl bg-gradient-to-r ${benefit.color} flex items-center justify-center mb-6 shadow-lg`}
                >
                  <span className="text-3xl">{benefit.icon}</span>
                </motion.div>

                {/* Content */}
                <h3 className="text-2xl font-bold text-gray-900 mb-3">
                  {benefit.title}
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  {benefit.description}
                </p>

                {/* Hover effect */}
                <div className="absolute inset-0 bg-gradient-to-br from-orange-50 to-white opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-3xl -z-10" />
              </div>
            </motion.div>
          ))}
        </div>

        {/* Bottom stats */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="mt-16 grid grid-cols-3 gap-8 max-w-3xl mx-auto"
        >
          <div className="text-center">
            <div className="text-4xl font-bold text-orange-600 mb-2">95%</div>
            <div className="text-gray-600 text-sm">Estudiantes aprueban</div>
          </div>
          <div className="text-center">
            <div className="text-4xl font-bold text-orange-600 mb-2">4.9/5</div>
            <div className="text-gray-600 text-sm">Calificación promedio</div>
          </div>
          <div className="text-center">
            <div className="text-4xl font-bold text-orange-600 mb-2">24/7</div>
            <div className="text-gray-600 text-sm">Soporte disponible</div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default DoduWhyUs;
