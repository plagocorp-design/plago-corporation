/**
 * PLAGO CORP — Componentes de email
 * ─────────────────────────────────
 * Primitivas que devuelven HTML email-safe. Reglas que cumple todo este archivo:
 *
 *  1. Layout SOLO con <table role="presentation">. Nada de flex/grid: Outlook usa
 *     el motor de Word y los ignora por completo.
 *  2. Estilos SOLO inline. El <style> del shell se limita a media queries y
 *     dark-mode, que son lo único que no puede vivir inline.
 *  3. Colores sólidos en bordes y fondos. Outlook no compone rgba() sobre fondo.
 *  4. Botones con fallback VML (<v:roundrect>) para que Outlook los pinte.
 *  5. Nada de <div> para estructura horizontal: siempre celdas de tabla.
 */

import { BRAND, COLOR, FONT, LAYOUT, TONE_COLOR, TYPE, Tone } from './tokens';

/* ══════════════════════════════════════════════════════════════
   UTILIDADES
   ══════════════════════════════════════════════════════════════ */

/** Escapa texto que venga de datos del CRM antes de interpolarlo en el HTML. */
export function esc(value: unknown): string {
  return String(value ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

/** Escapa una URL y bloquea esquemas peligrosos (javascript:, data:). */
export function safeUrl(url: string | undefined, fallback = BRAND.site): string {
  const raw = String(url ?? '').trim();
  if (!/^(https?:|mailto:|tel:)/i.test(raw)) return esc(fallback);
  return esc(raw);
}

export function cop(amount: number): string {
  return `$${Number(amount || 0).toLocaleString('es-CO')} COP`;
}

export function waLink(message: string, phone: string = BRAND.whatsapp): string {
  return `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
}

/* ══════════════════════════════════════════════════════════════
   BLOQUES DE ESTRUCTURA
   ══════════════════════════════════════════════════════════════ */

/**
 * Texto de vista previa: lo que Gmail/Outlook muestran junto al asunto en la
 * bandeja. Sin esto, el cliente lee el primer texto del correo ("Hola, Juan…").
 * El relleno de entidades invisibles evita que arrastre el contenido siguiente.
 */
export function preheader(text: string): string {
  const filler = '&#847;&zwnj;&nbsp;'.repeat(80);
  return `<div style="display:none;max-height:0;overflow:hidden;mso-hide:all;font-size:1px;line-height:1px;color:${COLOR.black};opacity:0">${esc(text)}${filler}</div>`;
}

/** Espacio vertical. `<br>` no es fiable entre bloques; una celda con altura sí. */
export function spacer(height = 24): string {
  return `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0"><tr><td height="${height}" style="height:${height}px;line-height:${height}px;font-size:0">&nbsp;</td></tr></table>`;
}

/** Regla hairline. Con `glow` reproduce el degradado rojo de las piezas gráficas. */
export function rule(glow = false): string {
  const bg = glow
    ? `linear-gradient(90deg,${COLOR.black},${COLOR.red},${COLOR.black});background-color:${COLOR.border}`
    : COLOR.border;
  return `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0"><tr><td height="1" style="height:1px;line-height:1px;font-size:0;background:${bg}">&nbsp;</td></tr></table>`;
}

/** Cabecera de marca: wordmark "PLAGO CORP." con punto rojo, igual que las piezas. */
export function brandHeader(): string {
  return `
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0">
  <tr>
    <td align="center" style="padding:0 0 26px">
      <p style="margin:0;font-family:${FONT.display};font-size:26px;line-height:1.1;font-weight:900;color:${COLOR.white};text-transform:uppercase;letter-spacing:-0.5px">${BRAND.wordmark} <span style="color:${COLOR.red}">${BRAND.wordmarkAccent}</span><span style="color:${COLOR.red}">.</span></p>
      <p style="margin:8px 0 0;font-family:${FONT.body};font-size:9px;line-height:1.4;color:${COLOR.dim};letter-spacing:3px;text-transform:uppercase">${BRAND.tagline}</p>
    </td>
  </tr>
</table>`;
}

/** Etiqueta superior roja con tracking ancho. El "DESARROLLO WEB" de los carruseles. */
export function eyebrow(text: string, color: string = COLOR.red): string {
  return `<p class="p-eyebrow" style="margin:0 0 14px;font-family:${FONT.body};font-size:${TYPE.eyebrow.size}px;line-height:${TYPE.eyebrow.lh};font-weight:700;color:${color};letter-spacing:${TYPE.eyebrow.ls};text-transform:uppercase">${esc(text)}</p>`;
}

/**
 * Titular de marca. `line1` en blanco, `line2` en rojo — exactamente el recurso
 * de "ESO NO ES UNA WEB. / ES UN GASTO." de las piezas gráficas.
 */
export function headline(line1: string, line2?: string, size: 'hero' | 'h1' = 'h1'): string {
  const t = TYPE[size];
  const cls = size === 'hero' ? 'p-hero' : 'p-h1';
  const second = line2
    ? `<br><span style="color:${COLOR.red}">${esc(line2)}</span>`
    : '';
  return `<h1 class="${cls}" style="margin:0 0 16px;font-family:${FONT.display};font-size:${t.size}px;line-height:${t.lh};font-weight:900;color:${COLOR.white};text-transform:uppercase;letter-spacing:${t.ls}">${esc(line1)}${second}</h1>`;
}

/** Subtítulo apagado bajo el titular. */
export function lead(text: string): string {
  return `<p class="p-lead" style="margin:0 0 22px;font-family:${FONT.body};font-size:${TYPE.lead.size}px;line-height:${TYPE.lead.lh};color:${COLOR.muted}">${text}</p>`;
}

/** Párrafo de cuerpo. Acepta HTML ya escapado (para <strong>, <a>, etc.). */
export function paragraph(html: string, color: string = COLOR.text): string {
  return `<p class="p-body" style="margin:0 0 18px;font-family:${FONT.body};font-size:${TYPE.body.size}px;line-height:${TYPE.body.lh};color:${color}">${html}</p>`;
}

export function h2(text: string): string {
  return `<h2 class="p-h2" style="margin:0 0 14px;font-family:${FONT.display};font-size:${TYPE.h2.size}px;line-height:${TYPE.h2.lh};font-weight:900;color:${COLOR.white};text-transform:uppercase;letter-spacing:${TYPE.h2.ls}">${esc(text)}</h2>`;
}

/** Resalta una palabra en rojo dentro de un párrafo. */
export function hi(text: string): string {
  return `<span style="color:${COLOR.red};font-weight:700">${esc(text)}</span>`;
}

/* ══════════════════════════════════════════════════════════════
   CONTENEDORES
   ══════════════════════════════════════════════════════════════ */

/** Tarjeta oscura sobre el lienzo negro. El recurso de la pieza "demo elaborado". */
export function card(inner: string, opts: { accent?: string; padding?: number } = {}): string {
  const pad = opts.padding ?? 26;
  const accentBar = opts.accent
    ? `<tr><td height="3" style="height:3px;line-height:3px;font-size:0;background:${opts.accent}">&nbsp;</td></tr>`
    : '';
  return `
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="background:${COLOR.surface};border:1px solid ${COLOR.border};border-radius:${LAYOUT.radius}px;overflow:hidden">
  ${accentBar}
  <tr><td class="p-card" style="padding:${pad}px">${inner}</td></tr>
</table>`;
}

/** Caja de aviso con tinte. Para notas legales, avisos de seguridad o mora. */
export function noteBox(html: string, tone: Tone = 'red'): string {
  const c = TONE_COLOR[tone];
  const bg = tone === 'red' ? '#12060A' : tone === 'success' ? '#06120A' : tone === 'warning' ? '#141004' : COLOR.surfaceAlt;
  return `
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="background:${bg};border:1px solid ${COLOR.border};border-left:3px solid ${c};border-radius:${LAYOUT.radiusSm}px">
  <tr><td style="padding:16px 18px;font-family:${FONT.body};font-size:${TYPE.small.size}px;line-height:${TYPE.small.lh};color:${COLOR.muted}">${html}</td></tr>
</table>`;
}

/* ══════════════════════════════════════════════════════════════
   LISTAS Y DATOS
   ══════════════════════════════════════════════════════════════ */

/**
 * Lista con viñeta roja. Se construye con tabla y no con <ul> porque Outlook
 * aplica sangrías propias impredecibles a las listas nativas.
 */
export function bulletList(items: string[]): string {
  const rows = items.map(item => `
  <tr>
    <td width="18" valign="top" style="padding:0 0 12px"><span style="display:inline-block;width:6px;height:6px;background:${COLOR.red};border-radius:3px;margin-top:8px;font-size:0;line-height:0">&nbsp;</span></td>
    <td valign="top" style="padding:0 0 12px;font-family:${FONT.body};font-size:${TYPE.body.size}px;line-height:1.55;color:${COLOR.text}">${item}</td>
  </tr>`).join('');
  return `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0">${rows}</table>`;
}

/** Lista numerada con el índice en rojo. Para pasos de onboarding. */
export function stepList(items: { title: string; body?: string }[]): string {
  const rows = items.map((item, i) => `
  <tr>
    <td width="38" valign="top" style="padding:0 0 18px"><span style="font-family:${FONT.display};font-size:20px;font-weight:900;color:${COLOR.red};line-height:1.2">${String(i + 1).padStart(2, '0')}</span></td>
    <td valign="top" style="padding:0 0 18px">
      <p style="margin:0 0 4px;font-family:${FONT.body};font-size:${TYPE.h3.size}px;line-height:1.35;font-weight:700;color:${COLOR.white}">${esc(item.title)}</p>
      ${item.body ? `<p style="margin:0;font-family:${FONT.body};font-size:${TYPE.small.size}px;line-height:1.6;color:${COLOR.muted}">${esc(item.body)}</p>` : ''}
    </td>
  </tr>`).join('');
  return `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0">${rows}</table>`;
}

/**
 * Filas etiqueta / valor. Sustituye al `.detail-row` con flexbox de la versión
 * anterior, que en Outlook colapsaba label y valor uno encima de otro.
 */
export function dataRows(rows: { label: string; value: string; accent?: boolean }[]): string {
  const body = rows.map((r, i) => {
    const isLast = i === rows.length - 1;
    const border = isLast ? '' : `border-bottom:1px solid ${COLOR.border};`;
    return `
  <tr>
    <td class="p-stack" style="${border}padding:13px 0;font-family:${FONT.body};font-size:11px;line-height:1.4;color:${COLOR.dim};letter-spacing:1.5px;text-transform:uppercase" width="45%" valign="middle">${esc(r.label)}</td>
    <td class="p-stack" align="right" style="${border}padding:13px 0;font-family:${FONT.body};font-size:${TYPE.h3.size}px;line-height:1.4;font-weight:700;color:${r.accent ? COLOR.red : COLOR.white}" width="55%" valign="middle">${esc(r.value)}</td>
  </tr>`;
  }).join('');
  return `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0">${body}</table>`;
}

/**
 * Rejilla de métricas 2×N. Se emite como filas de dos celdas y colapsa a una
 * columna en móvil vía la clase `p-col` del shell.
 */
export function statGrid(stats: { label: string; value: string; note?: string; accent?: boolean }[]): string {
  const pairs: typeof stats[] = [];
  for (let i = 0; i < stats.length; i += 2) pairs.push(stats.slice(i, i + 2));

  const cell = (s: typeof stats[number] | undefined, side: 'l' | 'r') => {
    if (!s) return `<td width="50%" style="padding:6px 0">&nbsp;</td>`;
    const pad = side === 'l' ? 'padding:6px 6px 6px 0' : 'padding:6px 0 6px 6px';
    return `
    <td class="p-col" width="50%" valign="top" style="${pad}">
      <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="background:${COLOR.surfaceAlt};border:1px solid ${COLOR.border};border-radius:${LAYOUT.radiusSm}px">
        <tr><td align="center" style="padding:18px 14px">
          <p style="margin:0 0 6px;font-family:${FONT.body};font-size:9px;line-height:1.3;color:${COLOR.dim};letter-spacing:2px;text-transform:uppercase">${esc(s.label)}</p>
          <p style="margin:0;font-family:${FONT.display};font-size:19px;line-height:1.2;font-weight:900;color:${s.accent ? COLOR.red : COLOR.white}">${esc(s.value)}</p>
          ${s.note ? `<p style="margin:5px 0 0;font-family:${FONT.body};font-size:11px;line-height:1.4;color:${COLOR.muted}">${esc(s.note)}</p>` : ''}
        </td></tr>
      </table>
    </td>`;
  };

  const rows = pairs.map(p => `<tr>${cell(p[0], 'l')}${cell(p[1], 'r')}</tr>`).join('');
  return `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0">${rows}</table>`;
}

/** Cifra grande de impacto. El "Visitas este mes / 0" de la pieza gráfica. */
export function bigNumber(label: string, value: string, note?: string): string {
  return card(`
    <p style="margin:0 0 8px;font-family:${FONT.body};font-size:11px;line-height:1.3;color:${COLOR.dim};letter-spacing:2px;text-transform:uppercase">${esc(label)}</p>
    <p class="p-hero" style="margin:0;font-family:${FONT.display};font-size:52px;line-height:1;font-weight:900;color:${COLOR.white}">${esc(value)}</p>
    ${note ? `<p style="margin:12px 0 0;font-family:${FONT.body};font-size:${TYPE.small.size}px;line-height:1.6;color:${COLOR.muted}">${esc(note)}</p>` : ''}
  `, { accent: COLOR.red });
}

/** Precio destacado con nota de condiciones. */
export function priceBlock(price: string, note?: string): string {
  return `
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0">
  <tr><td align="center" style="padding:4px 0 0">
    <p style="margin:0;font-family:${FONT.display};font-size:34px;line-height:1.1;font-weight:900;color:${COLOR.red}">${esc(price)}</p>
    ${note ? `<p style="margin:8px 0 0;font-family:${FONT.body};font-size:${TYPE.small.size}px;line-height:1.5;color:${COLOR.muted}">${esc(note)}</p>` : ''}
  </td></tr>
</table>`;
}

/** Testimonio / caso de éxito. */
export function quote(text: string, author: string, role?: string): string {
  return `
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="background:${COLOR.surface};border-left:3px solid ${COLOR.red};border-radius:0 ${LAYOUT.radiusSm}px ${LAYOUT.radiusSm}px 0">
  <tr><td style="padding:22px 24px">
    <p style="margin:0 0 14px;font-family:${FONT.body};font-size:${TYPE.lead.size}px;line-height:1.6;color:${COLOR.white};font-style:italic">&ldquo;${esc(text)}&rdquo;</p>
    <p style="margin:0;font-family:${FONT.body};font-size:${TYPE.small.size}px;line-height:1.4;color:${COLOR.muted}"><span style="color:${COLOR.red};font-weight:700">${esc(author)}</span>${role ? ` &middot; ${esc(role)}` : ''}</p>
  </td></tr>
</table>`;
}

/* ══════════════════════════════════════════════════════════════
   LLAMADAS A LA ACCIÓN
   ══════════════════════════════════════════════════════════════ */

/**
 * Botón primario. El bloque VML es obligatorio: Outlook 2007–2019 no renderiza
 * padding ni border-radius sobre un <a>, así que sin él el botón se ve como un
 * enlace de texto suelto.
 */
export function button(text: string, href: string, opts: { full?: boolean; tone?: Tone } = {}): string {
  const url = safeUrl(href);
  const bg = opts.tone === 'success' ? COLOR.success : COLOR.red;
  const width = opts.full ? 520 : 300;
  const label = esc(text);
  return `
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0">
  <tr><td align="center" style="padding:6px 0">
    <!--[if mso]>
    <v:roundrect xmlns:v="urn:schemas-microsoft-com:vml" xmlns:w="urn:schemas-microsoft-com:office:word" href="${url}" style="height:52px;v-text-anchor:middle;width:${width}px" arcsize="50%" stroke="f" fillcolor="${bg}">
      <w:anchorlock/>
      <center style="color:#ffffff;font-family:Arial,sans-serif;font-size:14px;font-weight:bold;letter-spacing:1px">${label}</center>
    </v:roundrect>
    <![endif]-->
    <!--[if !mso]><!-- -->
    <a href="${url}" target="_blank" class="p-btn" style="display:inline-block;background:${bg};color:${COLOR.white};font-family:${FONT.display};font-size:14px;line-height:1;font-weight:900;text-decoration:none;text-transform:uppercase;letter-spacing:1.6px;padding:18px 44px;border-radius:${LAYOUT.radiusPill}px;mso-hide:all">${label}</a>
    <!--<![endif]-->
  </td></tr>
</table>`;
}

/** Botón secundario contorneado. Para la acción alternativa de menor peso. */
export function ghostButton(text: string, href: string): string {
  return `
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0">
  <tr><td align="center" style="padding:6px 0">
    <a href="${safeUrl(href)}" target="_blank" class="p-btn" style="display:inline-block;background:${COLOR.black};color:${COLOR.white};border:1px solid ${COLOR.borderStrong};font-family:${FONT.display};font-size:13px;line-height:1;font-weight:700;text-decoration:none;text-transform:uppercase;letter-spacing:1.4px;padding:15px 36px;border-radius:${LAYOUT.radiusPill}px">${esc(text)}</a>
  </td></tr>
</table>`;
}

/** Bloque de contacto directo por WhatsApp. Canal principal del negocio. */
export function whatsappBlock(message: string, intro = '¿Prefieres hablar directo?'): string {
  return `
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="background:${COLOR.surfaceAlt};border:1px solid ${COLOR.border};border-radius:${LAYOUT.radiusSm}px">
  <tr><td align="center" style="padding:20px 22px">
    <p style="margin:0 0 10px;font-family:${FONT.body};font-size:${TYPE.small.size}px;line-height:1.5;color:${COLOR.muted}">${esc(intro)}</p>
    <a href="${safeUrl(waLink(message))}" target="_blank" style="font-family:${FONT.display};font-size:18px;line-height:1.2;font-weight:900;color:${COLOR.red};text-decoration:none">${BRAND.whatsappDisplay}</a>
    <p style="margin:8px 0 0;font-family:${FONT.body};font-size:11px;line-height:1.4;color:${COLOR.dim};letter-spacing:1px;text-transform:uppercase">WhatsApp &middot; Lun a Vie 8am&ndash;6pm</p>
  </td></tr>
</table>`;
}

/* ══════════════════════════════════════════════════════════════
   PIE
   ══════════════════════════════════════════════════════════════ */

export interface FooterOptions {
  /** Correo transaccional (contrato, recibo): oculta el enlace de baja. */
  transactional?: boolean;
  unsubscribeUrl?: string;
  /** Explica por qué recibe el correo. Mejora reputación de envío. */
  reason?: string;
}

export function footer(opts: FooterOptions = {}): string {
  const unsub = opts.transactional
    ? ''
    : `<p style="margin:14px 0 0;font-family:${FONT.body};font-size:${TYPE.legal.size}px;line-height:1.6;color:${COLOR.faint}">
         ${esc(opts.reason || 'Recibes este correo porque dejaste tus datos en plago.co o hablaste con nosotros por WhatsApp.')}<br>
         <a href="${safeUrl(opts.unsubscribeUrl, BRAND.defaultUnsubscribe)}" style="color:${COLOR.dim};text-decoration:underline">Darme de baja</a>
       </p>`;

  return `
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0">
  <tr><td align="center" style="padding:34px 0 0">
    <table role="presentation" cellpadding="0" cellspacing="0" border="0"><tr><td width="48" height="2" style="width:48px;height:2px;line-height:2px;font-size:0;background:${COLOR.red}">&nbsp;</td></tr></table>
  </td></tr>
  <tr><td align="center" style="padding:18px 0 0">
    <p style="margin:0;font-family:${FONT.display};font-size:17px;line-height:1.2;font-weight:900;color:${COLOR.white};text-transform:uppercase;letter-spacing:-0.3px">${BRAND.wordmark} <span style="color:${COLOR.red}">${BRAND.wordmarkAccent}.</span></p>
    <p style="margin:7px 0 0;font-family:${FONT.body};font-size:9px;line-height:1.4;color:${COLOR.faint};letter-spacing:3px;text-transform:uppercase">${BRAND.tagline}</p>
    <p style="margin:14px 0 0;font-family:${FONT.body};font-size:${TYPE.legal.size}px;line-height:1.6;color:${COLOR.dim}">
      ${BRAND.city} &middot; <a href="${BRAND.site}" style="color:${COLOR.red};text-decoration:none">${BRAND.siteLabel}</a> &middot; <a href="mailto:${BRAND.email}" style="color:${COLOR.dim};text-decoration:none">${BRAND.email}</a>
    </p>
    ${unsub}
    <p style="margin:16px 0 0;font-family:${FONT.body};font-size:10px;line-height:1.5;color:${COLOR.faint}">&copy; ${new Date().getFullYear()} ${BRAND.name}. Todos los derechos reservados.</p>
  </td></tr>
</table>`;
}

/* ══════════════════════════════════════════════════════════════
   SHELL
   ══════════════════════════════════════════════════════════════ */

export interface ShellOptions {
  title: string;
  preheaderText: string;
  body: string;
  footerOptions?: FooterOptions;
}

/**
 * Envoltorio del documento. Contiene lo único que no puede ir inline:
 * media queries para móvil y las directivas de dark-mode.
 *
 * `color-scheme: dark` + `supported-color-schemes` evitan que Apple Mail y
 * Outlook.com inviertan automáticamente un diseño que YA es oscuro (sin esto,
 * el negro se vuelve blanco y el texto blanco desaparece).
 */
export function renderEmail({ title, preheaderText, body, footerOptions }: ShellOptions): string {
  const { width, gutter, gutterSm } = LAYOUT;
  return `<!DOCTYPE html PUBLIC "-//W3C//DTD XHTML 1.0 Transitional//EN" "http://www.w3.org/TR/xhtml1/DTD/xhtml1-transitional.dtd">
<html xmlns="http://www.w3.org/1999/xhtml" xmlns:v="urn:schemas-microsoft-com:vml" xmlns:o="urn:schemas-microsoft-com:office:office" lang="es">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<meta http-equiv="X-UA-Compatible" content="IE=edge">
<meta name="x-apple-disable-message-reformatting">
<meta name="color-scheme" content="dark">
<meta name="supported-color-schemes" content="dark">
<title>${esc(title)}</title>
<!--[if mso]>
<noscript><xml><o:OfficeDocumentSettings><o:PixelsPerInch>96</o:PixelsPerInch></o:OfficeDocumentSettings></xml></noscript>
<![endif]-->
<link href="https://fonts.googleapis.com/css2?family=League+Spartan:wght@400;700;900&display=swap" rel="stylesheet">
<style>
  :root { color-scheme: dark; supported-color-schemes: dark; }
  body,table,td,a { -webkit-text-size-adjust:100%; -ms-text-size-adjust:100%; }
  table,td { mso-table-lspace:0pt; mso-table-rspace:0pt; }
  img { -ms-interpolation-mode:bicubic; border:0; outline:none; text-decoration:none; }
  body { margin:0 !important; padding:0 !important; width:100% !important; background:${COLOR.black}; }
  a { color:${COLOR.red}; }
  /* Gmail/Outlook.com fuerzan sus propios colores en dark mode; los revertimos. */
  [data-ogsc] body, [data-ogsb] body { background:${COLOR.black} !important; }
  u + #body a { color:inherit; text-decoration:none; }

  @media only screen and (max-width:620px) {
    .p-wrap { width:100% !important; }
    .p-pad { padding-left:${gutterSm}px !important; padding-right:${gutterSm}px !important; }
    .p-card { padding:20px !important; }
    .p-hero { font-size:${TYPE.hero.sizeSm}px !important; }
    .p-h1 { font-size:${TYPE.h1.sizeSm}px !important; }
    .p-h2 { font-size:${TYPE.h2.sizeSm}px !important; }
    .p-lead { font-size:${TYPE.lead.sizeSm}px !important; }
    .p-body { font-size:${TYPE.body.sizeSm}px !important; }
    .p-eyebrow { font-size:${TYPE.eyebrow.sizeSm}px !important; letter-spacing:2px !important; }
    .p-btn { display:block !important; width:auto !important; padding:17px 20px !important; }
    /* Las métricas pasan a una sola columna */
    .p-col { display:block !important; width:100% !important; padding:5px 0 !important; }
    /* Etiqueta y valor se apilan y quedan alineados a la izquierda */
    .p-stack { display:block !important; width:100% !important; text-align:left !important; padding:4px 0 !important; border-bottom:none !important; }
  }
</style>
</head>
<body id="body" style="margin:0;padding:0;background:${COLOR.black}">
${preheader(preheaderText)}
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" bgcolor="${COLOR.black}" style="background:${COLOR.black};width:100%">
  <tr>
    <td align="center" class="p-pad" style="padding:34px ${gutter}px 44px">
      <table role="presentation" class="p-wrap" width="${width}" cellpadding="0" cellspacing="0" border="0" style="width:${width}px;max-width:${width}px;margin:0 auto">
        <tr><td>${brandHeader()}</td></tr>
        <tr><td>${body}</td></tr>
        <tr><td>${footer(footerOptions)}</td></tr>
      </table>
    </td>
  </tr>
</table>
</body>
</html>`;
}
