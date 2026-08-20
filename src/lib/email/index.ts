/**
 * PLAGO CORP — Sistema de email
 * ─────────────────────────────
 * Punto de entrada único. Expone tokens, componentes, plantillas y el catálogo
 * que consume el panel de administración.
 */

export * from './tokens';
export * from './components';
export * from './templates';
export { PROGRAMAS, getPrograma } from './programas';

import { BRAND } from './tokens';
import { PROGRAMAS } from './programas';
import * as T from './templates';
import type { EmailPayload, MarketingData } from './templates';

/** Datos que el panel puede pasar a cualquier plantilla del catálogo. */
export interface CatalogInput extends MarketingData {
  /** Valores específicos de plantillas transaccionales (contrato, pago, ticket…). */
  vars?: Record<string, any>;
}

export type TemplateGroup = 'Captación' | 'Comercial' | 'Operación' | 'Interno';

export interface CatalogEntry {
  id: string;
  label: string;
  desc: string;
  grupo: TemplateGroup;
  /** Los transaccionales no llevan enlace de baja y no deben usarse para campañas. */
  transaccional: boolean;
  render: (input: CatalogInput) => EmailPayload;
}

/** Fecha por defecto para previsualizaciones: hoy + n días, en formato local. */
function enDias(n: number): string {
  const d = new Date();
  d.setDate(d.getDate() + n);
  return d.toLocaleDateString('es-CO', { day: '2-digit', month: 'long', year: 'numeric' });
}

const v = (input: CatalogInput, key: string, fallback: any) =>
  input.vars?.[key] !== undefined && input.vars?.[key] !== '' ? input.vars[key] : fallback;

/* ══════════════════════════════════════════════════════════════
   CATÁLOGO
   ══════════════════════════════════════════════════════════════ */

const GENERALES: CatalogEntry[] = [
  {
    id: 'bienvenida',
    label: 'Bienvenida',
    desc: 'Primer contacto tras dejar datos',
    grupo: 'Captación',
    transaccional: false,
    render: d => T.bienvenida(d),
  },
  {
    id: 'gracias',
    label: 'Gracias / acuse',
    desc: 'Confirmación de mensaje recibido',
    grupo: 'Captación',
    transaccional: true,
    render: d => T.gracias(d),
  },
  {
    id: 'seguimiento',
    label: 'Seguimiento',
    desc: 'El lead no respondió: SÍ / DESPUÉS / NO',
    grupo: 'Comercial',
    transaccional: false,
    render: d => T.seguimiento(d),
  },
  {
    id: 'reactivacion',
    label: 'Reactivación',
    desc: 'Contacto frío, con diagnóstico gratis',
    grupo: 'Comercial',
    transaccional: false,
    render: d => T.reactivacion(d),
  },
  {
    id: 'propuesta',
    label: 'Propuesta',
    desc: 'Cotización formal con vencimiento',
    grupo: 'Comercial',
    transaccional: true,
    render: d => T.propuesta({
      ...d,
      numeroPropuesta: v(d, 'numeroPropuesta', 'PC-2026-018'),
      servicio: d.servicio || 'Página web que vende',
      plan: v(d, 'plan', 'Profesional'),
      precio: d.precio || '$1.200.000 COP',
      incluye: v(d, 'incluye', [
        'Diseño a medida de hasta 6 secciones.',
        'Optimización para Google y velocidad de carga.',
        'Botón de WhatsApp y formulario conectado a tu correo.',
        'Hosting y dominio del primer año.',
        'Capacitación de 1 hora para que la administres tú.',
      ]),
      plazoEntrega: v(d, 'plazoEntrega', '15 días hábiles'),
      fechaLimite: d.fechaLimite || enDias(10),
      linkPropuesta: d.ctaLink,
    }),
  },
  {
    id: 'oferta',
    label: 'Oferta',
    desc: 'Promoción con fecha de cierre y cupos',
    grupo: 'Comercial',
    transaccional: false,
    render: d => T.oferta({
      ...d,
      titulo: v(d, 'titulo', 'Tu web nueva'),
      tituloAcento: v(d, 'tituloAcento', 'antes de fin de mes'),
      precioAntes: v(d, 'precioAntes', '$1.800.000'),
      precio: d.precio || '$1.200.000',
      fechaLimite: d.fechaLimite || enDias(14),
      cupos: v(d, 'cupos', 5),
      beneficios: v(d, 'beneficios', [
        'Diseño completo, no una plantilla con tu logo encima.',
        'Publicada y funcionando en 15 días hábiles.',
        'Hosting y dominio del primer año incluidos.',
        'Capacitación para que la manejes sin depender de nosotros.',
      ]),
    }),
  },
  {
    id: 'auditoria',
    label: 'Auditoría web',
    desc: 'Entrega del diagnóstico con puntaje',
    grupo: 'Comercial',
    transaccional: true,
    render: d => T.auditoria({
      ...d,
      sitio: v(d, 'sitio', 'tunegocio.com'),
      puntaje: Number(v(d, 'puntaje', 42)),
      velocidad: v(d, 'velocidad', '6,4 s'),
      hallazgos: v(d, 'hallazgos', [
        'La página tarda 6,4 segundos en cargar en celular. Más de 3 y la mitad de las visitas se va.',
        'No hay botón de WhatsApp visible sin bajar la pantalla.',
        'No apareces en Google Maps para las búsquedas de tu sector.',
        'El formulario de contacto no envía notificación a nadie.',
        'Las imágenes pesan 4,2 MB en total, sin comprimir.',
      ]),
      linkInforme: d.ctaLink,
    }),
  },
  {
    id: 'caso-exito',
    label: 'Caso de éxito',
    desc: 'Prueba social con métricas y testimonio',
    grupo: 'Comercial',
    transaccional: false,
    render: d => T.casoExito({
      ...d,
      cliente: v(d, 'cliente', 'Colibrí Nail Spa'),
      sector: v(d, 'sector', 'Belleza'),
      problema: v(d, 'problema', 'La agenda vivía en un cuaderno y en tres chats distintos. Cada semana se caían citas por olvido y nadie sabía cuánto facturaba cada técnica.'),
      solucion: v(d, 'solucion', 'Montamos reservas por WhatsApp con confirmación automática, recordatorios el día anterior y un panel de caja que cierra el día solo.'),
      metricas: v(d, 'metricas', [
        { label: 'Menos plantones', value: '-64%' },
        { label: 'Reservas fuera de horario', value: '38%' },
        { label: 'Tiempo en cuadrar caja', value: '4 min' },
        { label: 'Clientas que repiten', value: '+27%' },
      ]),
      testimonio: v(d, 'testimonio', {
        texto: 'Dejé de contestar el celular a las once de la noche y las citas siguen entrando.',
        autor: 'Colibrí Nail Spa',
        cargo: 'Bogotá',
      }),
      linkCaso: d.ctaLink,
    }),
  },
  {
    id: 'academy',
    label: 'Academy',
    desc: 'Confirmación de inscripción al curso',
    grupo: 'Captación',
    transaccional: true,
    render: d => T.academy({
      ...d,
      curso: v(d, 'curso', 'IA aplicada a tu negocio'),
      horas: Number(v(d, 'horas', 18)),
      modulos: Number(v(d, 'modulos', 9)),
      linkCurso: d.ctaLink,
    }),
  },
];

const OPERACION: CatalogEntry[] = [
  {
    id: 'contrato-firma',
    label: 'Contrato por firmar',
    desc: 'Enlace de firma digital',
    grupo: 'Operación',
    transaccional: true,
    render: d => T.contratoFirma({
      nombre: d.nombre,
      numeroContrato: v(d, 'numeroContrato', 'PC-2026-018'),
      servicio: d.servicio || 'Página web que vende',
      plan: v(d, 'plan', 'Profesional'),
      precioTotal: Number(v(d, 'precioTotal', 1200000)),
      fechaInicio: v(d, 'fechaInicio', enDias(3)),
      fechaEntrega: v(d, 'fechaEntrega', enDias(20)),
      linkFirma: v(d, 'linkFirma', `${BRAND.site}/firma/demo`),
      prestadorNombre: v(d, 'prestadorNombre', 'Plago Corp'),
      prestadorEmpresa: v(d, 'prestadorEmpresa', BRAND.name),
      prestadorWhatsapp: v(d, 'prestadorWhatsapp', BRAND.whatsappDisplay),
      prestadorEmail: v(d, 'prestadorEmail', BRAND.email),
    }),
  },
  {
    id: 'contrato-firmado',
    label: 'Contrato firmado',
    desc: 'Comprobante y siguientes pasos',
    grupo: 'Operación',
    transaccional: true,
    render: d => T.contratoFirmado({
      nombre: d.nombre,
      numeroContrato: v(d, 'numeroContrato', 'PC-2026-018'),
      fechaFirma: v(d, 'fechaFirma', enDias(0)),
      servicio: d.servicio || 'Página web que vende',
      precioTotal: Number(v(d, 'precioTotal', 1200000)),
      fechaEntrega: v(d, 'fechaEntrega', enDias(20)),
      linkPdf: d.ctaLink,
    }),
  },
  {
    id: 'pago-recibido',
    label: 'Pago recibido',
    desc: 'Recibo con saldo y próxima cuota',
    grupo: 'Operación',
    transaccional: true,
    render: d => T.pagoRecibido({
      nombre: d.nombre,
      numeroContrato: v(d, 'numeroContrato', 'PC-2026-018'),
      monto: Number(v(d, 'monto', 600000)),
      metodoPago: v(d, 'metodoPago', 'Transferencia Bancolombia'),
      fechaPago: v(d, 'fechaPago', enDias(0)),
      cuotaActual: Number(v(d, 'cuotaActual', 1)),
      cuotasTotales: Number(v(d, 'cuotasTotales', 2)),
      saldoPendiente: Number(v(d, 'saldoPendiente', 600000)),
      proximaCuota: v(d, 'proximaCuota', { monto: 600000, fecha: enDias(30) }),
    }),
  },
  {
    id: 'pago-recordatorio',
    label: 'Recordatorio de pago',
    desc: 'Cuota próxima o en mora',
    grupo: 'Operación',
    transaccional: true,
    render: d => T.recordatorioPago({
      nombre: d.nombre,
      numeroContrato: v(d, 'numeroContrato', 'PC-2026-018'),
      monto: Number(v(d, 'monto', 600000)),
      fechaVencimiento: v(d, 'fechaVencimiento', enDias(3)),
      diasMora: Number(v(d, 'diasMora', -3)),
      linkPago: d.ctaLink,
    }),
  },
  {
    id: 'proyecto-inicio',
    label: 'Arranque de proyecto',
    desc: 'Onboarding con lista de pendientes',
    grupo: 'Operación',
    transaccional: true,
    render: d => T.proyectoInicio({
      nombre: d.nombre,
      proyecto: v(d, 'proyecto', d.servicio || 'Página web que vende'),
      fechaInicio: v(d, 'fechaInicio', enDias(0)),
      fechaEntrega: v(d, 'fechaEntrega', enDias(20)),
      responsable: v(d, 'responsable', 'Andrés'),
      pendientesCliente: v(d, 'pendientesCliente', [
        'Logo en la mejor calidad que tengas (ideal: archivo vectorial).',
        'Fotos reales del negocio, el equipo o los productos.',
        'Textos de "quiénes somos" y descripción de servicios.',
        'Accesos al dominio, si ya lo tienes comprado.',
        'Número de WhatsApp que va a recibir los mensajes.',
      ]),
      linkTablero: d.ctaLink,
    }),
  },
  {
    id: 'proyecto-entrega',
    label: 'Entrega final',
    desc: 'Publicado, con accesos y garantía',
    grupo: 'Operación',
    transaccional: true,
    render: d => T.proyectoEntrega({
      nombre: d.nombre,
      proyecto: v(d, 'proyecto', d.servicio || 'Tu página web'),
      urlEntrega: v(d, 'urlEntrega', d.ctaLink || BRAND.site),
      entregables: v(d, 'entregables', [
        'Sitio publicado, con dominio y certificado de seguridad activos.',
        'Panel para editar textos e imágenes sin tocar código.',
        'Google Analytics y Search Console configurados.',
        'Manual en PDF y video corto de uso.',
      ]),
      garantiaDias: Number(v(d, 'garantiaDias', 30)),
      credenciales: v(d, 'credenciales', { panel: `${BRAND.site}/admin`, usuario: 'tu-correo@dominio.com' }),
    }),
  },
  {
    id: 'soporte-ticket',
    label: 'Ticket de soporte',
    desc: 'Acuse de recibo con prioridad y SLA',
    grupo: 'Operación',
    transaccional: true,
    render: d => T.soporteTicket({
      nombre: d.nombre,
      ticket: v(d, 'ticket', 'SOP-1042'),
      asunto: v(d, 'asunto', 'El formulario de contacto no envía correos'),
      prioridad: v(d, 'prioridad', 'alta'),
      tiempoRespuesta: v(d, 'tiempoRespuesta', '4 horas hábiles'),
      linkTicket: d.ctaLink,
    }),
  },
  {
    id: 'lead-interno',
    label: 'Nuevo lead (interno)',
    desc: 'Aviso al equipo comercial',
    grupo: 'Interno',
    transaccional: true,
    render: d => T.leadInterno({
      nombre: d.nombre,
      email: v(d, 'email', 'cliente@ejemplo.com'),
      telefono: v(d, 'telefono', '+57 300 000 0000'),
      empresa: d.empresa,
      servicioInteres: d.servicio || 'Página web',
      mensaje: d.mensaje || 'Quiero cotizar una página web para mi empresa. Tenemos una vieja de 2019 que ya no sirve.',
      origen: v(d, 'origen', 'Formulario plago.co/contacto'),
      linkCrm: d.ctaLink,
    }),
  },
];

/** Una entrada por programa del catálogo comercial. */
const PROGRAMA_ENTRIES: CatalogEntry[] = PROGRAMAS.map(p => ({
  id: `programa:${p.id}`,
  label: p.nombre,
  desc: p.tagline,
  grupo: 'Captación' as TemplateGroup,
  transaccional: false,
  render: (d: CatalogInput) => T.programa(d, p),
}));

export const TEMPLATE_CATALOG: CatalogEntry[] = [
  ...PROGRAMA_ENTRIES,
  ...GENERALES,
  ...OPERACION,
];

export function getTemplate(id: string): CatalogEntry | undefined {
  return TEMPLATE_CATALOG.find(t => t.id === id);
}

/** Renderiza cualquier plantilla del catálogo por id. */
export function renderTemplate(id: string, input: CatalogInput): EmailPayload {
  const entry = getTemplate(id);
  if (!entry) return T.bienvenida(input);
  return entry.render(input);
}

export const TEMPLATE_GROUPS: TemplateGroup[] = ['Captación', 'Comercial', 'Operación', 'Interno'];
