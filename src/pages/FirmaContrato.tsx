import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { 
  CheckCircle, FileText, Send, Loader2, Download, 
  Shield, Clock, AlertCircle, ChevronDown, ChevronUp,
  Building2, User, CreditCard, Calendar, CheckSquare, Award
} from 'lucide-react';
import Seo from '../seo/Seo';
import { SITE } from '../seo/site';
import { Contrato } from '../types/admin';
import { getDetalleServicio, DetalleServicioContrato } from '../data/detalles-servicios-contrato';
import { generarPDFContrato } from '../lib/generarPDF';
import { enviarContratoPorEmail } from '../lib/email';
import { generarContenidoContrato } from '../data/plantilla-contrato';
import { obtenerContratoPorId, actualizarContrato } from '../lib/contratos';

const FirmaContrato: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const [contrato, setContrato] = useState<Contrato | null>(null);
  const [firmaNombre, setFirmaNombre] = useState('');
  const [firmaCedula, setFirmaCedula] = useState('');
  const [firmaEmail, setFirmaEmail] = useState('');
  const [aceptaTerminos, setAceptaTerminos] = useState(false);
  const [firmaEnviada, setFirmaEnviada] = useState(false);
  const [loading, setLoading] = useState(false);
  const [seccionContrato, setSeccionContrato] = useState<'resumen' | 'completo'>('resumen');
  const [detalle, setDetalle] = useState<DetalleServicioContrato | undefined>();
  const [emailSent, setEmailSent] = useState(false);

  useEffect(() => {
    if (!id) return;
    obtenerContratoPorId(id).then(encontrado => {
      if (encontrado) {
        setContrato(encontrado);
        if (encontrado.servicio.slug && encontrado.servicio.plan) {
          setDetalle(getDetalleServicio(encontrado.servicio.slug, encontrado.servicio.plan));
        }
      }
    });
  }, [id]);

  const handleFirmar = async () => {
    if (!contrato || !firmaNombre || !firmaCedula || !aceptaTerminos) return;
    setLoading(true);

    try {
      const actualizado: Contrato = {
        ...contrato,
        estado: 'firmado',
        firma: {
          ...contrato.firma,
          fechaFirma: new Date().toISOString(),
          ipFirma: 'web',
          nombreFirmante: firmaNombre,
          cedulaFirmante: firmaCedula,
          emailFirmante: firmaEmail,
        },
        cliente: {
          ...contrato.cliente,
          nombre: firmaNombre || contrato.cliente.nombre,
          nitCedula: firmaCedula || contrato.cliente.nitCedula,
          email: firmaEmail || contrato.cliente.email,
        },
      };
      await actualizarContrato(contrato.id, actualizado);
      setContrato(actualizado);

      try {
        const enviado = await enviarContratoPorEmail(actualizado);
        setEmailSent(enviado);
      } catch {
        setEmailSent(false);
      }
    } catch (e) {
      console.error('Error firmando contrato:', e);
    }

    setLoading(false);
    setFirmaEnviada(true);
  };

  const descargarPDF = () => {
    if (!contrato) return;
    generarPDFContrato(contrato);
  };

  const formatearPrecio = (precio: number) => {
    return new Intl.NumberFormat('es-CO', {
      style: 'currency', currency: 'COP', minimumFractionDigits: 0,
    }).format(precio);
  };

  if (!contrato) {
    return (
      <div className="bg-black min-h-screen text-white font-spartan flex items-center justify-center">
        <div className="text-center">
          <FileText size={48} className="mx-auto text-gray-600 mb-4" />
          <h2 className="text-xl font-bold mb-2">Contrato no encontrado</h2>
          <p className="text-gray-400 text-sm">El enlace puede haber expirado o ser inválido.</p>
        </div>
      </div>
    );
  }

  if (firmaEnviada) {
    return (
      <div className="bg-black min-h-screen text-white font-spartan flex items-center justify-center">
        <Seo title={`Firmado | ${contrato.numeroContrato}`} description="Contrato firmado exitosamente" path={`/firma/${id}`} />
        <div className="text-center max-w-lg">
          <CheckCircle size={72} className="mx-auto text-green-500 mb-4" />
          <h1 className="text-3xl font-black uppercase mb-2">Contrato Firmado</h1>
          <p className="text-gray-400 mb-6">
            Gracias, <strong className="text-white">{firmaNombre}</strong>. Tu firma ha sido registrada exitosamente.
          </p>
          
          <div className="bg-neutral-900/50 border border-white/10 rounded-xl p-6 mb-6 text-left">
            <h3 className="font-bold text-sm mb-3 text-gray-400">RESUMEN DE LA FIRMA</h3>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-gray-500">Contrato:</span>
                <span className="font-mono">{contrato.numeroContrato}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-500">Fecha:</span>
                <span>{new Date().toLocaleDateString('es-CO', { year: 'numeric', month: 'long', day: 'numeric' })}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-500">Hora:</span>
                <span>{new Date().toLocaleTimeString('es-CO', { hour: '2-digit', minute: '2-digit' })}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-500">Servicio:</span>
                <span>{contrato.servicio.tipo}{contrato.servicio.plan ? ` - ${contrato.servicio.plan}` : ''}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-500">Valor:</span>
                <span className="font-bold text-neon-red">{formatearPrecio(contrato.servicio.precioTotal)}</span>
              </div>
            </div>
          </div>

          {emailSent && (
            <div className="bg-green-500/10 border border-green-500/30 rounded-lg p-3 mb-4 text-sm text-green-400">
              Se envió una copia del contrato a <strong>{contrato.cliente.email}</strong>
            </div>
          )}

          <button onClick={descargarPDF}
            className="w-full flex items-center justify-center gap-2 bg-neon-red text-white font-bold py-4 rounded-xl text-lg hover:bg-neon-red/80">
            <Download size={20} /> Descargar Contrato PDF
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-black min-h-screen text-white font-spartan">
      <Seo
        title={`Firmar Contrato ${contrato.numeroContrato} | ${SITE.shortName}`}
        description="Firma digital del contrato de servicios"
        path={`/firma/${id}`}
      />

      {/* Header */}
      <div className="bg-neutral-900 border-b border-white/10">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-neon-red rounded-lg flex items-center justify-center">
              <FileText size={20} />
            </div>
            <div>
              <h1 className="text-lg font-black uppercase">Contrato de Servicios</h1>
              <p className="text-gray-500 text-xs font-mono">{contrato.numeroContrato}</p>
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8 max-w-4xl">
        {/* Resumen del servicio */}
        <div className="bg-neutral-900/50 border border-white/10 rounded-xl p-6 mb-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="flex items-start gap-3">
              <Building2 size={20} className="text-neon-red shrink-0 mt-1" />
              <div>
                <p className="text-xs text-gray-500 mb-1">PRESTADOR</p>
                <p className="font-bold text-sm">{contrato.prestador.empresa}</p>
                <p className="text-gray-400 text-xs">{contrato.prestador.nombre}</p>
                <p className="text-gray-500 text-xs">NIT: {contrato.prestador.nit}</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <User size={20} className="text-neon-red shrink-0 mt-1" />
              <div>
                <p className="text-xs text-gray-500 mb-1">CLIENTE</p>
                <p className="font-bold text-sm">{contrato.cliente.nombre || 'Por confirmar'}</p>
                <p className="text-gray-400 text-xs">{contrato.cliente.email}</p>
                <p className="text-gray-500 text-xs">{contrato.cliente.telefono}</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <CreditCard size={20} className="text-neon-red shrink-0 mt-1" />
              <div>
                <p className="text-xs text-gray-500 mb-1">VALOR TOTAL</p>
                <p className="font-black text-xl text-neon-red">{formatearPrecio(contrato.servicio.precioTotal)}</p>
                <p className="text-gray-400 text-xs">{contrato.servicio.tipo}</p>
                {contrato.servicio.plan && <p className="text-gray-500 text-xs">Plan: {contrato.servicio.plan}</p>}
              </div>
            </div>
          </div>
        </div>

        {/* Detalle del servicio */}
        {detalle && (
          <div className="bg-neutral-900/50 border border-white/10 rounded-xl p-6 mb-6">
            <h2 className="font-bold mb-4 flex items-center gap-2">
              <CheckSquare size={18} className="text-neon-red" />
              Qué incluye este servicio
            </h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <h3 className="text-sm font-bold text-green-400 mb-2">INCLUYE:</h3>
                <ul className="space-y-1.5">
                  {detalle.queIncluye.map((item, i) => (
                    <li key={i} className="text-sm text-gray-300 flex items-start gap-2">
                      <CheckCircle size={14} className="text-green-500 shrink-0 mt-0.5" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
              
              {detalle.queNoIncluye.length > 0 && (
                <div>
                  <h3 className="text-sm font-bold text-red-400 mb-2">NO INCLUYE:</h3>
                  <ul className="space-y-1.5">
                    {detalle.queNoIncluye.map((item, i) => (
                      <li key={i} className="text-sm text-gray-400 flex items-start gap-2">
                        <AlertCircle size={14} className="text-red-500 shrink-0 mt-0.5" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {(contrato.bonosValor && contrato.bonosValor.length > 0) && (
                <div className="mt-4 pt-4 border-t border-white/10">
                  <h3 className="text-sm font-bold text-yellow-400 mb-2">VALOR AGREGADO INCLUIDO:</h3>
                  <ul className="space-y-1.5">
                    {contrato.bonosValor.map((item, i) => (
                      <li key={i} className="text-sm text-gray-300 flex items-start gap-2">
                        <Award size={14} className="text-yellow-500 shrink-0 mt-0.5" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>

            {detalle.formatosEntrega.length > 0 && (
              <div className="mt-4 pt-4 border-t border-white/10">
                <h3 className="text-sm font-bold text-gray-400 mb-2">FORMATOS DE ENTREGA:</h3>
                <div className="flex flex-wrap gap-2">
                  {detalle.formatosEntrega.map((formato, i) => (
                    <span key={i} className="px-2 py-1 bg-white/5 rounded text-xs text-gray-300">{formato}</span>
                  ))}
                </div>
              </div>
            )}

            {detalle.revisiones && (
              <div className="mt-4 pt-4 border-t border-white/10">
                <p className="text-sm"><span className="text-gray-500">Revisiones:</span> <span className="text-gray-300">{detalle.revisiones}</span></p>
              </div>
            )}

            {detalle.tiemposEntrega && (
              <div className="mt-2">
                <p className="text-sm flex items-center gap-2">
                  <Clock size={14} className="text-neon-red" />
                  <span className="text-gray-500">Plazo de entrega:</span> 
                  <span className="text-gray-300">{detalle.tiemposEntrega}</span>
                </p>
              </div>
            )}
          </div>
        )}

        {/* Contrato completo */}
        <div className="bg-neutral-900/50 border border-white/10 rounded-xl mb-6">
          <button 
            onClick={() => setSeccionContrato(seccionContrato === 'resumen' ? 'completo' : 'resumen')}
            className="w-full flex items-center justify-between p-4 hover:bg-white/5 transition-colors"
          >
            <span className="font-bold flex items-center gap-2">
              <FileText size={18} className="text-neon-red" />
              {seccionContrato === 'resumen' ? 'Ver contrato completo' : 'Ocultar contrato'}
            </span>
            {seccionContrato === 'resumen' ? <ChevronDown size={18} /> : <ChevronUp size={18} />}
          </button>
          
          {seccionContrato === 'completo' && (
            <div className="p-4 border-t border-white/10 max-h-[60vh] overflow-y-auto">
              <pre className="whitespace-pre-wrap text-sm text-gray-300 font-spartan leading-relaxed">
                {generarContenidoContrato(contrato)}
              </pre>
            </div>
          )}
        </div>

        {/* Formulario de firma */}
        <div className="bg-neutral-900/50 border border-white/10 rounded-xl p-6 mb-6">
          <h2 className="font-bold mb-4 flex items-center gap-2">
            <Shield size={18} className="text-neon-red" />
            Datos del Cliente que Firma
          </h2>
          <div className="space-y-4">
            <div>
              <label className="block text-sm text-gray-400 mb-1">Nombre completo *</label>
              <input type="text" value={firmaNombre}
                onChange={(e) => setFirmaNombre(e.target.value)}
                className="w-full bg-black/50 border border-white/10 rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-neon-red/50 transition-colors"
                placeholder="Nombre como aparece en el documento de identidad" />
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm text-gray-400 mb-1">Cédula / NIT *</label>
                <input type="text" value={firmaCedula}
                  onChange={(e) => setFirmaCedula(e.target.value)}
                  className="w-full bg-black/50 border border-white/10 rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-neon-red/50 transition-colors"
                  placeholder="Número de documento" />
              </div>
              <div>
                <label className="block text-sm text-gray-400 mb-1">Email *</label>
                <input type="email" value={firmaEmail}
                  onChange={(e) => setFirmaEmail(e.target.value)}
                  className="w-full bg-black/50 border border-white/10 rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-neon-red/50 transition-colors"
                  placeholder="correo@ejemplo.com" />
              </div>
            </div>
          </div>
        </div>

        {/* Aceptación */}
        <div className="bg-neutral-900/50 border border-white/10 rounded-xl p-6 mb-6">
          <label className="flex items-start gap-3 cursor-pointer">
            <input type="checkbox" checked={aceptaTerminos}
              onChange={(e) => setAceptaTerminos(e.target.checked)}
              className="mt-1 rounded" />
            <span className="text-sm text-gray-300 leading-relaxed">
              He leído, entendido y acepto los términos y condiciones del presente contrato de prestación de servicios digitales
              con <strong className="text-white">Plago Corporation</strong>, identificado con NIT {contrato.prestador.nit}, y me 
              comprometo a cumplir con las obligaciones aquí establecidas. Declaro ser mayor de edad y estar en pleno uso de mis facultades.
              <span className="block mt-2 text-xs text-gray-500">
                Al firmar, aceptas que esta firma digital tiene la misma validez que una firma autógrafa conforme a la legislación colombiana.
              </span>
            </span>
          </label>
        </div>

        {/* Botones */}
        <div className="flex flex-col sm:flex-row gap-3">
          <button onClick={descargarPDF}
            className="flex-1 flex items-center justify-center gap-2 py-4 border border-white/20 rounded-xl text-sm hover:border-neon-red/50 transition-colors">
            <Download size={18} /> Descargar PDF
          </button>
          <button onClick={handleFirmar}
            disabled={!firmaNombre || !firmaCedula || !aceptaTerminos || loading}
            className="flex-1 flex items-center justify-center gap-2 bg-neon-red text-white font-bold py-4 rounded-xl text-lg hover:bg-neon-red/80 transition-colors disabled:opacity-50 disabled:cursor-not-allowed">
            {loading ? (
              <><Loader2 size={20} className="animate-spin" /> Procesando...</>
            ) : (
              <><Send size={20} /> Firmar Contrato</>
            )}
          </button>
        </div>

        <p className="text-center text-xs text-gray-500 mt-6">
          Esta firma digital es legalmente válida en Colombia según la Ley 527 de 1999 y el Decreto 2364 de 2019.
        </p>
      </div>
    </div>
  );
};

export default FirmaContrato;
