import emailjs from '@emailjs/browser';
import { Contrato } from '../types/admin';
import { contratoFirma } from './email/templates';

const EMAILJS_SERVICE_ID = import.meta.env.VITE_EMAILJS_SERVICE_ID || '';
const EMAILJS_TEMPLATE_ID = import.meta.env.VITE_EMAILJS_TEMPLATE_ID || '';
const EMAILJS_PUBLIC_KEY = import.meta.env.VITE_EMAILJS_PUBLIC_KEY || '';

/**
 * Construye el correo de firma de contrato a partir del sistema de plantillas
 * compartido (`src/lib/email/`). Antes este archivo tenía su propio HTML de
 * ~8 KB en una sola línea, que se fue desincronizando del resto de correos.
 */
const construirCorreoContrato = (contrato: Contrato, linkFirma: string) =>
  contratoFirma({
    nombre: contrato.cliente.nombre,
    numeroContrato: contrato.numeroContrato,
    servicio: contrato.servicio.tipo,
    plan: contrato.servicio.plan || undefined,
    precioTotal: contrato.servicio.precioTotal,
    fechaInicio: contrato.fechaInicio,
    fechaEntrega: contrato.fechaEntregaEstimada,
    linkFirma,
    prestadorNombre: contrato.prestador.nombre,
    prestadorEmpresa: contrato.prestador.empresa,
    prestadorWhatsapp: contrato.prestador.whatsapp,
    prestadorEmail: contrato.prestador.email,
  });

export const enviarContratoPorEmail = async (contrato: Contrato): Promise<boolean> => {
  if (!EMAILJS_SERVICE_ID || !EMAILJS_TEMPLATE_ID || !EMAILJS_PUBLIC_KEY) {
    console.warn('[plago] EmailJS no configurado. Abriendo mailto: como alternativa.');
    abrirMailto(contrato);
    return false;
  }

  try {
    const linkFirma = `${window.location.origin}/firma/${contrato.id}`;
    const correo = construirCorreoContrato(contrato, linkFirma);

    const templateParams = {
      to_name: contrato.cliente.nombre,
      to_email: contrato.cliente.email,
      from_name: contrato.prestador.empresa,
      from_email: contrato.prestador.email,
      contrato_numero: contrato.numeroContrato,
      servicio_tipo: contrato.servicio.tipo,
      servicio_plan: contrato.servicio.plan || 'N/A',
      precio_total: `$${contrato.servicio.precioTotal.toLocaleString('es-CO')} COP`,
      fecha_inicio: contrato.fechaInicio || 'Por definir',
      fecha_entrega: contrato.fechaEntregaEstimada || 'Por definir',
      link_firma: linkFirma,
      prestador_nombre: contrato.prestador.nombre,
      prestador_empresa: contrato.prestador.empresa,
      prestador_whatsapp: contrato.prestador.whatsapp,
      prestador_email: contrato.prestador.email,
      subject: correo.subject,
      preheader: correo.preheader,
      message: correo.html,
      /** Alternativa en texto plano: mejora entregabilidad y clientes sin HTML. */
      message_text: correo.text,
    };

    await emailjs.send(
      EMAILJS_SERVICE_ID,
      EMAILJS_TEMPLATE_ID,
      templateParams,
      EMAILJS_PUBLIC_KEY
    );

    return true;
  } catch (error) {
    console.error('[plago] Error enviando email:', error);
    abrirMailto(contrato);
    return false;
  }
};

const abrirMailto = (contrato: Contrato) => {
  const linkFirma = `${window.location.origin}/firma/${contrato.id}`;
  const correo = construirCorreoContrato(contrato, linkFirma);
  const mailtoUrl = `mailto:${contrato.cliente.email}?subject=${encodeURIComponent(correo.subject)}&body=${encodeURIComponent(correo.text)}`;
  window.open(mailtoUrl, '_blank');
};

export const enviarEmail = async (contrato: Contrato): Promise<void> => {
  await enviarContratoPorEmail(contrato);
};
