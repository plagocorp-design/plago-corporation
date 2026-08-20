import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

const DoduSolicitar: React.FC = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-white to-orange-100 py-12 px-4">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="max-w-4xl mx-auto"
      >
        {/* Header */}
        <div className="text-center mb-8">
          <Link
            to="/dodu"
            className="inline-flex items-center gap-2 text-orange-600 hover:text-orange-700 mb-6 transition-colors"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
            </svg>
            Volver a Dodu
          </Link>

          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.4 }}
            className="inline-block mb-6"
          >
            <div className="bg-gradient-to-r from-red-500 to-orange-500 text-white px-6 py-2 rounded-full font-semibold shadow-lg">
              🚀 PRECIO DE LANZAMIENTO - 20% DE DESCUENTO
            </div>
          </motion.div>

          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Solicitud de Ayuda
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Completa el formulario y te contactaremos con una cotización personalizada
          </p>
        </div>

        {/* Tally.so iframe */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="bg-white rounded-3xl shadow-2xl p-4 md:p-8"
        >
          <div className="w-full overflow-hidden rounded-2xl">
            <iframe
              src="https://tally.so/embed/yP8j74?alignLeft=1&hideTitle=1&transparentBackground=1&dynamicHeight=1"
              width="100%"
              height="1783"
              frameBorder="0"
              marginHeight="0"
              marginWidth="0"
              className="w-full"
              title="Formulario de Solicitud Dodu"
            >
              Cargando…
            </iframe>
          </div>
        </motion.div>

        {/* Info cards */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="grid md:grid-cols-3 gap-6 mt-8"
        >
          <div className="bg-white rounded-2xl p-6 shadow-lg text-center">
            <div className="text-4xl mb-3">⚡</div>
            <h3 className="font-bold text-gray-900 mb-2">Respuesta rápida</h3>
            <p className="text-gray-600 text-sm">Te respondemos en menos de 1 hora</p>
          </div>
          <div className="bg-white rounded-2xl p-6 shadow-lg text-center">
            <div className="text-4xl mb-3">💰</div>
            <h3 className="font-bold text-gray-900 mb-2">Cotización gratuita</h3>
            <p className="text-gray-600 text-sm">Sin compromiso de pago</p>
          </div>
          <div className="bg-white rounded-2xl p-6 shadow-lg text-center">
            <div className="text-4xl mb-3">🎓</div>
            <h3 className="font-bold text-gray-900 mb-2">Expertos universitarios</h3>
            <p className="text-gray-600 text-sm">Personal especializado en tu área</p>
          </div>
        </motion.div>

        {/* Códigos de invitación info */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="bg-gradient-to-r from-orange-100 to-yellow-100 rounded-2xl p-6 mt-8 border-2 border-orange-200"
        >
          <h3 className="font-bold text-gray-900 mb-3">💡 ¿Tienes un código de invitación?</h3>
          <p className="text-gray-700 mb-3">
            Inclúyelo en el formulario para obtener descuentos adicionales al 20% de lanzamiento:
          </p>
          <div className="flex flex-wrap gap-2">
            <span className="bg-white px-3 py-1 rounded-full text-sm font-medium text-orange-600 border border-orange-300">
              DODU20 (40% OFF)
            </span>
            <span className="bg-white px-3 py-1 rounded-full text-sm font-medium text-orange-600 border border-orange-300">
              PREMIUM (45% OFF)
            </span>
            <span className="bg-white px-3 py-1 rounded-full text-sm font-medium text-orange-600 border border-orange-300">
              BIENVENIDO (35% OFF)
            </span>
            <span className="bg-white px-3 py-1 rounded-full text-sm font-medium text-orange-600 border border-orange-300">
              AMIGO10 (30% OFF)
            </span>
            <span className="bg-white px-3 py-1 rounded-full text-sm font-medium text-orange-600 border border-orange-300">
              ESTUDIANTE (25% OFF)
            </span>
          </div>
        </motion.div>
      </motion.div>
    </div>
  );
};

export default DoduSolicitar;
