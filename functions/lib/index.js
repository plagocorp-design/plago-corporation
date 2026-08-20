"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
Object.defineProperty(exports, "__esModule", { value: true });
exports.sendBulkEmail = exports.fetchResendEmailLog = exports.searchWhatsAppInboxGlobal = exports.fetchWhatsAppInboxMetrics = exports.saveWhatsAppConversationMeta = exports.setWhatsAppBotPaused = exports.markAllWhatsAppConversationsRead = exports.markWhatsAppConversationRead = exports.patchWhatsAppInboxMessage = exports.sendWhatsAppReaction = exports.sendWhatsAppMediaFromInbox = exports.sendWhatsAppTemplateReply = exports.sendWhatsAppReply = exports.inboundEmailWebhook = exports.whatsappWebhook = void 0;
const functions = __importStar(require("firebase-functions"));
const admin = __importStar(require("firebase-admin"));
const webhook_1 = require("./whatsapp/webhook");
Object.defineProperty(exports, "whatsappWebhook", { enumerable: true, get: function () { return webhook_1.whatsappWebhook; } });
const client_1 = require("./whatsapp/client");
const store_1 = require("./whatsapp/store");
const phone_1 = require("./whatsapp/phone");
const email_1 = require("./email");
const params_1 = require("firebase-functions/params");
admin.initializeApp();
const resendApiKeyForLog = (0, params_1.defineString)('RESEND_API_KEY', { default: '' });
/**
 * Receive inbound emails via Resend webhook.
 * Stores emails in Firestore 'inbox_emails' collection.
 */
exports.inboundEmailWebhook = functions.https.onRequest(async (req, res) => {
    var _a;
    if (req.method !== 'POST') {
        res.status(405).send('Method Not Allowed');
        return;
    }
    const event = req.body;
    if (event.type !== 'email.received') {
        res.status(200).json({ ok: true });
        return;
    }
    const d = event.data;
    const firestore = admin.firestore();
    try {
        // Get email content via Resend API
        let body = '';
        let textBody = '';
        const apiKey = process.env.RESEND_API_KEY || ((_a = functions.config().resend) === null || _a === void 0 ? void 0 : _a.api_key) || '';
        if (apiKey && d.email_id) {
            try {
                const resp = await fetch(`https://api.resend.com/emails/${d.email_id}`, {
                    headers: { Authorization: `Bearer ${apiKey}` },
                });
                if (resp.ok) {
                    const emailData = await resp.json();
                    body = emailData.html || '';
                    textBody = emailData.text || '';
                }
            }
            catch (e) {
                console.error('[inboundEmail] Error fetching email content:', e);
            }
        }
        await firestore.collection('inbox_emails').add({
            from: d.from || '',
            to: d.to || [],
            cc: d.cc || [],
            bcc: d.bcc || [],
            receivedFor: d.received_for || [],
            subject: d.subject || '(sin asunto)',
            body,
            textBody,
            attachments: (d.attachments || []).map((a) => ({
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
        res.status(200).json({ ok: true });
    }
    catch (err) {
        console.error('[inboundEmail] Error:', err);
        res.status(200).json({ ok: true }); // Return 200 to avoid Resend retries
    }
});
/**
 * Send a text reply via WhatsApp
 */
exports.sendWhatsAppReply = functions.https.onCall(async (data, context) => {
    if (!context.auth)
        throw new functions.https.HttpsError('unauthenticated', 'Login required');
    const { phone, message, replyToWaMessageId, replyToPreview, replyToDirection } = data;
    const normalizedPhone = (0, phone_1.normalizePhone)(phone);
    const result = await (0, client_1.sendText)(normalizedPhone, message);
    if (!result.ok) {
        throw new functions.https.HttpsError('internal', result.error || 'Failed to send');
    }
    // Save to Firestore
    await (0, store_1.saveOutgoingMessage)(normalizedPhone, {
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
exports.sendWhatsAppTemplateReply = functions.https.onCall(async (data, context) => {
    if (!context.auth)
        throw new functions.https.HttpsError('unauthenticated', 'Login required');
    const { phone, templateKey, params } = data;
    const normalizedPhone = (0, phone_1.normalizePhone)(phone);
    const templateParams = (params || []).map((p) => ({ type: 'text', text: p }));
    const result = await (0, client_1.sendTemplate)(normalizedPhone, templateKey, 'es', templateParams);
    if (!result.ok) {
        throw new functions.https.HttpsError('internal', result.error || 'Failed to send template');
    }
    // Save to Firestore
    await (0, store_1.saveOutgoingMessage)(normalizedPhone, {
        direction: 'outbound',
        body: `[Template: ${templateKey}] ${(params === null || params === void 0 ? void 0 : params.join(', ')) || ''}`,
        type: 'template',
        source: 'agent',
        waMessageId: result.messageId,
    });
    return { ok: true, messageId: result.messageId };
});
/**
 * Send media (image, audio, document) from inbox
 */
exports.sendWhatsAppMediaFromInbox = functions.https.onCall(async (data, context) => {
    if (!context.auth)
        throw new functions.https.HttpsError('unauthenticated', 'Login required');
    const { phone, fileUrl, mediaType, fileName } = data;
    const normalizedPhone = (0, phone_1.normalizePhone)(phone);
    let result;
    switch (mediaType) {
        case 'image':
            result = await (0, client_1.sendImage)(normalizedPhone, fileUrl);
            break;
        case 'audio':
            result = await (0, client_1.sendAudio)(normalizedPhone, fileUrl);
            break;
        case 'document':
            result = await (0, client_1.sendDocument)(normalizedPhone, fileUrl, fileName || 'document');
            break;
        default:
            throw new functions.https.HttpsError('invalid-argument', 'Invalid media type');
    }
    if (!result.ok) {
        throw new functions.https.HttpsError('internal', result.error || 'Failed to send media');
    }
    // Save to Firestore
    await (0, store_1.saveOutgoingMessage)(normalizedPhone, {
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
exports.sendWhatsAppReaction = functions.https.onCall(async (data, context) => {
    if (!context.auth)
        throw new functions.https.HttpsError('unauthenticated', 'Login required');
    const { phone, messageDocId, waMessageId, emoji } = data;
    const normalizedPhone = (0, phone_1.normalizePhone)(phone);
    const result = await (0, client_1.sendReaction)(normalizedPhone, waMessageId, emoji);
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
exports.patchWhatsAppInboxMessage = functions.https.onCall(async (data, context) => {
    if (!context.auth)
        throw new functions.https.HttpsError('unauthenticated', 'Login required');
    const { phone, messageDocId, action, starred } = data;
    const normalizedPhone = (0, phone_1.normalizePhone)(phone);
    await (0, store_1.patchMessage)(normalizedPhone, messageDocId, action, { starred });
    return { ok: true };
});
/**
 * Mark a conversation as read
 */
exports.markWhatsAppConversationRead = functions.https.onCall(async (data, context) => {
    if (!context.auth)
        throw new functions.https.HttpsError('unauthenticated', 'Login required');
    const { phone } = data;
    const normalizedPhone = (0, phone_1.normalizePhone)(phone);
    await (0, store_1.markConversationRead)(normalizedPhone);
    return { ok: true };
});
/**
 * Mark all conversations as read
 */
exports.markAllWhatsAppConversationsRead = functions.https.onCall(async (data, context) => {
    if (!context.auth)
        throw new functions.https.HttpsError('unauthenticated', 'Login required');
    await (0, store_1.markAllConversationsRead)();
    return { ok: true };
});
/**
 * Set bot paused state
 */
exports.setWhatsAppBotPaused = functions.https.onCall(async (data, context) => {
    if (!context.auth)
        throw new functions.https.HttpsError('unauthenticated', 'Login required');
    const { phone, paused } = data;
    const normalizedPhone = (0, phone_1.normalizePhone)(phone);
    await (0, store_1.setBotPaused)(normalizedPhone, paused);
    return { ok: true };
});
/**
 * Save conversation meta (CRM status, notes, tags)
 */
exports.saveWhatsAppConversationMeta = functions.https.onCall(async (data, context) => {
    if (!context.auth)
        throw new functions.https.HttpsError('unauthenticated', 'Login required');
    const { phone, notes, tags, status } = data;
    const normalizedPhone = (0, phone_1.normalizePhone)(phone);
    await (0, store_1.saveConversationMeta)(normalizedPhone, notes, tags, status);
    return { ok: true };
});
/**
 * Get inbox metrics
 */
exports.fetchWhatsAppInboxMetrics = functions.https.onCall(async (data, context) => {
    if (!context.auth)
        throw new functions.https.HttpsError('unauthenticated', 'Login required');
    const snapshot = await admin.firestore().collection('whatsappConversations').get();
    const conversations = snapshot.docs.map(doc => doc.data());
    const totalConversations = conversations.length;
    const totalUnreadMessages = conversations.reduce((sum, c) => sum + (c.unreadCount || 0), 0);
    const botPausedCount = conversations.filter(c => c.botPaused).length;
    const handoffsPending = conversations.filter(c => c.needsHuman && c.crmStatus !== 'resolved').length;
    const segments = {};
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
exports.searchWhatsAppInboxGlobal = functions.https.onCall(async (data, context) => {
    if (!context.auth)
        throw new functions.https.HttpsError('unauthenticated', 'Login required');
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
exports.fetchResendEmailLog = functions.https.onCall(async (data, context) => {
    var _a;
    if (!context.auth)
        throw new functions.https.HttpsError('unauthenticated', 'Login required');
    const key = resendApiKeyForLog.value().trim() || ((_a = functions.config().resend) === null || _a === void 0 ? void 0 : _a.api_key) || '';
    if (!key) {
        return { emails: [], error: 'RESEND_API_KEY no configurada' };
    }
    const limit = Math.min(Math.max(Number(data === null || data === void 0 ? void 0 : data.limit) || 100, 1), 500);
    try {
        const response = await fetch(`https://api.resend.com/emails?limit=${limit}`, {
            headers: { Authorization: `Bearer ${key}` },
        });
        if (!response.ok) {
            return { emails: [], error: `Resend API error: ${response.status}` };
        }
        const json = await response.json();
        return { emails: json.data || [], error: null };
    }
    catch (err) {
        console.error('[email] Error fetching Resend log:', err);
        return { emails: [], error: String(err) };
    }
});
/**
 * Send bulk email to multiple recipients and log each send per contact.
 * Sends in batches of 5 parallel emails with 1s delay between batches.
 */
exports.sendBulkEmail = functions.runWith({ timeoutSeconds: 540 }).https.onCall(async (data, context) => {
    if (!context.auth)
        throw new functions.https.HttpsError('unauthenticated', 'Login required');
    const { recipients, subject, html, from, campaign } = data;
    const sender = from || 'Plago Corporation <noreply@plago.co>';
    let sent = 0;
    let failed = 0;
    const errors = [];
    const firestore = admin.firestore();
    const BATCH_SIZE = 5;
    const BATCH_DELAY_MS = 1000;
    for (let i = 0; i < recipients.length; i += BATCH_SIZE) {
        const batch = recipients.slice(i, i + BATCH_SIZE);
        await Promise.allSettled(batch.map(async (recipient) => {
            const htmlPersonalizado = html.replace(/{nombre}/g, recipient.nombre || '');
            try {
                const result = await (0, email_1.sendEmail)({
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
                if (result.ok)
                    sent++;
                else
                    failed++;
            }
            catch (err) {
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
//# sourceMappingURL=index.js.map