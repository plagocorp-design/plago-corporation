// Fuente única de los <title> y <meta description> de las páginas públicas.
//
// Por qué existe este archivo: los títulos vivían inline en el JSX de cada
// página, así que no había forma de auditarlos sin abrir un navegador. Aquí
// son datos puros —sin React, sin DOM— y por eso `scripts/audit-seo.mjs`
// puede importarlos con Node y comprobar longitudes y duplicados de las 138
// URLs de golpe.
//
// Los límites son los de móvil, que es donde está el problema de CTR:
// Google corta el título alrededor de los 50 caracteres y la descripción
// alrededor de los 120. En escritorio caben más, pero optimizamos para el
// caso peor.

import type { Servicio } from '../data/servicios';
import type { Ciudad } from '../data/ciudades';

export const LIMITE_TITULO = 50;
export const LIMITE_DESCRIPCION = 120;

/** Sin punto final, a diferencia de SITE.shortName: cada carácter cuenta. */
export const MARCA = 'Plago Corp';

/** Llamado a la acción por defecto para las landings comerciales. */
const CTA = 'Cotiza gratis por WhatsApp.';

/**
 * Etiqueta corta y con la palabra clave al inicio, por servicio.
 *
 * No se usa `nombre` ni `h1` del catálogo porque están escritos para leerse
 * dentro de la página, no para caber en un resultado de búsqueda: "Branding y
 * diseño de identidad de marca en Villavicencio | Plago Corp." son 73
 * caracteres y Google lo corta a la mitad.
 *
 * Regla al añadir un servicio: máximo 20 caracteres. Con eso el título más
 * largo posible —el de Villavicencio, la ciudad de nombre más largo— queda en
 * 50 justos. `npm run audit:seo` falla si se incumple.
 */
export const SEO_CORTO: Record<string, string> = {
  'branding': 'Branding',
  'estrategia-digital': 'Marketing digital',
  'contenido-y-produccion': 'Contenido y video',
  'seo-local': 'Agencia SEO',
  'publicidad-google-ads': 'Google y Meta Ads',
  'desarrollo-web': 'Diseño web',
  'desarrollo-de-apps': 'Desarrollo de apps',
  'ecommerce': 'Tiendas online',
  'software-a-medida': 'Software a medida',
  'automatizacion-whatsapp': 'WhatsApp automático',
};

/**
 * Beneficio concreto por servicio, en lenguaje de cliente y no de agencia.
 * Es la primera mitad de la descripción; la segunda la ponen la ciudad y el CTA.
 */
export const SEO_BENEFICIO: Record<string, string> = {
  'branding': 'Logo, identidad visual y manual de marca',
  'estrategia-digital': 'Plan de marketing con pauta y medición real',
  'contenido-y-produccion': 'Fotos, video y contenido para redes y pauta',
  'seo-local': 'Aparece primero en Google cuando te buscan',
  'publicidad-google-ads': 'Campañas en Google y Meta medidas por ventas',
  'desarrollo-web': 'Páginas web rápidas y pensadas para vender',
  'desarrollo-de-apps': 'Apps móviles nativas y PWA para tu negocio',
  'ecommerce': 'Tienda online con pagos y envíos resueltos',
  'software-a-medida': 'Software hecho a la medida de tu operación',
  // Sin la palabra "WhatsApp": ya va en el título y el CTA la repite.
  'automatizacion-whatsapp': 'Responde a tus clientes al instante, 24/7',
};

const corto = (s: Pick<Servicio, 'slug' | 'nombre'>) => SEO_CORTO[s.slug] ?? s.nombre;
const beneficio = (s: Pick<Servicio, 'slug' | 'claim'>) => SEO_BENEFICIO[s.slug] ?? s.claim;

/** `Diseño web en Fontibón | Plago Corp` */
export const tituloServicioCiudad = (
  s: Pick<Servicio, 'slug' | 'nombre'>,
  c: Pick<Ciudad, 'nombre'>,
) => `${corto(s)} en ${c.nombre} | ${MARCA}`;

/** `Páginas web rápidas y pensadas para vender en Fontibón. Cotiza gratis por WhatsApp.` */
export const descripcionServicioCiudad = (
  s: Pick<Servicio, 'slug' | 'claim'>,
  c: Pick<Ciudad, 'nombre'>,
) => `${beneficio(s)} en ${c.nombre}. ${CTA}`;

/** `Diseño web en Colombia | Plago Corp` */
export const tituloServicio = (s: Pick<Servicio, 'slug' | 'nombre'>) =>
  `${corto(s)} en Colombia | ${MARCA}`;

export const descripcionServicio = (s: Pick<Servicio, 'slug' | 'claim'>) =>
  `${beneficio(s)} en toda Colombia. ${CTA}`;

/**
 * Páginas fijas. Cada entrada corresponde a una URL del sitemap que no se
 * genera a partir del catálogo de servicios.
 */
export const META_ESTATICAS: Record<string, { title: string; description: string }> = {
  '/': {
    title: `${MARCA} | Páginas web y SEO en Bogotá`,
    description:
      'Páginas web, SEO y branding para negocios en Bogotá y Colombia. +30 proyectos entregados. Cotiza gratis.',
  },
  '/servicios': {
    title: `Servicios digitales en Colombia | ${MARCA}`,
    description:
      'Web, apps, e-commerce, SEO, pauta y software a medida para PyMEs colombianas. Mira todo y cotiza gratis.',
  },
  '/combos': {
    title: `Combos para negocios locales | ${MARCA}`,
    description:
      'Paquetes de web, marca y redes para negocios locales desde $1.490.000. Mira qué incluye cada combo.',
  },
  '/trayectoria': {
    title: `Trayectoria: 6 años, +30 proyectos | ${MARCA}`,
    description:
      'Seis años y más de 30 proyectos entregados, entre productos propios y clientes. Conoce el recorrido.',
  },
  '/academy': {
    title: `Plago Academy | Cursos gratis de IA`,
    description:
      'Cursos gratis de inteligencia artificial aplicada, con certificado. 18 horas a tu ritmo. Inscríbete.',
  },
  '/academy/banco': {
    title: `Banco de conocimiento IA | ${MARCA}`,
    description:
      'Glosario y recursos de IA aplicada para emprendedores y oficinistas. Acceso libre, sin registro.',
  },
  '/blog': {
    title: `Blog de marketing digital | ${MARCA}`,
    description:
      'Guías de marketing digital, SEO e IA para negocios colombianos. Lee los artículos más recientes.',
  },
  '/contactanos': {
    title: `Contáctanos | ${MARCA}`,
    description:
      'Cuéntanos tu proyecto y te respondemos el mismo día. Cotización gratis por WhatsApp o formulario.',
  },
  '/portafolio': {
    title: `Portafolio de proyectos | ${MARCA}`,
    description:
      'Marcas, tiendas y sistemas que hemos construido para clientes colombianos. Mira los casos reales.',
  },
};
