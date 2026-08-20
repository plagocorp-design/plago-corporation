import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  FileText, Calendar, CheckCircle, Clock, CreditCard,
  Download, LogOut, ArrowRight, AlertCircle, Image, Link as LinkIcon
} from 'lucide-react';
import Seo from '../seo/Seo';
import { SITE } from '../seo/site';
import { useAuth } from '../context/AuthContext';
import { Contrato, ESTADOS_CONTRATO, ESTADOS_TAREA } from '../types/admin';
import { generarPDFContrato } from '../lib/generarPDF';
import { buscarContratoPorEmail } from '../lib/contratos';

const PortalPage: React.FC = () => {
  const { user, logout } = useAuth();
  const [contrato, setContrato] = useState<Contrato | null>(null);

  useEffect(() => {
    if (!user) return;
    const buscarContrato = async () => {
      try {
        const encontrado = await buscarContratoPorEmail(user.email || '');
        setContrato(encontrado);
      } catch (e) {
        console.error('Error buscando contrato:', e);
      }
    };
    buscarContrato();
  }, [user]);

  if (!contrato) return (
    <div className="bg-black min-h-screen text-white font-spartan flex items-center justify-center">
      <div className="text-center">
        <div className="w-12 h-12 rounded-full border-2 border-white/20 border-t-neon-red animate-spin mx-auto mb-4" />
        <p className="text-gray-400">Cargando información del contrato...</p>
      </div>
    </div>
  );

  const estadoInfo = ESTADOS_CONTRATO[contrato.estado];
  const tareasCompletadas = contrato.tareas.filter(t => t.estado === 'entregada').length;
  const totalTareas = contrato.tareas.length;
  const progreso = totalTareas > 0 ? (tareasCompletadas / totalTareas) * 100 : 0;
  const cuotasPendientes = contrato.pago.cuotas.filter(c => c.estado === 'pendiente');
  const cuotasPagadas = contrato.pago.cuotas.filter(c => c.estado === 'pagado');
  const totalPagado = cuotasPagadas.reduce((s, c) => s + c.monto, 0);
  const totalPendiente = cuotasPendientes.reduce((s, c) => s + c.monto, 0);

  const formatPrice = (price: number) => new Intl.NumberFormat('es-CO', { style: 'currency', currency: 'COP', minimumFractionDigits: 0 }).format(price);

  const handleDownloadPDF = () => {
    generarPDFContrato(contrato);
  };

  return (
    <div className="bg-black min-h-screen text-white font-spartan">
      <Seo
        title={`Portal del Cliente | ${SITE.shortName}`}
        description="Portal del cliente - Estado de contrato, tareas y pagos"
        path="/portal/dashboard"
      />

      {/* Header */}
      <div className="bg-neutral-900 border-b border-white/10 py-4">
        <div className="container mx-auto px-6 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <span className="text-2xl">📋</span>
            <div>
              <h1 className="font-bold">Mi Contrato</h1>
              <span className="text-gray-500 text-xs font-mono">{contrato.numeroContrato}</span>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <div className="text-right hidden sm:block">
              <p className="text-sm font-medium">{contrato.cliente.nombre}</p>
              <p className="text-xs text-gray-500">{user?.email}</p>
            </div>
            <button
              onClick={logout}
              className="text-gray-500 hover:text-white transition-colors p-2"
              title="Cerrar sesión"
            >
              <LogOut size={18} />
            </button>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-6 py-8">
        {/* Estado y Resumen */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-neutral-900/50 border border-white/10 rounded-xl p-5"
          >
            <div className="flex items-center gap-2 mb-2">
              <FileText size={16} className="text-gray-500" />
              <span className="text-xs text-gray-500 uppercase">Estado</span>
            </div>
            <span className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase ${estadoInfo.color}`}>
              {estadoInfo.label}
            </span>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="bg-neutral-900/50 border border-white/10 rounded-xl p-5"
          >
            <div className="flex items-center gap-2 mb-2">
              <Calendar size={16} className="text-gray-500" />
              <span className="text-xs text-gray-500 uppercase">Servicio</span>
            </div>
            <p className="font-bold text-sm">{contrato.servicio.tipo}</p>
            {contrato.servicio.plan && (
              <p className="text-xs text-gray-500">Plan {contrato.servicio.plan}</p>
            )}
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="bg-neutral-900/50 border border-white/10 rounded-xl p-5"
          >
            <div className="flex items-center gap-2 mb-2">
              <CreditCard size={16} className="text-gray-500" />
              <span className="text-xs text-gray-500 uppercase">Total</span>
            </div>
            <p className="font-bold">{formatPrice(contrato.servicio.precioTotal)}</p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="bg-neutral-900/50 border border-white/10 rounded-xl p-5"
          >
            <div className="flex items-center gap-2 mb-2">
              <CheckCircle size={16} className="text-gray-500" />
              <span className="text-xs text-gray-500 uppercase">Progreso</span>
            </div>
            <p className="font-bold text-2xl text-neon-red">{Math.round(progreso)}%</p>
            <div className="w-full h-1.5 bg-black/50 rounded-full mt-2">
              <div className="h-full bg-neon-red rounded-full" style={{ width: `${progreso}%` }} />
            </div>
          </motion.div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Columna Principal */}
          <div className="lg:col-span-2 space-y-6">
            {/* Tareas */}
            <div className="bg-neutral-900/50 border border-white/10 rounded-xl p-6">
              <h2 className="font-bold mb-4 flex items-center gap-2">
                <CheckCircle size={18} className="text-neon-red" />
                Tareas del Proyecto ({tareasCompletadas}/{totalTareas})
              </h2>
              {contrato.tareas.length === 0 ? (
                <p className="text-gray-500 text-sm">Aún no hay tareas asignadas.</p>
              ) : (
                <div className="space-y-3">
                  {contrato.tareas.map((tarea, i) => {
                    const estadoTarea = ESTADOS_TAREA[tarea.estado];
                    const vencida = tarea.fechaLimite && new Date(tarea.fechaLimite) < new Date() && tarea.estado !== 'entregada';
                    return (
                      <motion.div
                        key={tarea.id}
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: i * 0.05 }}
                        className={`bg-black/30 border rounded-lg p-4 ${vencida ? 'border-red-500/30' : 'border-white/5'}`}
                      >
                        <div className="flex items-start justify-between gap-3">
                          <div className="flex-1">
                            <div className="flex items-center gap-2 mb-1">
                              <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${estadoTarea.color}`}>
                                {estadoTarea.label}
                              </span>
                              {vencida && (
                                <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-red-500/20 text-red-400 flex items-center gap-1">
                                  <AlertCircle size={10} /> Vencida
                                </span>
                              )}
                            </div>
                            <h3 className="font-bold text-sm">{tarea.titulo}</h3>
                            <p className="text-gray-500 text-xs mt-1">{tarea.descripcion}</p>
                            {tarea.fechaLimite && (
                              <p className="text-gray-600 text-xs mt-2 flex items-center gap-1">
                                <Clock size={10} /> Fecha límite: {new Date(tarea.fechaLimite).toLocaleDateString('es-CO')}
                              </p>
                            )}
                          </div>
                        </div>
                        {/* Evidencias */}
                        {tarea.evidencias.length > 0 && (
                          <div className="mt-3 pt-3 border-t border-white/5">
                            <p className="text-[10px] text-gray-500 uppercase mb-2">Evidencias:</p>
                            <div className="flex flex-wrap gap-2">
                              {tarea.evidencias.map(ev => (
                                <div key={ev.id} className="flex items-center gap-1 text-xs bg-white/5 px-2 py-1 rounded">
                                  {ev.tipo === 'foto' && <Image size={10} />}
                                  {ev.tipo === 'enlace' && <LinkIcon size={10} />}
                                  {ev.tipo === 'archivo' && <FileText size={10} />}
                                  <span className="text-gray-400">{ev.descripcion || ev.tipo}</span>
                                </div>
                              ))}
                            </div>
                          </div>
                        )}
                      </motion.div>
                    );
                  })}
                </div>
              )}
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Pagos */}
            <div className="bg-neutral-900/50 border border-white/10 rounded-xl p-6">
              <h2 className="font-bold mb-4 flex items-center gap-2">
                <CreditCard size={18} className="text-neon-red" />
                Pagos
              </h2>
              <div className="space-y-3 mb-4">
                <div className="flex justify-between text-sm">
                  <span className="text-gray-400">Total pagado</span>
                  <span className="text-green-500 font-bold">{formatPrice(totalPagado)}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-400">Pendiente</span>
                  <span className="text-yellow-500 font-bold">{formatPrice(totalPendiente)}</span>
                </div>
              </div>

              {contrato.pago.cuotas.length > 0 && (
                <div className="space-y-2">
                  <p className="text-xs text-gray-500 uppercase">Cuotas:</p>
                  {contrato.pago.cuotas.map((cuota, i) => (
                    <div key={i} className="flex items-center justify-between bg-black/30 rounded-lg p-3">
                      <div>
                        <p className="text-sm font-medium">Cuota {i + 1}</p>
                        <p className="text-xs text-gray-500">{cuota.fecha}</p>
                      </div>
                      <div className="text-right">
                        <p className="text-sm font-bold">{formatPrice(cuota.monto)}</p>
                        <span className={`text-[10px] font-bold ${cuota.estado === 'pagado' ? 'text-green-500' : 'text-yellow-500'}`}>
                          {cuota.estado === 'pagado' ? '✓ Pagado' : 'Pendiente'}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {cuotasPendientes.length > 0 && (
                <div className="mt-4 pt-4 border-t border-white/5">
                  {contrato.pago.cuotas.map((cuota, i) => (
                    cuota.estado === 'pendiente' && (
                      <Link
                        key={i}
                        to={`/portal/pagar/${i}`}
                        className="block w-full bg-neon-red text-white text-center py-3 rounded-xl font-bold hover:bg-red-700 transition-colors mb-2"
                      >
                        Pagar Cuota {i + 1} — {formatPrice(cuota.monto)}
                      </Link>
                    )
                  ))}
                </div>
              )}
            </div>

            {/* Documentos */}
            <div className="bg-neutral-900/50 border border-white/10 rounded-xl p-6">
              <h2 className="font-bold mb-4 flex items-center gap-2">
                <FileText size={18} className="text-neon-red" />
                Documentos
              </h2>
              <button
                onClick={handleDownloadPDF}
                className="w-full flex items-center justify-between bg-black/30 border border-white/10 rounded-lg p-3 hover:border-white/20 transition-colors"
              >
                <div className="flex items-center gap-2">
                  <Download size={14} className="text-gray-400" />
                  <span className="text-sm">Contrato PDF</span>
                </div>
                <ArrowRight size={14} className="text-gray-600" />
              </button>
            </div>

            {/* Contacto */}
            <div className="bg-neutral-900/50 border border-white/10 rounded-xl p-6">
              <h2 className="font-bold mb-4">¿Necesitas ayuda?</h2>
              <a
                href={`https://wa.me/${SITE.phoneRaw}?text=${encodeURIComponent('Hola, tengo una consulta sobre mi contrato ' + contrato.numeroContrato)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="block w-full bg-green-600 text-white text-center py-3 rounded-xl font-bold hover:bg-green-500 transition-colors"
              >
                Contactar por WhatsApp
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PortalPage;
