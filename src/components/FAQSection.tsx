import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, MessageCircle } from 'lucide-react';

const faqs = [
  {
    q: '¿Cuánto cuesta un proyecto?',
    a: 'Depende del alcance. Un landing page desde $1.500.000 COP. Una app móvil desde $3.000.000 COP. Un e-commerce desde $2.500.000 COP. Te damos una cotización clara en menos de 24 horas sin compromiso.',
  },
  {
    q: '¿En cuánto tiempo lo tengo listo?',
    a: 'Un landing: 5-7 días hábiles. Una web corporativa: 2-3 semanas. Una app: 4-8 semanas dependiendo de la complejidad. Siempre acordamos fechas antes de empezar.',
  },
  {
    q: '¿Y si no me gusta el resultado?',
    a: 'Trabajamos con rondas de ajuste incluidas. Si algo no te convence, lo cambiamos. Además, no entregamos hasta que estés 100% satisfecho. Así de simple.',
  },
  {
    q: '¿Trabajan con clientes de toda Colombia?',
    a: 'Sí. Trabajamos remoto con clientes en Bogotá, Medellín, Cali, Barranquilla, Cartagena y cualquier ciudad del país. Reuniones por videollamada y sesiones presenciales cuando se necesite.',
  },
  {
    q: '¿Qué es Plago Academy?',
    a: 'Es nuestra plataforma educativa gratuita con cursos de 18 horas sobre inteligencia artificial aplicada para emprendedores y oficinistas. Incluye lecciones, quizzes, examen final y certificado.',
  },
  {
    q: '¿Puedo pagar en cuotas?',
    a: 'Sí. Ofrecemos planes de 2, 3 y 6 cuotas. También tenemos descuento por pago de contado del 10%. Te asesoramos para encontrar el plan que mejor se ajuste a tu presupuesto.',
  },
];

const FAQSection: React.FC = () => {
  const [abierto, setAbierto] = useState<number | null>(null);

  return (
    <section className="py-20 relative" id="faq">
      <div className="container mx-auto px-6 max-w-3xl">
        <div className="text-center mb-12">
          <p className="text-neon-red font-mono text-[10px] tracking-[0.2em] mb-2">FAQ</p>
          <h2 className="text-3xl md:text-4xl font-black uppercase">
            Preguntas <span className="text-neon-red">Frecuentes</span>
          </h2>
        </div>

        <div className="space-y-3">
          {faqs.map((faq, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.05 }}
              className="bg-neutral-900/50 border border-white/10 rounded-xl overflow-hidden"
            >
              <button
                onClick={() => setAbierto(abierto === i ? null : i)}
                className="w-full flex items-center justify-between px-6 py-4 text-left"
              >
                <span className="font-bold text-sm pr-4">{faq.q}</span>
                <ChevronDown
                  size={18}
                  className={`text-neon-red flex-shrink-0 transition-transform ${abierto === i ? 'rotate-180' : ''}`}
                />
              </button>
              <AnimatePresence>
                {abierto === i && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.2 }}
                  >
                    <div className="px-6 pb-4 text-sm text-gray-400 leading-relaxed">
                      {faq.a}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>

        <div className="text-center mt-10">
          <a
            href="https://wa.me/573216886568?text=Hola%20Plago%2C%20tengo%20una%20duda"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-green-500/10 border border-green-500/30 text-green-400 px-6 py-3 rounded-full text-sm font-bold hover:bg-green-500/20 transition-colors"
          >
            <MessageCircle size={16} /> ¿Otra pregunta? Escríbenos
          </a>
        </div>
      </div>
    </section>
  );
};

export default FAQSection;
