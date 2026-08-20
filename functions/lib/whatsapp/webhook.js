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
exports.whatsappWebhook = void 0;
const functions = __importStar(require("firebase-functions"));
const config_1 = require("./config");
const store_1 = require("./store");
/**
 * Webhook handler for WhatsApp Business API.
 * GET: Verify webhook subscription
 * POST: Receive incoming messages
 */
exports.whatsappWebhook = functions.https.onRequest(async (req, res) => {
    var _a, _b, _c, _d, _e, _f, _g, _h, _j, _k, _l, _m, _o, _p;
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
        if (mode === 'subscribe' && token === (0, config_1.getWhatsAppVerifyToken)()) {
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
                    if (change.field !== 'messages')
                        continue;
                    const value = change.value;
                    const messages = value.messages || [];
                    const contacts = value.contacts || [];
                    for (const msg of messages) {
                        const phone = msg.from;
                        const contact = contacts.find((c) => c.wa_id === phone);
                        const contactName = (_a = contact === null || contact === void 0 ? void 0 : contact.profile) === null || _a === void 0 ? void 0 : _a.name;
                        // Extract message content
                        let bodyText = '';
                        let type = msg.type || 'text';
                        let mediaUrl;
                        if (type === 'text') {
                            bodyText = ((_b = msg.text) === null || _b === void 0 ? void 0 : _b.body) || '';
                        }
                        else if (type === 'image') {
                            bodyText = ((_c = msg.image) === null || _c === void 0 ? void 0 : _c.caption) || '[Imagen]';
                            mediaUrl = (_d = msg.image) === null || _d === void 0 ? void 0 : _d.id; // Will need to fetch via Media API
                        }
                        else if (type === 'audio') {
                            bodyText = '[Audio]';
                            mediaUrl = (_e = msg.audio) === null || _e === void 0 ? void 0 : _e.id;
                        }
                        else if (type === 'document') {
                            bodyText = ((_f = msg.document) === null || _f === void 0 ? void 0 : _f.caption) || ((_g = msg.document) === null || _g === void 0 ? void 0 : _g.filename) || '[Documento]';
                            mediaUrl = (_h = msg.document) === null || _h === void 0 ? void 0 : _h.id;
                        }
                        else if (type === 'interactive') {
                            bodyText = ((_k = (_j = msg.interactive) === null || _j === void 0 ? void 0 : _j.button_reply) === null || _k === void 0 ? void 0 : _k.title) || ((_m = (_l = msg.interactive) === null || _l === void 0 ? void 0 : _l.list_reply) === null || _m === void 0 ? void 0 : _m.title) || '';
                        }
                        else if (type === 'location') {
                            bodyText = `[Ubicación] ${(_o = msg.location) === null || _o === void 0 ? void 0 : _o.latitude}, ${(_p = msg.location) === null || _p === void 0 ? void 0 : _p.longitude}`;
                        }
                        // Save to Firestore
                        await (0, store_1.saveIncomingMessage)(phone, {
                            direction: 'inbound',
                            body: bodyText,
                            type,
                            source: 'customer',
                            senderName: contactName,
                            mediaUrl,
                            waMessageId: msg.id,
                        }, contactName);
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
        }
        catch (err) {
            console.error('[webhook] Error processing:', err);
            res.status(200).send('OK'); // Always return 200 to WhatsApp
        }
        return;
    }
    res.status(405).send('Method Not Allowed');
});
//# sourceMappingURL=webhook.js.map