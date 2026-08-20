// Mapeo de keywords derivado de 1,300+ búsquedas de monitoreo
// Fuente: scripts/busquedas_plago.txt
// Propósito: SEO interno — saber qué búsquedas cubrimos y cuáles faltan

export const CIUDADES_PRINCIPALES = [
  'Bogotá', 'Medellín', 'Cali', 'Barranquilla', 'Bucaramanga',
  'Cartagena', 'Santa Marta', 'Cúcuta', 'Pereira', 'Ibagué',
  'Pasto', 'Popayán', 'Neiva', 'Manizales', 'Villavicencio', 'Sincelejo',
];

export const CIUDADES_BARRIOS = [
  'Barrios Unidos', 'Chapinero', 'Engativá', 'Fontibón', 'Kennedy',
  'Suba', 'Usaquén',
];

export const SERVICIOS_KEYWORDS: Record<string, {
  nombre: string;
  keywordsGenericas: string[];
  keywordsCiudad: string[];
  keywordsIndustria: string[];
  keywordsCosto: string[];
}> = {
  branding: {
    nombre: 'Branding e identidad',
    keywordsGenericas: ['branding', 'diseño de logo', 'identidad de marca', 'manual de marca', 'agencia branding'],
    keywordsCiudad: CIUDADES_PRINCIPALES.map(c => `branding ${c}`),
    keywordsIndustria: [
      'branding para colegios', 'branding para consultorios', 'branding para empresas',
      'branding para gimnasios', 'branding para negocios', 'branding para pymes',
      'branding para salones de belleza', 'branding para tiendas',
      'identidad visual para abogados', 'identidad visual para clínicas',
      'identidad visual para hoteles', 'identidad visual para inmobiliarias',
      'identidad visual para negocios', 'identidad visual para pymes',
      'identidad visual para salones de belleza', 'identidad visual para startups',
    ],
    keywordsCosto: ['cuánto cuesta branding', 'cotización branding', 'cotizar branding', 'crear branding', 'buscar branding', 'dónde branding'],
  },
  'estrategia-digital': {
    nombre: 'Estrategia digital',
    keywordsGenericas: ['estrategia digital', 'marketing digital', 'pauta digital', 'campañas digitales', 'consultoría digital', 'transformación digital'],
    keywordsCiudad: CIUDADES_PRINCIPALES.map(c => `estrategia digital ${c}`),
    keywordsIndustria: [],
    keywordsCosto: ['cuánto cuesta estrategia digital', 'cuánto cuesta marketing digital', 'cuánto cuesta consultoría digital', 'cotizar consultoría digital', 'crear consultoría digital', 'buscar consultoría digital', 'dónde consultoría digital'],
  },
  'contenido-y-produccion': {
    nombre: 'Contenido y producción',
    keywordsGenericas: ['creación de contenido', 'producción audiovisual', 'contenido para redes', 'video promocional', 'fotografía de producto', 'content marketing', 'marketing de contenidos', 'video marketing', 'influencer marketing'],
    keywordsCiudad: CIUDADES_PRINCIPALES.map(c => `content marketing ${c}`),
    keywordsIndustria: [],
    keywordsCosto: ['cuánto cuesta content marketing', 'cuánto cuesta video marketing', 'cuánto cuesta influencer marketing', 'cotizar content marketing', 'cotizar video marketing', 'buscar content marketing', 'buscar video marketing'],
  },
  'seo-local': {
    nombre: 'SEO y posicionamiento local',
    keywordsGenericas: ['SEO', 'posicionamiento web', 'SEO local', 'aparecer en Google', 'posicionamiento en buscadores'],
    keywordsCiudad: CIUDADES_PRINCIPALES.map(c => `SEO ${c}`),
    keywordsIndustria: [],
    keywordsCosto: ['cuánto cuesta SEO', 'cotización SEO', 'cotizar SEO', 'buscar SEO', 'dónde SEO'],
  },
  'publicidad-google-ads': {
    nombre: 'Publicidad en Google y Meta',
    keywordsGenericas: ['Google Ads', 'Meta Ads', 'Facebook Ads', 'Instagram Ads', 'publicidad en internet', 'campañas digitales'],
    keywordsCiudad: [
      ...CIUDADES_PRINCIPALES.map(c => `Google Ads ${c}`),
      ...CIUDADES_PRINCIPALES.map(c => `Meta Ads ${c}`),
      ...CIUDADES_BARRIOS.map(c => `Google Ads ${c}`),
      ...CIUDADES_BARRIOS.map(c => `Meta Ads ${c}`),
    ],
    keywordsIndustria: [
      'Facebook Ads para barberías', 'Facebook Ads para clínicas', 'Facebook Ads para colegios',
      'Facebook Ads para emprendedores', 'Facebook Ads para empresas', 'Facebook Ads para gimnasios',
      'Facebook Ads para startups', 'Facebook Ads para tiendas',
      'Instagram Ads para barberías', 'Instagram Ads para clínicas', 'Instagram Ads para colegios',
      'Instagram Ads para emprendedores', 'Instagram Ads para empresas', 'Instagram Ads para gimnasios',
      'Instagram Ads para startups', 'Instagram Ads para tiendas',
      'Meta Ads para barberías', 'Meta Ads para clínicas', 'Meta Ads para colegios',
      'Meta Ads para emprendedores', 'Meta Ads para empresas', 'Meta Ads para gimnasios',
      'Meta Ads para startups', 'Meta Ads para tiendas',
    ],
    keywordsCosto: ['cuánto cuesta Google Ads', 'cuánto cuesta Meta Ads', 'cuánto cuesta publicidad digital', 'cotización Google Ads', 'cotización Meta Ads', 'cotizar Meta Ads', 'crear Google Ads', 'crear Instagram Ads', 'hacer Facebook Ads', 'hacer Meta Ads'],
  },
  'desarrollo-web': {
    nombre: 'Desarrollo web',
    keywordsGenericas: ['desarrollo web', 'diseño web', 'páginas web', 'sitios web', 'landing pages', 'diseño de páginas web', 'crear página web', 'desarrollo React'],
    keywordsCiudad: [
      ...CIUDADES_PRINCIPALES.map(c => `desarrollo web ${c}`),
      ...CIUDADES_PRINCIPALES.map(c => `diseño web ${c}`),
      ...CIUDADES_PRINCIPALES.map(c => `landing pages ${c}`),
    ],
    keywordsIndustria: [],
    keywordsCosto: ['cuánto cuesta desarrollo web', 'cuánto cuesta diseño web', 'cuánto cuesta páginas web', 'cotizar páginas web', 'cotizar diseño web', 'buscar páginas web', 'buscar sitios web', 'buscar landing pages', 'contratar diseño web', 'crear páginas web', 'hacer desarrollo web', 'hacer diseño web', 'hacer landing pages'],
  },
  'desarrollo-de-apps': {
    nombre: 'Desarrollo de apps móviles',
    keywordsGenericas: ['desarrollo de apps', 'aplicaciones móviles', 'app Android iOS', 'PWA'],
    keywordsCiudad: CIUDADES_PRINCIPALES.map(c => `aplicaciones móviles ${c}`),
    keywordsIndustria: [
      'aplicaciones móviles para barberías', 'aplicaciones móviles para clínicas',
      'aplicaciones móviles para colegios', 'aplicaciones móviles para dentistas',
      'aplicaciones móviles para emprendedores', 'aplicaciones móviles para gimnasios',
      'aplicaciones móviles para hoteles', 'aplicaciones móviles para pymes',
      'aplicaciones móviles para salones de belleza', 'aplicaciones móviles para tiendas',
      'desarrollo de apps para barberías', 'desarrollo de apps para colegios',
      'desarrollo de apps para dentistas', 'desarrollo de apps para emprendedores',
      'desarrollo de apps para gimnasios', 'desarrollo de apps para hoteles',
      'desarrollo de apps para salones de belleza', 'desarrollo de apps para startups',
    ],
    keywordsCosto: ['cuánto cuesta aplicaciones móviles', 'cuánto cuesta desarrollo de apps', 'cotizar aplicaciones móviles', 'buscar aplicaciones móviles', 'buscar desarrollo de apps'],
  },
  ecommerce: {
    nombre: 'Tiendas online',
    keywordsGenericas: ['tienda online', 'ecommerce Colombia', 'crear tienda virtual', 'e-commerce', 'tienda virtual', 'ventas online', 'Wompi'],
    keywordsCiudad: CIUDADES_PRINCIPALES.map(c => `tienda online ${c}`),
    keywordsIndustria: [
      'e-commerce para barberías', 'e-commerce para clínicas', 'e-commerce para colegios',
      'e-commerce para empresas', 'e-commerce para gimnasios', 'e-commerce para inmobiliarias',
      'e-commerce para médicos', 'e-commerce para salones de belleza',
    ],
    keywordsCosto: ['cuánto cuesta tienda online', 'cuánto cuesta e-commerce', 'cotizar tienda online', 'buscar tienda online', 'buscar e-commerce'],
  },
  'software-a-medida': {
    nombre: 'Software a medida',
    keywordsGenericas: ['software a medida', 'desarrollo de software', 'ERP personalizado', 'sistema empresarial', 'CRM', 'sistemas empresariales'],
    keywordsCiudad: CIUDADES_PRINCIPALES.map(c => `software a medida ${c}`),
    keywordsIndustria: [],
    keywordsCosto: ['cuánto cuesta software a medida', 'cuánto cuesta CRM', 'cotizar software a medida', 'cotizar CRM', 'buscar software a medida', 'dónde software a medida'],
  },
  'automatizacion-whatsapp': {
    nombre: 'Automatización de WhatsApp',
    keywordsGenericas: ['automatización WhatsApp', 'WhatsApp Business API', 'chatbot WhatsApp', 'CRM WhatsApp', 'gestión de clientes', 'chatbots', 'funnel de ventas', 'embudos de venta', 'community management'],
    keywordsCiudad: [
      ...CIUDADES_PRINCIPALES.map(c => `automatización WhatsApp ${c}`),
      ...CIUDADES_PRINCIPALES.map(c => `chatbots ${c}`),
    ],
    keywordsIndustria: [
      'chatbots para consultorios', 'chatbots para dentistas', 'chatbots para emprendedores',
      'chatbots para gimnasios', 'chatbots para hoteles', 'chatbots para médicos',
      'chatbots para salones de belleza', 'chatbots para tiendas',
      'gestión de clientes para consultorios', 'gestión de clientes para dentistas',
      'gestión de clientes para hoteles', 'gestión de clientes para inmobiliarias',
      'gestión de clientes para negocios', 'gestión de clientes para restaurantes',
      'gestión de clientes para salones de belleza', 'gestión de clientes para startups',
      'funnel de ventas para barberías', 'funnel de ventas para gimnasios',
      'funnel de ventas para inmobiliarias', 'funnel de ventas para médicos',
      'funnel de ventas para restaurantes',
    ],
    keywordsCosto: ['cuánto cuesta automatización WhatsApp', 'cuánto cuesta chatbots', 'cuánto cuesta gestión de clientes', 'cotizar chatbots', 'cotizar gestión de clientes', 'buscar chatbots', 'buscar funnel de ventas', 'buscar gestión de clientes'],
  },
};

// Keywords genéricas de alto valor para la homepage
export const KEYWORDS_HOME = [
  'agencia marketing digital Colombia',
  'mejor agencia marketing digital Colombia',
  'agencia digital Colombia',
  'agencia creativa Colombia',
  'agencia de publicidad Colombia',
  'agencia de diseño Colombia',
  'empresa de marketing digital Colombia',
  'servicios de marketing digital Colombia',
  'servicios digitales Colombia',
  'soluciones digitales Colombia',
  'transformación digital Colombia',
  'marketing digital para PyMEs Colombia',
  'agencia digital para empresas Colombia',
  'agencia digital para negocios Colombia',
  'agencia digital para PyMEs Colombia',
];
