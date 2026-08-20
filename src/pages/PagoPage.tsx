import React, { useEffect, useRef, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, CreditCard, CheckCircle, XCircle, Loader2 } from 'lucide-react';
import Seo from '../seo/Seo';
import { SITE } from '../seo/site';
import { useAuth } from '../context/AuthContext';
import { Contrato } from '../types/admin';
import { buscarContratoPorEmail, actualizarContrato } from '../lib/contratos';

const WOMPI_PUBLIC_KEY = import.meta.env.VITE_WOMPI_PUBLIC_KEY || 'pub_prod_j9viH5wmOTLiScD9XpXTD4MyMZcyeRFs';
const WOMPI_INTEGRITY = import.meta.env.VITE_WOMPI_INTEGRITY_SECRET || 'prod_integrity_lDcPlkaaiOmhGcbil7IszevGwrnVaVzQ';

declare global {
  interface Window {
    WidgetCheckout?: any;
  }
}

const PagoPage: React.FC = () => {
  const { cuotaIndex } = useParams<{ cuotaIndex: string }>();
  const { user } = useAuth();
  const navigate = useNavigate();
  const [contrato, setContrato] = useState<Contrato | null>(null);
  const [cuota, setCuota] = useState<{ monto: number; fecha: string; estado: string } | null>(null);
  const [processing, setProcessing] = useState(false);
  const [result, setResult] = useState<'success' | 'error' | null>(null);

  useEffect(() => {
    if (!user) return;
    const buscarContrato = async () => {
      const encontrado = await buscarContratoPorEmail(user.email || '');
      if (encontrado && cuotaIndex !== undefined) {
        const idx = parseInt(cuotaIndex);
        if (encontrado.pago.cuotas[idx]) {
          setContrato(encontrado);
          setCuota(encontrado.pago.cuotas[idx]);
        }
      }
    };
    buscarContrato();
  }, [user, cuotaIndex]);

  const handlePay = () => {
    if (!contrato || !cuota || cuotaIndex === undefined) return;
    setProcessing(true);

    // Cargar script de Wompi si no existe
    if (!document.getElementById('wompi-script')) {
      const script = document.createElement('script');
      script.id = 'wompi-script';
      script.src = 'https://checkout.wompi.co/widget.js';
      script.onload = () => openCheckout();
      script.onerror = () => {
        setProcessing(false);
        alert('Error al cargar el pasarela de pago. Intenta de nuevo.');
      };
      document.head.appendChild(script);
    } else {
      openCheckout();
    }
  };

  const openCheckout = async () => {
    if (!contrato || !cuota || cuotaIndex === undefined) return;

    const reference = `${contrato.numeroContrato}-CUOTA${parseInt(cuotaIndex) + 1}`;
    const amountInCents = cuota.monto * 100;

    // Calcular firma de integridad: SHA256(reference + amountInCents + currency + integritySecret)
    const raw = `${reference}${amountInCents}COP${WOMPI_INTEGRITY}`;
    const encoder = new TextEncoder();
    const data = encoder.encode(raw);
    const hashBuffer = await crypto.subtle.digest('SHA-256', data);
    const hashArray = Array.from(new Uint8Array(hashBuffer));
    const integritySignature = hashArray.map(b => b.toString(16).padStart(2, '0')).join('');

    const checkout = new window.WidgetCheckout({
      publicKey: WOMPI_PUBLIC_KEY,
      reference: reference,
      amountInCents: amountInCents,
      currency: 'COP',
      signature: { integrity: integritySignature },
      customerData: {
        email: contrato.cliente.email,
        fullName: contrato.cliente.nombre,
        phoneNumber: contrato.cliente.telefono.replace(/\+?57/, ''),
        phoneNumberPrefix: '+57',
        legalId: contrato.cliente.nitCedula.replace(/[^0-9]/g, ''),
        legalIdType: 'CC',
      },
      redirectUrl: `${window.location.origin}/portal`,
    });

    checkout.open(async (result: any) => {
      setProcessing(false);
      if (result.transaction && result.transaction.status === 'APPROVED') {
        // Marcar cuota como pagada en Firestore
        const actualizado = { ...contrato };
        actualizado.pago.cuotas = [...contrato.pago.cuotas];
        actualizado.pago.cuotas[parseInt(cuotaIndex)] = {
          ...actualizado.pago.cuotas[parseInt(cuotaIndex)],
          estado: 'pagado',
        };
        try {
          await actualizarContrato(contrato.id, actualizado);
        } catch (e) {
          console.error('Error actualizando pago:', e);
        }
        setResult('success');
      } else {
        setResult('error');
      }
    });
  };

  if (!contrato || !cuota) {
    return (
      <div className="bg-black min-h-screen flex items-center justify-center">
        <Loader2 className="animate-spin text-neon-red" size={32} />
      </div>
    );
  }

  const formatPrice = (price: number) => new Intl.NumberFormat('es-CO', { style: 'currency', currency: 'COP', minimumFractionDigits: 0 }).format(price);

  return (
    <div className="bg-black min-h-screen text-white font-spartan">
      <Seo
        title={`Pagar Cuota | ${SITE.shortName}`}
        description="Pago seguro vía Wompi"
        path="/portal/pagar"
      />

      <div className="bg-neutral-900 border-b border-white/10 py-4">
        <div className="container mx-auto px-6 flex items-center gap-3">
          <button onClick={() => navigate('/portal/dashboard')} className="text-gray-400 hover:text-white transition-colors">
            <ArrowLeft size={20} />
          </button>
          <h1 className="font-bold">Pago Seguro</h1>
        </div>
      </div>

      <div className="container mx-auto px-6 py-12 max-w-lg">
        {result === 'success' ? (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="text-center"
          >
            <div className="w-20 h-20 bg-green-500/20 rounded-full flex items-center justify-center mx-auto mb-6">
              <CheckCircle size={40} className="text-green-500" />
            </div>
            <h2 className="text-2xl font-black mb-2">¡Pago Aprobado!</h2>
            <p className="text-gray-400 mb-8">Tu cuota ha sido registrada exitosamente.</p>
            <button
              onClick={() => navigate('/portal/dashboard')}
              className="bg-neon-red text-white px-8 py-3 rounded-xl font-bold hover:bg-red-700 transition-colors"
            >
              Volver al Portal
            </button>
          </motion.div>
        ) : result === 'error' ? (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="text-center"
          >
            <div className="w-20 h-20 bg-red-500/20 rounded-full flex items-center justify-center mx-auto mb-6">
              <XCircle size={40} className="text-red-500" />
            </div>
            <h2 className="text-2xl font-black mb-2">Pago No Procesado</h2>
            <p className="text-gray-400 mb-8">El pago no pudo ser completado. Puedes intentar de nuevo.</p>
            <div className="flex gap-4 justify-center">
              <button
                onClick={() => setResult(null)}
                className="bg-neon-red text-white px-6 py-3 rounded-xl font-bold hover:bg-red-700 transition-colors"
              >
                Intentar de Nuevo
              </button>
              <button
                onClick={() => navigate('/portal/dashboard')}
                className="border border-white/20 text-white px-6 py-3 rounded-xl font-bold hover:bg-white/5 transition-colors"
              >
                Volver
              </button>
            </div>
          </motion.div>
        ) : (
          <>
            <div className="bg-neutral-900/50 border border-white/10 rounded-2xl p-6 mb-6">
              <div className="flex items-center gap-3 mb-4">
                <CreditCard size={20} className="text-neon-red" />
                <h2 className="font-bold">Resumen del Pago</h2>
              </div>
              <div className="space-y-3">
                <div className="flex justify-between text-sm">
                  <span className="text-gray-400">Contrato</span>
                  <span className="font-mono">{contrato.numeroContrato}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-400">Concepto</span>
                  <span>Cuota {parseInt(cuotaIndex || '0') + 1}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-400">Fecha</span>
                  <span>{cuota.fecha}</span>
                </div>
                <div className="border-t border-white/10 pt-3 flex justify-between">
                  <span className="font-bold">Total a pagar</span>
                  <span className="text-xl font-black text-neon-red">{formatPrice(cuota.monto)}</span>
                </div>
              </div>
            </div>

            <div className="bg-neutral-900/50 border border-white/10 rounded-2xl p-6 mb-6">
              <h3 className="font-bold mb-3">Métodos de pago disponibles</h3>
              <div className="grid grid-cols-3 gap-3">
                <div className="bg-black/30 border border-white/10 rounded-lg p-3 text-center text-xs text-gray-400">
                  💳 Tarjeta
                </div>
                <div className="bg-black/30 border border-white/10 rounded-lg p-3 text-center text-xs text-gray-400">
                  🏦 PSE
                </div>
                <div className="bg-black/30 border border-white/10 rounded-lg p-3 text-center text-xs text-gray-400">
                  📱 Nequi
                </div>
              </div>
              <p className="text-[10px] text-gray-600 mt-3 text-center">
                Pago seguro procesado por Wompi • Encriptado SSL
              </p>
            </div>

            <button
              onClick={handlePay}
              disabled={processing}
              className="w-full bg-neon-red text-white py-4 rounded-xl font-bold text-lg hover:bg-red-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
            >
              {processing ? (
                <>
                  <Loader2 size={20} className="animate-spin" /> Procesando...
                </>
              ) : (
                <>
                  Pagar {formatPrice(cuota.monto)}
                </>
              )}
            </button>
          </>
        )}
      </div>
    </div>
  );
};

export default PagoPage;
