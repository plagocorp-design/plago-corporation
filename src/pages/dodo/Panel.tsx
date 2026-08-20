import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { DoduSolicitud, DoduStatus } from '../../types/dodo';
import { DODU_STATUS_LABELS } from '../../data/dodo';

const DoduPanel: React.FC = () => {
  const navigate = useNavigate();
  const [solicitudes, setSolicitudes] = useState<DoduSolicitud[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Aquí se implementará la carga de datos desde Firestore
    // Por ahora simulamos datos
    const mockData: DoduSolicitud[] = [
      {
        id: '1',
        nombre: 'Juan Pérez',
        whatsapp: '+57 300 123 4567',
        correo: 'juan@email.com',
        materia: 'Cálculo Diferencial',
        universidad: 'Universidad Nacional',
        fechaEntrega: '2026-08-25',
        plan: 'estandar',
        estado: 'en_proceso',
        createdAt: '2026-08-19',
        updatedAt: '2026-08-19'
      }
    ];
    setSolicitudes(mockData);
    setLoading(false);
  }, []);

  const getStatusColor = (status: DoduStatus) => {
    switch (status) {
      case 'pendiente_cotizacion':
        return 'bg-yellow-100 text-yellow-800';
      case 'cotizado':
        return 'bg-blue-100 text-blue-800';
      case 'pagado':
      case 'en_proceso':
        return 'bg-purple-100 text-purple-800';
      case 'listo':
        return 'bg-green-100 text-green-800';
      case 'completado':
        return 'bg-gray-100 text-gray-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const canDownload = (solicitud: DoduSolicitud) => {
    return solicitud.estado === 'listo' || solicitud.estado === 'completado';
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-orange-50 via-white to-orange-100 flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-orange-600 border-t-transparent rounded-full animate-spin mx-auto mb-4" />
          <p className="text-gray-600">Cargando tus solicitudes...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-white to-orange-100 py-12">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="max-w-4xl mx-auto"
        >
          {/* Header */}
          <div className="text-center mb-10">
            <img 
              src="/images/Dodu logos Con fondo/Imagotipo fondo blanco - dodo y letras naranjas.png" 
              alt="Dodu Logo" 
              className="w-20 h-auto mx-auto mb-4"
            />
            <h1 className="text-4xl font-bold text-gray-900 mb-2">
              Mi Panel
            </h1>
            <p className="text-gray-600">
              Revisa el estado de tus solicitudes y descarga tus entregables
            </p>
          </div>

          {/* Solicitudes */}
          {solicitudes.length === 0 ? (
            <div className="bg-white rounded-2xl shadow-xl p-12 text-center">
              <span className="text-6xl mb-4 block">📭</span>
              <h2 className="text-2xl font-bold text-gray-900 mb-2">
                No tienes solicitudes aún
              </h2>
              <p className="text-gray-600 mb-6">
                ¡Empieza subiendo tu primera tarea!
              </p>
              <button
                onClick={() => navigate('/dodu/solicitar')}
                className="bg-orange-600 hover:bg-orange-700 text-white font-bold py-3 px-6 rounded-full transition-all duration-300 hover:scale-105"
              >
                Subir mi primera tarea
              </button>
            </div>
          ) : (
            <div className="space-y-6">
              {solicitudes.map((solicitud) => (
                <motion.div
                  key={solicitud.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="bg-white rounded-2xl shadow-xl p-6"
                >
                  {/* Header de la solicitud */}
                  <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-6">
                    <div>
                      <h3 className="text-xl font-bold text-gray-900">
                        {solicitud.materia}
                      </h3>
                      <p className="text-gray-600 text-sm">
                        {solicitud.universidad && `${solicitud.universidad} · `}
                        {new Date(solicitud.fechaEntrega).toLocaleDateString('es-CO')}
                      </p>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className={`px-4 py-2 rounded-full text-sm font-medium ${getStatusColor(solicitud.estado)}`}>
                        {DODU_STATUS_LABELS[solicitud.estado]}
                      </span>
                      <span className="text-sm text-gray-500">
                        Plan: {solicitud.plan.charAt(0).toUpperCase() + solicitud.plan.slice(1)}
                      </span>
                    </div>
                  </div>

                  {/* Detalles */}
                  <div className="grid md:grid-cols-2 gap-4 mb-6">
                    <div className="bg-gray-50 rounded-lg p-4">
                      <p className="text-sm text-gray-600 mb-1">Fecha de solicitud</p>
                      <p className="font-medium text-gray-900">
                        {new Date(solicitud.createdAt).toLocaleDateString('es-CO')}
                      </p>
                    </div>
                    <div className="bg-gray-50 rounded-lg p-4">
                      <p className="text-sm text-gray-600 mb-1">Precio cotizado</p>
                      <p className="font-medium text-gray-900">
                        {solicitud.precioCotizado 
                          ? `$${solicitud.precioCotizado.toLocaleString()}`
                          : 'Pendiente de cotización'
                        }
                      </p>
                    </div>
                  </div>

                  {/* Archivos entregables */}
                  {canDownload(solicitud) && (
                    <div className="border-t border-gray-200 pt-6">
                      <h4 className="font-bold text-gray-900 mb-4">
                        Archivos disponibles
                      </h4>
                      <div className="grid md:grid-cols-3 gap-4">
                        {solicitud.trabajoUrl && (
                          <a
                            href={solicitud.trabajoUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex items-center gap-3 p-4 bg-orange-50 rounded-lg hover:bg-orange-100 transition-colors"
                          >
                            <span className="text-2xl">📄</span>
                            <div>
                              <p className="font-medium text-gray-900">Trabajo resuelto</p>
                              <p className="text-xs text-gray-600">Descargar</p>
                            </div>
                          </a>
                        )}
                        {solicitud.explicacionUrl && (
                          <a
                            href={solicitud.explicacionUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex items-center gap-3 p-4 bg-orange-50 rounded-lg hover:bg-orange-100 transition-colors"
                          >
                            <span className="text-2xl">📝</span>
                            <div>
                              <p className="font-medium text-gray-900">Explicación</p>
                              <p className="text-xs text-gray-600">Descargar</p>
                            </div>
                          </a>
                        )}
                        {solicitud.videoUrl && (
                          <a
                            href={solicitud.videoUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex items-center gap-3 p-4 bg-orange-50 rounded-lg hover:bg-orange-100 transition-colors"
                          >
                            <span className="text-2xl">🎥</span>
                            <div>
                              <p className="font-medium text-gray-900">Video explicación</p>
                              <p className="text-xs text-gray-600">Ver video</p>
                            </div>
                          </a>
                        )}
                      </div>
                    </div>
                  )}

                  {/* Acciones */}
                  <div className="border-t border-gray-200 pt-4 mt-4">
                    {solicitud.estado === 'pendiente_cotizacion' && (
                      <p className="text-sm text-gray-600">
                        ⏳ Te enviaremos la cotización por WhatsApp pronto
                      </p>
                    )}
                    {solicitud.estado === 'cotizado' && (
                      <button className="bg-green-600 hover:bg-green-700 text-white font-medium py-2 px-4 rounded-full transition-colors">
                        Pagar ahora
                      </button>
                    )}
                  </div>
                </motion.div>
              ))}
            </div>
          )}

          {/* Nueva solicitud */}
          <div className="text-center mt-8">
            <button
              onClick={() => navigate('/dodu/solicitar')}
              className="bg-orange-600 hover:bg-orange-700 text-white font-bold py-3 px-6 rounded-full transition-all duration-300 hover:scale-105"
            >
              + Nueva solicitud
            </button>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default DoduPanel;
