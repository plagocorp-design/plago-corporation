import { DoduPlan, DoduPlanInfo } from '../types/dodo';

export const DODU_PLANS: DoduPlanInfo[] = [
  {
    id: 'basico',
    nombre: 'Básico',
    descripcion: 'Trabajo resuelto + explicación escrita',
    incluye: [
      'Trabajo resuelto completo',
      'Documento con explicación escrita',
      'Entrega en formato PDF o Word'
    ],
    precioMinimo: 35000,
    precioMaximo: 60000,
    precioMinimoLanzamiento: 28000, // 20% descuento
    precioMaximoLanzamiento: 48000 // 20% descuento
  },
  {
    id: 'estandar',
    nombre: 'Estándar',
    descripcion: 'Trabajo + explicación detallada + video corto',
    incluye: [
      'Todo lo del plan Básico',
      'Explicación detallada paso a paso',
      'Video explicación (5-10 min)',
      'Material de apoyo adicional'
    ],
    precioMinimo: 70000,
    precioMaximo: 120000,
    precioMinimoLanzamiento: 56000, // 20% descuento
    precioMaximoLanzamiento: 96000 // 20% descuento
  },
  {
    id: 'premium',
    nombre: 'Premium',
    descripcion: 'Todo lo anterior + sesión en vivo',
    incluye: [
      'Todo lo del plan Estándar',
      'Sesión en vivo (20-30 min)',
      'Resolución de dudas en tiempo real',
      'Material adicional'
    ],
    precioMinimo: 110000,
    precioMaximo: 200000,
    precioMinimoLanzamiento: 88000, // 20% descuento
    precioMaximoLanzamiento: 160000 // 20% descuento
  }
];

export const DODU_WORK_TYPES = [
  'Ensayo / Informe corto (3-5 págs)',
  'Ensayo / Trabajo medio (6-10 págs)',
  'Proyecto / Informe largo',
  'Ejercicios (matemáticas, contabilidad, etc.)',
  'Código / Programación',
  'Presentación (PowerPoint)'
];

export const DODU_STATUS_LABELS: Record<string, string> = {
  pendiente_cotizacion: 'Pendiente de cotización',
  cotizado: 'Cotizado - Esperando pago',
  pagado: 'Pagado - En proceso',
  en_proceso: 'En proceso',
  listo: 'Listo para descargar',
  completado: 'Completado'
};

// Códigos de invitación y sus descuentos adicionales
export const DODU_INVITATION_CODES: Record<string, number> = {
  'DODU20': 20, // 20% adicional (total 40%)
  'AMIGO10': 10, // 10% adicional (total 30%)
  'BIENVENIDO': 15, // 15% adicional (total 35%)
  'ESTUDIANTE': 5, // 5% adicional (total 25%)
  'PREMIUM': 25 // 25% adicional (total 45%)
};
