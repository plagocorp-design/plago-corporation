import * as functions from 'firebase-functions';
import * as admin from 'firebase-admin';
import { whatsappWebhook } from './whatsapp/webhook';
import {
  sendText,
  sendTemplate,
  sendImage,
  sendAudio,
  sendDocument,
  sendReaction,
} from './whatsapp/client';
import {
  saveOutgoingMessage,
  markConversationRead,
  markAllConversationsRead,
  setBotPaused,
  patchMessage,
  saveConversationMeta,
} from './whatsapp/store';
import { normalizePhone } from './whatsapp/phone';
import { sendEmail, sendBulkEmailWithRateLimit } from './email';
import { defineString } from 'firebase-functions/params';

admin.initializeApp();

const resendApiKeyForLog = defineString('RESEND_API_KEY', { default: '' });

// Re-export webhook
export { whatsappWebhook };

/**
 * Receive inbound emails via Resend webhook.
 * Stores emails in Firestore 'inbox_emails' collection.
 */
export const inboundEmailWebhook = functions.https.onRequest(async (req, res) => {
  console.log('[inboundEmail] Received request:', req.method, JSON.stringify(req.body).substring(0, 500));

  // Respond immediately — Resend expects fast response
  res.status(200).json({ ok: true });

  if (req.method !== 'POST') return;

  const event = req.body;
  if (event.type !== 'email.received') {
    console.log('[inboundEmail] Ignoring event type:', event.type);
    return;
  }

  const d = event.data;

  try {
    await admin.firestore().collection('inbox_emails').add({
      from: d.from || '',
      to: d.to || [],
      cc: d.cc || [],
      bcc: d.bcc || [],
      receivedFor: d.received_for || [],
      subject: d.subject || '(sin asunto)',
      body: '',
      textBody: '',
      attachments: (d.attachments || []).map((a: any) => ({
        id: a.id,
        filename: a.filename,
        contentType: a.content_type,
      })),
      emailId: d.email_id || '',
      messageId: d.message_id || '',
      read: false,
      replied: false,
      createdAt: admin.firestore.FieldValue.serverTimestamp(),
    });

    console.log('[inboundEmail] Saved:', d.from, '→', d.to, '|', d.subject);
  } catch (err) {
    console.error('[inboundEmail] Error:', err);
  }
});

/**
 * Send a text reply via WhatsApp
 */
export const sendWhatsAppReply = functions.https.onCall(async (data, context) => {
  if (!context.auth) throw new functions.https.HttpsError('unauthenticated', 'Login required');

  const { phone, message, replyToWaMessageId, replyToPreview, replyToDirection } = data;
  const normalizedPhone = normalizePhone(phone);

  const result = await sendText(normalizedPhone, message);
  if (!result.ok) {
    throw new functions.https.HttpsError('internal', result.error || 'Failed to send');
  }

  // Save to Firestore
  await saveOutgoingMessage(normalizedPhone, {
    direction: 'outbound',
    body: message,
    type: 'text',
    source: 'agent',
    waMessageId: result.messageId,
    replyToWaMessageId,
    replyToPreview,
    replyToDirection,
  });

  return { ok: true, messageId: result.messageId };
});

/**
 * Send a template reply via WhatsApp
 */
export const sendWhatsAppTemplateReply = functions.https.onCall(async (data, context) => {
  if (!context.auth) throw new functions.https.HttpsError('unauthenticated', 'Login required');

  const { phone, templateKey, params } = data;
  const normalizedPhone = normalizePhone(phone);

  const templateParams = (params || []).map((p: string) => ({ type: 'text', text: p }));
  const result = await sendTemplate(normalizedPhone, templateKey, 'es', templateParams);

  if (!result.ok) {
    throw new functions.https.HttpsError('internal', result.error || 'Failed to send template');
  }

  // Save to Firestore
  await saveOutgoingMessage(normalizedPhone, {
    direction: 'outbound',
    body: `[Template: ${templateKey}] ${params?.join(', ') || ''}`,
    type: 'template',
    source: 'agent',
    waMessageId: result.messageId,
  });

  return { ok: true, messageId: result.messageId };
});

/**
 * Send media (image, audio, document) from inbox
 */
export const sendWhatsAppMediaFromInbox = functions.https.onCall(async (data, context) => {
  if (!context.auth) throw new functions.https.HttpsError('unauthenticated', 'Login required');

  const { phone, fileUrl, mediaType, fileName } = data;
  const normalizedPhone = normalizePhone(phone);

  let result;
  switch (mediaType) {
    case 'image':
      result = await sendImage(normalizedPhone, fileUrl);
      break;
    case 'audio':
      result = await sendAudio(normalizedPhone, fileUrl);
      break;
    case 'document':
      result = await sendDocument(normalizedPhone, fileUrl, fileName || 'document');
      break;
    default:
      throw new functions.https.HttpsError('invalid-argument', 'Invalid media type');
  }

  if (!result.ok) {
    throw new functions.https.HttpsError('internal', result.error || 'Failed to send media');
  }

  // Save to Firestore
  await saveOutgoingMessage(normalizedPhone, {
    direction: 'outbound',
    body: `[${mediaType}] ${fileName || ''}`,
    type: mediaType,
    source: 'agent',
    mediaUrl: fileUrl,
    mediaFileName: fileName,
    waMessageId: result.messageId,
  });

  return { ok: true, messageId: result.messageId };
});

/**
 * Send a reaction to a message
 */
export const sendWhatsAppReaction = functions.https.onCall(async (data, context) => {
  if (!context.auth) throw new functions.https.HttpsError('unauthenticated', 'Login required');

  const { phone, messageDocId, waMessageId, emoji } = data;
  const normalizedPhone = normalizePhone(phone);

  const result = await sendReaction(normalizedPhone, waMessageId, emoji);
  if (!result.ok) {
    throw new functions.https.HttpsError('internal', result.error || 'Failed to react');
  }

  // Update message in Firestore
  await admin.firestore()
    .collection('whatsappConversations')
    .doc(normalizedPhone)
    .collection('messages')
    .doc(messageDocId)
    .update({ agentReaction: emoji });

  return { ok: true };
});

/**
 * Patch a message (star, delete, pin)
 */
export const patchWhatsAppInboxMessage = functions.https.onCall(async (data, context) => {
  if (!context.auth) throw new functions.https.HttpsError('unauthenticated', 'Login required');

  const { phone, messageDocId, action, starred } = data;
  const normalizedPhone = normalizePhone(phone);

  await patchMessage(normalizedPhone, messageDocId, action, { starred });
  return { ok: true };
});

/**
 * Mark a conversation as read
 */
export const markWhatsAppConversationRead = functions.https.onCall(async (data, context) => {
  if (!context.auth) throw new functions.https.HttpsError('unauthenticated', 'Login required');

  const { phone } = data;
  const normalizedPhone = normalizePhone(phone);
  await markConversationRead(normalizedPhone);
  return { ok: true };
});

/**
 * Mark all conversations as read
 */
export const markAllWhatsAppConversationsRead = functions.https.onCall(async (data, context) => {
  if (!context.auth) throw new functions.https.HttpsError('unauthenticated', 'Login required');

  await markAllConversationsRead();
  return { ok: true };
});

/**
 * Set bot paused state
 */
export const setWhatsAppBotPaused = functions.https.onCall(async (data, context) => {
  if (!context.auth) throw new functions.https.HttpsError('unauthenticated', 'Login required');

  const { phone, paused } = data;
  const normalizedPhone = normalizePhone(phone);
  await setBotPaused(normalizedPhone, paused);
  return { ok: true };
});

/**
 * Save conversation meta (CRM status, notes, tags)
 */
export const saveWhatsAppConversationMeta = functions.https.onCall(async (data, context) => {
  if (!context.auth) throw new functions.https.HttpsError('unauthenticated', 'Login required');

  const { phone, notes, tags, status } = data;
  const normalizedPhone = normalizePhone(phone);
  await saveConversationMeta(normalizedPhone, notes, tags, status);
  return { ok: true };
});

/**
 * Get inbox metrics
 */
export const fetchWhatsAppInboxMetrics = functions.https.onCall(async (data, context) => {
  if (!context.auth) throw new functions.https.HttpsError('unauthenticated', 'Login required');

  const snapshot = await admin.firestore().collection('whatsappConversations').get();
  const conversations = snapshot.docs.map(doc => doc.data());

  const totalConversations = conversations.length;
  const totalUnreadMessages = conversations.reduce((sum, c) => sum + (c.unreadCount || 0), 0);
  const botPausedCount = conversations.filter(c => c.botPaused).length;
  const handoffsPending = conversations.filter(c => c.needsHuman && c.crmStatus !== 'resolved').length;
  const segments: Record<string, number> = {};

  conversations.forEach(c => {
    const seg = c.leadSegment || 'unknown';
    segments[seg] = (segments[seg] || 0) + 1;
  });

  return {
    totalConversations,
    unreadConversations: conversations.filter(c => (c.unreadCount || 0) > 0).length,
    totalUnreadMessages,
    botPausedCount,
    handoffsPending,
    linkedCount: conversations.filter(c => c.userId).length,
    activeToday: 0,
    segments,
  };
});

/**
 * Search conversations and messages
 */
export const searchWhatsAppInboxGlobal = functions.https.onCall(async (data, context) => {
  if (!context.auth) throw new functions.https.HttpsError('unauthenticated', 'Login required');

  const { query: searchQuery } = data;
  if (!searchQuery || searchQuery.length < 2) {
    return { conversations: [], messageHits: [] };
  }

  const q = searchQuery.toLowerCase();

  // Search conversations
  const convSnapshot = await admin.firestore()
    .collection('whatsappConversations')
    .where('contactName', '>=', q)
    .where('contactName', '<=', q + '\uf8ff')
    .limit(10)
    .get();

  const conversations = convSnapshot.docs.map(doc => ({
    phone: doc.id,
    contactName: doc.data().contactName,
    lastMessage: doc.data().lastMessage,
    leadSegment: doc.data().leadSegment,
    leadSegmentLabel: doc.data().leadSegmentLabel,
    tags: doc.data().tags || [],
    matchReason: 'Nombre',
  }));

  return { conversations, messageHits: [] };
});

/**
 * List recent sent emails from Resend API for tracking (sent/delivered/opened/clicked/bounced)
 */
export const fetchResendEmailLog = functions.https.onCall(async (data, context) => {
  if (!context.auth) throw new functions.https.HttpsError('unauthenticated', 'Login required');

  const key = resendApiKeyForLog.value().trim() || functions.config().resend?.api_key || '';
  if (!key) {
    return { emails: [], error: 'RESEND_API_KEY no configurada' };
  }

  const limit = Math.min(Math.max(Number(data?.limit) || 100, 1), 500);

  try {
    const response = await fetch(`https://api.resend.com/emails?limit=${limit}`, {
      headers: { Authorization: `Bearer ${key}` },
    });
    if (!response.ok) {
      return { emails: [], error: `Resend API error: ${response.status}` };
    }
    const json = await response.json() as { data: Array<{
      id: string; to: string[]; from: string; subject: string;
      created_at: string; last_event: string;
    }> };
    return { emails: json.data || [], error: null };
  } catch (err) {
    console.error('[email] Error fetching Resend log:', err);
    return { emails: [], error: String(err) };
  }
});

/**
 * Send bulk email to multiple recipients and log each send per contact.
 * Sends in batches of 5 parallel emails with 1s delay between batches.
 */
export const sendBulkEmail = functions.runWith({ timeoutSeconds: 540 }).https.onCall(async (data, context) => {
  if (!context.auth) throw new functions.https.HttpsError('unauthenticated', 'Login required');

  const { recipients, subject, html, from, campaign } = data;
  const sender = from || 'Plago Corporation <noreply@plago.co>';

  let sent = 0;
  let failed = 0;
  const errors: string[] = [];

  const firestore = admin.firestore();
  const BATCH_SIZE = 5;
  const BATCH_DELAY_MS = 1000;

  for (let i = 0; i < recipients.length; i += BATCH_SIZE) {
    const batch = recipients.slice(i, i + BATCH_SIZE);

    await Promise.allSettled(batch.map(async (recipient: { email: string; nombre?: string; contactId?: string }) => {
      const htmlPersonalizado = html.replace(/{nombre}/g, recipient.nombre || '');

      try {
        const result = await sendEmail({
          from: sender,
          to: recipient.email,
          subject,
          html: htmlPersonalizado,
        });

        await firestore.collection('emailLog').add({
          email: recipient.email,
          nombre: recipient.nombre || '',
          contactId: recipient.contactId || null,
          subject,
          campaign: campaign || 'General',
          status: result.channel === 'queued' ? 'pendiente' : 'enviado',
          channel: result.channel,
          createdAt: admin.firestore.FieldValue.serverTimestamp(),
        });

        if (recipient.contactId) {
          await firestore.collection('crm_contacts').doc(recipient.contactId).set({
            ultimaCampania: campaign || 'General',
            ultimoEnvioAt: admin.firestore.FieldValue.serverTimestamp(),
            vecesContactado: admin.firestore.FieldValue.increment(1),
          }, { merge: true });
        }

        if (result.ok) sent++;
        else failed++;
      } catch (err) {
        console.error('[sendBulkEmail] Error enviando a', recipient.email, err);
        failed++;
        errors.push(String(err));
      }
    }));

    if (i + BATCH_SIZE < recipients.length) {
      await new Promise(r => setTimeout(r, BATCH_DELAY_MS));
    }
  }

  return { ok: true, sent, failed, errors: errors.slice(0, 5) };
});

/**
 * Send bulk email campaign with aggressive rate limiting for large lists.
 * Uses Resend API with 200 emails per batch to respect free tier limits.
 * Creates a session document to track progress across batches.
 */
export const sendBulkCampaign = functions.runWith({ timeoutSeconds: 540 }).https.onCall(async (data, context) => {
  if (!context.auth) throw new functions.https.HttpsError('unauthenticated', 'Login required');

  const { recipients, subject, html, text, from, campaign, batchSize = 200 } = data;
  const sender = from || 'Plago Corporation <noreply@plago.co>';

  const result = await sendBulkEmailWithRateLimit({
    recipients,
    subject,
    html,
    text,
    from: sender,
    campaign: campaign || 'general',
    batchSize,
    delayBetweenBatches: 1000, // 1 segundo entre lotes
  });

  return { ok: true, ...result };
});

// ====================== CRM BATCH IMPORT ======================

export const importCrmContacts = functions.https.onCall(async (data: any, context) => {
  if (!context.auth) throw new functions.https.HttpsError('unauthenticated', 'Login requerido');

  const contacts = data.contacts;
  if (!Array.isArray(contacts) || contacts.length === 0) {
    throw new functions.https.HttpsError('invalid-argument', 'Array de contactos requerido');
  }

  const firestore = admin.firestore();
  const batch = firestore.batch();
  let count = 0;

  for (const c of contacts) {
    if (!c.email) continue;

    const email = String(c.email).trim().toLowerCase();
    const empresa = String(c.empresa || '').trim();
    const nombre = String(c.nombre || '').trim();
    const ciudad = String(c.ciudad || '').trim();
    const sector = String(c.sector || '').toUpperCase();
    const tipo = String(c.tipo || '').toUpperCase();

    // Classification
    const tipoContacto = tipo === 'NATURAL' ? 'Persona' : 'Empresa';

    let vertical = 'Otro';
    const em = empresa.toLowerCase();
    if (/salon|barber|spa|belleza|nail/.test(em)) vertical = 'Belleza';
    else if (/restaur|food|comida/.test(em)) vertical = 'Restaurantes';
    else if (/hot|motel|aloj|turis/.test(em)) vertical = 'Hoteles';
    else if (/tecno|soft|sist|digital|data|tech/.test(em)) vertical = 'Tecnologia';
    else if (/educa|acad|colegi|univers|instit/.test(em)) vertical = 'Educacion';
    else if (/salud|medic|clinic|hosp|farm/.test(em)) vertical = 'Salud';
    else if (/cons|constru|ing|arquitect/.test(em)) vertical = 'Construccion';
    else if (/fina|banc|aseg|financ/.test(em)) vertical = 'Finanzas';
    else if (sector === 'RESIDENCIAL') vertical = 'Residencial';
    else if (['COMERCIAL', 'RETAIL'].includes(sector)) vertical = 'Comercio';
    else if (['INDUSTRIAL', 'MINERO'].includes(sector)) vertical = 'Industrial';

    let servicioPotencial = 'Sin asignar';
    if (['Belleza', 'Restaurantes', 'Hoteles'].includes(vertical)) servicioPotencial = 'P-Book';
    else if (vertical === 'Residencial') servicioPotencial = 'P-Urban';
    else if (['Comercio', 'Comercial'].includes(vertical)) servicioPotencial = 'P-Foodie';
    else if (['Tecnologia', 'Finanzas'].includes(vertical)) servicioPotencial = 'Paginas Web';
    else if (['Educacion', 'Salud'].includes(vertical)) servicioPotencial = 'Marketing Digital';
    else if (sector) servicioPotencial = 'Paginas Web';

    let score = 0;
    if (c.email) score += 15;
    if (c.telefono && String(c.telefono).length > 5) score += 10;
    if (empresa) score += 10;
    if (nombre) score += 10;
    if (ciudad) score += 5;
    if (vertical !== 'Otro') score += 15;
    if (servicioPotencial !== 'Sin asignar') score += 15;
    if (tipoContacto === 'Empresa') score += 10;
    if (c.nit) score += 10;
    score = Math.min(score, 100);

    const prioridad = score >= 65 ? 'Alta' : score >= 40 ? 'Media' : 'Baja';

    const ref = firestore.collection('crm_contacts').doc();
    batch.set(ref, {
      nombre,
      email,
      telefono: String(c.telefono || '').trim(),
      whatsapp: '',
      empresa,
      nit: String(c.nit || '').trim(),
      ciudad,
      direccion: String(c.direccion || '').trim(),
      sector: String(c.sector || '').trim(),
      linea_negocio: String(c.linea_negocio || '').trim(),
      region: String(c.region || '').trim(),
      fuente: String(c.fuente || 'Import').trim(),
      tipo: tipoContacto,
      sitioWeb: '',
      mensaje: '',
      otrosTelefonos: '',
      estado: 'nuevo',
      leido: false,
      respondido: false,
      notas: '',
      vecesContactado: 0,
      ultimaCampania: '',
      ultimoEnvioAt: null,
      fecha: new Date().toISOString(),
      creadoAt: admin.firestore.FieldValue.serverTimestamp(),
      tipo_contacto: tipoContacto,
      vertical,
      servicio_potencial: servicioPotencial,
      data_quality: 'Media',
      lead_score: score,
      prioridad,
      tags: [],
      motivo_score: 'Import batch desde bases de datos',
    });

    count++;
    if (count >= 500) {
      await batch.commit();
      return { ok: true, imported: count, note: 'Batch limit reached, call again for more' };
    }
  }

  await batch.commit();
  return { ok: true, imported: count };
});
