/**
 * PLAGO CORP — Capa de compatibilidad de plantillas de correo
 * ───────────────────────────────────────────────────────────
 * El sistema real vive en `src/lib/email/`. Este archivo mantiene la firma
 * antigua (`generateWelcomeEmail`, `generateEmail`, `BRAND_INFO`…) para que el
 * código existente siga compilando mientras se migra.
 *
 * Para código nuevo, importa directamente desde `../lib/email`:
 *
 *   import { renderTemplate, TEMPLATE_CATALOG } from '../lib/email';
 *   const { subject, html, text } = renderTemplate('propuesta', { nombre: 'Ana' });
 *
 * Lo que se ganó al reescribirlo: tablas en vez de flexbox (Outlook), estilos
 * inline en vez de <style> (Gmail app), preheader, versión en texto plano,
 * enlace de baja y los colores reales de la marca (#FF0033, negro puro).
 */

import { BRAND, COLOR, FONT } from './email/tokens';
import { PROGRAMAS as PROGRAMAS_NUEVOS } from './email/programas';
import * as T from './email/templates';
import type { MarketingData, ProgramaInfo as ProgramaInfoNueva } from './email/templates';

export type ProgramaInfo = ProgramaInfoNueva;
export const PROGRAMAS = PROGRAMAS_NUEVOS;

export interface EmailTemplateData {
  customerName: string;
  serviceName?: string;
  servicePrice?: string;
  customMessage?: string;
  ctaLink?: string;
  ctaText?: string;
  unsubscribeUrl?: string;
}

/** Metadatos de marca. Se mantiene el nombre por compatibilidad. */
export const BRAND_INFO = {
  name: BRAND.name,
  tagline: BRAND.tagline,
  slogan: 'Creamos marcas que generan clientes',
  colors: {
    primary: COLOR.red,
    primaryDark: COLOR.redDark,
    accent: COLOR.redSoft,
    dark: COLOR.black,
    darkLight: COLOR.surface,
    text: COLOR.white,
    textMuted: COLOR.muted,
  },
  fonts: {
    display: FONT.display,
    body: FONT.body,
  },
};

function toMarketing(d: EmailTemplateData): MarketingData {
  return {
    nombre: d.customerName,
    servicio: d.serviceName,
    precio: d.servicePrice,
    mensaje: d.customMessage,
    ctaTexto: d.ctaText,
    ctaLink: d.ctaLink,
    unsubscribeUrl: d.unsubscribeUrl,
  };
}

export function generateWelcomeEmail(data: EmailTemplateData): string {
  return T.bienvenida(toMarketing(data)).html;
}

export function generateThankYouEmail(data: EmailTemplateData): string {
  return T.gracias(toMarketing(data)).html;
}

/**
 * La antigua plantilla "servicio" era una ficha genérica. Se mapea a la
 * propuesta comercial, que cubre el mismo caso con datos concretos.
 */
export function generateServiceEmail(data: EmailTemplateData): string {
  const d = toMarketing(data);
  const enDias = (n: number) => {
    const f = new Date();
    f.setDate(f.getDate() + n);
    return f.toLocaleDateString('es-CO', { day: '2-digit', month: 'long', year: 'numeric' });
  };
  return T.propuesta({
    ...d,
    numeroPropuesta: 'PC-2026',
    servicio: d.servicio || 'Servicio Plago',
    precio: d.precio || 'A cotizar',
    incluye: [
      'Alcance definido por escrito antes de empezar.',
      'Implementación completa y puesta en marcha.',
      'Capacitación para tu equipo.',
      '30 días de soporte incluido.',
    ],
    plazoEntrega: '15 días hábiles',
    fechaLimite: enDias(10),
    linkPropuesta: d.ctaLink,
  }).html;
}

export function generatePromotionalEmail(data: EmailTemplateData): string {
  const d = toMarketing(data);
  const enDias = (n: number) => {
    const f = new Date();
    f.setDate(f.getDate() + n);
    return f.toLocaleDateString('es-CO', { day: '2-digit', month: 'long', year: 'numeric' });
  };
  return T.oferta({
    ...d,
    titulo: d.mensaje ? d.mensaje.split('.')[0] : 'Oferta',
    tituloAcento: 'por tiempo limitado',
    precio: d.precio || 'Consultar',
    fechaLimite: enDias(14),
    beneficios: [
      'Implementación completa, sin costos ocultos.',
      'Puesta en marcha en 15 días hábiles.',
      'Capacitación incluida.',
      '30 días de soporte tras la entrega.',
    ],
  }).html;
}

export function generateProgramEmail(data: EmailTemplateData, programa: ProgramaInfo): string {
  return T.programa(toMarketing(data), programa).html;
}

export function generateEmail(
  type: 'welcome' | 'service' | 'thankyou' | 'promotional',
  data: EmailTemplateData,
): string {
  switch (type) {
    case 'service': return generateServiceEmail(data);
    case 'thankyou': return generateThankYouEmail(data);
    case 'promotional': return generatePromotionalEmail(data);
    case 'welcome':
    default: return generateWelcomeEmail(data);
  }
}
