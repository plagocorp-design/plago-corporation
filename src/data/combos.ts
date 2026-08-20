// Combos y planes de mantenimiento.
//
// Los combos existen por una razón comercial concreta: el negocio local promedio
// no compra "una landing", compra "estar en internet". Empaquetar logo + web +
// ficha de Google sube el ticket y baja la fricción al mismo tiempo.
//
// El mantenimiento es el ingreso recurrente: en Firebase Hosting un sitio estático
// cuesta prácticamente cero, así que el margen es casi íntegro. El único costo
// real es el dominio (~$40.000–$70.000 COP/año para un .co).

export interface Combo {
  slug: string;
  nombre: string;
  gancho: string;
  descripcion: string;
  precioSuelto: string;
  precioCombo: string;
  ahorro: string;
  cuotas: string;
  destacado?: boolean;
  paraQuien: string;
  incluye: string[];
  servicios: string[];
}

export const COMBOS: Combo[] = [
  {
    slug: 'arranque-local',
    nombre: 'Arranque Local',
    gancho: 'Para el negocio que aún no existe en Google',
    descripcion:
      'El paquete mínimo para que un negocio de barrio deje de depender del voz a voz: identidad decente, una página que convierta y la ficha de Google configurada para aparecer en el mapa.',
    precioSuelto: '$2.140.000',
    precioCombo: '$1.490.000',
    ahorro: '30%',
    cuotas: '3 cuotas de $497.000',
    destacado: true,
    paraQuien: 'Salones, barberías, spas, restaurantes, talleres y consultorios que no tienen web o tienen una de hace años.',
    incluye: [
      'Logotipo y paleta de marca',
      'Landing page de una sola página',
      'Formulario y botón de WhatsApp',
      'Ficha de Google Business optimizada',
      'Dominio y certificado SSL el primer año',
      'Capacitación para que administres el contenido',
    ],
    servicios: ['branding', 'desarrollo-web', 'seo-local'],
  },
  {
    slug: 'marca-nueva',
    nombre: 'Marca Nueva',
    gancho: 'Para el que abre y quiere abrir bien',
    descripcion:
      'Identidad completa con manual de marca, sitio web de varias secciones y el primer mes de contenido producido, para que el negocio arranque con presencia sólida desde el día uno.',
    precioSuelto: '$4.480.000',
    precioCombo: '$2.990.000',
    ahorro: '33%',
    cuotas: '4 cuotas de $747.500',
    paraQuien: 'Negocios que van a abrir o marcas que llevan tiempo y siguen compitiendo con una imagen improvisada.',
    incluye: [
      'Identidad de marca completa con manual',
      'Sitio web de hasta 5 secciones',
      'SEO técnico y datos estructurados',
      'Primer mes de contenido (12 piezas)',
      'Ficha de Google Business optimizada',
      'Dominio y SSL el primer año',
    ],
    servicios: ['branding', 'desarrollo-web', 'contenido-y-produccion'],
  },
  {
    slug: 'renovacion',
    nombre: 'Renovación',
    gancho: 'Para el negocio que ya factura y se quedó atrás',
    descripcion:
      'Rediseño de marca, sitio corporativo nuevo y tres meses de posicionamiento local. Para empresas con clientes que necesitan verse a la altura de lo que ya son.',
    precioSuelto: '$7.240.000',
    precioCombo: '$4.990.000',
    ahorro: '31%',
    cuotas: '6 cuotas de $831.000',
    paraQuien: 'Empresas consolidadas con imagen desactualizada, o que no aparecen en Google pese a llevar años operando.',
    incluye: [
      'Rediseño de identidad conservando el reconocimiento',
      'Sitio corporativo de hasta 8 secciones',
      'Blog integrado',
      'SEO local durante 3 meses',
      'Ficha de Google y gestión de reseñas',
      'Dominio y SSL el primer año',
    ],
    servicios: ['branding', 'desarrollo-web', 'seo-local'],
  },
];

export interface PlanMantenimiento {
  nombre: string;
  precio: string;
  destacado?: boolean;
  para: string;
  incluye: string[];
}

export const MANTENIMIENTO: PlanMantenimiento[] = [
  {
    nombre: 'Esencial',
    precio: '$80.000',
    para: 'Sitios que ya están listos y solo necesitan seguir en línea.',
    incluye: [
      'Hosting y certificado SSL',
      'Renovación de dominio incluida',
      'Copias de respaldo automáticas',
      '1 cambio menor al mes',
      'Soporte por WhatsApp',
    ],
  },
  {
    nombre: 'Activo',
    precio: '$180.000',
    destacado: true,
    para: 'Negocios que actualizan promociones, precios o servicios con frecuencia.',
    incluye: [
      'Todo lo del plan Esencial',
      'Hasta 3 cambios al mes',
      'Monitoreo de caídas 24/7',
      'Reporte mensual de tráfico',
      'Actualizaciones de seguridad',
    ],
  },
  {
    nombre: 'Gestionado',
    precio: '$350.000',
    para: 'Negocios que quieren crecer en Google sin ocuparse de nada.',
    incluye: [
      'Todo lo del plan Activo',
      'Cambios ilimitados razonables',
      '1 contenido nuevo al mes',
      'SEO local y gestión de reseñas',
      'Soporte prioritario',
    ],
  },
];

export const getCombo = (slug: string) => COMBOS.find((c) => c.slug === slug);
