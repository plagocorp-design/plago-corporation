import * as functions from 'firebase-functions';
import {
  getWhatsAppVerifyToken,
} from './config';
import { saveIncomingMessage } from './store';

/**
 * Webhook handler for WhatsApp Business API.
 * GET: Verify webhook subscription
 * POST: Receive incoming messages
 */
export const whatsappWebhook = functions.https.onRequest(async (req, res) => {
  // CORS headers
  res.set('Access-Control-Allow-Origin', '*');
  res.set('Access-Control-Allow-Methods', 'GET, POST');
  res.set('Access-Control-Allow-Headers', 'Content-Type');

  if (req.method === 'OPTIONS') {
    res.status(204).send('');
    return;
  }

  // GET: Webhook verification
  if (req.method === 'GET') {
    const mode = req.query['hub.mode'];
    const token = req.query['hub.verify_token'];
    const challenge = req.query['hub.challenge'];

    if (mode === 'subscribe' && token === getWhatsAppVerifyToken()) {
      console.log('[webhook] Verified successfully');
      res.status(200).send(challenge);
      return;
    }

    res.status(403).send('Forbidden');
    return;
  }

  // POST: Incoming message
  if (req.method === 'POST') {
    try {
      const body = req.body;

      // Validate payload structure
      if (body.object !== 'whatsapp_business_account') {
        res.status(200).send('OK');
        return;
      }

      const entries = body.entry || [];
      for (const entry of entries) {
        const changes = entry.changes || [];
        for (const change of changes) {
          if (change.field !== 'messages') continue;

          const value = change.value;
          const messages = value.messages || [];
          const contacts = value.contacts || [];

          for (const msg of messages) {
            const phone = msg.from;
            const contact = contacts.find((c: { wa_id: string }) => c.wa_id === phone);
            const contactName = contact?.profile?.name;

            // Extract message content
            let bodyText = '';
            let type = msg.type || 'text';
            let mediaUrl: string | undefined;

            if (type === 'text') {
              bodyText = msg.text?.body || '';
            } else if (type === 'image') {
              bodyText = msg.image?.caption || '[Imagen]';
              mediaUrl = msg.image?.id; // Will need to fetch via Media API
            } else if (type === 'audio') {
              bodyText = '[Audio]';
              mediaUrl = msg.audio?.id;
            } else if (type === 'document') {
              bodyText = msg.document?.caption || msg.document?.filename || '[Documento]';
              mediaUrl = msg.document?.id;
            } else if (type === 'interactive') {
              bodyText = msg.interactive?.button_reply?.title || msg.interactive?.list_reply?.title || '';
            } else if (type === 'location') {
              bodyText = `[Ubicación] ${msg.location?.latitude}, ${msg.location?.longitude}`;
            }

            // Save to Firestore
            await saveIncomingMessage(
              phone,
              {
                direction: 'inbound',
                body: bodyText,
                type,
                source: 'customer',
                senderName: contactName,
                mediaUrl,
                waMessageId: msg.id,
              },
              contactName,
            );

            console.log('[webhook] Message saved:', { phone, type, bodyText: bodyText.substring(0, 50) });
          }

          // Mark delivered statuses
          const statuses = value.statuses || [];
          for (const status of statuses) {
            console.log('[webhook] Status update:', { id: status.id, status: status.status });
          }
        }
      }

      res.status(200).send('OK');
    } catch (err) {
      console.error('[webhook] Error processing:', err);
      res.status(200).send('OK'); // Always return 200 to WhatsApp
    }
    return;
  }

  res.status(405).send('Method Not Allowed');
});
