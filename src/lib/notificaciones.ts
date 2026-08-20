import emailjs from '@emailjs/browser';
import { Contrato } from '../types/admin';

const EMAILJS_SERVICE_ID = import.meta.env.VITE_EMAILJS_SERVICE_ID || '';
const EMAILJS_TEMPLATE_ID = import.meta.env.VITE_EMAILJS_TEMPLATE_ID || '';
const EMAILJS_PUBLIC_KEY = import.meta.env.VITE_EMAILJS_PUBLIC_KEY || '';

/* ─── Helpers ─── */
const formatCOP = (v: number) => `$${v.toLocaleString('es-CO')} COP`;

const daysBetween = (a: string, b: string) => {
  const d1 = new Date(a);
  const d2 = new Date(b);
  return Math.ceil((d2.getTime() - d1.getTime()) / (1000 * 60 * 60 * 24));
};

const buildHtml = (body: string): string => `<!DOCTYPE html><html><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width,initial-scale=1.0"><style>@import url('https://fonts.googleapis.com/css2?family=League+Spartan:wght@400;700;900&display=swap');body{margin:0;padding:0;background:#0a0a0a;font-family:'League Spartan','Segoe UI',sans-serif}table{border-collapse:collapse}a{color:#ff0033;text-decoration:none}@media only screen and (max-width:640px){.w{width:100%!important;padding:16px!important}.c{padding:24px 18px!important}.ht{font-size:20px!important}.btn{padding:14px 32px!important;font-size:12px!important}.lt{font-size:22px!important}.gl{width:100px!important}}</style></head><body style="margin:0;padding:0;background:#0a0a0a;font-family:'League Spartan','Segoe UI',sans-serif"><table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="background:#0a0a0a"><tr><td align="center" style="padding:30px 16px"><table role="presentation" class="w" width="600" cellpadding="0" cellspacing="0" border="0" style="max-width:600px;width:100%;margin:0 auto"><tr><td align="center" style="padding-bottom:28px"><div class="gl" style="width:180px;height:3px;background:linear-gradient(90deg,transparent,#ff0033,transparent);margin:0 auto 18px;font-size:0;line-height:0">&nbsp;</div><h1 class="lt" style="margin:0;font-size:30px;font-weight:900;font-family:'League Spartan','Arial Black',sans-serif;color:#fff;text-transform:uppercase;letter-spacing:-.5px">PLAGO <span style="color:#ff0033">CORP</span>.</h1><p style="margin:6px 0 0;font-size:10px;color:#555;letter-spacing:4px;text-transform:uppercase;font-family:'League Spartan',sans-serif">Digital Solutions &amp; Technology</p><div class="gl" style="width:180px;height:1px;background:linear-gradient(90deg,transparent,#ff0033,transparent);margin:18px auto 0;font-size:0;line-height:0">&nbsp;</div></td></tr>${body}<tr><td align="center" style="padding:10px 0 0"><div style="width:50px;height:2px;background:linear-gradient(90deg,transparent,#ff0033,transparent);margin:0 auto 16px;font-size:0">&nbsp;</div><p style="margin:0 0 5px;font-size:18px;font-weight:900;color:#fff;font-family:'League Spartan','Arial Black',sans-serif;letter-spacing:-.5px">PLAGO <span style="color:#ff0033">CORP</span>.</p><p style="margin:0 0 10px;font-size:9px;color:#444;letter-spacing:3px;text-transform:uppercase;font-family:'League Spartan',sans-serif">Digital Solutions &amp; Technology</p><p style="margin:0;font-size:10px;color:#333;font-family:'League Spartan',sans-serif">Bogot\u00e1, Colombia &middot; <a href="https://plago.co" style="color:#ff0033">plago.co</a></p><p style="margin:12px 0 0;font-size:9px;color:#2a2a2a;font-family:'League Spartan',sans-serif">&copy; 2026 Plago Corporation.</p></td></tr></table></td></tr></table></body></html>`;

const sendEmail = async (toEmail: string, subject: string, htmlBody: string): Promise<boolean> => {
  if (!EMAILJS_SERVICE_ID || !EMAILJS_TEMPLATE_ID || !EMAILJS_PUBLIC_KEY) {
    console.warn('[plago] EmailJS no configurado');
    return false;
  }
  try {
    await emailjs.send(
      EMAILJS_SERVICE_ID,
      EMAILJS_TEMPLATE_ID,
      {
        to_name: '',
        to_email: toEmail,
        from_name: 'Plago Corporation',
        from_email: 'plago.corp@gmail.com',
        contrato_numero: '',
        servicio_tipo: '',
        servicio_plan: '',
        precio_total: '',
        fecha_inicio: '',
        fecha_entrega: '',
        link_firma: '',
        prestador_nombre: '',
        prestador_empresa: '',
        prestador_whatsapp: '',
        prestador_email: '',
        subject,
        message: htmlBody,
      },
      EMAILJS_PUBLIC_KEY
    );
    return true;
  } catch (e) {
    console.error('[plago] Error enviando email:', e);
    return false;
  }
};

const openWhatsApp = (phone: string, text: string) => {
  const url = `https://wa.me/${phone}?text=${encodeURIComponent(text)}`;
  window.open(url, '_blank');
};

/* ═══════════════════════════════════════════
   1. RECORDATORIO DE PAGO EN MORA
   ═══════════════════════════════════════════ */
export const enviarRecordatorioPago = async (
  contrato: Contrato,
  cuotaIndex: number,
  canal: 'email' | 'whatsapp' | 'ambos'
): Promise<{ email: boolean; whatsapp: boolean }> => {
  const cuota = contrato.pago.cuotas[cuotaIndex];
  if (!cuota || cuota.estado === 'pagado') return { email: false, whatsapp: false };

  const hoy = new Date().toISOString().split('T')[0];
  const diasMora = cuota.fecha < hoy ? daysBetween(cuota.fecha, hoy) : 0;
  const esVencida = cuota.fecha < hoy;

  const asunto = `⚠️ Pago vencido — Cuota ${cuotaIndex + 1} — ${contrato.numeroContrato}`;
  const textoWhatsApp = `Hola ${contrato.cliente.nombre} 👋

Le recordamos que la *Cuota ${cuotaIndex + 1}* de su contrato *${contrato.numeroContrato}* ${esVencida ? `se encuentra *VENCIDA* desde hace *${diasMora} días*` : 'está próxima a vencer'}.

💰 *Monto:* ${formatCOP(cuota.monto)}
📅 *Fecha:* ${cuota.fecha}
${esVencida ? `⚠️ *Días de mora:* ${diasMora}` : ''}

Por favor realice el pago a la brevedad. Si ya lo realizó, ignore este mensaje.

Saludos,
Plago Corporation`;

  const htmlBody = buildHtml(`
    <tr><td style="padding:0 0 28px"><div class="c" style="background:linear-gradient(145deg,#111,#0d0d0d);border:1px solid rgba(255,255,255,.07);border-radius:20px;padding:36px 30px;position:relative;overflow:hidden"><div style="position:absolute;top:0;right:0;width:70px;height:70px;background:linear-gradient(225deg,rgba(255,0,51,.12),transparent);border-radius:0 20px 0 70px;font-size:0">&nbsp;</div>
    <p style="margin:0 0 6px;font-size:13px;color:#777;letter-spacing:1px;font-family:'League Spartan',sans-serif">Hola ${contrato.cliente.nombre},</p>
    <h2 class="ht" style="margin:0 0 16px;font-size:24px;font-weight:900;color:#fff;line-height:1.25;font-family:'League Spartan','Arial Black',sans-serif">
      ${esVencida ? '⚠️ Pago vencido' : '🔔 Pago próximo a vencer'}
    </h2>
    <p style="margin:0 0 26px;font-size:14px;color:#888;line-height:1.7;font-family:'League Spartan',sans-serif">
      Le recordamos que la <strong style="color:#ff0033">Cuota ${cuotaIndex + 1}</strong> de su contrato <strong style="color:#ff0033">${contrato.numeroContrato}</strong> ${esVencida ? `se encuentra <strong style="color:#ff0033">VENCIDA</strong> desde hace <strong style="color:#ff0033">${diasMora} días</strong>.` : 'está próxima a vencer.'}
    </p>
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="margin-bottom:26px">
    <tr>
      <td width="50%" style="padding:8px 8px 8px 0"><div style="background:rgba(255,255,255,.03);border:1px solid rgba(255,255,255,.05);border-radius:14px;padding:18px 14px;text-align:center"><p style="margin:0 0 5px;font-size:9px;color:#555;letter-spacing:2px;text-transform:uppercase;font-family:'League Spartan',sans-serif">Monto</p><p style="margin:0;font-size:19px;font-weight:900;color:#ff0033;font-family:'League Spartan',sans-serif">${formatCOP(cuota.monto)}</p></div></td>
      <td width="50%" style="padding:8px 0 8px 8px"><div style="background:rgba(255,255,255,.03);border:1px solid rgba(255,255,255,.05);border-radius:14px;padding:18px 14px;text-align:center"><p style="margin:0 0 5px;font-size:9px;color:#555;letter-spacing:2px;text-transform:uppercase;font-family:'League Spartan',sans-serif">Fecha</p><p style="margin:0;font-size:15px;font-weight:700;color:#fff;font-family:'League Spartan',sans-serif">${cuota.fecha}</p></div></td>
    </tr>
    ${esVencida ? `<tr><td colspan="2" style="padding:8px 0"><div style="background:rgba(255,0,51,.08);border:1px solid rgba(255,0,51,.2);border-radius:14px;padding:18px 14px;text-align:center"><p style="margin:0;font-size:12px;color:#ff0033;font-weight:700;font-family:'League Spartan',sans-serif">⚠️ ${diasMora} días de mora</p></div></td></tr>` : ''}
    </table>
    <div style="background:rgba(255,0,51,.04);border:1px solid rgba(255,0,51,.12);border-radius:12px;padding:14px 16px;text-align:center"><p style="margin:0;font-size:11px;color:#888;line-height:1.6;font-family:'League Spartan',sans-serif">Si ya realizó el pago, ignore este mensaje. Gracias.</p></div>
    </div></td></tr>`);

  const result = { email: false, whatsapp: false };

  if (canal === 'email' || canal === 'ambos') {
    result.email = await sendEmail(contrato.cliente.email, asunto, htmlBody);
  }
  if (canal === 'whatsapp' || canal === 'ambos') {
    const phone = contrato.cliente.telefono.replace(/\D/g, '');
    openWhatsApp(phone.startsWith('57') ? phone : `57${phone}`, textoWhatsApp);
    result.whatsapp = true;
  }

  return result;
};

/* ═══════════════════════════════════════════
   2. NOTIFICACIÓN DE AVANCE (TAREA COMPLETADA)
   ═══════════════════════════════════════════ */
export const notificarAvance = async (
  contrato: Contrato,
  tareaTitulo: string,
  totalTareas: number,
  tareasCompletadas: number,
  canal: 'email' | 'whatsapp' | 'ambos'
): Promise<{ email: boolean; whatsapp: boolean }> => {
  const progreso = Math.round((tareasCompletadas / totalTareas) * 100);
  const esFinal = tareasCompletadas === totalTareas;

  const asunto = `${esFinal ? '🎉' : '✅'} ${esFinal ? 'Proyecto completado' : 'Tarea completada'} — ${contrato.numeroContrato}`;
  const textoWhatsApp = `Hola ${contrato.cliente.nombre} 👋

${esFinal ? '🎉 *¡Su proyecto ha sido completado!*' : `✅ Se completó la tarea: *${tareaTitulo}*`}

📊 *Progreso:* ${tareasCompletadas}/${totalTareas} tareas (${progreso}%)
${esFinal ? '\nYa puede revisar la entrega final. Si tiene alguna consulta, no dude en contactarnos.' : '\nSiguimos trabajando para entregar el mejor resultado.'}

Plago Corporation`;

  const htmlBody = buildHtml(`
    <tr><td style="padding:0 0 28px"><div class="c" style="background:linear-gradient(145deg,#111,#0d0d0d);border:1px solid rgba(255,255,255,.07);border-radius:20px;padding:36px 30px;position:relative;overflow:hidden"><div style="position:absolute;top:0;right:0;width:70px;height:70px;background:linear-gradient(225deg,rgba(255,0,51,.12),transparent);border-radius:0 20px 0 70px;font-size:0">&nbsp;</div>
    <p style="margin:0 0 6px;font-size:13px;color:#777;letter-spacing:1px;font-family:'League Spartan',sans-serif">Hola ${contrato.cliente.nombre},</p>
    <h2 class="ht" style="margin:0 0 16px;font-size:24px;font-weight:900;color:#fff;line-height:1.25;font-family:'League Spartan','Arial Black',sans-serif">
      ${esFinal ? '🎉 ¡Proyecto completado!' : `✅ Tarea completada`}
    </h2>
    <p style="margin:0 0 26px;font-size:14px;color:#888;line-height:1.7;font-family:'League Spartan',sans-serif">
      ${esFinal ? 'Su proyecto ha sido completado exitosamente. Ya puede revisar la entrega final.' : `Se completó la tarea <strong style="color:#ff0033">${tareaTitulo}</strong>. Seguimos trabajando para entregar el mejor resultado.`}
    </p>
    <div style="background:rgba(255,255,255,.03);border:1px solid rgba(255,255,255,.05);border-radius:14px;padding:20px;margin-bottom:26px">
      <p style="margin:0 0 10px;font-size:10px;color:#555;letter-spacing:2px;text-transform:uppercase;font-family:'League Spartan',sans-serif">Progreso del proyecto</p>
      <div style="background:rgba(255,255,255,.05);border-radius:20px;height:12px;margin-bottom:8px"><div style="background:linear-gradient(90deg,#ff0033,#cc0029);height:12px;border-radius:20px;width:${progreso}%"></div></div>
      <p style="margin:0;font-size:13px;color:#fff;font-family:'League Spartan',sans-serif;font-weight:700">${tareasCompletadas}/${totalTareas} tareas — <span style="color:#ff0033">${progreso}%</span></p>
    </div>
    ${esFinal ? '<div style="background:rgba(0,255,100,.05);border:1px solid rgba(0,255,100,.15);border-radius:12px;padding:14px 16px;text-align:center"><p style="margin:0;font-size:12px;color:#4ade80;font-weight:700;font-family:\'League Spartan\',sans-serif">🎉 Proyecto listo para entrega</p></div>' : ''}
    </div></td></tr>`);

  const result = { email: false, whatsapp: false };

  if (canal === 'email' || canal === 'ambos') {
    result.email = await sendEmail(contrato.cliente.email, asunto, htmlBody);
  }
  if (canal === 'whatsapp' || canal === 'ambos') {
    const phone = contrato.cliente.telefono.replace(/\D/g, '');
    openWhatsApp(phone.startsWith('57') ? phone : `57${phone}`, textoWhatsApp);
    result.whatsapp = true;
  }

  return result;
};

/* ═══════════════════════════════════════════
   3. RECORDATORIO DE FECHA DE ENTREGA
   ═══════════════════════════════════════════ */
export const recordatorioEntrega = async (
  contrato: Contrato,
  canal: 'email' | 'whatsapp' | 'ambos'
): Promise<{ email: boolean; whatsapp: boolean }> => {
  if (!contrato.fechaEntregaEstimada) return { email: false, whatsapp: false };

  const hoy = new Date().toISOString().split('T')[0];
  const diasRestantes = daysBetween(hoy, contrato.fechaEntregaEstimada);
  const esVencida = diasRestantes < 0;

  const asunto = `${esVencida ? '⏰ Entrega vencida' : '📅 Entrega próxima'} — ${contrato.numeroContrato}`;
  const textoWhatsApp = `Hola ${contrato.cliente.nombre} 👋

${esVencida
  ? `⏰ La fecha de entrega de su proyecto *${contrato.numeroContrato}* *VENCió hace ${Math.abs(diasRestantes)} días*`
  : `📅 Le informamos que la entrega de su proyecto *${contrato.numeroContrato}* está programada para dentro de *${diasRestantes} días*`
}.

📅 *Fecha de entrega:* ${contrato.fechaEntregaEstimada}
📋 *Servicio:* ${contrato.servicio.tipo} — Plan ${contrato.servicio.plan || 'N/A'}

${esVencida ? 'Le pedimos disculpas por la demora. Estamos trabajando para entregar lo antes posible.' : 'Seguimos trabajando para cumplir con el plazo acordado.'}

Plago Corporation`;

  const htmlBody = buildHtml(`
    <tr><td style="padding:0 0 28px"><div class="c" style="background:linear-gradient(145deg,#111,#0d0d0d);border:1px solid rgba(255,255,255,.07);border-radius:20px;padding:36px 30px;position:relative;overflow:hidden"><div style="position:absolute;top:0;right:0;width:70px;height:70px;background:linear-gradient(225deg,rgba(255,0,51,.12),transparent);border-radius:0 20px 0 70px;font-size:0">&nbsp;</div>
    <p style="margin:0 0 6px;font-size:13px;color:#777;letter-spacing:1px;font-family:'League Spartan',sans-serif">Hola ${contrato.cliente.nombre},</p>
    <h2 class="ht" style="margin:0 0 16px;font-size:24px;font-weight:900;color:#fff;line-height:1.25;font-family:'League Spartan','Arial Black',sans-serif">
      ${esVencida ? '⏰ Entrega vencida' : '📅 Entrega próxima'}
    </h2>
    <p style="margin:0 0 26px;font-size:14px;color:#888;line-height:1.7;font-family:'League Spartan',sans-serif">
      ${esVencida
        ? `La fecha de entrega de su proyecto <strong style="color:#ff0033">venció hace ${Math.abs(diasRestantes)} días</strong>. Le pedimos disculpas por la demora.`
        : `La entrega de su proyecto está programada para dentro de <strong style="color:#ff0033">${diasRestantes} días</strong>.`
      }
    </p>
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="margin-bottom:26px">
    <tr>
      <td width="50%" style="padding:8px 8px 8px 0"><div style="background:rgba(255,255,255,.03);border:1px solid rgba(255,255,255,.05);border-radius:14px;padding:18px 14px;text-align:center"><p style="margin:0 0 5px;font-size:9px;color:#555;letter-spacing:2px;text-transform:uppercase;font-family:'League Spartan',sans-serif">Servicio</p><p style="margin:0;font-size:15px;font-weight:700;color:#fff;font-family:'League Spartan',sans-serif">${contrato.servicio.tipo}</p></div></td>
      <td width="50%" style="padding:8px 0 8px 8px"><div style="background:rgba(255,255,255,.03);border:1px solid rgba(255,255,255,.05);border-radius:14px;padding:18px 14px;text-align:center"><p style="margin:0 0 5px;font-size:9px;color:#555;letter-spacing:2px;text-transform:uppercase;font-family:'League Spartan',sans-serif">Fecha de Entrega</p><p style="margin:0;font-size:15px;font-weight:700;color:#ff0033;font-family:'League Spartan',sans-serif">${contrato.fechaEntregaEstimada}</p></div></td>
    </tr>
    </table>
    ${esVencida
      ? '<div style="background:rgba(255,0,51,.08);border:1px solid rgba(255,0,51,.2);border-radius:12px;padding:14px 16px;text-align:center"><p style="margin:0;font-size:12px;color:#ff0033;font-weight:700;font-family:\'League Spartan\',sans-serif">Estamos trabajando para entregar lo antes posible</p></div>'
      : '<div style="background:rgba(0,255,100,.05);border:1px solid rgba(0,255,100,.15);border-radius:12px;padding:14px 16px;text-align:center"><p style="margin:0;font-size:12px;color:#4ade80;font-weight:700;font-family:\'League Spartan\',sans-serif">📋 Progreso al día — Cumpliremos el plazo</p></div>'
    }
    </div></td></tr>`);

  const result = { email: false, whatsapp: false };

  if (canal === 'email' || canal === 'ambos') {
    result.email = await sendEmail(contrato.cliente.email, asunto, htmlBody);
  }
  if (canal === 'whatsapp' || canal === 'ambos') {
    const phone = contrato.cliente.telefono.replace(/\D/g, '');
    openWhatsApp(phone.startsWith('57') ? phone : `57${phone}`, textoWhatsApp);
    result.whatsapp = true;
  }

  return result;
};

/* ═══════════════════════════════════════════
   4. RESUMEN SEMANAL DE ESTADO
   ═══════════════════════════════════════════ */
export const enviarResumenEstado = async (
  contrato: Contrato,
  canal: 'email' | 'whatsapp' | 'ambos'
): Promise<{ email: boolean; whatsapp: boolean }> => {
  const totalTareas = contrato.tareas.length;
  const completadas = contrato.tareas.filter(t => t.estado === 'completada' || t.estado === 'entregada').length;
  const progreso = totalTareas > 0 ? Math.round((completadas / totalTareas) * 100) : 0;
  const cuotasPagadas = contrato.pago.cuotas.filter(c => c.estado === 'pagado').length;
  const cuotasPendientes = contrato.pago.cuotas.filter(c => c.estado === 'pendiente');
  const totalPagado = contrato.pago.cuotas.filter(c => c.estado === 'pagado').reduce((s, c) => s + c.monto, 0);

  const hoy = new Date().toISOString().split('T')[0];
  const diasEntrega = contrato.fechaEntregaEstimada ? daysBetween(hoy, contrato.fechaEntregaEstimada) : null;

  const asunto = `Resumen de Estado — ${contrato.numeroContrato}`;

  const textoWhatsApp = `📊 *Resumen — ${contrato.numeroContrato}*

*Estado:* ${contrato.estado.replace(/_/g, ' ').toUpperCase()}
*Servicio:* ${contrato.servicio.tipo} — Plan ${contrato.servicio.plan || 'N/A'}

📋 *Tareas:* ${completadas}/${totalTareas} (${progreso}%)
💰 *Pagos:* ${cuotasPagadas}/${contrato.pago.cuotas.length} cuotas (${formatCOP(totalPagado)})
${diasEntrega !== null ? `📅 *Entrega:* ${contrato.fechaEntregaEstimada} (${diasEntrega > 0 ? `${diasEntrega} días restantes` : `${Math.abs(diasEntrega)} días vencida`})` : ''}

${cuotasPendientes.length > 0 ? `⚠️ *Pendientes:* ${cuotasPendientes.map(c => formatCOP(c.monto)).join(', ')}` : '✅ Todas las cuotas pagadas'}

Plago Corporation`;

  const cuotasRows = contrato.pago.cuotas.map((c, i) =>
    `<tr><td style="padding:6px 0;font-size:12px;color:#888;font-family:'League Spartan',sans-serif">Cuota ${i + 1}</td><td style="padding:6px 0;font-size:12px;color:#fff;font-family:'League Spartan',sans-serif;text-align:right">${formatCOP(c.monto)}</td><td style="padding:6px 0;font-size:12px;text-align:right;font-family:'League Spartan',sans-serif;color:${c.estado === 'pagado' ? '#4ade80' : '#ff0033'};font-weight:700">${c.estado === 'pagado' ? '✓ Pagado' : '⏳ Pendiente'}</td></tr>`
  ).join('');

  const htmlBody = buildHtml(`
    <tr><td style="padding:0 0 28px"><div class="c" style="background:linear-gradient(145deg,#111,#0d0d0d);border:1px solid rgba(255,255,255,.07);border-radius:20px;padding:36px 30px;position:relative;overflow:hidden"><div style="position:absolute;top:0;right:0;width:70px;height:70px;background:linear-gradient(225deg,rgba(255,0,51,.12),transparent);border-radius:0 20px 0 70px;font-size:0">&nbsp;</div>
    <p style="margin:0 0 6px;font-size:13px;color:#777;letter-spacing:1px;font-family:'League Spartan',sans-serif">Hola ${contrato.cliente.nombre},</p>
    <h2 class="ht" style="margin:0 0 16px;font-size:24px;font-weight:900;color:#fff;line-height:1.25;font-family:'League Spartan','Arial Black',sans-serif">📊 Resumen de estado</h2>
    <p style="margin:0 0 26px;font-size:14px;color:#888;line-height:1.7;font-family:'League Spartan',sans-serif">Estado actual de su contrato <strong style="color:#ff0033">${contrato.numeroContrato}</strong>.</p>
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="margin-bottom:20px">
    <tr>
      <td width="33%" style="padding:6px"><div style="background:rgba(255,255,255,.03);border:1px solid rgba(255,255,255,.05);border-radius:14px;padding:16px 10px;text-align:center"><p style="margin:0 0 4px;font-size:9px;color:#555;letter-spacing:1px;text-transform:uppercase;font-family:'League Spartan',sans-serif">Tareas</p><p style="margin:0;font-size:18px;font-weight:900;color:#fff;font-family:'League Spartan',sans-serif">${completadas}/${totalTareas}</p><p style="margin:2px 0 0;font-size:10px;color:#ff0033;font-family:'League Spartan',sans-serif">${progreso}%</p></div></td>
      <td width="33%" style="padding:6px"><div style="background:rgba(255,255,255,.03);border:1px solid rgba(255,255,255,.05);border-radius:14px;padding:16px 10px;text-align:center"><p style="margin:0 0 4px;font-size:9px;color:#555;letter-spacing:1px;text-transform:uppercase;font-family:'League Spartan',sans-serif">Pagos</p><p style="margin:0;font-size:18px;font-weight:900;color:#fff;font-family:'League Spartan',sans-serif">${cuotasPagadas}/${contrato.pago.cuotas.length}</p><p style="margin:2px 0 0;font-size:10px;color:#4ade80;font-family:'League Spartan',sans-serif">${formatCOP(totalPagado)}</p></div></td>
      <td width="33%" style="padding:6px"><div style="background:rgba(255,255,255,.03);border:1px solid rgba(255,255,255,.05);border-radius:14px;padding:16px 10px;text-align:center"><p style="margin:0 0 4px;font-size:9px;color:#555;letter-spacing:1px;text-transform:uppercase;font-family:'League Spartan',sans-serif">Entrega</p><p style="margin:0;font-size:14px;font-weight:700;color:${diasEntrega !== null && diasEntrega < 0 ? '#ff0033' : '#fff'};font-family:'League Spartan',sans-serif">${diasEntrega !== null ? (diasEntrega > 0 ? `${diasEntrega}d` : `${Math.abs(diasEntrega)}d ⚠️`) : '—'}</p><p style="margin:2px 0 0;font-size:10px;color:#888;font-family:'League Spartan',sans-serif">${contrato.fechaEntregaEstimada || '—'}</p></div></td>
    </tr>
    </table>
    <div style="background:rgba(255,255,255,.02);border:1px solid rgba(255,255,255,.05);border-radius:14px;padding:16px;margin-bottom:20px">
      <p style="margin:0 0 8px;font-size:10px;color:#555;letter-spacing:2px;text-transform:uppercase;font-family:'League Spartan',sans-serif">Detalle de pagos</p>
      <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0">${cuotasRows}</table>
    </div>
    <div style="background:rgba(255,0,51,.04);border:1px solid rgba(255,0,51,.12);border-radius:12px;padding:14px 16px;text-align:center"><p style="margin:0;font-size:11px;color:#888;line-height:1.6;font-family:'League Spartan',sans-serif">Si tiene alguna consulta, contáctenos por WhatsApp o correo.</p></div>
    </div></td></tr>`);

  const result = { email: false, whatsapp: false };

  if (canal === 'email' || canal === 'ambos') {
    result.email = await sendEmail(contrato.cliente.email, asunto, htmlBody);
  }
  if (canal === 'whatsapp' || canal === 'ambos') {
    const phone = contrato.cliente.telefono.replace(/\D/g, '');
    openWhatsApp(phone.startsWith('57') ? phone : `57${phone}`, textoWhatsApp);
    result.whatsapp = true;
  }

  return result;
};

/* ═══════════════════════════════════════════
   5. UTILIDADES DE ANÁLISIS
   ═══════════════════════════════════════════ */
export const getPagosVencidos = (contrato: Contrato) => {
  const hoy = new Date().toISOString().split('T')[0];
  return contrato.pago.cuotas
    .map((c, i) => ({ ...c, index: i }))
    .filter(c => c.estado === 'pendiente' && c.fecha < hoy)
    .map(c => ({ ...c, diasMora: daysBetween(c.fecha, hoy) }));
};

export const getProximoVencimiento = (contrato: Contrato) => {
  const hoy = new Date().toISOString().split('T')[0];
  return contrato.pago.cuotas
    .map((c, i) => ({ ...c, index: i }))
    .filter(c => c.estado === 'pendiente' && c.fecha >= hoy)
    .sort((a, b) => a.fecha.localeCompare(b.fecha))[0];
};

export const getDiasEntrega = (contrato: Contrato) => {
  if (!contrato.fechaEntregaEstimada) return null;
  const hoy = new Date().toISOString().split('T')[0];
  return daysBetween(hoy, contrato.fechaEntregaEstimada);
};
