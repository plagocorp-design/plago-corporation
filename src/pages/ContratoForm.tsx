import React, { useState, useEffect, useMemo } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import {
  Save, ArrowLeft, FileText, User, Briefcase,
  CreditCard, Calendar, CheckCircle, Send, X, Plus,
  AlertTriangle, AlertCircle, Info, Shield, Zap
} from 'lucide-react';
import { doc, getDoc } from 'firebase/firestore';
import { db } from '../firebase';
import Seo from '../seo/Seo';
import { SITE } from '../seo/site';
import {
  Contrato, SERVICIOS, FORMAS_PAGO,
  METODOS_PAGO, ESTADOS_CONTRATO
} from '../types/admin';
import { obtenerContratoPorId, crearContrato, actualizarContrato } from '../lib/contratos';
import { validarAntesDeFirmar, AlertaContrato, NivelAlerta } from '../lib/validaciones-contrato';

const ContratoForm: React.FC = () => {
  const navigate = useNavigate();
  const { id } = useParams<{ id: string }>();
  const esEdicion = !!id;

  const [configData, setConfigData] = useState<any>({});

  useEffect(() => {
    const cargarConfig = async () => {
      try {
        const docSnap = await getDoc(doc(db, 'admin_settings', 'config'));
        if (docSnap.exists()) setConfigData(docSnap.data());
      } catch {
        // Fallback a localStorage
        const local = localStorage.getItem('plago_config');
        if (local) setConfigData(JSON.parse(local));
      }
    };
    cargarConfig();
  }, []);

  const [contrato, setContrato] = useState<Partial<Contrato>>({
    prestador: {
      nombre: configData.nombre || 'David Santiago Jaimes Peña',
      cedula: configData.cedula || '1065864538-5',
      nit: configData.nit || '1065864538-5',
      empresa: configData.empresa || 'Plago Corporation',
      whatsapp: configData.whatsapp || '+57 321 688 6568',
      email: configData.email || 'plago.corp@gmail.com',
    },
    cliente: {
      nombre: '',
      nitCedula: '',
      direccion: '',
      telefono: '',
      email: '',
    },
    servicio: {
      slug: '',
      tipo: '',
      plan: '',
      descripcion: '',
      incluye: [],
      precioTotal: 0,
      moneda: 'COP',
    },
    bonosValor: [],
    versionContrato: 'blindada',
    pago: {
      formaPago: '',
      cuotas: [],
      metodoPago: '',
      descuentoAplicado: 0,
    },
    fechaInicio: new Date().toISOString().split('T')[0],
    fechaEntregaEstimada: '',
    estado: 'borrador',
    tareas: [],
    notasInternas: '',
  });

  const [servicioSlug, setServicioSlug] = useState('');
  const [planIndex, setPlanIndex] = useState<number>(-1);
  const [numeroContrato, setNumeroContrato] = useState('');
  const [precioPersonalizado, setPrecioPersonalizado] = useState(false);

  const servicioData = SERVICIOS.find(s => s.id === servicioSlug);
  const planData = servicioData && planIndex >= 0 ? servicioData.planes[planIndex] : null;

  const alertas = useMemo(() => validarAntesDeFirmar(contrato), [contrato]);
  const alertasCriticas = alertas.filter(a => a.nivel === 'critica');
  const alertasAdvertencia = alertas.filter(a => a.nivel === 'advertencia');

  const getIconoAlerta = (nivel: NivelAlerta) => {
    switch (nivel) {
      case 'critica': return <AlertCircle size={16} className="text-red-500" />;
      case 'advertencia': return <AlertTriangle size={16} className="text-amber-500" />;
      case 'info': return <Info size={16} className="text-blue-400" />;
    }
  };

  const getEstiloAlerta = (nivel: NivelAlerta) => {
    switch (nivel) {
      case 'critica': return 'bg-red-500/10 border-red-500/30 text-red-300';
      case 'advertencia': return 'bg-amber-500/10 border-amber-500/30 text-amber-300';
      case 'info': return 'bg-blue-500/10 border-blue-500/30 text-blue-300';
    }
  };

  useEffect(() => {
    const fecha = new Date();
    const num = `PLG-${fecha.getFullYear()}${String(fecha.getMonth() + 1).padStart(2, '0')}${String(fecha.getDate()).padStart(2, '0')}-${String(Math.floor(Math.random() * 1000)).padStart(3, '0')}`;
    setNumeroContrato(num);

    if (esEdicion) {
      obtenerContratoPorId(id || '').then(existente => {
        if (existente) {
          setContrato(existente);
          setNumeroContrato(existente.numeroContrato);
          setServicioSlug(existente.servicio.slug || '');
          const svc = SERVICIOS.find(s => s.id === existente.servicio.slug);
          if (svc) {
            const idx = svc.planes.findIndex(p => p.nombre === existente.servicio.plan);
            setPlanIndex(idx >= 0 ? idx : -1);
          }
        }
      });
    }
  }, [id, esEdicion]);

  useEffect(() => {
    if (planData) {
      setContrato(prev => ({
        ...prev,
        servicio: {
          ...prev.servicio!,
          slug: servicioSlug,
          tipo: servicioData!.nombre,
          plan: planData.nombre,
          precioTotal: planData.precio,
          incluye: planData.incluye,
          descripcion: planData.incluye.join('. '),
        }
      }));
      setPrecioPersonalizado(false);
    }
  }, [servicioSlug, planIndex]);

  const handleCuotasChange = (formaPago: string) => {
    const precio = contrato.servicio?.precioTotal || 0;
    let cuotas: { monto: number; fecha: string; estado: 'pendiente' | 'pagado' }[] = [];
    let descuento = 0;

    if (formaPago.includes('Contado')) {
      descuento = Math.round(precio * 0.1);
      cuotas = [{ monto: precio - descuento, fecha: new Date().toISOString().split('T')[0], estado: 'pendiente' }];
    } else if (formaPago.includes('2 cuotas')) {
      cuotas = [
        { monto: Math.round(precio * 0.5), fecha: new Date().toISOString().split('T')[0], estado: 'pendiente' },
        { monto: Math.round(precio * 0.5), fecha: '', estado: 'pendiente' },
      ];
    } else if (formaPago.includes('3 cuotas')) {
      cuotas = Array(3).fill(null).map(() => ({
        monto: Math.round(precio / 3),
        fecha: '',
        estado: 'pendiente' as const,
      }));
    } else if (formaPago.includes('6 cuotas')) {
      cuotas = Array(6).fill(null).map(() => ({
        monto: Math.round(precio / 6),
        fecha: '',
        estado: 'pendiente' as const,
      }));
    }

    setContrato(prev => ({
      ...prev,
      pago: { ...prev.pago!, formaPago, cuotas, descuentoAplicado: descuento }
    }));
  };

  const handleGuardar = async (estado: string = 'borrador') => {
    const nuevoContrato: Contrato = {
      id: esEdicion ? id! : Date.now().toString(),
      numeroContrato,
      fechaCreacion: new Date().toISOString(),
      estado: estado as any,
      prestador: contrato.prestador!,
      cliente: contrato.cliente!,
      servicio: contrato.servicio!,
      bonosValor: contrato.bonosValor || [],
      versionContrato: contrato.versionContrato || 'blindada',
      pago: contrato.pago!,
      fechaInicio: contrato.fechaInicio || '',
      fechaEntregaEstimada: contrato.fechaEntregaEstimada || '',
      firma: { qrCode: numeroContrato },
      tareas: contrato.tareas || [],
      notasInternas: contrato.notasInternas || '',
    };

    try {
      if (esEdicion) {
        await actualizarContrato(id || '', nuevoContrato);
      } else {
        await crearContrato(nuevoContrato);
      }
      navigate('/admin');
    } catch (e) {
      console.error('Error guardando contrato:', e);
      alert('Error al guardar el contrato');
    }
  };

  const handleEnviarParaFirma = () => {
    if (alertasCriticas.length > 0) {
      alert('Hay alertas críticas que bloquean el envío a firma. Revisa las validaciones.');
      return;
    }
    handleGuardar('pendiente_firma');
  };

  const formatearPrecio = (precio: number) => {
    return new Intl.NumberFormat('es-CO', {
      style: 'currency', currency: 'COP', minimumFractionDigits: 0,
    }).format(precio);
  };

  return (
    <div className="bg-black min-h-screen text-white font-spartan">
      <Seo
        title={`${esEdicion ? 'Editar' : 'Nuevo'} Contrato | ${SITE.shortName}`}
        description="Crear o editar contrato de prestación de servicios"
        path="/admin/contrato/nuevo"
      />

      <div className="bg-neutral-900 border-b border-white/10 py-4">
        <div className="container mx-auto px-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <button onClick={() => navigate('/admin')} className="text-gray-400 hover:text-white transition-colors">
                <ArrowLeft size={20} />
              </button>
              <div>
                <h1 className="text-xl font-black uppercase flex items-center gap-2">
                  <FileText className="text-neon-red" />
                  {esEdicion ? 'Editar Contrato' : 'Nuevo Contrato'}
                </h1>
                <p className="text-gray-500 text-xs font-mono">{numeroContrato}</p>
              </div>
            </div>
            <div className="flex gap-2">
              <button onClick={() => handleGuardar('borrador')} className="flex items-center gap-2 px-4 py-2 border border-white/20 rounded-lg text-sm hover:border-white/40 transition-colors">
                <Save size={14} /> Guardar Borrador
              </button>
              <button onClick={handleEnviarParaFirma} className="flex items-center gap-2 bg-neon-red px-4 py-2 rounded-lg text-sm font-bold hover:bg-neon-red/80 transition-colors">
                <Send size={14} /> Enviar para Firma
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-6 py-8">
        {/* Alertas de validación */}
        {alertas.length > 0 && (
          <div className="mb-6 space-y-3">
            <div className="flex items-center gap-2 text-sm font-bold text-gray-400 uppercase tracking-wider">
              <Shield size={16} />
              Validación del Contrato
              {alertasCriticas.length > 0 && (
                <span className="bg-red-500/20 text-red-400 px-2 py-0.5 rounded-full text-xs">
                  {alertasCriticas.length} bloqueante(s)
                </span>
              )}
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {alertas.map(alerta => (
                <div key={alerta.id} className={`border rounded-lg p-3 ${getEstiloAlerta(alerta.nivel)}`}>
                  <div className="flex items-start gap-2">
                    {getIconoAlerta(alerta.nivel)}
                    <div className="flex-1 min-w-0">
                      <p className="font-bold text-sm">{alerta.titulo}</p>
                      <p className="text-xs opacity-80 mt-1">{alerta.mensaje}</p>
                      {alerta.accion && (
                        <p className="text-xs mt-2 opacity-70">
                          <span className="font-bold">Acción:</span> {alerta.accion}
                        </p>
                      )}
                      {alerta.clause && (
                        <p className="text-xs mt-1 opacity-50 font-mono">{alerta.clause}</p>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Selector de versión */}
        <div className="mb-6 bg-neutral-900/50 border border-white/10 rounded-xl p-4">
          <div className="flex items-center gap-3 mb-3">
            <Shield size={18} className="text-neon-red" />
            <h3 className="font-bold text-sm uppercase">Versión del Contrato</h3>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            <button
              type="button"
              onClick={() => setContrato(prev => ({ ...prev, versionContrato: 'ligera' }))}
              className={`border rounded-lg p-4 text-left transition-all ${
                contrato.versionContrato === 'ligera'
                  ? 'border-neon-red bg-neon-red/10'
                  : 'border-white/10 hover:border-white/30'
              }`}
            >
              <div className="flex items-center gap-2 mb-2">
                <Zap size={16} className="text-green-400" />
                <span className="font-bold text-sm">LIGERA</span>
                <span className="text-xs text-gray-500">(hasta ~$2M)</span>
              </div>
              <p className="text-xs text-gray-400">
                10 cláusulas. Penalidad 15%. Sin gastos de cobranza. Confidencialidad 1 año.
                Para clientes conocidos y montos bajos.
              </p>
            </button>
            <button
              type="button"
              onClick={() => setContrato(prev => ({ ...prev, versionContrato: 'blindada' }))}
              className={`border rounded-lg p-4 text-left transition-all ${
                contrato.versionContrato === 'blindada'
                  ? 'border-neon-red bg-neon-red/10'
                  : 'border-white/10 hover:border-white/30'
              }`}
            >
              <div className="flex items-center gap-2 mb-2">
                <Shield size={16} className="text-red-400" />
                <span className="font-bold text-sm">BLINDADA</span>
                <span className="text-xs text-gray-500">(montos altos / nuevos)</span>
              </div>
              <p className="text-xs text-gray-400">
                16 cláusulas. Penalidad 30%. Gastos de cobranza 20%. Non-solicitation.
                Mérito ejecutivo directo. Para clientes nuevos y montos altos.
              </p>
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 space-y-6">
            {/* Datos del Cliente */}
            <div className="bg-neutral-900/50 border border-white/10 rounded-xl p-6">
              <h2 className="flex items-center gap-2 font-bold text-lg mb-4">
                <User size={18} className="text-neon-red" /> Datos del Cliente
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm text-gray-400 mb-1">Nombre completo *</label>
                  <input type="text" value={contrato.cliente?.nombre || ''}
                    onChange={(e) => setContrato(prev => ({ ...prev, cliente: { ...prev.cliente!, nombre: e.target.value } }))}
                    className="w-full bg-black/50 border border-white/10 rounded-lg px-4 py-2 text-sm focus:outline-none focus:border-neon-red/50" placeholder="Nombre del cliente" />
                </div>
                <div>
                  <label className="block text-sm text-gray-400 mb-1">NIT/Cédula *</label>
                  <input type="text" value={contrato.cliente?.nitCedula || ''}
                    onChange={(e) => setContrato(prev => ({ ...prev, cliente: { ...prev.cliente!, nitCedula: e.target.value } }))}
                    className="w-full bg-black/50 border border-white/10 rounded-lg px-4 py-2 text-sm focus:outline-none focus:border-neon-red/50" placeholder="Número de documento" />
                </div>
                <div>
                  <label className="block text-sm text-gray-400 mb-1">Dirección</label>
                  <input type="text" value={contrato.cliente?.direccion || ''}
                    onChange={(e) => setContrato(prev => ({ ...prev, cliente: { ...prev.cliente!, direccion: e.target.value } }))}
                    className="w-full bg-black/50 border border-white/10 rounded-lg px-4 py-2 text-sm focus:outline-none focus:border-neon-red/50" placeholder="Dirección" />
                </div>
                <div>
                  <label className="block text-sm text-gray-400 mb-1">Teléfono *</label>
                  <input type="tel" value={contrato.cliente?.telefono || ''}
                    onChange={(e) => setContrato(prev => ({ ...prev, cliente: { ...prev.cliente!, telefono: e.target.value } }))}
                    className="w-full bg-black/50 border border-white/10 rounded-lg px-4 py-2 text-sm focus:outline-none focus:border-neon-red/50" placeholder="+57 XXX XXX XXXX" />
                </div>
                <div className="md:col-span-2">
                  <label className="block text-sm text-gray-400 mb-1">Email *</label>
                  <input type="email" value={contrato.cliente?.email || ''}
                    onChange={(e) => setContrato(prev => ({ ...prev, cliente: { ...prev.cliente!, email: e.target.value } }))}
                    className="w-full bg-black/50 border border-white/10 rounded-lg px-4 py-2 text-sm focus:outline-none focus:border-neon-red/50" placeholder="correo@ejemplo.com" />
                </div>
              </div>
            </div>

            {/* Servicio y Plan */}
            <div className="bg-neutral-900/50 border border-white/10 rounded-xl p-6">
              <h2 className="flex items-center gap-2 font-bold text-lg mb-4">
                <Briefcase size={18} className="text-neon-red" /> Servicio
              </h2>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm text-gray-400 mb-1">Tipo de servicio *</label>
                  <select value={servicioSlug}
                    onChange={(e) => { setServicioSlug(e.target.value); setPlanIndex(-1); }}
                    className="w-full bg-black/50 border border-white/10 rounded-lg px-4 py-2 text-sm focus:outline-none focus:border-neon-red/50">
                    <option value="">Seleccionar servicio...</option>
                    {SERVICIOS.map(s => (
                      <option key={s.id} value={s.id}>{s.nombre}</option>
                    ))}
                  </select>
                </div>

                {/* Planes del servicio seleccionado */}
                {servicioData && servicioData.planes.length > 0 && (
                  <div>
                    <label className="block text-sm text-gray-400 mb-2">Plan *</label>
                    <div className="grid gap-3">
                      {servicioData.planes.map((plan, idx) => (
                        <button
                          key={idx}
                          onClick={() => setPlanIndex(idx)}
                          className={`w-full text-left border rounded-lg p-4 transition-all ${
                            planIndex === idx
                              ? 'border-neon-red bg-neon-red/10'
                              : 'border-white/10 hover:border-white/30'
                          }`}
                        >
                          <div className="flex items-center justify-between mb-2">
                            <span className="font-bold">{plan.nombre}</span>
                            <span className="text-neon-red font-black">{formatearPrecio(plan.precio)}</span>
                          </div>
                          <p className="text-xs text-gray-500 mb-2">{plan.periodo}</p>
                          <div className="flex flex-wrap gap-1">
                            {plan.incluye.map((item, i) => (
                              <span key={i} className="text-[10px] bg-white/5 px-2 py-0.5 rounded">
                                {item}
                              </span>
                            ))}
                          </div>
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                {servicioData && servicioData.planes.length === 0 && (
                  <div className="bg-black/30 border border-white/10 rounded-lg p-4">
                    <p className="text-sm text-gray-400 mb-2">Cotización personalizada — ingresa el precio manualmente</p>
                    <input type="number" value={contrato.servicio?.precioTotal || ''}
                      onChange={(e) => setContrato(prev => ({
                        ...prev,
                        servicio: { ...prev.servicio!, precioTotal: parseInt(e.target.value) || 0, slug: servicioSlug, tipo: servicioData.nombre }
                      }))}
                      className="w-full bg-black/50 border border-white/10 rounded-lg px-4 py-2 text-sm" placeholder="Precio en COP" />
                  </div>
                )}

                {planData && (
                  <div className="bg-black/30 border border-white/10 rounded-lg p-4">
                    <p className="text-xs text-gray-500 mb-1">Lo que incluye este plan:</p>
                    <ul className="space-y-1">
                      {planData.incluye.map((item, i) => (
                        <li key={i} className="text-sm flex items-center gap-2">
                          <CheckCircle size={12} className="text-green-500" /> {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                <div>
                  <label className="block text-sm text-gray-400 mb-1">Valor agregado / Bonos (opcional)</label>
                  <p className="text-xs text-gray-500 mb-2">Extras de alto valor que incluyes sin costo adicional</p>
                  {(contrato.bonosValor || []).map((bono, idx) => (
                    <div key={idx} className="flex items-center gap-2 mb-2">
                      <input type="text" value={bono}
                        onChange={(e) => {
                          const nuevos = [...(contrato.bonosValor || [])];
                          nuevos[idx] = e.target.value;
                          setContrato(prev => ({ ...prev, bonosValor: nuevos }));
                        }}
                        className="flex-1 bg-black/50 border border-white/10 rounded-lg px-4 py-2 text-sm focus:outline-none focus:border-neon-red/50"
                        placeholder="Ej: Configuración de Google Analytics incluida" />
                      <button type="button" onClick={() => {
                        const nuevos = (contrato.bonosValor || []).filter((_, i) => i !== idx);
                        setContrato(prev => ({ ...prev, bonosValor: nuevos }));
                      }} className="text-red-500 hover:text-red-400"><X size={16} /></button>
                    </div>
                  ))}
                  <button type="button" onClick={() => setContrato(prev => ({ ...prev, bonosValor: [...(prev.bonosValor || []), ''] }))}
                    className="text-xs text-neon-red hover:text-neon-red/80 flex items-center gap-1 mt-1">
                    <Plus size={14} /> Agregar bono
                  </button>
                </div>

                <div>
                  <label className="block text-sm text-gray-400 mb-1">Descripción / notas del alcance</label>
                  <textarea value={contrato.servicio?.descripcion || ''}
                    onChange={(e) => setContrato(prev => ({ ...prev, servicio: { ...prev.servicio!, descripcion: e.target.value } }))}
                    rows={3}
                    className="w-full bg-black/50 border border-white/10 rounded-lg px-4 py-2 text-sm focus:outline-none focus:border-neon-red/50"
                    placeholder="Detalles adicionales del alcance..." />
                </div>
              </div>
            </div>

            {/* Pago */}
            <div className="bg-neutral-900/50 border border-white/10 rounded-xl p-6">
              <h2 className="flex items-center gap-2 font-bold text-lg mb-4">
                <CreditCard size={18} className="text-neon-red" /> Pago
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm text-gray-400 mb-1">Forma de pago *</label>
                  <select value={contrato.pago?.formaPago || ''}
                    onChange={(e) => handleCuotasChange(e.target.value)}
                    className="w-full bg-black/50 border border-white/10 rounded-lg px-4 py-2 text-sm focus:outline-none focus:border-neon-red/50">
                    <option value="">Seleccionar...</option>
                    {FORMAS_PAGO.map(fp => <option key={fp} value={fp}>{fp}</option>)}
                  </select>
                </div>
                <div>
                  <label className="block text-sm text-gray-400 mb-1">Método de pago *</label>
                  <select value={contrato.pago?.metodoPago || ''}
                    onChange={(e) => setContrato(prev => ({ ...prev, pago: { ...prev.pago!, metodoPago: e.target.value } }))}
                    className="w-full bg-black/50 border border-white/10 rounded-lg px-4 py-2 text-sm focus:outline-none focus:border-neon-red/50">
                    <option value="">Seleccionar...</option>
                    {METODOS_PAGO.map(mp => <option key={mp} value={mp}>{mp}</option>)}
                  </select>
                </div>
              </div>

              {contrato.pago?.cuotas && contrato.pago.cuotas.length > 0 && (
                <div className="mt-4">
                  <label className="block text-sm text-gray-400 mb-2">Cuotas</label>
                  <div className="space-y-2">
                    {contrato.pago.cuotas.map((cuota, idx) => (
                      <div key={idx} className="flex items-center gap-3 bg-black/30 rounded-lg p-3">
                        <span className="text-xs font-mono text-gray-500">Cuota {idx + 1}</span>
                        <input type="number" value={cuota.monto}
                          onChange={(e) => {
                            const nuevasCuotas = [...contrato.pago!.cuotas];
                            nuevasCuotas[idx].monto = parseInt(e.target.value) || 0;
                            setContrato(prev => ({ ...prev, pago: { ...prev.pago!, cuotas: nuevasCuotas } }));
                          }}
                          className="flex-1 bg-black/50 border border-white/10 rounded px-3 py-1 text-sm" />
                        <input type="date" value={cuota.fecha}
                          onChange={(e) => {
                            const nuevasCuotas = [...contrato.pago!.cuotas];
                            nuevasCuotas[idx].fecha = e.target.value;
                            setContrato(prev => ({ ...prev, pago: { ...prev.pago!, cuotas: nuevasCuotas } }));
                          }}
                          className="bg-black/50 border border-white/10 rounded px-3 py-1 text-sm" />
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {contrato.pago?.descuentoAplicado ? (
                <div className="mt-3 text-sm text-green-500">
                  Descuento aplicado: {formatearPrecio(contrato.pago.descuentoAplicado)}
                </div>
              ) : null}
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            <div className="bg-neutral-900/50 border border-white/10 rounded-xl p-6">
              <h2 className="flex items-center gap-2 font-bold text-lg mb-4">
                <Calendar size={18} className="text-neon-red" /> Fechas
              </h2>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm text-gray-400 mb-1">Fecha de inicio *</label>
                  <input type="date" value={contrato.fechaInicio || ''}
                    onChange={(e) => setContrato(prev => ({ ...prev, fechaInicio: e.target.value }))}
                    className="w-full bg-black/50 border border-white/10 rounded-lg px-4 py-2 text-sm focus:outline-none focus:border-neon-red/50" />
                </div>
                <div>
                  <label className="block text-sm text-gray-400 mb-1">Fecha entrega estimada *</label>
                  <input type="date" value={contrato.fechaEntregaEstimada || ''}
                    onChange={(e) => setContrato(prev => ({ ...prev, fechaEntregaEstimada: e.target.value }))}
                    className="w-full bg-black/50 border border-white/10 rounded-lg px-4 py-2 text-sm focus:outline-none focus:border-neon-red/50" />
                </div>
              </div>
            </div>

            <div className="bg-neutral-900/50 border border-white/10 rounded-xl p-6">
              <h2 className="font-bold text-lg mb-4">Estado</h2>
              <select value={contrato.estado || 'borrador'}
                onChange={(e) => setContrato(prev => ({ ...prev, estado: e.target.value as any }))}
                className="w-full bg-black/50 border border-white/10 rounded-lg px-4 py-2 text-sm focus:outline-none focus:border-neon-red/50">
                {Object.entries(ESTADOS_CONTRATO).map(([key, { label }]) => (
                  <option key={key} value={key}>{label}</option>
                ))}
              </select>
            </div>

            <div className="bg-neutral-900/50 border border-white/10 rounded-xl p-6">
              <h2 className="font-bold text-lg mb-4">Notas Internas</h2>
              <textarea value={contrato.notasInternas || ''}
                onChange={(e) => setContrato(prev => ({ ...prev, notasInternas: e.target.value }))}
                rows={4}
                className="w-full bg-black/50 border border-white/10 rounded-lg px-4 py-2 text-sm focus:outline-none focus:border-neon-red/50"
                placeholder="Notas privadas sobre el contrato..." />
            </div>

            <div className="bg-neon-red/10 border border-neon-red/30 rounded-xl p-6">
              <h2 className="font-bold text-lg mb-3">Resumen</h2>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-gray-400">Servicio:</span>
                  <span>{contrato.servicio?.tipo || '—'}</span>
                </div>
                {contrato.servicio?.plan && (
                  <div className="flex justify-between">
                    <span className="text-gray-400">Plan:</span>
                    <span>{contrato.servicio.plan}</span>
                  </div>
                )}
                <div className="flex justify-between">
                  <span className="text-gray-400">Precio:</span>
                  <span className="font-bold">{formatearPrecio(contrato.servicio?.precioTotal || 0)}</span>
                </div>
                {contrato.pago?.descuentoAplicado ? (
                  <div className="flex justify-between text-green-500">
                    <span>Descuento:</span>
                    <span>-{formatearPrecio(contrato.pago.descuentoAplicado)}</span>
                  </div>
                ) : null}
                <div className="flex justify-between border-t border-white/10 pt-2 mt-2">
                  <span className="text-gray-400">Total:</span>
                  <span className="font-bold text-lg">
                    {formatearPrecio((contrato.servicio?.precioTotal || 0) - (contrato.pago?.descuentoAplicado || 0))}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ContratoForm;