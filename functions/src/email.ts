import * as admin from 'firebase-admin';
import * as functions from 'firebase-functions';
import { defineString } from 'firebase-functions/params';
import { Resend } from 'resend';
import * as nodemailer from 'nodemailer';

/* ============================================
   Envío de correo con fallback — Plago Corporation
   ============================================
   Cascada de entrega:
     1) Resend (proveedor principal)
     2) Gmail SMTP vía Cloud Functions (fallback)
     3) Cola en Firestore (`mailQueue`) como último recurso
*/

const resendApiKeyParam = defineString('RESEND_API_KEY', { default: '' });
const gmailUserParam = defineString('GMAIL_USER', { default: '' });
const gmailAppPasswordParam = defineString('GMAIL_APP_PASSWORD', { default: '' });

export interface EmailPayload {
  from: string;
  to: string | string[];
  subject: string;
  html: string;
  text?: string;
  replyTo?: string;
  /**
   * Cabeceras extra. Se usa sobre todo para `List-Unsubscribe` y
   * `List-Unsubscribe-Post`, que Gmail exige desde 2024 a quien envía en
   * volumen: sin ellas, las campañas caen en spam con más frecuencia.
   */
  headers?: Record<string, string>;
}

export type EmailChannel = 'resend' | 'gmail' | 'queued' | 'none';

export interface EmailResult {
  ok: boolean;
  channel: EmailChannel;
  error?: string;
}

let resendClient: Resend | null | undefined;
function getResendClient(): Resend | null {
  if (resendClient === undefined) {
    const key = resendApiKeyParam.value().trim() || functions.config().resend?.api_key || '';
    resendClient = key ? new Resend(key) : null;
  }
  return resendClient;
}

let mailer: nodemailer.Transporter | null | undefined;
function getMailer(): nodemailer.Transporter | null {
  if (mailer === undefined) {
    const user = gmailUserParam.value().trim() || functions.config().gmail?.user || '';
    const pass = (gmailAppPasswordParam.value().trim() || functions.config().gmail?.app_password || '').replace(/\s+/g, '');
    mailer =
      user && pass
        ? nodemailer.createTransport({ service: 'gmail', auth: { user, pass } })
        : null;
  }
  return mailer;
}

function gmailFrom(originalFrom: string): string {
  const user = gmailUserParam.value().trim() || functions.config().gmail?.user || '';
  const nameMatch = originalFrom.match(/^\s*"?([^"<]+?)"?\s*</);
  const name = nameMatch ? nameMatch[1].trim() : 'Plago Corporation';
  return `${name} <${user}>`;
}

/**
 * Send email with automatic fallback. Never throws.
 */
export async function sendEmail(payload: EmailPayload): Promise<EmailResult> {
  const { from, to, subject, html, text, replyTo, headers } = payload;
  const hasHeaders = !!headers && Object.keys(headers).length > 0;

  // 1) Primary: Resend
  const resend = getResendClient();
  if (resend) {
    try {
      const res = await resend.emails.send({
        from,
        to,
        subject,
        html,
        ...(text ? { text } : {}),
        ...(replyTo ? { replyTo } : {}),
        ...(hasHeaders ? { headers } : {}),
      });
      if (!res.error) return { ok: true, channel: 'resend' };
      console.error('[email] Resend error, activating Gmail fallback:', JSON.stringify(res.error));
    } catch (err: any) {
      const msg = err?.message || String(err);
      if (msg.includes('rate') || msg.includes('quota') || msg.includes('limit')) {
        console.warn('[email] Resend rate limit hit, falling back to Gmail SMTP');
      } else {
        console.error('[email] Resend exception, activating Gmail fallback:', msg);
      }
    }
  }

  // 2) Fallback: Gmail SMTP
  const smtp = getMailer();
  if (smtp) {
    try {
      await smtp.sendMail({
        from: gmailFrom(from),
        to: Array.isArray(to) ? to.join(', ') : to,
        subject,
        html,
        ...(text ? { text } : {}),
        ...(replyTo ? { replyTo } : {}),
        ...(hasHeaders ? { headers } : {}),
      });
      console.log('[email] Sent via Gmail SMTP:', subject);
      return { ok: true, channel: 'gmail' };
    } catch (err) {
      console.error('[email] Gmail SMTP fallback failed:', err);
    }
  }

  // 3) Last resort: queue in Firestore
  try {
    await admin.firestore().collection('mailQueue').add({
      to,
      from,
      subject,
      html,
      text: text || null,
      replyTo: replyTo || null,
      status: 'pending',
      createdAt: admin.firestore.FieldValue.serverTimestamp(),
    });
    console.warn('[email] Email queued in mailQueue:', subject);
    return { ok: false, channel: 'queued' };
  } catch (err) {
    console.error('[email] Could not queue email:', err);
    return { ok: false, channel: 'none', error: String(err) };
  }
}

/* ============================================
   Envío por lotes con rate limiting — Difusiones
   ============================================
   Resend tiene límites de envío (ej: 200-300 emails/día en plan free).
   Esta función divide grandes listas en lotes y maneja el rate limiting.
*/

export interface BulkEmailRecipient {
  email: string;
  nombre?: string;
  contactId?: string;
}

export interface BulkEmailPayload {
  recipients: BulkEmailRecipient[];
  subject: string;
  html: string;
  text?: string;
  from: string;
  campaign?: string;
  batchSize?: number; // Default: 200
  delayBetweenBatches?: number; // Default: 1000ms (1 segundo)
}

export interface BulkEmailResult {
  total: number;
  sent: number;
  failed: number;
  batches: number;
  errors: string[];
  sessionId: string;
}

/**
 * Envía correos por lotes respetando los límites de Resend.
 * Crea un documento de sesión en Firestore para rastrear el progreso.
 */
export async function sendBulkEmailWithRateLimit(
  payload: BulkEmailPayload
): Promise<BulkEmailResult> {
  const {
    recipients,
    subject,
    html,
    text,
    from,
    campaign = 'general',
    batchSize = 200,
    delayBetweenBatches = 1000,
  } = payload;

  const sessionId = `${campaign}-${Date.now()}`;
  const errors: string[] = [];
  let sent = 0;
  let failed = 0;

  // Crear documento de sesión en Firestore
  const sessionRef = await admin.firestore().collection('emailSessions').add({
    sessionId,
    campaign,
    totalRecipients: recipients.length,
    batchSize,
    status: 'in_progress',
    sent: 0,
    failed: 0,
    startedAt: admin.firestore.FieldValue.serverTimestamp(),
    completedAt: null,
  });

  // Dividir en lotes
  const batches: BulkEmailRecipient[][] = [];
  for (let i = 0; i < recipients.length; i += batchSize) {
    batches.push(recipients.slice(i, i + batchSize));
  }

  // Procesar cada lote
  for (let i = 0; i < batches.length; i++) {
    const batch = batches[i];
    console.log(`[bulk] Processing batch ${i + 1}/${batches.length} (${batch.length} emails)`);

    for (const recipient of batch) {
      try {
        const result = await sendEmail({
          from,
          to: recipient.email,
          subject,
          html,
          text,
          headers: {
            'List-Unsubscribe': `<https://plago.co/unsubscribe?email=${encodeURIComponent(recipient.email)}>`,
            'List-Unsubscribe-Post': 'List-Unsubscribe=One-Click',
          },
        });

        if (result.ok) {
          sent++;
        } else {
          failed++;
          errors.push(`${recipient.email}: ${result.error || result.channel}`);
        }

        // Log individual email
        await admin.firestore().collection('emailLog').add({
          sessionId,
          campaign,
          email: recipient.email,
          nombre: recipient.nombre,
          contactId: recipient.contactId,
          subject,
          status: result.ok ? 'sent' : 'failed',
          channel: result.channel,
          error: result.error,
          createdAt: admin.firestore.FieldValue.serverTimestamp(),
        });
      } catch (err: any) {
        failed++;
        errors.push(`${recipient.email}: ${String(err)}`);
        console.error(`[bulk] Error sending to ${recipient.email}:`, err);
      }
    }

    // Actualizar progreso de la sesión
    await sessionRef.update({
      sent,
      failed,
      status: i === batches.length - 1 ? 'completed' : 'in_progress',
      ...(i === batches.length - 1 ? { completedAt: admin.firestore.FieldValue.serverTimestamp() } : {}),
    });

    // Esperar antes del siguiente lote (excepto último)
    if (i < batches.length - 1) {
      console.log(`[bulk] Waiting ${delayBetweenBatches}ms before next batch...`);
      await new Promise(resolve => setTimeout(resolve, delayBetweenBatches));
    }
  }

  return {
    total: recipients.length,
    sent,
    failed,
    batches: batches.length,
    errors,
    sessionId,
  };
}
