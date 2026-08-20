/**
 * PLAGO CORP — Design tokens para email
 * ─────────────────────────────────────
 * Derivados de la identidad real de marca (piezas de carrusel, banners y web):
 * negro puro, rojo neón #FF0033, tipografía display en mayúscula ultra-bold,
 * eyebrow con tracking ancho, reglas hairline y firma "PLAGO CORP." con punto rojo.
 *
 * REGLA DE ORO DEL EMAIL: nada de esto se usa vía clases CSS. Todo se inyecta
 * inline en cada elemento, porque Gmail app, Outlook y Yahoo eliminan <style>.
 */

export const COLOR = {
  /** Rojo neón de marca. Mismo valor que `neon.red` en tailwind.config.js */
  red: '#FF0033',
  redDark: '#CC0029',
  /** Rojo apagado para textos largos sobre negro (el neón puro cansa la vista) */
  redSoft: '#FF3355',

  /** Lienzo. Negro puro, igual que la web publicada */
  black: '#000000',
  /** Superficie de tarjeta */
  surface: '#0D0D0D',
  surfaceAlt: '#131313',
  /** Bordes hairline. Sólidos (no rgba) porque Outlook no interpola alfa en borders */
  border: '#1F1F1F',
  borderStrong: '#2A2A2A',

  white: '#FFFFFF',
  /** Texto de cuerpo sobre negro */
  text: '#E8E8E8',
  /** Texto secundario / sublíneas */
  muted: '#8A8A8A',
  /** Labels, metadatos, legales */
  dim: '#5A5A5A',
  faint: '#3A3A3A',

  /** Semánticos (recibos, alertas de pago, entregas) */
  success: '#22C55E',
  warning: '#F59E0B',
} as const;

/**
 * League Spartan es la display de marca, pero solo carga en Apple Mail y algunos
 * webmails. El fallback es deliberado: Arial Black conserva el peso ultra-bold del
 * diseño en Outlook/Gmail en lugar de degradar a una Arial regular sin carácter.
 */
export const FONT = {
  display: "'League Spartan','Archivo Black','Arial Black',Arial,Helvetica,sans-serif",
  body: "'League Spartan',-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif",
  mono: "'SFMono-Regular',Consolas,'Liberation Mono',Menlo,monospace",
} as const;

/** Escala tipográfica. Los valores `sm` los aplica el bloque de media queries. */
export const TYPE = {
  hero: { size: 38, sizeSm: 27, lh: 1.04, ls: '-0.6px' },
  h1: { size: 30, sizeSm: 23, lh: 1.1, ls: '-0.4px' },
  h2: { size: 21, sizeSm: 18, lh: 1.2, ls: '-0.2px' },
  h3: { size: 16, sizeSm: 15, lh: 1.3, ls: '0' },
  lead: { size: 16, sizeSm: 15, lh: 1.65, ls: '0' },
  body: { size: 15, sizeSm: 14, lh: 1.7, ls: '0' },
  small: { size: 13, sizeSm: 12, lh: 1.6, ls: '0' },
  eyebrow: { size: 11, sizeSm: 10, lh: 1.4, ls: '3px' },
  legal: { size: 11, sizeSm: 10, lh: 1.6, ls: '0' },
} as const;

export const LAYOUT = {
  /** 600px es el ancho seguro universal (Outlook 2016 recorta a partir de ~640) */
  width: 600,
  gutter: 32,
  gutterSm: 22,
  radius: 14,
  radiusSm: 10,
  radiusPill: 50,
} as const;

export const BRAND = {
  name: 'Plago Corporation',
  wordmark: 'PLAGO',
  wordmarkAccent: 'CORP',
  tagline: 'Digital Solutions & Technology',
  site: 'https://plago.co',
  siteLabel: 'plago.co',
  city: 'Bogotá, Colombia',
  whatsapp: '573216886568',
  whatsappDisplay: '+57 321 688 6568',
  email: 'hola@plago.co',
  /** Se sobreescribe por template cuando aplica una campaña concreta */
  defaultUnsubscribe: 'https://plago.co/baja',
} as const;

export type Tone = 'neutral' | 'red' | 'success' | 'warning';

export const TONE_COLOR: Record<Tone, string> = {
  neutral: COLOR.white,
  red: COLOR.red,
  success: COLOR.success,
  warning: COLOR.warning,
};
