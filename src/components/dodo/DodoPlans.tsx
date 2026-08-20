import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { DODU_PLANS, DODU_INVITATION_CODES } from '../../data/dodo';
import { DoduPlan } from '../../types/dodo';

const DoduPlans: React.FC = () => {
  const [invitationCode, setInvitationCode] = useState('');
  const [appliedDiscount, setAppliedDiscount] = useState(20); // 20% por defecto (lanzamiento)
  const [codeValid, setCodeValid] = useState<boolean | null>(null);

  const handleApplyCode = () => {
    const upperCode = invitationCode.toUpperCase();
    if (DODU_INVITATION_CODES[upperCode]) {
      setAppliedDiscount(20 + DODU_INVITATION_CODES[upperCode]);
      setCodeValid(true);
    } else {
      setCodeValid(false);
      setAppliedDiscount(20); // Volver al descuento de lanzamiento
    }
  };

  const calculatePrice = (price: number) => {
    return Math.round(price * (1 - appliedDiscount / 100));
  };

  return (
    <section className="py-24 bg-gradient-to-br from-gray-50 via-white to-orange-50 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-0 left-0 w-full h-full">
        <div className="absolute top-40 right-40 w-80 h-80 bg-orange-200 rounded-full opacity-30 blur-3xl" />
        <div className="absolute bottom-40 left-40 w-64 h-64 bg-yellow-200 rounded-full opacity-30 blur-3xl" />
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          {/* Launch badge */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4 }}
            className="inline-block mb-6"
          >
            <div className="bg-gradient-to-r from-red-500 to-orange-500 text-white px-6 py-2 rounded-full font-semibold shadow-lg">
              🚀 PRECIO DE LANZAMIENTO - 20% DE DESCUENTO
            </div>
          </motion.div>

          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Elige tu plan de apoyo
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Tres opciones diseñadas para diferentes necesidades y presupuestos
          </p>
        </motion.div>

        {/* Invitation code input */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="max-w-md mx-auto mb-12"
        >
          <div className="bg-white rounded-2xl shadow-lg p-6 border-2 border-orange-200">
            <label className="block text-sm font-medium text-gray-700 mb-2">
              ¿Tienes un código de invitación?
            </label>
            <div className="flex gap-2">
              <input
                type="text"
                value={invitationCode}
                onChange={(e) => setInvitationCode(e.target.value.toUpperCase())}
                placeholder="Ej: DODU20, AMIGO10"
                className="flex-1 px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-orange-500 focus:border-transparent transition-all"
              />
              <button
                onClick={handleApplyCode}
                className="bg-orange-600 hover:bg-orange-700 text-white font-semibold px-6 py-3 rounded-xl transition-colors"
              >
                Aplicar
              </button>
            </div>
            {codeValid === true && (
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                className="mt-2 text-green-600 text-sm font-medium"
              >
                ✓ Código aplicado: {appliedDiscount}% de descuento total
              </motion.div>
            )}
            {codeValid === false && (
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                className="mt-2 text-red-600 text-sm font-medium"
              >
                ✗ Código inválido. Usa el descuento de lanzamiento (20%)
              </motion.div>
            )}
          </div>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {DODU_PLANS.map((plan, index) => (
            <motion.div
              key={plan.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className={`relative ${
                plan.id === 'estandar'
                  ? 'scale-105 z-10'
                  : ''
              }`}
            >
              {/* Popular badge */}
              {plan.id === 'estandar' && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: 0.3 }}
                  className="absolute -top-4 left-1/2 transform -translate-x-1/2 z-20"
                >
                  <div className="bg-gradient-to-r from-orange-500 to-orange-600 text-white text-sm font-bold px-6 py-2 rounded-full shadow-lg">
                    ⭐ Más popular
                  </div>
                </motion.div>
              )}

              <div className={`relative bg-white rounded-3xl shadow-xl p-8 h-full transition-all duration-500 hover:shadow-2xl ${
                plan.id === 'estandar'
                  ? 'border-4 border-orange-500 shadow-2xl'
                  : 'border-2 border-gray-200 hover:border-orange-300'
              }`}>
                
                {/* Plan header */}
                <div className="text-center mb-8">
                  <motion.div
                    whileHover={{ scale: 1.1, rotate: 5 }}
                    transition={{ duration: 0.3 }}
                    className={`w-20 h-20 mx-auto rounded-2xl flex items-center justify-center mb-4 ${
                      plan.id === 'basico' ? 'bg-blue-100' :
                      plan.id === 'estandar' ? 'bg-orange-100' : 'bg-purple-100'
                    }`}
                  >
                    <span className="text-4xl">
                      {plan.id === 'basico' ? '📝' : plan.id === 'estandar' ? '🎯' : '🚀'}
                    </span>
                  </motion.div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-2">
                    {plan.nombre}
                  </h3>
                  <p className="text-gray-600 text-sm">
                    {plan.descripcion}
                  </p>
                </div>

                {/* Price */}
                <div className="mb-8 text-center">
                  {/* Original price */}
                  <div className="mb-2">
                    <span className="text-lg text-gray-400 line-through">
                      ${plan.precioMinimo.toLocaleString()} - ${plan.precioMaximo.toLocaleString()}
                    </span>
                  </div>
                  {/* Discounted price */}
                  <div className="mb-2">
                    <span className={`text-4xl font-bold ${
                      plan.id === 'estandar' ? 'text-orange-600' : 'text-gray-900'
                    }`}>
                      ${calculatePrice(plan.precioMinimo).toLocaleString()}
                    </span>
                    <span className="text-gray-500">
                      {' '} - ${calculatePrice(plan.precioMaximo).toLocaleString()}
                    </span>
                  </div>
                  {/* Discount badge */}
                  <div className="inline-block bg-red-100 text-red-600 text-xs font-bold px-3 py-1 rounded-full">
                    {appliedDiscount}% OFF
                  </div>
                  <p className="text-xs text-gray-500 mt-2">
                    *Precio según tipo y dificultad del trabajo
                  </p>
                </div>

                {/* Features */}
                <ul className="space-y-4 mb-8">
                  {plan.incluye.map((item, i) => (
                    <motion.li
                      key={i}
                      initial={{ opacity: 0, x: -10 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.3, delay: 0.4 + i * 0.05 }}
                      className="flex items-start gap-3"
                    >
                      <span className={`flex-shrink-0 w-6 h-6 rounded-full flex items-center justify-center ${
                        plan.id === 'estandar' ? 'bg-orange-500' : 'bg-green-500'
                      } text-white text-xs mt-0.5`}>
                        ✓
                      </span>
                      <span className="text-gray-700 text-sm leading-relaxed">{item}</span>
                    </motion.li>
                  ))}
                </ul>

                {/* CTA Button */}
                <button className={`w-full font-bold py-4 px-6 rounded-2xl transition-all duration-300 hover:scale-105 ${
                  plan.id === 'estandar'
                    ? 'bg-gradient-to-r from-orange-500 to-orange-600 text-white shadow-lg hover:shadow-xl'
                    : 'bg-gray-100 text-gray-900 hover:bg-gray-200'
                }`}>
                  {plan.id === 'estandar' ? 'Elegir este plan' : 'Seleccionar'}
                </button>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Bottom note */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="text-center mt-12 max-w-2xl mx-auto"
        >
          <p className="text-gray-600 text-sm">
            💡 <strong>Tip:</strong> El plan Estándar es el más elegido por estudiantes que quieren un balance perfecto entre precio y calidad de explicación.
          </p>
          <p className="text-gray-500 text-xs mt-2">
            * Los precios de lanzamiento son temporales. Aprovecha el descuento mientras dure.
          </p>
        </motion.div>
      </div>
    </section>
  );
};

export default DoduPlans;
