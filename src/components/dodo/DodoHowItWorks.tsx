import React from 'react';
import { motion } from 'framer-motion';

const DoduHowItWorks: React.FC = () => {
  const steps = [
    {
      number: 1,
      title: 'Subes tu tarea',
      description: 'Nos envías el archivo, la materia y la fecha de entrega.',
      icon: '📤',
      color: 'from-blue-500 to-blue-600'
    },
    {
      number: 2,
      title: 'Te enviamos cotización',
      description: 'En poco tiempo te damos un precio claro según la dificultad y el plan que elijas.',
      icon: '💰',
      color: 'from-green-500 to-green-600'
    },
    {
      number: 3,
      title: 'Pagas de forma segura',
      description: 'Puedes pagar con Wompi o Nequi de manera segura y rápida.',
      icon: '🔒',
      color: 'from-purple-500 to-purple-600'
    },
    {
      number: 4,
      title: 'Recibes el trabajo + la explicación',
      description: 'Te entregamos el archivo resuelto y te enseñamos cómo se hizo (escrito o en video).',
      icon: '🎯',
      color: 'from-orange-500 to-orange-600'
    }
  ];

  return (
    <section className="py-24 bg-white relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-0 left-0 w-full h-full">
        <div className="absolute top-20 right-20 w-96 h-96 bg-orange-100 rounded-full opacity-50 blur-3xl" />
        <div className="absolute bottom-20 left-20 w-64 h-64 bg-blue-100 rounded-full opacity-50 blur-3xl" />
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
            ¿Cómo funciona Dodu?
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            4 pasos simples para que entiendas tu tarea y aprendas en el proceso
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {steps.map((step, index) => (
            <motion.div
              key={step.number}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="relative group"
            >
              {/* Connection line */}
              {index < steps.length - 1 && (
                <div className="hidden lg:block absolute top-16 right-0 w-full h-0.5 bg-gradient-to-r from-orange-200 to-transparent" />
              )}
              
              <div className="relative bg-white rounded-3xl shadow-xl hover:shadow-2xl transition-all duration-500 p-8 h-full border border-gray-100 group-hover:border-orange-200">
                {/* Number badge */}
                <div className={`absolute -top-4 left-8 w-12 h-12 bg-gradient-to-r ${step.color} text-white rounded-2xl flex items-center justify-center font-bold text-xl shadow-lg`}>
                  {step.number}
                </div>

                {/* Icon */}
                <motion.div
                  whileHover={{ scale: 1.1, rotate: 5 }}
                  transition={{ duration: 0.3 }}
                  className="text-6xl mb-6 mt-4"
                >
                  {step.icon}
                </motion.div>

                {/* Content */}
                <h3 className="text-xl font-bold text-gray-900 mb-3">
                  {step.title}
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  {step.description}
                </p>

                {/* Hover effect */}
                <div className="absolute inset-0 bg-gradient-to-br from-orange-50 to-white opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-3xl -z-10" />
              </div>
            </motion.div>
          ))}
        </div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="text-center mt-16"
        >
          <div className="inline-block bg-gradient-to-r from-orange-500 to-orange-600 text-white px-8 py-4 rounded-full font-semibold shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105 cursor-pointer">
            ¡Comienza ahora! Es gratis cotizar
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default DoduHowItWorks;
