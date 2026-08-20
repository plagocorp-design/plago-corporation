/**
 * PLAGO CORP — Sistema de tipificación, clasificación y calificación de contactos
 * ─────────────────────────────────────────────────────────────────────────────
 * Clasifica contactos del CRM automáticamente basándose en nombre, empresa,
 * servicio, email y mensaje. Calcula lead score, prioridad y tags.
 */

/* ══════════════════════════════════════════════════════════════
   TAXONOMÍA
   ══════════════════════════════════════════════════════════════ */

export type TipoContacto =
  | 'Empresa'
  | 'Persona'
  | 'Conjunto Residencial'
  | 'Agencia / Estudio'
  | 'Startup / Tech'
  | 'Profesional Liberal'
  | 'Otro';

export type Vertical =
  | 'Alimentos & Bebidas'
  | 'Belleza & Estética'
  | 'Inmobiliario / Construcción'
  | 'Tecnología / Software'
  | 'Marketing / Publicidad'
  | 'Logística & Transporte'
  | 'Salud & Bienestar'
  | 'Consultoría / Servicios Profesionales'
  | 'Turismo & Eventos'
  | 'Retail / Comercio'
  | 'Educación'
  | 'Finanzas / Seguros'
  | 'Manufactura / Industrial'
  | 'Gobierno / Sin ánimo de lucro'
  | 'Otro';

export type ServicioPotencial =
  | 'P-Book'
  | 'P-Urban'
  | 'P-Foodie'
  | 'P-Call'
  | 'P-Quote'
  | 'P-Spider'
  | 'Páginas Web'
  | 'Tienda Online'
  | 'SEO'
  | 'WhatsApp Business'
  | 'Branding'
  | 'Marketing Digital'
  | 'Google Ads'
  | 'Software a Medida'
  | 'Sin servicio claro';

export type DataQuality = 'Alto' | 'Medio' | 'Bajo';
export type Prioridad = 'Alta' | 'Media' | 'Baja';

export interface ContactClassification {
  tipo_contacto: TipoContacto;
  vertical: Vertical;
  servicio_potencial: ServicioPotencial;
  data_quality: DataQuality;
  lead_score: number;
  prioridad: Prioridad;
  tags: string[];
  motivo_score: string;
}

/* ══════════════════════════════════════════════════════════════
   REGLAS DE DETECCIÓN
   ══════════════════════════════════════════════════════════════ */

const EMPRESA_KEYWORDS = /S\.?A\.?S\.?|S\.?A\b|LTDA|E\.?U\.?R\.?L\.?|COOPERATIVA|FUNDACION|ASOCIACION|C[AÁ]MARA|BANCO|FIDUCIARIA|IPS\b|COLSUBSIDIO|SEGUR[OA]/i;
const CONJUNTO_KEYWORDS = /CONJUNTO|RESIDENCIAL|EDIFICIO|TORRE|PROPIEDAD\s+HORIZONTAL|PH\b|APARTAMENTO/i;
const AGENCIA_KEYWORDS = /AGENCIA|ESTUDIO|CREATIV[OA]|DISE[ÑN]O|PUBLICIDAD|MARKETING|BRANDING|COMUNICACI[OÓ]N/i;
const TECH_KEYWORDS = /TECH|TECHNOLOG|SOFTWARE|SISTEMAS?|DIGITAL|DATA|CLOUD|AI\b|IA\b|AUTOMATIZACI[OÓ]N|LABS?\b|TECHNOLOGIES/i;
const PROFESIONAL_KEYWORDS = /ABOGADO|CONTADOR|COACH|CONSULTOR[A]?|PSIC[OÓ]LOG[OA]|ARQUITECTO|INGENIER[OA]|NOTARIO|ASESOR[A]?/i;

const VERTICAL_RULES: [RegExp, Vertical][] = [
  [/RESTAURANTE|CAFE|COMIDA|ALIMENTO|COCINA|GOURMET|PANADERIA|CARNICERIA|FRUTA|BEBIDA|TRAGO|BAR\b|PUB\b|PIZZERIA|HAMBURGUESA|SUSHI|COMESTIBLES?|BOUTIQUE\s+DEL\s+CACAO|FRIGORIFICO|CAFÉ|ANTOS|LUMPIA|TAUSCH|PAYASITO|TINTAS|PLASTICEL|FRUTSALVA|AGUA\s+DULCE|COMAPAN|RUAJ/i, 'Alimentos & Bebidas'],
  [/SALON|BARBERIA|SPA|NAILS|NAIL|BEAUTY|BELLEZA|EST[EÉ]TICA|MAQUILLAJE|PELUQUERIA|U[ÑN]AS|MASSAGE|AFRODITA|LUCI-LU/i, 'Belleza & Estética'],
  [/INMOBILIAR|CONSTRUCCION|URBANISMO|ARQUITECTURA|DISE[ÑN]O\s+INTERIOR|INTERIORISMO|PROPIEDAD|REAL\s+ESTATE|CEMENTO|INSTALACIONES|ARQHNS|CONSTRUIR|NOVARTEC|DIMOTEX/i, 'Inmobiliario / Construcción'],
  [/TECH|TECHNOLOG|SOFTWARE|SISTEMAS?|DIGITAL|DATA|CLOUD|AI\b|IA\b|AUTOMATIZACI[OÓ]N|LABS?\b|TECHNOLOGIES|DESARROLLO|PROGRAMACION|FINTech|ECO\s?TECH|CERKYA|LANZ|WORLD|AC\s?SYSTEMS|Y7LABS|DATECMA|AVARS|VELPACK|IKBO|CXPERIAI|ESTARTER|EXPERTOS\s+TECNOL|PARAMO\s+LABS|BLIPK|WD\s+INGENIERIA|PITANGUS/i, 'Tecnología / Software'],
  [/AGENCIA|MARKETING|PUBLICIDAD|BRANDING|COMUNICACI[OÓ]N|CREATIV[OA]|DISE[ÑN]O|SEO\b|ADVERTISING|MEDIA|CONTENT|AGENCIA\s+ATAVIA|TOMATE|WAL\s+AGENCIA|REIZ|ENPOPA|MANIFESTO|CINEMARKETING|ROLLUP|CRE7TIVE|MORPHO/i, 'Marketing / Publicidad'],
  [/LOGISTICA|TRANSPORTE|CARGO|FLETE|DISTRIBUCI[OÓ]N|DELIVERY|ENVIO|EMBARQUE|NAVIERA|CARGROW|MAG\s+LOGISTICS|ABC\s+CARGO|ON\s+TRADE|LOGIS\s+TRADE|AVIACARGO/i, 'Logística & Transporte'],
  [/SALUD|MEDIC[OA]|HOSPITAL|CLINICA|IPS|FARMACIA|ODONTOLOG|PSIC[OÓ]LOG|BIENESTAR|VETERINARIA|NUTRICION|GYM|FITNESS|SOTHYSALUD|DL\s+HEALTH|EN\s+PAUSA|RESPIRA/i, 'Salud & Bienestar'],
  [/CONSULTOR|ASESORIA|ABOGADO|CONTADOR|NOTARIA|FIDUCIARIA|LEGAL|TRIBUTAR|FINANCIER|AUDITORIA|COACHING|LIDERAZGO|UPTRES|SERVIR\s+LEGAL|INVIERTA|SKANDIA|ACCION\s+SOCIEDAD|FIDUCIARIA\s+COLOMBIANA|SERVICIOS\s+BOLIVAR|BAKER\s+TILLY|GOMEZ\s+BURGOS|SOMOS\s+CONTADORES|LAZOS\s+CONTABLES|FENOVA|ALKES|G\&D|AAA\s+MEDICIONES|CONSULTECHNIC|OPTIMUS|GLU|GRUPO\s+EXPERTA|CONEXXION|ORGANIZACION\s+SUMA|FACILITAR|SEGUROS\s+Y\s+ESTRATEGIAS|AMBAR|APPRAISER|LICITAR/i, 'Consultoría / Servicios Profesionales'],
  [/TURISMO|VIAJE|HOTEL|RESTAURANTE|EVENTO|MATRIMONIO|FESTIVAL|TOUR|AVENTURA|BOOKING|RESERVAS|FELICE|VIAGGIARE|DREAM\s+AND\s+TRAVEL|CIELO\s+TRAVEL|GUAIA|VIAJES\s+OVEJA|OCESA/i, 'Turismo & Eventos'],
  [/TIENDA|VENTA|RETAIL|COMERCIO|SUPERMERCADO|MERCADO|BOUTIQUE|MODA|ROPA|CALZADO|ZAPATERIA|DOTACIONES|D1A|BRAKAT|FALX|MUNDO\s+TEXTIL/i, 'Retail / Comercio'],
  [/EDUCACION|COLEgio|UNIVERSIDAD|INSTITUTO|CAPACITACION|CURSO|ACADEMIA|FORMACION|TUTOR|OPEN\s+SOURCE\s+ACADEMIC|PRACTICE\s+AND\s+STUDY/i, 'Educación'],
  [/BANCO|SEGURO|FIDUCIARIA|FINANCIER|FINTECH|INVERSION|BOLSA|CR[EÉ]DITO|TARJETA|PAGOS?|COPILOTO|INVERSIONES\s+SANTAMARIA|GRS\s+INVERSIONES|PAWAY/i, 'Finanzas / Seguros'],
  [/MANUFACTURA|INDUSTRIA|FABRICA|PRODUCCION|PLANTA|MOLINO|METAL|MADERA|QUIMICA|MAQUINARIA|EQUIPAMIENTO|INPLASCO/i, 'Manufactura / Industrial'],
  [/GOBIERNO|ALCALDIA|SECRETARIA|MINISTERIO|FUNDACION|ONG\b|ASOCIACION|SIN\s+ANIMO|CAMARA\s+DE\s+COMERCIO|BRITISH\s+COLOMBIAN|JARDIN\s+BOTANICO|LAS\s+DOS\s+ORILLAS|ABRAZO\s+DE\s+LUZ|CARACOL\s+DE\s+LUZ/i, 'Gobierno / Sin ánimo de lucro'],
  [/VIAJES|TRAVEL|TOUR|AVENTURA|GUAIA|OVEJA/i, 'Turismo & Eventos'],
  [/CONTABLE|CONTADOR|TRIBUTAR|FISCAL|LIBROS|CUENTAS/i, 'Consultoría / Servicios Profesionales'],
  [/DOTACION|UNIFORME|INDUMENTARIA|EPP|SEGURIDAD\s+INDUSTRIAL|TRABAJO\s+EN\s+ALTURAS|RHINNO|DOTACIONES/i, 'Retail / Comercio'],
  [/ENERGIA|SOLAR|FOTOVOLTAICO|EOLICA|RENOVABLE|VSM\s+ENERGIA|AC\s+SYSTEMS/i, 'Manufactura / Industrial'],
  [/CARGO|LOGISTICA|FLETE|EMBARQUE|TRANSPORTE|DISTRIBUCION/i, 'Logística & Transporte'],
  [/CONSULTORIA|ASESORIA|ESTRATEGIA|GERENCIA|DIRECCION|MANAGEMENT|EJE\s+ESTRATEGICO/i, 'Consultoría / Servicios Profesionales'],
  [/PUBLICIDAD|COMUNICACION|RELACIONES\s+PUBLICAS|PRENSA|MEDIA|CONTENIDO/i, 'Marketing / Publicidad'],
  [/PRODUCCION|AUDIO|VIDEO|FOTOGRAFIA|CINE|STUDIO|ESTUDIO/i, 'Marketing / Publicidad'],
];

const SERVICIO_RULES: [RegExp, ServicioPotencial][] = [
  [/P-?BOOK|SALON|BARBERIA|SPA|NAILS|BELLEZA|ESTETICA/i, 'P-Book'],
  [/P-?URBAN|CONJUNTO|RESIDENCIAL|PH\b|ADMINISTRACION/i, 'P-Urban'],
  [/P-?FOODIE|RESTAURANTE|CAFE|COMIDA|ALIMENTO|COCINA|BEBIDA|PANADERIA/i, 'P-Foodie'],
  [/P-?CALL|CALL\s?CENTER|TELEFONO|LLAMADA|CONTACT\s?CENTER/i, 'P-Call'],
  [/P-?QUOTE|COTIZACION|COTIZAR|PRESUPUESTO/i, 'P-Quote'],
  [/P-?SPIDER|SCRAPING|EXTRACCION|BASE\s+DE\s+DATOS|LEADS/i, 'P-Spider'],
  [/PAGINA\s?WEB|SITIO\s?WEB|WEB\s?SITE|SITIO|PAGINAS?\b|WEB\b/i, 'Páginas Web'],
  [/TIENDA\s?ONLINE|E-?COMMERCE|TIENDA\s?VIRTUAL|ONLINE\s?SHOP/i, 'Tienda Online'],
  [/SEO\b|POSICIONAMIENTO|GOOGLE\s?MAPS|BUSINESS\s?PROFILE|LOCAL\s?SEO/i, 'SEO'],
  [/WHATSAPP|WA\s?BUSINESS|API\s?WHATSAPP|CHATBOT/i, 'WhatsApp Business'],
  [/BRANDING|IDENTIDAD\s?CORPORATIVA|LOGO|NAMING|MANUAL\s?DE\s?MARCA/i, 'Branding'],
  [/MARKETING|PUBLICIDAD|REDES\s?SOCIALES|ADS|CAMPA[NÑ]A|CONTENT\s?MARKETING/i, 'Marketing Digital'],
  [/GOOGLE\s?ADS|ADWORDS|PPC|PUBLICIDAD\s?PAGADA|GOOGLE\s?ADS/i, 'Google Ads'],
  [/SOFTWARE|SISTEMA|APLICACION|APP\b|DESARROLLO\s?A\s?MEDIDA|INTRANET/i, 'Software a Medida'],
];

/* ══════════════════════════════════════════════════════════════
   FUNCIONES DE DETECCIÓN
   ══════════════════════════════════════════════════════════════ */

function detectarTipoContacto(nombre: string, empresa: string): TipoContacto {
  const texto = `${nombre} ${empresa}`;

  if (CONJUNTO_KEYWORDS.test(texto)) return 'Conjunto Residencial';
  if (AGENCIA_KEYWORDS.test(texto)) return 'Agencia / Estudio';
  if (TECH_KEYWORDS.test(texto)) return 'Startup / Tech';
  if (PROFESIONAL_KEYWORDS.test(texto)) return 'Profesional Liberal';

  if (EMPRESA_KEYWORDS.test(texto)) return 'Empresa';

  const palabras = nombre.trim().split(/\s+/);
  if (palabras.length >= 3 && !EMPRESA_KEYWORDS.test(nombre)) {
    return 'Persona';
  }

  if (/S\.?A\.?S\.?|S\.?A\b|LTDA|CORPORACION|GROUP|SOLUTIONS?|CONSULTING|INTERNATIONAL/i.test(empresa)) {
    return 'Empresa';
  }

  return 'Otro';
}

function detectarVertical(nombre: string, empresa: string, servicio: string, mensaje: string): Vertical {
  const texto = `${nombre} ${empresa} ${servicio} ${mensaje}`;

  for (const [regex, vertical] of VERTICAL_RULES) {
    if (regex.test(texto)) return vertical;
  }

  return 'Otro';
}

function detectarServicioPotencial(
  servicio: string,
  vertical: Vertical,
  nombre: string,
  empresa: string,
  mensaje: string,
): ServicioPotencial {
  if (servicio && servicio.trim()) {
    for (const [regex, svc] of SERVICIO_RULES) {
      if (regex.test(servicio)) return svc;
    }
    if (/P-?BOOK/i.test(servicio)) return 'P-Book';
    if (/P-?URBAN/i.test(servicio)) return 'P-Urban';
    if (/P-?FOODIE/i.test(servicio)) return 'P-Foodie';
    return servicio as ServicioPotencial;
  }

  const texto = `${nombre} ${empresa} ${mensaje}`;
  for (const [regex, svc] of SERVICIO_RULES) {
    if (regex.test(texto)) return svc;
  }

  const verticalAMServicio: Partial<Record<Vertical, ServicioPotencial>> = {
    'Alimentos & Bebidas': 'P-Foodie',
    'Belleza & Estética': 'P-Book',
    'Inmobiliario / Construcción': 'P-Urban',
    'Tecnología / Software': 'Páginas Web',
    'Marketing / Publicidad': 'Páginas Web',
    'Logística & Transporte': 'Páginas Web',
    'Salud & Bienestar': 'Páginas Web',
    'Consultoría / Servicios Profesionales': 'Páginas Web',
    'Turismo & Eventos': 'Páginas Web',
    'Retail / Comercio': 'Tienda Online',
    'Educación': 'Páginas Web',
    'Finanzas / Seguros': 'Páginas Web',
    'Manufactura / Industrial': 'Páginas Web',
  };

  return verticalAMServicio[vertical] || 'Sin servicio claro';
}

function calcularDataQuality(contacto: {
  email?: string; telefono?: string; empresa?: string;
  nombre?: string; whatsapp?: string; mensaje?: string;
}): DataQuality {
  let puntos = 0;
  if (contacto.email && contacto.email.includes('@')) puntos += 2;
  if (contacto.telefono && contacto.telefono.length >= 7) puntos += 2;
  if (contacto.empresa && contacto.empresa.length > 2) puntos += 1;
  if (contacto.whatsapp && contacto.whatsapp.length >= 7) puntos += 1;
  if (contacto.mensaje && contacto.mensaje.length > 10) puntos += 1;

  if (puntos >= 5) return 'Alto';
  if (puntos >= 3) return 'Medio';
  return 'Bajo';
}

function calcularLeadScore(
  tipo: TipoContacto,
  vertical: Vertical,
  servicio: ServicioPotencial,
  dataQuality: DataQuality,
  tieneEmail: boolean,
  tieneTelefono: boolean,
  tieneEmpresa: boolean,
  fechaIngreso?: string,
): { score: number; motivo: string } {
  let score = 0;
  const motivos: string[] = [];

  // Completitud de datos (0-30)
  if (tieneEmail) { score += 12; motivos.push('email'); }
  if (tieneTelefono) { score += 10; motivos.push('teléfono'); }
  if (tieneEmpresa) { score += 8; motivos.push('empresa'); }

  // Tipo de contacto (0-20)
  const tipoScore: Record<TipoContacto, number> = {
    'Empresa': 15,
    'Agencia / Estudio': 18,
    'Startup / Tech': 17,
    'Conjunto Residencial': 14,
    'Profesional Liberal': 12,
    'Persona': 8,
    'Otro': 5,
  };
  score += tipoScore[tipo];
  if (tipo === 'Empresa' || tipo === 'Agencia / Estudio') motivos.push('empresa establecida');

  // Vertical de alto valor (0-25)
  const verticalScore: Record<Vertical, number> = {
    'Tecnología / Software': 22,
    'Marketing / Publicidad': 20,
    'Finanzas / Seguros': 20,
    'Consultoría / Servicios Profesionales': 18,
    'Inmobiliario / Construcción': 17,
    'Salud & Bienestar': 16,
    'Retail / Comercio': 15,
    'Turismo & Eventos': 14,
    'Educación': 13,
    'Alimentos & Bebidas': 12,
    'Belleza & Estética': 11,
    'Logística & Transporte': 14,
    'Manufactura / Industrial': 13,
    'Gobierno / Sin ánimo de lucro': 10,
    'Otro': 5,
  };
  score += verticalScore[vertical];
  if (verticalScore[vertical] >= 18) motivos.push('vertical alto valor');

  // Servicio asignado (0-15)
  if (servicio !== 'Sin servicio claro') {
    score += 15;
    motivos.push('servicio definido');
  }

  // Data quality bonus (0-10)
  const dqBonus: Record<DataQuality, number> = { 'Alto': 10, 'Medio': 5, 'Bajo': 0 };
  score += dqBonus[dataQuality];

  // Recencia (0-10)
  if (fechaIngreso) {
    const dias = Math.floor((Date.now() - new Date(fechaIngreso).getTime()) / 86400000);
    if (dias <= 7) { score += 10; motivos.push('reciente'); }
    else if (dias <= 30) { score += 7; }
    else if (dias <= 90) { score += 4; }
    else { score += 1; }
  }

  return { score: Math.min(100, score), motivo: motivos.join(', ') || 'base' };
}

function calcularPrioridad(score: number, dataQuality: DataQuality): Prioridad {
  if (score >= 65 && dataQuality === 'Alto') return 'Alta';
  if (score >= 45) return 'Media';
  return 'Baja';
}

function generarTags(
  tipo: TipoContacto,
  vertical: Vertical,
  servicio: ServicioPotencial,
  dataQuality: DataQuality,
  prioridad: Prioridad,
  tieneEmail: boolean,
  tieneTelefono: boolean,
): string[] {
  const tags: string[] = [];

  tags.push(`tipo:${tipo.toLowerCase().replace(/\s+/g, '-')}`);
  tags.push(`vertical:${vertical.toLowerCase().replace(/[&\s]+/g, '-')}`);

  if (servicio !== 'Sin servicio claro') {
    tags.push(`svc:${servicio.toLowerCase().replace(/\s+/g, '-')}`);
  }

  if (dataQuality === 'Alto') tags.push('datos-completos');
  if (dataQuality === 'Bajo') tags.push('datos-incompletos');

  if (prioridad === 'Alta') tags.push('prioridad-alta');
  if (prioridad === 'Baja') tags.push('prioridad-baja');

  if (!tieneEmail) tags.push('sin-email');
  if (!tieneTelefono) tags.push('sin-telefono');

  return tags;
}

/* ══════════════════════════════════════════════════════════════
   FUNCIÓN PRINCIPAL
   ══════════════════════════════════════════════════════════════ */

export function clasificarContacto(contacto: {
  nombre?: string;
  email?: string;
  telefono?: string;
  whatsapp?: string;
  empresa?: string;
  servicio?: string;
  mensaje?: string;
  tipo?: string;
  creadoEn?: any;
  fecha?: string;
}): ContactClassification {
  const nombre = contacto.nombre || '';
  const empresa = contacto.empresa || '';
  const servicio = contacto.servicio || '';
  const mensaje = contacto.mensaje || '';

  const tipo_contacto = detectarTipoContacto(nombre, empresa);
  const vertical = detectarVertical(nombre, empresa, servicio, mensaje);
  const servicio_potencial = detectarServicioPotencial(servicio, vertical, nombre, empresa, mensaje);
  const data_quality = calcularDataQuality(contacto);

  const tieneEmail = !!contacto.email && contacto.email.includes('@');
  const tieneTelefono = !!(contacto.telefono && contacto.telefono.length >= 7);
  const tieneEmpresa = !!(contacto.empresa && contacto.empresa.length > 2);

  const fechaStr = contacto.fecha || (contacto.creadoEn?.toDate
    ? contacto.creadoEn.toDate().toISOString()
    : undefined);

  const { score, motivo } = calcularLeadScore(
    tipo_contacto, vertical, servicio_potencial, data_quality,
    tieneEmail, tieneTelefono, tieneEmpresa, fechaStr,
  );

  const prioridad = calcularPrioridad(score, data_quality);
  const tags = generarTags(tipo_contacto, vertical, servicio_potencial, data_quality, prioridad, tieneEmail, tieneTelefono);

  return {
    tipo_contacto,
    vertical,
    servicio_potencial,
    data_quality,
    lead_score: score,
    prioridad,
    tags,
    motivo_score: motivo,
  };
}

/* ══════════════════════════════════════════════════════════════
   UTILIDADES PARA UI
   ══════════════════════════════════════════════════════════════ */

export const VERTICALES: Vertical[] = [
  'Alimentos & Bebidas', 'Belleza & Estética', 'Inmobiliario / Construcción',
  'Tecnología / Software', 'Marketing / Publicidad', 'Logística & Transporte',
  'Salud & Bienestar', 'Consultoría / Servicios Profesionales', 'Turismo & Eventos',
  'Retail / Comercio', 'Educación', 'Finanzas / Seguros',
  'Manufactura / Industrial', 'Gobierno / Sin ánimo de lucro', 'Otro',
];

export const TIPOS_CONTACTO: TipoContacto[] = [
  'Empresa', 'Persona', 'Conjunto Residencial', 'Agencia / Estudio',
  'Startup / Tech', 'Profesional Liberal', 'Otro',
];

export const SCORE_COLORS: Record<number, string> = {
  80: 'text-green-400',
  60: 'text-yellow-400',
  40: 'text-orange-400',
  0: 'text-red-400',
};

export function getScoreColor(score: number): string {
  if (score >= 80) return 'text-green-400';
  if (score >= 60) return 'text-yellow-400';
  if (score >= 40) return 'text-orange-400';
  return 'text-red-400';
}

export function getScoreBg(score: number): string {
  if (score >= 80) return 'bg-green-500/20';
  if (score >= 60) return 'bg-yellow-500/20';
  if (score >= 40) return 'bg-orange-500/20';
  return 'bg-red-500/20';
}

export const PrioridadColors: Record<Prioridad, string> = {
  'Alta': 'bg-red-500/20 text-red-400 border-red-500/30',
  'Media': 'bg-yellow-500/20 text-yellow-400 border-yellow-500/30',
  'Baja': 'bg-white/10 text-gray-400 border-white/10',
};

export const DataQualityColors: Record<DataQuality, string> = {
  'Alto': 'bg-green-500/20 text-green-400',
  'Medio': 'bg-yellow-500/20 text-yellow-400',
  'Bajo': 'bg-red-500/20 text-red-400',
};
