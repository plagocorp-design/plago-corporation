import React, { useState, useEffect, useMemo } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import {
  ArrowLeft, FileText, User, Briefcase, CreditCard,
  Calendar, CheckCircle, Clock, Plus, Trash2,
  Upload, Send, QrCode, Download, Eye, Edit,
  AlertCircle, AlertTriangle, Info, Image, Link as LinkIcon, File, Mail, MessageCircle,
  Shield
} from 'lucide-react';
import Seo from '../seo/Seo';
import { SITE } from '../seo/site';
import {
  Contrato, Tarea, Evidencia, ESTADOS_CONTRATO,
  ESTADOS_TAREA
} from '../types/admin';
import { getTareasPorServicio } from '../data/tareas-por-servicio';
import { generarPDFContrato } from '../lib/generarPDF';
import { enviarContratoPorEmail } from '../lib/email';
import { enviarRecordatorioPago, notificarAvance, recordatorioEntrega, enviarResumenEstado, getPagosVencidos, getDiasEntrega } from '../lib/notificaciones';
import { obtenerContratoPorId, actualizarContrato, eliminarContrato as eliminarContratoDB } from '../lib/contratos';
import { ref, uploadBytes, getDownloadURL } from 'firebase/storage';
import { storage } from '../lib/firebase';
import { getAlertasEnVida, getAlertasCobro, AlertaContrato, NivelAlerta } from '../lib/validaciones-contrato';

const ContratoDetalle: React.FC = () => {
  const navigate = useNavigate();
  const { id } = useParams<{ id: string }>();
  const [contrato, setContrato] = useState<Contrato | null>(null);
  const [showQR, setShowQR] = useState(false);
  const [showNuevaTarea, setShowNuevaTarea] = useState(false);
  const [tareaEvidencia, setTareaEvidencia] = useState<string | null>(null);
  const [evidenciaDesc, setEvidenciaDesc] = useState('');
  const [evidenciaTipo, setEvidenciaTipo] = useState<'foto' | 'enlace' | 'archivo'>('foto');
  const [evidenciaUrl, setEvidenciaUrl] = useState('');
  const [evidenciaPreview, setEvidenciaPreview] = useState('');
  const [evidenciaArchivo, setEvidenciaArchivo] = useState<File | null>(null);
  const [subiendoEvidencia, setSubiendoEvidencia] = useState(false);
  const [notificando, setNotificando] = useState<string | null>(null);
  const [alertasActivas, setAlertasActivas] = useState<AlertaContrato[]>([]);
  const [nuevaTarea, setNuevaTarea] = useState<Partial<Tarea>>({
    titulo: '',
    descripcion: '',
    fechaLimite: '',
    entregable: true,
  });

  useEffect(() => {
    if (!id) return;
    obtenerContratoPorId(id).then(encontrado => {
      if (encontrado) {
        setContrato(encontrado);
        autoNotificarMora(encontrado);
      }
    });
  }, [id]);

  useEffect(() => {
    if (!contrato) return;
    const todasLasAlertas = [
      ...getAlertasEnVida(contrato),
      ...getAlertasCobro(contrato),
    ];
    setAlertasActivas(todasLasAlertas);
  }, [contrato]);

  const autoNotificarMora = async (c: Contrato) => {
    const hoy = new Date().toISOString().split('T')[0];
    const cuotasMora = c.pago.cuotas.filter(
      (cuota, i) => cuota.estado === 'pendiente' && cuota.fecha < hoy && cuota.ultimaNotificacionMora !== hoy
    );
    if (cuotasMora.length === 0) return;

    for (const cuota of cuotasMora) {
      const idx = c.pago.cuotas.indexOf(cuota);
      try {
        await enviarRecordatorioPago(c, idx, 'ambos');
        c.pago.cuotas[idx] = { ...c.pago.cuotas[idx], ultimaNotificacionMora: hoy };
      } catch (e) {
        console.error('[plago] Error auto-notificación mora:', e);
      }
    }
    guardarContrato(c);
  };

  const guardarContrato = async (actualizado: Contrato) => {
    setContrato(actualizado);
    try {
      await actualizarContrato(id || '', actualizado);
    } catch (e) {
      console.error('Error guardando contrato:', e);
    }
  };

  const agregarTarea = () => {
    if (!contrato || !nuevaTarea.titulo) return;
    
    const tarea: Tarea = {
      id: Date.now().toString(),
      contratoId: contrato.id,
      titulo: nuevaTarea.titulo || '',
      descripcion: nuevaTarea.descripcion || '',
      estado: 'pendiente',
      fechaLimite: nuevaTarea.fechaLimite || '',
      evidencias: [],
      entregable: nuevaTarea.entregable || false,
      envioCorreo: false,
    };

    guardarContrato({
      ...contrato,
      tareas: [...contrato.tareas, tarea],
    });

    setNuevaTarea({ titulo: '', descripcion: '', fechaLimite: '', entregable: true });
    setShowNuevaTarea(false);
  };

  const actualizarEstadoTarea = async (tareaId: string, nuevoEstado: string) => {
    if (!contrato) return;
    
    const tareasActualizadas = contrato.tareas.map(t => 
      t.id === tareaId ? { 
        ...t, 
        estado: nuevoEstado as any,
        fechaCompletada: nuevoEstado === 'completada' ? new Date().toISOString() : t.fechaCompletada
      } : t
    );

    guardarContrato({ ...contrato, tareas: tareasActualizadas });

    if (nuevoEstado === 'completada' || nuevoEstado === 'entregada') {
      const tarea = contrato.tareas.find(t => t.id === tareaId);
      if (tarea) {
        const completadas = tareasActualizadas.filter(t => t.estado === 'completada' || t.estado === 'entregada').length;
        setNotificando(`tarea-${tareaId}`);
        try {
          await notificarAvance(contrato, tarea.titulo, tareasActualizadas.length, completadas, 'ambos');
        } finally {
          setNotificando(null);
        }
      }
    }
  };

  const eliminarTarea = (tareaId: string) => {
    if (!contrato) return;
    guardarContrato({
      ...contrato,
      tareas: contrato.tareas.filter(t => t.id !== tareaId),
    });
  };

  const handleRecordatorioEntrega = async (canal: 'email' | 'whatsapp' | 'ambos') => {
    if (!contrato) return;
    setNotificando('entrega');
    try {
      await recordatorioEntrega(contrato, canal);
    } finally {
      setNotificando(null);
    }
  };

  const handleResumenEstado = async (canal: 'email' | 'whatsapp' | 'ambos') => {
    if (!contrato) return;
    setNotificando('resumen');
    try {
      await enviarResumenEstado(contrato, canal);
    } finally {
      setNotificando(null);
    }
  };

  const eliminarContrato = async () => {
    if (!confirm('¿Estás seguro de eliminar este contrato? Esta acción no se puede deshacer.')) return;
    try {
      await eliminarContratoDB(id || '');
      navigate('/admin');
    } catch (e) {
      console.error('Error eliminando contrato:', e);
    }
  };

  const agregarEvidencia = (tareaId: string, evidencia: Omit<Evidencia, 'id' | 'tareaId'>) => {
    if (!contrato) return;
    
    const tareasActualizadas = contrato.tareas.map(t => 
      t.id === tareaId ? {
        ...t,
        evidencias: [...t.evidencias, {
          ...evidencia,
          id: Date.now().toString(),
          tareaId,
        }]
      } : t
    );

    guardarContrato({ ...contrato, tareas: tareasActualizadas });
  };

  const guardarEvidencia = async () => {
    if (!tareaEvidencia || !evidenciaDesc || !id) return;
    
    setSubiendoEvidencia(true);
    try {
      let url = evidenciaTipo === 'enlace' ? evidenciaUrl : evidenciaPreview;

      if (evidenciaArchivo) {
        const filename = `${Date.now()}-${evidenciaArchivo.name}`;
        const storageRef = ref(storage, `evidencias/${id}/${tareaEvidencia}/${filename}`);
        const snapshot = await uploadBytes(storageRef, evidenciaArchivo);
        url = await getDownloadURL(snapshot.ref);
      }

      agregarEvidencia(tareaEvidencia, {
        fecha: new Date().toISOString(),
        descripcion: evidenciaDesc,
        tipo: evidenciaTipo,
        url,
        enviadaCliente: false,
      });
      setTareaEvidencia(null);
      setEvidenciaDesc('');
      setEvidenciaUrl('');
      setEvidenciaPreview('');
      setEvidenciaTipo('foto');
      setEvidenciaArchivo(null);
    } catch (error) {
      console.error('Error subiendo evidencia:', error);
      alert('Error al subir el archivo. Intenta de nuevo.');
    } finally {
      setSubiendoEvidencia(false);
    }
  };

  const generarQR = () => {
    if (!contrato) return '';
    const url = `${window.location.origin}/firma/${contrato.id}`;
    return `https://api.qrserver.com/v1/create-qr-code/?size=300x300&data=${encodeURIComponent(url)}`;
  };

  const generarPDF = () => {
    if (!contrato) return;
    generarPDFContrato(contrato);
  };

  const enviarPorCorreo = async () => {
    if (!contrato) return;
    try {
      const { enviarContratoPorEmail } = await import('../lib/email');
      const enviado = await enviarContratoPorEmail(contrato);
      if (enviado) {
        alert('Contrato enviado por correo electrónico al cliente.');
      } else {
        alert('Se abrió su cliente de correo con el mensaje prellenado.');
      }
    } catch (error) {
      console.error('[plago] Error importando módulo de email:', error);
      alert('Error al enviar. Intente de nuevo.');
    }
  };

  const enviarPorWhatsApp = () => {
    if (!contrato) return;
    const telefono = contrato.cliente.telefono.replace(/[^0-9]/g, '');
    const mensaje = `Hola ${contrato.cliente.nombre}, te comparto el resumen de tu contrato *${contrato.numeroContrato}*:\n\n` +
      `📋 Servicio: ${contrato.servicio.tipo}${contrato.servicio.plan ? ` - Plan ${contrato.servicio.plan}` : ''}\n` +
      `💰 Total: $${contrato.servicio.precioTotal.toLocaleString('es-CO')} COP\n` +
      `📅 Inicio: ${contrato.fechaInicio}\n` +
      `📅 Entrega estimada: ${contrato.fechaEntregaEstimada}\n\n` +
      `Puedes revisar los detalles y firmar en el siguiente enlace:\n` +
      `${window.location.origin}/firma/${contrato.id}\n\n` +
      `Si tienes alguna duda, escríbeme. — Plago Corporation`;
    window.open(`https://wa.me/57${telefono}?text=${encodeURIComponent(mensaje)}`, '_blank');
  };

  const enviarPortalLink = () => {
    if (!contrato) return;
    const telefono = contrato.cliente.telefono.replace(/[^0-9]/g, '');
    const mensaje = `Hola ${contrato.cliente.nombre}, ya puedes ver el estado de tu contrato *${contrato.numeroContrato}* en nuestro portal de cliente:\n\n` +
      `${window.location.origin}/portal\n\n` +
      `Accede con tu correo ${contrato.cliente.email} (usa Google Login).\n\n` +
      `Ahí podrás ver las tareas, evidencias y pagar tus cuotas. — Plago Corporation`;
    window.open(`https://wa.me/57${telefono}?text=${encodeURIComponent(mensaje)}`, '_blank');
  };

  const handleRecordatorioPago = async (cuotaIdx: number, canal: 'email' | 'whatsapp' | 'ambos') => {
    if (!contrato) return;
    setNotificando(`pago-${cuotaIdx}`);
    try {
      await enviarRecordatorioPago(contrato, cuotaIdx, canal);
    } finally {
      setNotificando(null);
    }
  };

  const marcarCuotaPagada = async (cuotaIdx: number) => {
    if (!contrato) return;
    if (!confirm('¿Marcar esta cuota como pagada?')) return;
    const actualizado = { ...contrato };
    actualizado.pago.cuotas = [...contrato.pago.cuotas];
    actualizado.pago.cuotas[cuotaIdx] = { ...actualizado.pago.cuotas[cuotaIdx], estado: 'pagado' };
    try {
      await actualizarContrato(contrato.id, actualizado);
      setContrato(actualizado);
    } catch (e) {
      console.error('Error actualizando cuota:', e);
    }
  };

  const formatearPrecio = (precio: number) => {
    return new Intl.NumberFormat('es-CO', {
      style: 'currency',
      currency: 'COP',
      minimumFractionDigits: 0,
    }).format(precio);
  };

  if (!contrato) {
    return (
      <div className="bg-black min-h-screen text-white font-spartan flex items-center justify-center">
        <div className="text-center">
          <FileText size={48} className="mx-auto text-gray-600 mb-4" />
          <h2 className="text-xl font-bold mb-2">Contrato no encontrado</h2>
          <button
            onClick={() => navigate('/admin')}
            className="text-neon-red hover:underline"
          >
            Volver al panel
          </button>
        </div>
      </div>
    );
  }

  const estadoInfo = ESTADOS_CONTRATO[contrato.estado];
  const tareasCompletadas = contrato.tareas.filter(t => t.estado === 'entregada').length;
  const totalTareas = contrato.tareas.length;
  const progreso = totalTareas > 0 ? (tareasCompletadas / totalTareas) * 100 : 0;
  const cuotasPendientes = contrato.pago.cuotas.filter(c => c.estado === 'pendiente');

  return (
    <div className="bg-black min-h-screen text-white font-spartan">
      <Seo
        title={`${contrato.numeroContrato} | ${SITE.shortName}`}
        description={`Detalle del contrato ${contrato.numeroContrato}`}
        path={`/admin/contrato/${id}`}
      />

      {/* Header */}
      <div className="bg-neutral-900 border-b border-white/10 py-4">
        <div className="container mx-auto px-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <button
                onClick={() => navigate('/admin')}
                className="text-gray-400 hover:text-white transition-colors"
              >
                <ArrowLeft size={20} />
              </button>
              <div>
                <div className="flex items-center gap-2">
                  <span className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase ${estadoInfo.color}`}>
                    {estadoInfo.label}
                  </span>
                  <h1 className="text-xl font-black uppercase">{contrato.numeroContrato}</h1>
                </div>
                <p className="text-gray-500 text-sm">{contrato.cliente.nombre}</p>
              </div>
            </div>
            <div className="flex gap-2 flex-wrap">
              <button onClick={() => setShowQR(true)}
                className="flex items-center gap-2 px-3 py-2 border border-white/20 rounded-lg text-sm hover:border-neon-red/50 transition-colors">
                <QrCode size={14} /> QR Firma
              </button>
              <button onClick={enviarPorCorreo}
                className="flex items-center gap-2 px-3 py-2 border border-white/20 rounded-lg text-sm hover:border-neon-red/50 transition-colors">
                <Mail size={14} /> Email
              </button>
              <button onClick={enviarPorWhatsApp}
                className="flex items-center gap-2 px-3 py-2 border border-green-500/30 rounded-lg text-sm text-green-400 hover:border-green-500 hover:bg-green-500/10 transition-colors">
                <MessageCircle size={14} /> WhatsApp
              </button>
              <button onClick={enviarPortalLink}
                className="flex items-center gap-2 px-3 py-2 border border-white/20 rounded-lg text-sm hover:border-neon-red/50 transition-colors">
                <LinkIcon size={14} /> Portal
              </button>
              <button onClick={generarPDF}
                className="flex items-center gap-2 px-3 py-2 border border-white/20 rounded-lg text-sm hover:border-neon-red/50 transition-colors">
                <Download size={14} /> PDF
              </button>
              <button onClick={() => navigate(`/admin/contrato/${id}/editar`)}
                className="flex items-center gap-2 px-3 py-2 border border-white/20 rounded-lg text-sm hover:border-neon-red/50 transition-colors">
                <Edit size={14} /> Editar
              </button>
              <button
                onClick={() => {
                  navigator.clipboard.writeText(`${window.location.origin}/portal`);
                  alert('Link del portal copiado. Envíalo al cliente por WhatsApp.');
                }}
                className="flex items-center gap-2 px-3 py-2 border border-white/20 rounded-lg text-sm hover:border-neon-red/50 transition-colors"
              >
                <LinkIcon size={14} /> Portal Cliente
              </button>
              <button onClick={eliminarContrato}
                className="flex items-center gap-2 px-3 py-2 border border-red-500/30 rounded-lg text-sm text-red-400 hover:border-red-500 hover:bg-red-500/10 transition-colors">
                <Trash2 size={14} /> Eliminar
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-6 py-8">
        {/* Panel de Alertas */}
        {alertasActivas.length > 0 && (
          <div className="mb-6 bg-neutral-900/50 border border-white/10 rounded-xl p-4">
            <div className="flex items-center gap-2 mb-3">
              <Shield size={18} className="text-neon-red" />
              <h3 className="font-bold text-sm uppercase">Alertas Activas</h3>
              <span className="bg-red-500/20 text-red-400 px-2 py-0.5 rounded-full text-xs font-bold">
                {alertasActivas.filter(a => a.nivel === 'critica').length} críticas
              </span>
            </div>
            <div className="space-y-2 max-h-64 overflow-y-auto">
              {alertasActivas.map(alerta => {
                const getIcono = (nivel: NivelAlerta) => {
                  switch (nivel) {
                    case 'critica': return <AlertCircle size={14} className="text-red-500 flex-shrink-0" />;
                    case 'advertencia': return <AlertTriangle size={14} className="text-amber-500 flex-shrink-0" />;
                    case 'info': return <Info size={14} className="text-blue-400 flex-shrink-0" />;
                  }
                };
                const getEstilo = (nivel: NivelAlerta) => {
                  switch (nivel) {
                    case 'critica': return 'bg-red-500/10 border-red-500/20';
                    case 'advertencia': return 'bg-amber-500/10 border-amber-500/20';
                    case 'info': return 'bg-blue-500/10 border-blue-500/20';
                  }
                };
                return (
                  <div key={alerta.id} className={`border rounded-lg p-3 ${getEstilo(alerta.nivel)}`}>
                    <div className="flex items-start gap-2">
                      {getIcono(alerta.nivel)}
                      <div className="flex-1 min-w-0">
                        <p className="font-bold text-xs">{alerta.titulo}</p>
                        <p className="text-[11px] text-gray-400 mt-0.5">{alerta.mensaje}</p>
                        {alerta.accion && (
                          <p className="text-[11px] text-gray-500 mt-1">
                            <span className="font-bold">→</span> {alerta.accion}
                          </p>
                        )}
                        {alerta.clause && (
                          <p className="text-[10px] text-gray-600 mt-1 font-mono">{alerta.clause}</p>
                        )}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Contenido Principal */}
          <div className="lg:col-span-2 space-y-6">
            {/* Progreso */}
            <div className="bg-neutral-900/50 border border-white/10 rounded-xl p-6">
              <div className="flex items-center justify-between mb-3">
                <h2 className="font-bold">Progreso del Proyecto</h2>
                <span className="text-2xl font-black text-neon-red">{Math.round(progreso)}%</span>
              </div>
              <div className="w-full h-3 bg-black/50 rounded-full overflow-hidden mb-3">
                <div 
                  className="h-full bg-gradient-to-r from-neon-red to-neon-red/70 rounded-full transition-all"
                  style={{ width: `${progreso}%` }}
                />
              </div>
              <div className="flex justify-between text-sm text-gray-400">
                <span>{tareasCompletadas} tareas completadas</span>
                <span>{totalTareas} tareas totales</span>
              </div>
            </div>

            {/* Tareas */}
            <div className="bg-neutral-900/50 border border-white/10 rounded-xl p-6">
              <div className="flex items-center justify-between mb-4">
                <h2 className="flex items-center gap-2 font-bold">
                  <CheckCircle size={18} className="text-neon-red" />
                  Tareas y Entregas
                </h2>
                <div className="flex items-center gap-3">
                  {contrato.servicio.slug && getTareasPorServicio(contrato.servicio.slug).length > 0 && (
                    <button
                      onClick={() => {
                        const tareasTemplate = getTareasPorServicio(contrato.servicio!.slug);
                        const nuevasTareas: Tarea[] = tareasTemplate.map((t, i) => ({
                          id: `${Date.now()}-${i}`,
                          contratoId: contrato.id,
                          titulo: t.titulo,
                          descripcion: t.descripcion,
                          estado: 'pendiente' as const,
                          fechaLimite: '',
                          evidencias: [],
                          entregable: t.entregable,
                          envioCorreo: false,
                        }));
                        guardarContrato({ ...contrato, tareas: [...contrato.tareas, ...nuevasTareas] });
                      }}
                      className="flex items-center gap-1 text-sm text-gray-400 hover:text-neon-red"
                    >
                      Generar plantilla
                    </button>
                  )}
                  <button
                    onClick={() => setShowNuevaTarea(true)}
                    className="flex items-center gap-1 text-sm text-neon-red hover:underline ml-auto"
                  >
                    <Plus size={14} />
                    Agregar tarea
                  </button>
                </div>
              </div>

              {/* Formulario nueva tarea */}
              {showNuevaTarea && (
                <div className="bg-black/30 border border-white/10 rounded-lg p-4 mb-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mb-3">
                    <input
                      type="text"
                      placeholder="Título de la tarea"
                      value={nuevaTarea.titulo || ''}
                      onChange={(e) => setNuevaTarea(prev => ({ ...prev, titulo: e.target.value }))}
                      className="bg-black/50 border border-white/10 rounded px-3 py-2 text-sm"
                    />
                    <input
                      type="date"
                      value={nuevaTarea.fechaLimite || ''}
                      onChange={(e) => setNuevaTarea(prev => ({ ...prev, fechaLimite: e.target.value }))}
                      className="bg-black/50 border border-white/10 rounded px-3 py-2 text-sm"
                    />
                  </div>
                  <textarea
                    placeholder="Descripción (opcional)"
                    value={nuevaTarea.descripcion || ''}
                    onChange={(e) => setNuevaTarea(prev => ({ ...prev, descripcion: e.target.value }))}
                    rows={2}
                    className="w-full bg-black/50 border border-white/10 rounded px-3 py-2 text-sm mb-3"
                  />
                  <div className="flex items-center justify-between">
                    <label className="flex items-center gap-2 text-sm">
                      <input
                        type="checkbox"
                        checked={nuevaTarea.entregable || false}
                        onChange={(e) => setNuevaTarea(prev => ({ ...prev, entregable: e.target.checked }))}
                        className="rounded"
                      />
                      Requiere entrega al cliente
                    </label>
                    <div className="flex gap-2">
                      <button
                        onClick={() => setShowNuevaTarea(false)}
                        className="px-3 py-1 text-sm text-gray-400 hover:text-white"
                      >
                        Cancelar
                      </button>
                      <button
                        onClick={agregarTarea}
                        className="px-3 py-1 bg-neon-red rounded text-sm font-bold"
                      >
                        Agregar
                      </button>
                    </div>
                  </div>
                </div>
              )}

              {/* Lista de tareas */}
              <div className="space-y-3">
                {contrato.tareas.length === 0 ? (
                  <div className="text-center py-6">
                    <p className="text-gray-500 text-sm mb-3">No hay tareas aún.</p>
                    {contrato.servicio.slug && getTareasPorServicio(contrato.servicio.slug).length > 0 && (
                      <button
                        onClick={() => {
                          const tareasTemplate = getTareasPorServicio(contrato.servicio!.slug);
                          const nuevasTareas: Tarea[] = tareasTemplate.map((t, i) => ({
                            id: `${Date.now()}-${i}`,
                            contratoId: contrato.id,
                            titulo: t.titulo,
                            descripcion: t.descripcion,
                            estado: 'pendiente' as const,
                            fechaLimite: '',
                            evidencias: [],
                            entregable: t.entregable,
                            envioCorreo: false,
                          }));
                          guardarContrato({ ...contrato, tareas: nuevasTareas });
                        }}
                        className="inline-flex items-center gap-2 bg-neon-red/20 border border-neon-red/30 text-neon-red px-4 py-2 rounded-lg text-sm font-bold hover:bg-neon-red/30 transition-colors"
                      >
                        <Plus size={14} />
                        Generar tareas para {contrato.servicio.tipo}
                      </button>
                    )}
                    <button
                      onClick={() => setShowNuevaTarea(true)}
                      className="block mx-auto mt-2 text-gray-500 text-sm hover:text-neon-red"
                    >
                      O agregar tarea manual
                    </button>
                  </div>
                ) : (
                  contrato.tareas.map((tarea) => {
                    const estadoTarea = ESTADOS_TAREA[tarea.estado];
                    const vencida = tarea.fechaLimite && new Date(tarea.fechaLimite) < new Date() && tarea.estado !== 'entregada';
                    
                    return (
                      <div 
                        key={tarea.id} 
                        className={`bg-black/30 border rounded-lg p-4 ${
                          vencida ? 'border-red-500/50' : 'border-white/10'
                        }`}
                      >
                        <div className="flex items-start justify-between gap-3">
                          <div className="flex-1">
                            <div className="flex items-center gap-2 mb-1">
                              <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${estadoTarea.color}`}>
                                {estadoTarea.label}
                              </span>
                              {tarea.entregable && (
                                <span className="px-2 py-0.5 rounded text-[10px] bg-blue-500/20 text-blue-400">
                                  Entregable
                                </span>
                              )}
                              {vencida && (
                                <span className="px-2 py-0.5 rounded text-[10px] bg-red-500/20 text-red-400 flex items-center gap-1">
                                  <AlertCircle size={10} />
                                  Vencida
                                </span>
                              )}
                            </div>
                            <h3 className="font-bold text-sm">{tarea.titulo}</h3>
                            {tarea.descripcion && (
                              <p className="text-gray-400 text-xs mt-1">{tarea.descripcion}</p>
                            )}
                            <div className="flex items-center gap-3 mt-2 text-xs text-gray-500">
                              {tarea.fechaLimite && (
                                <span className="flex items-center gap-1">
                                  <Clock size={10} />
                                  {tarea.fechaLimite}
                                </span>
                              )}
                              {tarea.evidencias.length > 0 && (
                                <span className="flex items-center gap-1">
                                  <Image size={10} />
                                  {tarea.evidencias.length} evidencia(s)
                                </span>
                              )}
                            </div>
                          </div>

                          <div className="flex items-center gap-2">
                            {notificando === `tarea-${tarea.id}` && (
                              <span className="text-[10px] text-blue-400 animate-pulse">📧 Notificando...</span>
                            )}
                            <select
                              value={tarea.estado}
                              onChange={(e) => actualizarEstadoTarea(tarea.id, e.target.value)}
                              className="bg-black/50 border border-white/10 rounded px-2 py-1 text-xs"
                            >
                              {Object.entries(ESTADOS_TAREA).map(([key, { label }]) => (
                                <option key={key} value={key}>{label}</option>
                              ))}
                            </select>
                            <button
                              onClick={() => eliminarTarea(tarea.id)}
                              className="text-gray-500 hover:text-red-500 transition-colors"
                            >
                              <Trash2 size={14} />
                            </button>
                          </div>
                        </div>

                        {/* Evidencias */}
                        {tarea.evidencias.length > 0 && (
                          <div className="mt-3 border-t border-white/5 pt-3">
                            <p className="text-xs text-gray-500 mb-2">Evidencias:</p>
                            <div className="space-y-2">
                              {tarea.evidencias.map((ev) => (
                                <div key={ev.id} className="bg-black/30 rounded-lg p-2 flex items-start gap-2">
                                  {ev.tipo === 'foto' && ev.url && (
                                    <img src={ev.url} alt={ev.descripcion} className="w-12 h-12 rounded object-cover shrink-0" />
                                  )}
                                  <div className="flex-1 min-w-0">
                                    <div className="flex items-center gap-1 text-xs">
                                      {ev.tipo === 'foto' && <Image size={10} className="text-neon-red" />}
                                      {ev.tipo === 'enlace' && <LinkIcon size={10} className="text-blue-400" />}
                                      {ev.tipo === 'archivo' && <File size={10} className="text-green-400" />}
                                      <span className="font-bold">{ev.descripcion}</span>
                                    </div>
                                    {ev.tipo === 'enlace' && ev.url && (
                                      <a href={ev.url} target="_blank" rel="noopener" className="text-[10px] text-blue-400 hover:underline truncate block">{ev.url}</a>
                                    )}
                                  </div>
                                </div>
                              ))}
                            </div>
                          </div>
                        )}

                        {/* Botón agregar evidencia */}
                        <div className="mt-3">
                          <button
                            onClick={() => setTareaEvidencia(tarea.id)}
                            className="text-xs text-gray-500 hover:text-neon-red flex items-center gap-1"
                          >
                            <Upload size={10} />
                            Agregar evidencia
                          </button>
                        </div>
                      </div>
                    );
                  })
                )}
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Info del Cliente */}
            <div className="bg-neutral-900/50 border border-white/10 rounded-xl p-6">
              <h2 className="flex items-center gap-2 font-bold mb-3">
                <User size={16} className="text-neon-red" />
                Cliente
              </h2>
              <div className="space-y-2 text-sm">
                <p><span className="text-gray-500">Nombre:</span> {contrato.cliente.nombre}</p>
                <p><span className="text-gray-500">Doc:</span> {contrato.cliente.nitCedula}</p>
                <p><span className="text-gray-500">Tel:</span> {contrato.cliente.telefono}</p>
                <p><span className="text-gray-500">Email:</span> {contrato.cliente.email}</p>
              </div>
            </div>

            {/* Info del Servicio */}
            <div className="bg-neutral-900/50 border border-white/10 rounded-xl p-6">
              <h2 className="flex items-center gap-2 font-bold mb-3">
                <Briefcase size={16} className="text-neon-red" />
                Servicio
              </h2>
              <div className="space-y-2 text-sm">
                <p><span className="text-gray-500">Tipo:</span> {contrato.servicio.tipo}</p>
                <p className="text-gray-400 text-xs mt-2">{contrato.servicio.descripcion}</p>
                <div className="border-t border-white/10 pt-2 mt-2">
                  <p className="font-bold text-lg">{formatearPrecio(contrato.servicio.precioTotal)}</p>
                </div>
              </div>
            </div>

            {/* Pago */}
            <div className="bg-neutral-900/50 border border-white/10 rounded-xl p-6">
              <h2 className="flex items-center gap-2 font-bold mb-3">
                <CreditCard size={16} className="text-neon-red" />
                Pago
              </h2>
              <div className="space-y-2 text-sm">
                <p><span className="text-gray-500">Forma:</span> {contrato.pago.formaPago}</p>
                <p><span className="text-gray-500">Método:</span> {contrato.pago.metodoPago}</p>
                {contrato.pago.cuotas.length > 0 && (
                  <div className="mt-3">
                    <p className="text-gray-500 text-xs mb-2">Cuotas:</p>
                    {contrato.pago.cuotas.map((cuota, idx) => {
                      const vencida = cuota.estado === 'pendiente' && cuota.fecha < new Date().toISOString().split('T')[0];
                      return (
                        <div key={idx} className={`text-xs py-2 bg-black/20 rounded px-2 mb-1 ${vencida ? 'border border-red-500/30' : ''}`}>
                          <div className="flex items-center justify-between">
                            <span>Cuota {idx + 1}</span>
                            <div className="flex items-center gap-2">
                              <span className={cuota.estado === 'pagado' ? 'text-green-500' : vencida ? 'text-red-400' : 'text-yellow-500'}>
                                {formatearPrecio(cuota.monto)} - {cuota.estado}
                              </span>
                              {cuota.estado === 'pendiente' && (
                                <button
                                  onClick={() => marcarCuotaPagada(idx)}
                                  className="text-[10px] bg-green-500/10 text-green-400 px-2 py-0.5 rounded hover:bg-green-500/20 transition-colors"
                                >
                                  ✓ Cobrado
                                </button>
                              )}
                            </div>
                          </div>
                          {cuota.estado === 'pendiente' && (
                            <div className="flex gap-1 mt-1.5">
                              <button
                                onClick={() => handleRecordatorioPago(idx, 'whatsapp')}
                                disabled={notificando === `pago-${idx}`}
                                className="text-[10px] bg-yellow-500/10 text-yellow-400 px-2 py-0.5 rounded hover:bg-yellow-500/20 transition-colors flex items-center gap-1"
                              >
                                <MessageCircle size={9} /> WhatsApp
                              </button>
                              <button
                                onClick={() => handleRecordatorioPago(idx, 'email')}
                                disabled={notificando === `pago-${idx}`}
                                className="text-[10px] bg-blue-500/10 text-blue-400 px-2 py-0.5 rounded hover:bg-blue-500/20 transition-colors flex items-center gap-1"
                              >
                                <Mail size={9} /> Email
                              </button>
                              <button
                                onClick={() => handleRecordatorioPago(idx, 'ambos')}
                                disabled={notificando === `pago-${idx}`}
                                className="text-[10px] bg-purple-500/10 text-purple-400 px-2 py-0.5 rounded hover:bg-purple-500/20 transition-colors flex items-center gap-1"
                              >
                                <Send size={9} /> Ambos
                              </button>
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>
            </div>

            {/* Notificaciones */}
            <div className="bg-neutral-900/50 border border-white/10 rounded-xl p-6">
              <h2 className="flex items-center gap-2 font-bold mb-3">
                <Send size={16} className="text-neon-red" />
                Notificaciones
              </h2>
              <div className="space-y-2">
                <button
                  onClick={() => handleRecordatorioEntrega('ambos')}
                  disabled={notificando === 'entrega'}
                  className="w-full text-xs bg-orange-500/10 text-orange-400 px-3 py-2 rounded hover:bg-orange-500/20 transition-colors flex items-center justify-center gap-2"
                >
                  <Calendar size={12} /> Recordatorio de entrega
                </button>
                <button
                  onClick={() => handleResumenEstado('ambos')}
                  disabled={notificando === 'resumen'}
                  className="w-full text-xs bg-cyan-500/10 text-cyan-400 px-3 py-2 rounded hover:bg-cyan-500/20 transition-colors flex items-center justify-center gap-2"
                >
                  <FileText size={12} /> Enviar resumen de estado
                </button>
              </div>
            </div>

            {/* Fechas */}
            <div className="bg-neutral-900/50 border border-white/10 rounded-xl p-6">
              <h2 className="flex items-center gap-2 font-bold mb-3">
                <Calendar size={16} className="text-neon-red" />
                Fechas
              </h2>
              <div className="space-y-2 text-sm">
                <p><span className="text-gray-500">Inicio:</span> {contrato.fechaInicio}</p>
                <p><span className="text-gray-500">Entrega estimada:</span> {contrato.fechaEntregaEstimada}</p>
                {contrato.fechaEntregaReal && (
                  <p><span className="text-gray-500">Entrega real:</span> {contrato.fechaEntregaReal}</p>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Modal Nueva Evidencia */}
      {tareaEvidencia && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-neutral-900 border border-white/10 rounded-2xl p-6 max-w-md w-full">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-bold text-lg flex items-center gap-2">
                <Upload className="text-neon-red" />
                Nueva Evidencia
              </h3>
              <button onClick={() => { setTareaEvidencia(null); setEvidenciaPreview(''); setEvidenciaUrl(''); setEvidenciaArchivo(null); }} className="text-gray-400 hover:text-white">✕</button>
            </div>

            <div className="space-y-4">
              <div>
                <label className="block text-sm text-gray-400 mb-1">Tipo</label>
                <div className="flex gap-2">
                  {(['foto', 'enlace', 'archivo'] as const).map(t => (
                    <button key={t} onClick={() => setEvidenciaTipo(t)}
                      className={`flex-1 py-2 rounded-lg text-sm font-bold border transition-colors ${
                        evidenciaTipo === t ? 'border-neon-red bg-neon-red/10 text-neon-red' : 'border-white/10 text-gray-400'
                      }`}>
                      {t === 'foto' ? 'Foto' : t === 'enlace' ? 'Enlace' : 'Archivo'}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-sm text-gray-400 mb-1">Descripción *</label>
                <input type="text" value={evidenciaDesc} onChange={(e) => setEvidenciaDesc(e.target.value)}
                  className="w-full bg-black/50 border border-white/10 rounded-lg px-4 py-2 text-sm focus:outline-none focus:border-neon-red/50"
                  placeholder="Ej: Captura de pantalla del diseño" />
              </div>

              {evidenciaTipo === 'enlace' && (
                <div>
                  <label className="block text-sm text-gray-400 mb-1">URL del enlace</label>
                  <input type="url" value={evidenciaUrl} onChange={(e) => setEvidenciaUrl(e.target.value)}
                    className="w-full bg-black/50 border border-white/10 rounded-lg px-4 py-2 text-sm focus:outline-none focus:border-neon-red/50"
                    placeholder="https://..." />
                </div>
              )}

              {evidenciaTipo !== 'enlace' && (
                <div>
                  <label className="block text-sm text-gray-400 mb-1">Archivo</label>
                  <input type="file" accept="image/*,video/*,.pdf"
                    onChange={(e) => {
                      const file = e.target.files?.[0] || null;
                      setEvidenciaArchivo(file);
                      if (file) {
                        const reader = new FileReader();
                        reader.onload = (ev) => {
                          setEvidenciaPreview(ev.target?.result as string);
                          if (file.type.startsWith('image/')) setEvidenciaTipo('foto');
                          else setEvidenciaTipo('archivo');
                        };
                        reader.readAsDataURL(file);
                      }
                    }}
                    className="w-full bg-black/50 border border-white/10 rounded-lg px-4 py-2 text-sm file:mr-3 file:py-1 file:px-3 file:rounded file:border-0 file:bg-neon-red file:text-white file:text-sm file:cursor-pointer" />
                </div>
              )}

              {evidenciaPreview && evidenciaTipo === 'foto' && (
                <div className="border border-white/10 rounded-lg overflow-hidden">
                  <img src={evidenciaPreview} alt="Preview" className="w-full h-40 object-cover" />
                </div>
              )}

              {evidenciaPreview && evidenciaTipo === 'archivo' && (
                <div className="bg-black/30 border border-white/10 rounded-lg p-3 flex items-center gap-2">
                  <File size={16} className="text-neon-red" />
                  <span className="text-xs text-gray-400 truncate">Archivo seleccionado</span>
                </div>
              )}

              <button onClick={guardarEvidencia} disabled={!evidenciaDesc || subiendoEvidencia}
                className="w-full bg-neon-red text-white font-bold py-3 rounded-lg hover:bg-neon-red/80 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2">
                {subiendoEvidencia ? (
                  <>
                    <span className="animate-spin">⏳</span>
                    Subiendo...
                  </>
                ) : (
                  'Guardar Evidencia'
                )}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Modal QR */}
      {showQR && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-neutral-900 border border-white/10 rounded-2xl p-6 max-w-md w-full">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-bold text-lg flex items-center gap-2">
                <QrCode className="text-neon-red" />
                Código QR para Firma
              </h3>
              <button
                onClick={() => setShowQR(false)}
                className="text-gray-400 hover:text-white"
              >
                ✕
              </button>
            </div>
            
            <div className="text-center">
              <img 
                src={generarQR()} 
                alt="QR para firma" 
                className="mx-auto mb-4 bg-white p-2 rounded-lg"
              />
              <p className="text-sm text-gray-400 mb-2">
                El cliente puede escanear este código para firmar el contrato desde su teléfono
              </p>
              <p className="text-xs text-gray-500 font-mono break-all">
                {`${window.location.origin}/firma/${contrato.id}`}
              </p>
            </div>

            <div className="mt-4 flex gap-2">
              <button
                onClick={() => {
                  const url = generarQR();
                  const a = document.createElement('a');
                  a.href = url;
                  a.download = `QR-Firma-${contrato.numeroContrato}.png`;
                  a.click();
                }}
                className="flex-1 flex items-center justify-center gap-2 py-2 border border-white/20 rounded-lg text-sm hover:border-neon-red/50"
              >
                <Download size={14} />
                Descargar QR
              </button>
              <button
                onClick={() => {
                  const url = `${window.location.origin}/firma/${contrato.id}`;
                  navigator.clipboard.writeText(url);
                  alert('URL copiada al portapapeles');
                }}
                className="flex-1 flex items-center justify-center gap-2 py-2 bg-neon-red rounded-lg text-sm font-bold"
              >
                Copiar URL
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ContratoDetalle;