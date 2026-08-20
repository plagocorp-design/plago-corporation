/**
 * PLAGO CORP — Catálogo de plantillas de correo
 * ─────────────────────────────────────────────
 * Cada plantilla devuelve `EmailPayload`: asunto, preheader, HTML y texto plano.
 *
 * El texto plano no es opcional. Resend y los filtros anti-spam penalizan los
 * envíos que solo llevan HTML, y algunos clientes corporativos muestran
 * únicamente esa parte.
 *
 * Voz de marca (tomada de las piezas gráficas): frases cortas, problema concreto
 * primero, solución después, cero relleno corporativo. Nada de "nuestro equipo de
 * expertos brinda soluciones integrales".
 */

import { BRAND, COLOR, FONT, TYPE } from './tokens';
import {
  bigNumber, bulletList, button, card, cop, dataRows, esc, eyebrow, ghostButton,
  h2, headline, hi, lead, noteBox, paragraph, priceBlock, quote, renderEmail,
  rule, safeUrl, spacer, statGrid, stepList, waLink, whatsappBlock,
} from './components';

export interface EmailPayload {
  subject: string;
  preheader: string;
  html: string;
  text: string;
}

/** Datos comunes de las plantillas comerciales. */
export interface MarketingData {
  nombre: string;
  empresa?: string;
  servicio?: string;
  precio?: string;
  /** Reemplaza el cuerpo estándar cuando el comercial quiere personalizar. */
  mensaje?: string;
  ctaTexto?: string;
  ctaLink?: string;
  unsubscribeUrl?: string;
  /** Fecha de vencimiento para ofertas y propuestas. */
  fechaLimite?: string;
}

export interface ProgramaInfo {
  id: string;
  nombre: string;
  emoji: string;
  tagline: string;
  paraQuien: string;
  beneficio: string;
  /** Gancho corto que abre el correo. Es el titular grande de la pieza. */
  dolor: string;
  /** Segunda línea del titular, en rojo. */
  dolorAcento: string;
  /** 3 o 4 resultados concretos, no características. */
  resultados: string[];
  precio: string;
  cta: string;
  ctaLink: string;
  whatsappMsg: string;
}

/* ══════════════════════════════════════════════════════════════
   HELPERS DE TEXTO PLANO
   ══════════════════════════════════════════════════════════════ */

const FIRMA_TEXTO = `
—
PLAGO CORP.
${BRAND.tagline}
${BRAND.city} · ${BRAND.siteLabel}
WhatsApp: ${BRAND.whatsappDisplay}`;

function plain(parts: (string | false | undefined)[], opts: { transactional?: boolean; unsubscribeUrl?: string } = {}): string {
  const baja = opts.transactional
    ? ''
    : `\n\nRecibes este correo porque dejaste tus datos en plago.co.\nDarme de baja: ${opts.unsubscribeUrl || BRAND.defaultUnsubscribe}`;
  return parts.filter(Boolean).join('\n\n').trim() + '\n' + FIRMA_TEXTO + baja;
}

/* ══════════════════════════════════════════════════════════════
   1. BIENVENIDA — primer contacto tras dejar datos
   ══════════════════════════════════════════════════════════════ */

export function bienvenida(d: MarketingData): EmailPayload {
  const cta = d.ctaLink || `${BRAND.site}/servicios`;
  const body = `
${eyebrow('Bienvenido')}
${headline('Ya diste', 'el primer paso', 'hero')}
${lead(`Hola ${esc(d.nombre)}. Recibimos tus datos y alguien de Plago Corp te va a escribir en las próximas <strong style="color:${COLOR.white}">4 horas hábiles</strong>. Mientras tanto, esto es lo que hacemos.`)}
${spacer(8)}
${card(`
  ${h2('En qué te podemos ayudar')}
  ${dataRows([
    { label: 'Páginas web', value: 'Que sí venden' },
    { label: 'WhatsApp', value: 'Respuesta 24/7' },
    { label: 'Tiendas online', value: 'Pagos PSE' },
    { label: 'SEO local', value: 'Salir en Google' },
    { label: 'P-Systems', value: 'Software a medida' },
  ])}
`)}
${spacer(26)}
${button(d.ctaTexto || 'Ver todos los servicios', cta, { full: true })}
${spacer(22)}
${whatsappBlock('Hola, acabo de dejar mis datos en plago.co y quiero avanzar.', '¿No quieres esperar?')}`;

  return {
    subject: `${d.nombre}, ya estás dentro — Plago Corp`,
    preheader: 'Te escribimos en menos de 4 horas hábiles. Mientras, mira qué hacemos.',
    html: renderEmail({
      title: 'Bienvenido a Plago Corp',
      preheaderText: 'Te escribimos en menos de 4 horas hábiles.',
      body,
      footerOptions: { unsubscribeUrl: d.unsubscribeUrl },
    }),
    text: plain([
      `YA DISTE EL PRIMER PASO`,
      `Hola ${d.nombre}. Recibimos tus datos y te escribimos en las próximas 4 horas hábiles.`,
      `Qué hacemos:\n- Páginas web que sí venden\n- WhatsApp con respuesta 24/7\n- Tiendas online con pagos PSE\n- SEO local para salir en Google\n- P-Systems: software a medida`,
      `Ver servicios: ${cta}`,
      `¿No quieres esperar? Escríbenos: ${BRAND.whatsappDisplay}`,
    ], { unsubscribeUrl: d.unsubscribeUrl }),
  };
}

/* ══════════════════════════════════════════════════════════════
   2. PROGRAMA — presentación de un P-System o servicio
   ══════════════════════════════════════════════════════════════ */

export function programa(d: MarketingData, p: ProgramaInfo): EmailPayload {
  const cta = d.ctaLink || p.ctaLink;
  const precio = d.precio || p.precio;
  const body = `
${eyebrow(p.nombre)}
${headline(p.dolor, p.dolorAcento, 'hero')}
${lead(esc(p.tagline))}
${spacer(6)}
${paragraph(d.mensaje ? esc(d.mensaje) : esc(p.beneficio))}
${spacer(10)}
${card(`
  ${h2('Qué cambia en tu negocio')}
  ${bulletList(p.resultados.map(esc))}
  ${spacer(18)}
  ${rule()}
  ${spacer(18)}
  ${priceBlock(precio, d.fechaLimite ? `Válido hasta ${esc(d.fechaLimite)}` : 'Incluye implementación, capacitación y 30 días de soporte')}
`, { accent: COLOR.red })}
${spacer(26)}
${button(d.ctaTexto || p.cta, cta, { full: true })}
${spacer(22)}
${whatsappBlock(p.whatsappMsg)}`;

  return {
    subject: `${p.dolor} ${p.dolorAcento}`,
    preheader: `${p.tagline} — ${precio}`,
    html: renderEmail({
      title: `${p.nombre} — Plago Corp`,
      preheaderText: `${p.tagline} — ${precio}`,
      body,
      footerOptions: { unsubscribeUrl: d.unsubscribeUrl },
    }),
    text: plain([
      `${p.dolor} ${p.dolorAcento}`,
      p.tagline,
      d.mensaje || p.beneficio,
      `Qué cambia:\n${p.resultados.map(r => `- ${r}`).join('\n')}`,
      `Inversión: ${precio}`,
      `${p.cta}: ${cta}`,
      `WhatsApp: ${BRAND.whatsappDisplay}`,
    ], { unsubscribeUrl: d.unsubscribeUrl }),
  };
}

/* ══════════════════════════════════════════════════════════════
   3. PROPUESTA — cotización enviada
   ══════════════════════════════════════════════════════════════ */

export interface PropuestaData extends MarketingData {
  numeroPropuesta: string;
  servicio: string;
  plan?: string;
  precio: string;
  incluye: string[];
  plazoEntrega: string;
  fechaLimite: string;
  linkPropuesta?: string;
}

export function propuesta(d: PropuestaData): EmailPayload {
  const link = d.linkPropuesta || `${BRAND.site}/contacto`;
  const body = `
${eyebrow(`Propuesta ${d.numeroPropuesta}`)}
${headline('Tu propuesta', 'está lista')}
${lead(`${esc(d.nombre)}, aquí está todo lo que hablamos${d.empresa ? ` para ${esc(d.empresa)}` : ''}. Sin letra pequeña.`)}
${spacer(8)}
${card(`
  ${dataRows([
    { label: 'Servicio', value: d.servicio },
    ...(d.plan ? [{ label: 'Plan', value: d.plan }] : []),
    { label: 'Inversión', value: d.precio, accent: true },
    { label: 'Plazo de entrega', value: d.plazoEntrega },
    { label: 'Válida hasta', value: d.fechaLimite },
  ])}
`, { accent: COLOR.red })}
${spacer(24)}
${h2('Qué incluye')}
${bulletList(d.incluye.map(esc))}
${spacer(24)}
${button('Ver propuesta completa', link, { full: true })}
${spacer(14)}
${ghostButton('Tengo una duda', waLink(`Hola, sobre la propuesta ${d.numeroPropuesta}: `))}
${spacer(22)}
${noteBox(`Esta propuesta se congela hasta el <strong style="color:${COLOR.white}">${esc(d.fechaLimite)}</strong>. Después de esa fecha los precios se recalculan con la tarifa vigente.`, 'warning')}`;

  return {
    subject: `Propuesta ${d.numeroPropuesta} — ${d.servicio}`,
    preheader: `${d.precio} · entrega en ${d.plazoEntrega} · válida hasta ${d.fechaLimite}`,
    html: renderEmail({
      title: `Propuesta ${d.numeroPropuesta}`,
      preheaderText: `${d.precio} · entrega en ${d.plazoEntrega}`,
      body,
      footerOptions: { transactional: true },
    }),
    text: plain([
      `PROPUESTA ${d.numeroPropuesta} — TU PROPUESTA ESTÁ LISTA`,
      `${d.nombre}, aquí está todo lo que hablamos${d.empresa ? ` para ${d.empresa}` : ''}.`,
      `Servicio: ${d.servicio}${d.plan ? `\nPlan: ${d.plan}` : ''}\nInversión: ${d.precio}\nPlazo: ${d.plazoEntrega}\nVálida hasta: ${d.fechaLimite}`,
      `Incluye:\n${d.incluye.map(i => `- ${i}`).join('\n')}`,
      `Ver propuesta: ${link}`,
      `Dudas por WhatsApp: ${BRAND.whatsappDisplay}`,
    ], { transactional: true }),
  };
}

/* ══════════════════════════════════════════════════════════════
   4. SEGUIMIENTO — el lead no respondió
   ══════════════════════════════════════════════════════════════ */

export function seguimiento(d: MarketingData): EmailPayload {
  const cta = d.ctaLink || waLink('Hola, retomemos lo que hablamos.');
  const body = `
${eyebrow('Seguimiento')}
${headline('¿Seguimos', 'o lo dejamos?')}
${lead(`${esc(d.nombre)}, te escribimos hace unos días por ${hi(esc(d.servicio || 'tu proyecto'))} y no supimos más. Sin problema — solo queremos saber en qué quedamos.`)}
${spacer(10)}
${card(`
  ${paragraph('Respóndenos con una sola palabra:', COLOR.muted)}
  ${bulletList([
    `<strong style="color:${COLOR.white}">SÍ</strong> — arrancamos, te mando el contrato hoy.`,
    `<strong style="color:${COLOR.white}">DESPUÉS</strong> — te escribo en 30 días y no antes.`,
    `<strong style="color:${COLOR.white}">NO</strong> — cierro tu ficha y no te molesto más.`,
  ])}
`)}
${spacer(24)}
${button(d.ctaTexto || 'Responder por WhatsApp', cta, { full: true })}
${spacer(20)}
${paragraph(`Cualquiera de las tres nos sirve. La única mala respuesta es el silencio.`, COLOR.muted)}`;

  return {
    subject: `${d.nombre}, ¿seguimos o lo dejamos?`,
    preheader: 'Una palabra basta: SÍ, DESPUÉS o NO.',
    html: renderEmail({
      title: 'Seguimiento — Plago Corp',
      preheaderText: 'Una palabra basta: SÍ, DESPUÉS o NO.',
      body,
      footerOptions: { unsubscribeUrl: d.unsubscribeUrl },
    }),
    text: plain([
      `¿SEGUIMOS O LO DEJAMOS?`,
      `${d.nombre}, te escribimos hace unos días por ${d.servicio || 'tu proyecto'} y no supimos más.`,
      `Responde con una palabra:\n- SÍ: arrancamos, te mando el contrato hoy.\n- DESPUÉS: te escribo en 30 días y no antes.\n- NO: cierro tu ficha y no te molesto más.`,
      `WhatsApp: ${BRAND.whatsappDisplay}`,
    ], { unsubscribeUrl: d.unsubscribeUrl }),
  };
}

/* ══════════════════════════════════════════════════════════════
   5. REACTIVACIÓN — contacto frío
   ══════════════════════════════════════════════════════════════ */

export function reactivacion(d: MarketingData): EmailPayload {
  const cta = d.ctaLink || `${BRAND.site}/servicios`;
  const body = `
${eyebrow('Hace tiempo')}
${headline('Tu competencia', 'no se detuvo', 'hero')}
${lead(`${esc(d.nombre)}, hace meses hablamos y quedó ahí. Mientras tanto el negocio de al lado ya contesta WhatsApp automático y aparece primero en Google.`)}
${spacer(10)}
${bigNumber('Negocios que perdieron un cliente hoy por no contestar a tiempo', '7 de cada 10', 'Y ninguno se enteró de cuál fue.')}
${spacer(24)}
${paragraph('No te vamos a vender nada por correo. Te proponemos algo más simple:')}
${card(`
  ${h2('Diagnóstico gratis, 20 minutos')}
  ${bulletList([
    'Revisamos tu web y te decimos exactamente por qué no vende.',
    'Medimos cuánto tardas en responder un WhatsApp.',
    'Te decimos qué buscan tus clientes en Google y quién aparece en tu lugar.',
  ])}
  ${spacer(16)}
  ${paragraph('Al final te queda un informe, uses o no nuestros servicios.', COLOR.muted)}
`, { accent: COLOR.red })}
${spacer(24)}
${button(d.ctaTexto || 'Quiero el diagnóstico', cta, { full: true })}
${spacer(20)}
${whatsappBlock('Hola, quiero el diagnóstico gratis de 20 minutos.')}`;

  return {
    subject: `${d.nombre}, tu competencia no se detuvo`,
    preheader: 'Diagnóstico gratis de 20 minutos. Te queda el informe, uses o no nuestros servicios.',
    html: renderEmail({
      title: 'Reactivación — Plago Corp',
      preheaderText: 'Diagnóstico gratis de 20 minutos.',
      body,
      footerOptions: { unsubscribeUrl: d.unsubscribeUrl },
    }),
    text: plain([
      `TU COMPETENCIA NO SE DETUVO`,
      `${d.nombre}, hace meses hablamos y quedó ahí.`,
      `7 de cada 10 negocios perdieron un cliente hoy por no contestar a tiempo. Y ninguno se enteró de cuál fue.`,
      `Diagnóstico gratis, 20 minutos:\n- Por qué tu web no vende\n- Cuánto tardas en responder un WhatsApp\n- Quién aparece en Google en tu lugar`,
      `Agendar: ${cta}`,
    ], { unsubscribeUrl: d.unsubscribeUrl }),
  };
}

/* ══════════════════════════════════════════════════════════════
   6. AUDITORÍA — entrega del informe web
   ══════════════════════════════════════════════════════════════ */

export interface AuditoriaData extends MarketingData {
  sitio: string;
  puntaje: number;
  velocidad: string;
  hallazgos: string[];
  linkInforme?: string;
}

export function auditoria(d: AuditoriaData): EmailPayload {
  const link = d.linkInforme || `${BRAND.site}/contacto`;
  const critico = d.puntaje < 50;
  const body = `
${eyebrow('Auditoría web')}
${headline('Revisamos', esc(d.sitio))}
${lead(`${esc(d.nombre)}, esto es lo que encontramos. Sin adornos.`)}
${spacer(8)}
${bigNumber('Puntaje general', `${d.puntaje}/100`, critico ? 'Por debajo de 50 significa que estás perdiendo visitas todos los días.' : 'Hay margen de mejora, pero la base está.')}
${spacer(20)}
${statGrid([
  { label: 'Velocidad de carga', value: d.velocidad, accent: critico },
  { label: 'Problemas detectados', value: String(d.hallazgos.length), accent: true },
])}
${spacer(24)}
${h2('Lo que hay que arreglar')}
${bulletList(d.hallazgos.map(esc))}
${spacer(24)}
${card(`
  ${paragraph(`Los tres primeros puntos se arreglan en menos de una semana. El resto depende del alcance que quieras darle.`, COLOR.text)}
`)}
${spacer(22)}
${button('Ver el informe completo', link, { full: true })}
${spacer(14)}
${whatsappBlock(`Hola, vi la auditoría de ${d.sitio} y quiero arreglarlo.`, '¿Lo arreglamos?')}`;

  return {
    subject: `Auditoría de ${d.sitio}: ${d.puntaje}/100`,
    preheader: `${d.hallazgos.length} problemas detectados · velocidad ${d.velocidad}`,
    html: renderEmail({
      title: `Auditoría — ${d.sitio}`,
      preheaderText: `${d.hallazgos.length} problemas detectados.`,
      body,
      footerOptions: { transactional: true },
    }),
    text: plain([
      `AUDITORÍA WEB — ${d.sitio}`,
      `${d.nombre}, esto es lo que encontramos.`,
      `Puntaje general: ${d.puntaje}/100\nVelocidad de carga: ${d.velocidad}\nProblemas detectados: ${d.hallazgos.length}`,
      `Lo que hay que arreglar:\n${d.hallazgos.map(h => `- ${h}`).join('\n')}`,
      `Informe completo: ${link}`,
    ], { transactional: true }),
  };
}

/* ══════════════════════════════════════════════════════════════
   7. OFERTA — promoción con vencimiento
   ══════════════════════════════════════════════════════════════ */

export interface OfertaData extends MarketingData {
  titulo: string;
  tituloAcento: string;
  precioAntes?: string;
  precio: string;
  fechaLimite: string;
  cupos?: number;
  beneficios: string[];
}

export function oferta(d: OfertaData): EmailPayload {
  const cta = d.ctaLink || `${BRAND.site}/contacto`;
  const body = `
${eyebrow('Oferta con fecha de cierre', COLOR.warning)}
${headline(d.titulo, d.tituloAcento, 'hero')}
${lead(d.mensaje ? esc(d.mensaje) : `${esc(d.nombre)}, esto no es un descuento permanente. Cierra el ${esc(d.fechaLimite)}.`)}
${spacer(10)}
${card(`
  ${bulletList(d.beneficios.map(esc))}
  ${spacer(18)}
  ${rule()}
  ${spacer(18)}
  ${d.precioAntes ? `<p style="margin:0 0 6px;text-align:center;font-family:${FONT.body};font-size:${TYPE.body.size}px;color:${COLOR.dim};text-decoration:line-through">${esc(d.precioAntes)}</p>` : ''}
  ${priceBlock(d.precio, `Precio congelado hasta el ${esc(d.fechaLimite)}`)}
`, { accent: COLOR.red })}
${spacer(22)}
${statGrid([
  { label: 'Cierra el', value: d.fechaLimite, accent: true },
  ...(d.cupos ? [{ label: 'Cupos disponibles', value: String(d.cupos), accent: true }] : []),
])}
${spacer(24)}
${button(d.ctaTexto || 'Tomar la oferta', cta, { full: true })}
${spacer(18)}
${noteBox('Después de la fecha de cierre no hay prórroga ni excepciones. Preferimos avisarlo desde el principio.', 'warning')}`;

  return {
    subject: `${d.titulo} ${d.tituloAcento} — cierra el ${d.fechaLimite}`,
    preheader: `${d.precio}${d.cupos ? ` · solo ${d.cupos} cupos` : ''} · sin prórroga`,
    html: renderEmail({
      title: 'Oferta — Plago Corp',
      preheaderText: `${d.precio} · cierra el ${d.fechaLimite}`,
      body,
      footerOptions: { unsubscribeUrl: d.unsubscribeUrl },
    }),
    text: plain([
      `${d.titulo} ${d.tituloAcento}`,
      d.mensaje || `${d.nombre}, esto cierra el ${d.fechaLimite}.`,
      d.beneficios.map(b => `- ${b}`).join('\n'),
      `${d.precioAntes ? `Antes: ${d.precioAntes}\n` : ''}Ahora: ${d.precio}\nCierra el: ${d.fechaLimite}${d.cupos ? `\nCupos: ${d.cupos}` : ''}`,
      `Tomar la oferta: ${cta}`,
    ], { unsubscribeUrl: d.unsubscribeUrl }),
  };
}

/* ══════════════════════════════════════════════════════════════
   8. CASO DE ÉXITO — prueba social
   ══════════════════════════════════════════════════════════════ */

export interface CasoExitoData extends MarketingData {
  cliente: string;
  sector: string;
  problema: string;
  solucion: string;
  metricas: { label: string; value: string; note?: string }[];
  testimonio?: { texto: string; autor: string; cargo?: string };
  linkCaso?: string;
}

export function casoExito(d: CasoExitoData): EmailPayload {
  const link = d.linkCaso || `${BRAND.site}/casos`;
  const body = `
${eyebrow(`Caso real · ${d.sector}`)}
${headline(esc(d.cliente), 'lo hizo así')}
${lead(`${esc(d.nombre)}, si tu negocio se parece a este, lo que sigue te va a sonar familiar.`)}
${spacer(10)}
${card(`
  ${eyebrow('El problema')}
  ${paragraph(esc(d.problema))}
  ${rule()}
  ${spacer(18)}
  ${eyebrow('Lo que hicimos')}
  ${paragraph(esc(d.solucion))}
`)}
${spacer(22)}
${h2('Los números')}
${statGrid(d.metricas.map(m => ({ ...m, accent: true })))}
${d.testimonio ? `${spacer(24)}${quote(d.testimonio.texto, d.testimonio.autor, d.testimonio.cargo)}` : ''}
${spacer(26)}
${button(d.ctaTexto || 'Ver el caso completo', link, { full: true })}
${spacer(16)}
${whatsappBlock(`Hola, vi el caso de ${d.cliente} y quiero algo parecido para mi negocio.`, '¿Quieres lo mismo?')}`;

  return {
    subject: `Cómo ${d.cliente} lo resolvió`,
    preheader: d.metricas[0] ? `${d.metricas[0].value} ${d.metricas[0].label.toLowerCase()}` : 'Un caso real, con números.',
    html: renderEmail({
      title: `Caso de éxito — ${d.cliente}`,
      preheaderText: 'Un caso real, con números.',
      body,
      footerOptions: { unsubscribeUrl: d.unsubscribeUrl },
    }),
    text: plain([
      `CASO REAL · ${d.sector.toUpperCase()} — ${d.cliente}`,
      `El problema: ${d.problema}`,
      `Lo que hicimos: ${d.solucion}`,
      `Los números:\n${d.metricas.map(m => `- ${m.label}: ${m.value}`).join('\n')}`,
      d.testimonio && `"${d.testimonio.texto}" — ${d.testimonio.autor}`,
      `Ver el caso: ${link}`,
    ], { unsubscribeUrl: d.unsubscribeUrl }),
  };
}

/* ══════════════════════════════════════════════════════════════
   9. ACADEMY — inscripción a curso gratuito
   ══════════════════════════════════════════════════════════════ */

export interface AcademyData extends MarketingData {
  curso: string;
  horas: number;
  modulos: number;
  linkCurso?: string;
}

export function academy(d: AcademyData): EmailPayload {
  const link = d.linkCurso || `${BRAND.site}/academy`;
  const body = `
${eyebrow('Plago Academy')}
${headline('Estás dentro.', 'Empieza cuando quieras')}
${lead(`${esc(d.nombre)}, tu cupo en ${hi(esc(d.curso))} quedó confirmado. No hay fecha de inicio ni de cierre: avanzas a tu ritmo.`)}
${spacer(10)}
${statGrid([
  { label: 'Horas de contenido', value: `${d.horas}h` },
  { label: 'Módulos', value: String(d.modulos) },
  { label: 'Certificado', value: 'Incluido', accent: true },
  { label: 'Costo', value: 'Gratis', accent: true },
])}
${spacer(24)}
${h2('Cómo empezar')}
${stepList([
  { title: 'Entra con este correo', body: 'Tu acceso ya está vinculado a esta dirección.' },
  { title: 'Empieza por el módulo 1', body: 'Cada módulo cierra con un ejercicio aplicado a tu negocio.' },
  { title: 'Descarga tu certificado', body: 'Al terminar el último módulo se genera automáticamente.' },
])}
${spacer(20)}
${button(d.ctaTexto || 'Entrar al curso', link, { full: true })}`;

  return {
    subject: `Tu cupo en ${d.curso} está confirmado`,
    preheader: `${d.horas} horas · ${d.modulos} módulos · certificado incluido · gratis`,
    html: renderEmail({
      title: 'Plago Academy',
      preheaderText: `${d.horas} horas · certificado incluido · gratis`,
      body,
      footerOptions: { transactional: true },
    }),
    text: plain([
      `PLAGO ACADEMY — ESTÁS DENTRO`,
      `${d.nombre}, tu cupo en ${d.curso} quedó confirmado.`,
      `${d.horas} horas de contenido · ${d.modulos} módulos · certificado incluido · gratis`,
      `Cómo empezar:\n1. Entra con este correo\n2. Empieza por el módulo 1\n3. Descarga tu certificado al terminar`,
      `Entrar: ${link}`,
    ], { transactional: true }),
  };
}

/* ══════════════════════════════════════════════════════════════
   10. GRACIAS — acuse de recibo de un formulario
   ══════════════════════════════════════════════════════════════ */

export function gracias(d: MarketingData): EmailPayload {
  const body = `
${eyebrow('Mensaje recibido')}
${headline('Nos llegó.', 'Te respondemos hoy')}
${lead(`Gracias ${esc(d.nombre)}. Tu mensaje entró a la fila y alguien real lo va a leer — no un bot.`)}
${spacer(8)}
${card(`
  ${dataRows([
    { label: 'Estado', value: 'Recibido' },
    { label: 'Respuesta', value: 'Menos de 4h hábiles', accent: true },
    { label: 'Canal', value: 'Correo o WhatsApp' },
  ])}
`)}
${spacer(24)}
${paragraph('Si es urgente, no esperes el correo:')}
${whatsappBlock('Hola, escribí por la web y es urgente.', 'Escríbenos directo')}
${spacer(20)}
${ghostButton('Mientras tanto, mira los servicios', `${BRAND.site}/servicios`)}`;

  return {
    subject: 'Recibimos tu mensaje — Plago Corp',
    preheader: 'Alguien real lo va a leer. Respondemos en menos de 4 horas hábiles.',
    html: renderEmail({
      title: 'Gracias por escribirnos',
      preheaderText: 'Respondemos en menos de 4 horas hábiles.',
      body,
      footerOptions: { transactional: true },
    }),
    text: plain([
      `NOS LLEGÓ. TE RESPONDEMOS HOY.`,
      `Gracias ${d.nombre}. Tu mensaje entró a la fila y alguien real lo va a leer.`,
      `Respuesta en menos de 4 horas hábiles.`,
      `¿Urgente? WhatsApp: ${BRAND.whatsappDisplay}`,
    ], { transactional: true }),
  };
}

/* ══════════════════════════════════════════════════════════════
   11. CONTRATO — listo para firmar
   ══════════════════════════════════════════════════════════════ */

export interface ContratoEmailData {
  nombre: string;
  numeroContrato: string;
  servicio: string;
  plan?: string;
  precioTotal: number;
  fechaInicio: string;
  fechaEntrega: string;
  linkFirma: string;
  prestadorNombre: string;
  prestadorEmpresa: string;
  prestadorWhatsapp: string;
  prestadorEmail: string;
}

export function contratoFirma(d: ContratoEmailData): EmailPayload {
  const body = `
${eyebrow('Contrato de prestación de servicios')}
${headline('Tu contrato', 'está listo para firmar')}
${lead(`${esc(d.nombre)}, revisa los datos y firma desde el celular. Toma menos de un minuto.`)}
${spacer(8)}
${card(`
  ${dataRows([
    { label: 'N.º de contrato', value: d.numeroContrato, accent: true },
    { label: 'Servicio', value: d.servicio + (d.plan ? ` · ${d.plan}` : '') },
    { label: 'Valor total', value: cop(d.precioTotal), accent: true },
    { label: 'Inicio', value: d.fechaInicio || 'Por definir' },
    { label: 'Entrega estimada', value: d.fechaEntrega || 'Por definir' },
  ])}
`, { accent: COLOR.red })}
${spacer(26)}
${button('Firmar contrato ahora', d.linkFirma, { full: true })}
${spacer(18)}
${noteBox('Enlace seguro y personal: no lo reenvíes. Al firmar recibirás una copia en PDF en este mismo correo.')}
${spacer(24)}
${card(`
  ${eyebrow('Prestador del servicio', COLOR.dim)}
  <p style="margin:0 0 4px;font-family:${FONT.body};font-size:${TYPE.h3.size}px;line-height:1.4;font-weight:700;color:${COLOR.white}">${esc(d.prestadorEmpresa)}</p>
  <p style="margin:0 0 14px;font-family:${FONT.body};font-size:${TYPE.small.size}px;line-height:1.4;color:${COLOR.muted}">${esc(d.prestadorNombre)}</p>
  ${dataRows([
    { label: 'WhatsApp', value: d.prestadorWhatsapp },
    { label: 'Correo', value: d.prestadorEmail },
  ])}
`)}`;

  return {
    subject: `Contrato ${d.numeroContrato} — ${d.prestadorEmpresa}`,
    preheader: `${d.servicio} · ${cop(d.precioTotal)} · firma en menos de un minuto`,
    html: renderEmail({
      title: `Contrato ${d.numeroContrato}`,
      preheaderText: `${d.servicio} · ${cop(d.precioTotal)} · firma en un minuto`,
      body,
      footerOptions: { transactional: true },
    }),
    text: plain([
      `CONTRATO ${d.numeroContrato} — LISTO PARA FIRMAR`,
      `${d.nombre}, revisa los datos y firma desde el celular.`,
      `Servicio: ${d.servicio}${d.plan ? ` · ${d.plan}` : ''}\nValor total: ${cop(d.precioTotal)}\nInicio: ${d.fechaInicio || 'Por definir'}\nEntrega estimada: ${d.fechaEntrega || 'Por definir'}`,
      `Firmar: ${d.linkFirma}`,
      `Enlace seguro y personal: no lo reenvíes.`,
      `Prestador: ${d.prestadorEmpresa} — ${d.prestadorNombre}\nWhatsApp: ${d.prestadorWhatsapp}\nCorreo: ${d.prestadorEmail}`,
    ], { transactional: true }),
  };
}

/* ══════════════════════════════════════════════════════════════
   12. CONTRATO FIRMADO — confirmación
   ══════════════════════════════════════════════════════════════ */

export interface ContratoFirmadoData {
  nombre: string;
  numeroContrato: string;
  fechaFirma: string;
  servicio: string;
  precioTotal: number;
  fechaEntrega: string;
  linkPdf?: string;
}

export function contratoFirmado(d: ContratoFirmadoData): EmailPayload {
  const body = `
${eyebrow('Contrato firmado', COLOR.success)}
${headline('Firmado.', 'Arrancamos')}
${lead(`${esc(d.nombre)}, el contrato ${hi(d.numeroContrato)} quedó firmado el ${esc(d.fechaFirma)}. Guarda este correo: es tu comprobante.`)}
${spacer(8)}
${card(`
  ${dataRows([
    { label: 'N.º de contrato', value: d.numeroContrato },
    { label: 'Firmado el', value: d.fechaFirma },
    { label: 'Servicio', value: d.servicio },
    { label: 'Valor total', value: cop(d.precioTotal), accent: true },
    { label: 'Entrega estimada', value: d.fechaEntrega },
  ])}
`, { accent: COLOR.success })}
${spacer(24)}
${h2('Qué pasa ahora')}
${stepList([
  { title: 'Reunión de arranque', body: 'Te escribimos en 24 horas para agendarla.' },
  { title: 'Recopilación de material', body: 'Logos, textos, fotos y accesos. Te mandamos una lista concreta.' },
  { title: 'Primera entrega', body: `Antes del ${d.fechaEntrega}.` },
])}
${d.linkPdf ? `${spacer(20)}${button('Descargar contrato en PDF', d.linkPdf, { full: true })}` : ''}
${spacer(20)}
${whatsappBlock(`Hola, ya firmé el contrato ${d.numeroContrato}.`, '¿Dudas del proceso?')}`;

  return {
    subject: `Contrato ${d.numeroContrato} firmado — arrancamos`,
    preheader: `Firmado el ${d.fechaFirma}. Te escribimos en 24 horas para la reunión de arranque.`,
    html: renderEmail({
      title: `Contrato ${d.numeroContrato} firmado`,
      preheaderText: `Firmado el ${d.fechaFirma}. Te escribimos en 24 horas.`,
      body,
      footerOptions: { transactional: true },
    }),
    text: plain([
      `CONTRATO ${d.numeroContrato} FIRMADO`,
      `${d.nombre}, el contrato quedó firmado el ${d.fechaFirma}. Guarda este correo: es tu comprobante.`,
      `Servicio: ${d.servicio}\nValor total: ${cop(d.precioTotal)}\nEntrega estimada: ${d.fechaEntrega}`,
      `Qué pasa ahora:\n1. Reunión de arranque (te escribimos en 24h)\n2. Recopilación de material\n3. Primera entrega antes del ${d.fechaEntrega}`,
      d.linkPdf && `Descargar PDF: ${d.linkPdf}`,
    ], { transactional: true }),
  };
}

/* ══════════════════════════════════════════════════════════════
   13. PAGO RECIBIDO — recibo
   ══════════════════════════════════════════════════════════════ */

export interface PagoRecibidoData {
  nombre: string;
  numeroContrato: string;
  monto: number;
  metodoPago: string;
  fechaPago: string;
  cuotaActual: number;
  cuotasTotales: number;
  saldoPendiente: number;
  proximaCuota?: { monto: number; fecha: string };
}

export function pagoRecibido(d: PagoRecibidoData): EmailPayload {
  const saldado = d.saldoPendiente <= 0;
  const body = `
${eyebrow('Comprobante de pago', COLOR.success)}
${headline('Pago recibido', saldado ? 'y contrato al día' : undefined)}
${lead(`${esc(d.nombre)}, registramos tu pago de ${hi(cop(d.monto))} el ${esc(d.fechaPago)}.`)}
${spacer(8)}
${card(`
  ${dataRows([
    { label: 'Contrato', value: d.numeroContrato },
    { label: 'Monto pagado', value: cop(d.monto), accent: true },
    { label: 'Método', value: d.metodoPago },
    { label: 'Fecha', value: d.fechaPago },
    { label: 'Cuota', value: `${d.cuotaActual} de ${d.cuotasTotales}` },
    { label: 'Saldo pendiente', value: saldado ? 'Sin saldo' : cop(d.saldoPendiente), accent: !saldado },
  ])}
`, { accent: COLOR.success })}
${d.proximaCuota ? `${spacer(22)}${noteBox(`Próxima cuota: <strong style="color:${COLOR.white}">${cop(d.proximaCuota.monto)}</strong> el <strong style="color:${COLOR.white}">${esc(d.proximaCuota.fecha)}</strong>. Te recordamos 3 días antes.`)}` : ''}
${saldado ? `${spacer(22)}${noteBox('Tu contrato queda a paz y salvo. Gracias por la puntualidad.', 'success')}` : ''}
${spacer(24)}
${whatsappBlock(`Hola, sobre el pago del contrato ${d.numeroContrato}: `, '¿Algo no cuadra?')}`;

  return {
    subject: `Recibo de pago — ${cop(d.monto)} · contrato ${d.numeroContrato}`,
    preheader: `Cuota ${d.cuotaActual} de ${d.cuotasTotales}${saldado ? ' · contrato a paz y salvo' : ` · saldo ${cop(d.saldoPendiente)}`}`,
    html: renderEmail({
      title: 'Comprobante de pago',
      preheaderText: `Cuota ${d.cuotaActual} de ${d.cuotasTotales} registrada.`,
      body,
      footerOptions: { transactional: true },
    }),
    text: plain([
      `COMPROBANTE DE PAGO`,
      `${d.nombre}, registramos tu pago de ${cop(d.monto)} el ${d.fechaPago}.`,
      `Contrato: ${d.numeroContrato}\nMétodo: ${d.metodoPago}\nCuota: ${d.cuotaActual} de ${d.cuotasTotales}\nSaldo pendiente: ${saldado ? 'Sin saldo' : cop(d.saldoPendiente)}`,
      d.proximaCuota && `Próxima cuota: ${cop(d.proximaCuota.monto)} el ${d.proximaCuota.fecha}.`,
    ], { transactional: true }),
  };
}

/* ══════════════════════════════════════════════════════════════
   14. RECORDATORIO DE PAGO
   ══════════════════════════════════════════════════════════════ */

export interface RecordatorioPagoData {
  nombre: string;
  numeroContrato: string;
  monto: number;
  fechaVencimiento: string;
  /** Negativo = faltan días; positivo = días en mora. */
  diasMora: number;
  linkPago?: string;
}

export function recordatorioPago(d: RecordatorioPagoData): EmailPayload {
  const enMora = d.diasMora > 0;
  const tono = enMora ? 'warning' : 'neutral';
  const link = d.linkPago || `${BRAND.site}/contacto`;
  const body = `
${eyebrow(enMora ? `Cuota vencida hace ${d.diasMora} días` : 'Recordatorio de pago', enMora ? COLOR.warning : COLOR.red)}
${headline(enMora ? 'Tienes una cuota' : 'Se acerca', enMora ? 'pendiente' : 'tu próxima cuota')}
${lead(`${esc(d.nombre)}, sobre el contrato ${hi(d.numeroContrato)}.`)}
${spacer(8)}
${card(`
  ${dataRows([
    { label: 'Monto', value: cop(d.monto), accent: true },
    { label: 'Vence', value: d.fechaVencimiento },
    { label: 'Estado', value: enMora ? `${d.diasMora} días de mora` : `Faltan ${Math.abs(d.diasMora)} días`, accent: enMora },
  ])}
`, { accent: enMora ? COLOR.warning : COLOR.red })}
${spacer(24)}
${button('Pagar ahora', link, { full: true })}
${spacer(18)}
${noteBox(
    enMora
      ? 'Si ya pagaste, ignora este correo — el registro puede tardar hasta 24 horas en actualizarse. Si necesitas reprogramar la cuota, escríbenos: se puede.'
      : 'Si prefieres adelantarla o cambiar la fecha, escríbenos antes del vencimiento y lo ajustamos.',
    tono as 'warning' | 'neutral',
  )}
${spacer(20)}
${whatsappBlock(`Hola, sobre la cuota del contrato ${d.numeroContrato}: `)}`;

  return {
    subject: enMora
      ? `Cuota vencida — contrato ${d.numeroContrato}`
      : `Recordatorio: cuota del ${d.fechaVencimiento}`,
    preheader: `${cop(d.monto)} · ${enMora ? `${d.diasMora} días de mora` : `vence el ${d.fechaVencimiento}`}`,
    html: renderEmail({
      title: 'Recordatorio de pago',
      preheaderText: `${cop(d.monto)} · vence el ${d.fechaVencimiento}`,
      body,
      footerOptions: { transactional: true },
    }),
    text: plain([
      enMora ? `CUOTA VENCIDA — CONTRATO ${d.numeroContrato}` : `RECORDATORIO DE PAGO — CONTRATO ${d.numeroContrato}`,
      `${d.nombre}, monto: ${cop(d.monto)}\nVence: ${d.fechaVencimiento}\nEstado: ${enMora ? `${d.diasMora} días de mora` : `faltan ${Math.abs(d.diasMora)} días`}`,
      `Pagar: ${link}`,
      enMora ? 'Si ya pagaste, ignora este correo. Si necesitas reprogramar, escríbenos.' : 'Si prefieres adelantarla o cambiar la fecha, escríbenos.',
    ], { transactional: true }),
  };
}

/* ══════════════════════════════════════════════════════════════
   15. INICIO DE PROYECTO — onboarding
   ══════════════════════════════════════════════════════════════ */

export interface ProyectoInicioData {
  nombre: string;
  proyecto: string;
  fechaInicio: string;
  fechaEntrega: string;
  responsable: string;
  pendientesCliente: string[];
  linkTablero?: string;
}

export function proyectoInicio(d: ProyectoInicioData): EmailPayload {
  const body = `
${eyebrow('Arranque de proyecto')}
${headline('Empezamos hoy.', esc(d.proyecto))}
${lead(`${esc(d.nombre)}, el proyecto arrancó el ${esc(d.fechaInicio)}. Tu contacto directo es ${hi(esc(d.responsable))}.`)}
${spacer(8)}
${statGrid([
  { label: 'Inicio', value: d.fechaInicio },
  { label: 'Entrega estimada', value: d.fechaEntrega, accent: true },
])}
${spacer(24)}
${h2('Lo que necesitamos de ti')}
${paragraph('El proyecto avanza al ritmo de esta lista. Entre más rápido llegue, más rápido entregamos.', COLOR.muted)}
${bulletList(d.pendientesCliente.map(esc))}
${spacer(22)}
${d.linkTablero ? `${button('Ver el tablero del proyecto', d.linkTablero, { full: true })}${spacer(18)}` : ''}
${noteBox('Todo el material va por WhatsApp o a este correo. No uses otros canales: si se pierde algo, se pierde tiempo.')}
${spacer(20)}
${whatsappBlock(`Hola ${d.responsable}, sobre el proyecto ${d.proyecto}: `, `Habla directo con ${d.responsable}`)}`;

  return {
    subject: `Arrancamos: ${d.proyecto}`,
    preheader: `Entrega estimada ${d.fechaEntrega}. Esto es lo que necesitamos de ti.`,
    html: renderEmail({
      title: `Arranque — ${d.proyecto}`,
      preheaderText: `Entrega estimada ${d.fechaEntrega}.`,
      body,
      footerOptions: { transactional: true },
    }),
    text: plain([
      `EMPEZAMOS HOY — ${d.proyecto}`,
      `${d.nombre}, el proyecto arrancó el ${d.fechaInicio}. Tu contacto directo es ${d.responsable}.`,
      `Entrega estimada: ${d.fechaEntrega}`,
      `Lo que necesitamos de ti:\n${d.pendientesCliente.map(p => `- ${p}`).join('\n')}`,
      d.linkTablero && `Tablero: ${d.linkTablero}`,
    ], { transactional: true }),
  };
}

/* ══════════════════════════════════════════════════════════════
   16. ENTREGA DE PROYECTO
   ══════════════════════════════════════════════════════════════ */

export interface ProyectoEntregaData {
  nombre: string;
  proyecto: string;
  urlEntrega: string;
  entregables: string[];
  garantiaDias: number;
  credenciales?: { usuario: string; panel: string };
}

export function proyectoEntrega(d: ProyectoEntregaData): EmailPayload {
  const body = `
${eyebrow('Entrega final', COLOR.success)}
${headline('Está listo.', 'Ya está en línea')}
${lead(`${esc(d.nombre)}, ${hi(esc(d.proyecto))} quedó publicado y funcionando.`)}
${spacer(10)}
${button('Ver el resultado', d.urlEntrega, { full: true, tone: 'success' })}
${spacer(24)}
${h2('Lo que te entregamos')}
${bulletList(d.entregables.map(esc))}
${d.credenciales ? `${spacer(22)}${card(`
  ${eyebrow('Tus accesos', COLOR.dim)}
  ${dataRows([
    { label: 'Panel', value: d.credenciales.panel },
    { label: 'Usuario', value: d.credenciales.usuario },
    { label: 'Contraseña', value: 'Se envía por WhatsApp', accent: true },
  ])}
`)}` : ''}
${spacer(22)}
${noteBox(`Tienes <strong style="color:${COLOR.white}">${d.garantiaDias} días de garantía</strong> desde hoy: cualquier error o ajuste menor lo corregimos sin costo. Después de ese plazo pasa a soporte por horas.`, 'success')}
${spacer(24)}
${whatsappBlock(`Hola, sobre la entrega de ${d.proyecto}: `, '¿Encontraste algo raro?')}`;

  return {
    subject: `${d.proyecto} está en línea`,
    preheader: `Publicado y funcionando · ${d.garantiaDias} días de garantía`,
    html: renderEmail({
      title: `Entrega — ${d.proyecto}`,
      preheaderText: `Publicado y funcionando · ${d.garantiaDias} días de garantía`,
      body,
      footerOptions: { transactional: true },
    }),
    text: plain([
      `ESTÁ LISTO — ${d.proyecto} YA ESTÁ EN LÍNEA`,
      `Ver el resultado: ${d.urlEntrega}`,
      `Lo que te entregamos:\n${d.entregables.map(e => `- ${e}`).join('\n')}`,
      d.credenciales && `Accesos:\nPanel: ${d.credenciales.panel}\nUsuario: ${d.credenciales.usuario}\nContraseña: se envía por WhatsApp`,
      `Garantía: ${d.garantiaDias} días desde hoy.`,
    ], { transactional: true }),
  };
}

/* ══════════════════════════════════════════════════════════════
   17. SOPORTE — ticket recibido
   ══════════════════════════════════════════════════════════════ */

export interface SoporteTicketData {
  nombre: string;
  ticket: string;
  asunto: string;
  prioridad: 'baja' | 'media' | 'alta' | 'crítica';
  tiempoRespuesta: string;
  linkTicket?: string;
}

const PRIORIDAD_COLOR: Record<SoporteTicketData['prioridad'], string> = {
  baja: COLOR.muted,
  media: COLOR.white,
  alta: COLOR.warning,
  'crítica': COLOR.red,
};

export function soporteTicket(d: SoporteTicketData): EmailPayload {
  const body = `
${eyebrow(`Ticket ${d.ticket}`, PRIORIDAD_COLOR[d.prioridad])}
${headline('Estamos', 'en eso')}
${lead(`${esc(d.nombre)}, tu reporte quedó registrado. No tienes que volver a escribirlo.`)}
${spacer(8)}
${card(`
  ${dataRows([
    { label: 'Ticket', value: d.ticket },
    { label: 'Asunto', value: d.asunto },
    { label: 'Prioridad', value: d.prioridad.toUpperCase(), accent: d.prioridad === 'alta' || d.prioridad === 'crítica' },
    { label: 'Respuesta en', value: d.tiempoRespuesta, accent: true },
  ])}
`, { accent: PRIORIDAD_COLOR[d.prioridad] })}
${d.linkTicket ? `${spacer(24)}${button('Seguir el ticket', d.linkTicket, { full: true })}` : ''}
${spacer(22)}
${noteBox(`Responde a este mismo correo para agregar información al ticket ${esc(d.ticket)} — no abras uno nuevo, se duplica el trabajo.`)}
${spacer(20)}
${whatsappBlock(`Hola, sobre el ticket ${d.ticket}: `, '¿Se puso urgente?')}`;

  return {
    subject: `[${d.ticket}] ${d.asunto}`,
    preheader: `Prioridad ${d.prioridad} · respuesta en ${d.tiempoRespuesta}`,
    html: renderEmail({
      title: `Ticket ${d.ticket}`,
      preheaderText: `Prioridad ${d.prioridad} · respuesta en ${d.tiempoRespuesta}`,
      body,
      footerOptions: { transactional: true },
    }),
    text: plain([
      `TICKET ${d.ticket} — ESTAMOS EN ESO`,
      `${d.nombre}, tu reporte quedó registrado.`,
      `Asunto: ${d.asunto}\nPrioridad: ${d.prioridad.toUpperCase()}\nRespuesta en: ${d.tiempoRespuesta}`,
      d.linkTicket && `Seguir el ticket: ${d.linkTicket}`,
      `Responde a este mismo correo para agregar información. No abras un ticket nuevo.`,
    ], { transactional: true }),
  };
}

/* ══════════════════════════════════════════════════════════════
   18. LEAD INTERNO — aviso al equipo comercial
   ══════════════════════════════════════════════════════════════ */

export interface LeadInternoData {
  nombre: string;
  email: string;
  telefono?: string;
  empresa?: string;
  servicioInteres: string;
  mensaje: string;
  origen: string;
  linkCrm?: string;
}

export function leadInterno(d: LeadInternoData): EmailPayload {
  const body = `
${eyebrow('Nuevo lead', COLOR.success)}
${headline(esc(d.nombre), esc(d.servicioInteres))}
${lead(`Entró por ${hi(esc(d.origen))}. El reloj de las 4 horas ya está corriendo.`)}
${spacer(8)}
${card(`
  ${dataRows([
    { label: 'Nombre', value: d.nombre },
    ...(d.empresa ? [{ label: 'Empresa', value: d.empresa }] : []),
    { label: 'Correo', value: d.email },
    ...(d.telefono ? [{ label: 'Teléfono', value: d.telefono, accent: true }] : []),
    { label: 'Interés', value: d.servicioInteres, accent: true },
    { label: 'Origen', value: d.origen },
  ])}
`, { accent: COLOR.success })}
${spacer(22)}
${h2('Qué escribió')}
${card(paragraph(esc(d.mensaje)))}
${spacer(24)}
${d.telefono ? `${button('Escribirle por WhatsApp', waLink(`Hola ${d.nombre}, soy de Plago Corp. Vi tu solicitud sobre ${d.servicioInteres}.`, d.telefono.replace(/\D/g, '')), { full: true, tone: 'success' })}${spacer(14)}` : ''}
${d.linkCrm ? ghostButton('Abrir en el CRM', d.linkCrm) : ''}`;

  return {
    subject: `Nuevo lead: ${d.nombre} — ${d.servicioInteres}`,
    preheader: `${d.origen} · ${d.email}${d.telefono ? ` · ${d.telefono}` : ''}`,
    html: renderEmail({
      title: 'Nuevo lead',
      preheaderText: `${d.origen} · ${d.email}`,
      body,
      footerOptions: { transactional: true },
    }),
    text: plain([
      `NUEVO LEAD — ${d.nombre} (${d.servicioInteres})`,
      `Origen: ${d.origen}\nCorreo: ${d.email}${d.telefono ? `\nTeléfono: ${d.telefono}` : ''}${d.empresa ? `\nEmpresa: ${d.empresa}` : ''}`,
      `Mensaje:\n${d.mensaje}`,
      d.linkCrm && `CRM: ${d.linkCrm}`,
    ], { transactional: true }),
  };
}
