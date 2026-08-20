import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { DoduSolicitud, DoduStatus } from '../../types/dodo';
import { DODU_STATUS_LABELS } from '../../data/dodo';

const DoduAdmin: React.FC = () => {
  const [solicitudes, setSolicitudes] = useState<DoduSolicitud[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedSolicitud, setSelectedSolicitud] = useState<DoduSolicitud | null>(null);
  const [showModal, setShowModal] = useState(false);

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
        archivoNombre: 'tarea_calculo.pdf',
        comentarios: 'Necesito ayuda con integrales',
        estado: 'pendiente_cotizacion',
        createdAt: '2026-08-19',
        updatedAt: '2026-08-19'
      },
      {
        id: '2',
        nombre: 'María González',
        whatsapp: '+57 310 987 6543',
        correo: 'maria@email.com',
        materia: 'Historia de Colombia',
        universidad: 'Universidad de los Andes',
        fechaEntrega: '2026-08-28',
        plan: 'premium',
        archivoNombre: 'ensayo_historia.docx',
        comentarios: 'Ensayo sobre la independencia',
        estado: 'cotizado',
        precioCotizado: 150000,
        createdAt: '2026-08-18',
        updatedAt: '2026-08-19'
      }
    ];
    setSolicitudes(mockData);
    setLoading(false);
  }, []);

  const updateStatus = async (id: string, newStatus: DoduStatus) => {
    // Aquí se implementará la actualización en Firestore
    setSolicitudes(prev => 
      prev.map(s => s.id === id ? { ...s, estado: newStatus, updatedAt: new Date().toISOString() } : s)
    );
  };

  const updatePrice = async (id: string, price: number) => {
    // Aquí se implementará la actualización en Firestore
    setSolicitudes(prev => 
      prev.map(s => s.id === id ? { ...s, precioCotizado: price, estado: 'cotizado' as DoduStatus, updatedAt: new Date().toISOString() } : s)
    );
  };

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

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-orange-600 border-t-transparent rounded-full animate-spin mx-auto mb-4" />
          <p className="text-gray-600">Cargando solicitudes...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="max-w-7xl mx-auto"
        >
          {/* Header */}
          <div className="flex items-center justify-between mb-8">
            <div className="flex items-center gap-4">
              <img 
                src="/images/Dodu logos Con fondo/Imagotipo fondo blanco - dodo y letras naranjas.png" 
                alt="Dodu Logo" 
                className="w-16 h-auto"
              />
              <div>
                <h1 className="text-4xl font-bold text-gray-900 mb-2">
                  Panel Admin - Dodu
                </h1>
                <p className="text-gray-600">
                  Gestiona las solicitudes de tareas
                </p>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <span className="text-sm text-gray-600">
                Total: {solicitudes.length} solicitudes
              </span>
            </div>
          </div>

          {/* Tabla de solicitudes */}
          <div className="bg-white rounded-2xl shadow-xl overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Estudiante
                    </th>
                    <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Tarea
                    </th>
                    <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Plan
                    </th>
                    <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Estado
                    </th>
                    <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Precio
                    </th>
                    <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Fecha entrega
                    </th>
                    <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Acciones
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200">
                  {solicitudes.map((solicitud) => (
                    <tr key={solicitud.id} className="hover:bg-gray-50">
                      <td className="px-6 py-4">
                        <div>
                          <p className="font-medium text-gray-900">{solicitud.nombre}</p>
                          <p className="text-sm text-gray-600">{solicitud.whatsapp}</p>
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <div>
                          <p className="font-medium text-gray-900">{solicitud.materia}</p>
                          <p className="text-sm text-gray-600">{solicitud.universidad}</p>
                          {solicitud.archivoNombre && (
                            <p className="text-xs text-gray-500 mt-1">📎 {solicitud.archivoNombre}</p>
                          )}
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <span className="px-3 py-1 rounded-full text-xs font-medium bg-orange-100 text-orange-800">
                          {solicitud.plan.charAt(0).toUpperCase() + solicitud.plan.slice(1)}
                        </span>
                      </td>
                      <td className="px-6 py-4">
                        <span className={`px-3 py-1 rounded-full text-xs font-medium ${getStatusColor(solicitud.estado)}`}>
                          {DODU_STATUS_LABELS[solicitud.estado]}
                        </span>
                      </td>
                      <td className="px-6 py-4">
                        {solicitud.precioCotizado ? (
                          <span className="font-medium text-gray-900">
                            ${solicitud.precioCotizado.toLocaleString()}
                          </span>
                        ) : (
                          <span className="text-gray-400">-</span>
                        )}
                      </td>
                      <td className="px-6 py-4">
                        <span className="text-sm text-gray-900">
                          {new Date(solicitud.fechaEntrega).toLocaleDateString('es-CO')}
                        </span>
                      </td>
                      <td className="px-6 py-4">
                        <button
                          onClick={() => {
                            setSelectedSolicitud(solicitud);
                            setShowModal(true);
                          }}
                          className="text-orange-600 hover:text-orange-700 font-medium text-sm"
                        >
                          Gestionar
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </motion.div>

        {/* Modal de gestión */}
        {showModal && selectedSolicitud && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="bg-white rounded-2xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto"
            >
              <div className="p-6">
                <div className="flex items-center justify-between mb-6">
                  <h2 className="text-2xl font-bold text-gray-900">
                    Gestionar solicitud
                  </h2>
                  <button
                    onClick={() => setShowModal(false)}
                    className="text-gray-400 hover:text-gray-600"
                  >
                    ✕
                  </button>
                </div>

                {/* Información del estudiante */}
                <div className="bg-gray-50 rounded-lg p-4 mb-6">
                  <h3 className="font-bold text-gray-900 mb-2">Estudiante</h3>
                  <p className="text-gray-700">{selectedSolicitud.nombre}</p>
                  <p className="text-gray-600 text-sm">{selectedSolicitud.whatsapp}</p>
                  {selectedSolicitud.correo && (
                    <p className="text-gray-600 text-sm">{selectedSolicitud.correo}</p>
                  )}
                </div>

                {/* Información de la tarea */}
                <div className="bg-gray-50 rounded-lg p-4 mb-6">
                  <h3 className="font-bold text-gray-900 mb-2">Tarea</h3>
                  <p className="text-gray-700">{selectedSolicitud.materia}</p>
                  <p className="text-gray-600 text-sm">{selectedSolicitud.universidad}</p>
                  <p className="text-gray-600 text-sm">Fecha entrega: {new Date(selectedSolicitud.fechaEntrega).toLocaleDateString('es-CO')}</p>
                  {selectedSolicitud.comentarios && (
                    <p className="text-gray-600 text-sm mt-2">Comentarios: {selectedSolicitud.comentarios}</p>
                  )}
                </div>

                {/* Cotizar precio */}
                {selectedSolicitud.estado === 'pendiente_cotizacion' && (
                  <div className="mb-6">
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Precio a cotizar
                    </label>
                    <div className="flex gap-2">
                      <input
                        type="number"
                        placeholder="Precio en COP"
                        className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500"
                        id="precioInput"
                      />
                      <button
                        onClick={() => {
                          const input = document.getElementById('precioInput') as HTMLInputElement;
                          const price = parseInt(input.value);
                          if (price) {
                            updatePrice(selectedSolicitud.id, price);
                          }
                        }}
                        className="bg-orange-600 hover:bg-orange-700 text-white font-medium py-2 px-4 rounded-lg"
                      >
                        Cotizar
                      </button>
                    </div>
                  </div>
                )}

                {/* Cambiar estado */}
                <div className="mb-6">
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Cambiar estado
                  </label>
                  <select
                    value={selectedSolicitud.estado}
                    onChange={(e) => updateStatus(selectedSolicitud.id, e.target.value as DoduStatus)}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500"
                  >
                    {Object.entries(DODU_STATUS_LABELS).map(([key, label]) => (
                      <option key={key} value={key}>
                        {label}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Subir entregables */}
                {selectedSolicitud.estado === 'pagado' || selectedSolicitud.estado === 'en_proceso' && (
                  <div className="mb-6">
                    <h3 className="font-bold text-gray-900 mb-4">Subir entregables</h3>
                    <div className="space-y-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Trabajo resuelto
                        </label>
                        <input
                          type="file"
                          className="w-full px-4 py-2 border border-gray-300 rounded-lg"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Explicación
                        </label>
                        <input
                          type="file"
                          className="w-full px-4 py-2 border border-gray-300 rounded-lg"
                        />
                      </div>
                      {selectedSolicitud.plan !== 'basico' && (
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">
                            Video explicación
                          </label>
                          <input
                            type="text"
                            placeholder="URL del video (YouTube/Drive)"
                            className="w-full px-4 py-2 border border-gray-300 rounded-lg"
                          />
                        </div>
                      )}
                    </div>
                  </div>
                )}

                <button
                  onClick={() => setShowModal(false)}
                  className="w-full bg-gray-200 hover:bg-gray-300 text-gray-800 font-medium py-3 px-6 rounded-lg transition-colors"
                >
                  Cerrar
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </div>
    </div>
  );
};

export default DoduAdmin;
